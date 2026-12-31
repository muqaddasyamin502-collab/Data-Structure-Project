export default async function handler(request) {
  const query = new URL(request.url).searchParams.get('q')?.trim();
  if (!query) return new Response(JSON.stringify({ error: 'A search query is required.' }), { status: 400, headers: { 'content-type': 'application/json' } });

  const key = process.env.TAVILY_API_KEY;

  try {
    // Tavily supports a free, rate-limited keyless mode. This keeps the public
    // demo functional while a production key remains optional and server-side.
    const headers = {
      'content-type': 'application/json',
      ...(key ? { authorization: `Bearer ${key}` } : { 'x-tavily-access-mode': 'keyless' }),
    };
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, search_depth: 'basic', max_results: 10, include_answer: true, include_images: true, include_image_descriptions: true, include_raw_content: false }),
    });
    const payload = await response.json();
    if (!response.ok) return new Response(JSON.stringify({ error: payload.detail ?? payload.error ?? 'Search provider error.' }), { status: response.status, headers: { 'content-type': 'application/json' } });
    return new Response(JSON.stringify({
      answer: payload.answer ?? '',
      images: payload.images ?? [],
      items: (payload.results ?? []).map((result) => ({ link: result.url, title: result.title, snippet: result.content, score: result.score, publishedDate: result.published_date })),
      total: String((payload.results ?? []).length),
    }), { headers: { 'content-type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'Unable to reach the search provider right now.' }), { status: 502, headers: { 'content-type': 'application/json' } });
  }
}
