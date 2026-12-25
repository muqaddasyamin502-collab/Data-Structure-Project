export default async function handler(request) {
  const query = new URL(request.url).searchParams.get('q')?.trim();
  if (!query) return new Response(JSON.stringify({ error: 'A search query is required.' }), { status: 400, headers: { 'content-type': 'application/json' } });

  const key = process.env.TAVILY_API_KEY;
  if (!key) return new Response(JSON.stringify({ error: 'Live web search is not configured. Showing indexed campus results.' }), { status: 503, headers: { 'content-type': 'application/json' } });

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ query, search_depth: 'basic', max_results: 10, include_answer: false, include_raw_content: false }),
    });
    const payload = await response.json();
    if (!response.ok) return new Response(JSON.stringify({ error: payload.detail ?? payload.error ?? 'Search provider error.' }), { status: response.status, headers: { 'content-type': 'application/json' } });
    return new Response(JSON.stringify({
      items: (payload.results ?? []).map((result) => ({ link: result.url, title: result.title, snippet: result.content })),
      total: String((payload.results ?? []).length),
    }), { headers: { 'content-type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'Unable to reach the search provider right now.' }), { status: 502, headers: { 'content-type': 'application/json' } });
  }
}
