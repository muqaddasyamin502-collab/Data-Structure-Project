export default async function handler(request) {
  const query = new URL(request.url).searchParams.get('q')?.trim();
  if (!query) return new Response(JSON.stringify({ error: 'A search query is required.' }), { status: 400, headers: { 'content-type': 'application/json' } });

  const key = process.env.GOOGLE_SEARCH_API_KEY;
  const cx = process.env.GOOGLE_SEARCH_ENGINE_ID;
  if (!key || !cx) return new Response(JSON.stringify({ error: 'Live web search is not configured. Showing indexed campus results.' }), { status: 503, headers: { 'content-type': 'application/json' } });

  const endpoint = new URL('https://www.googleapis.com/customsearch/v1');
  endpoint.searchParams.set('key', key);
  endpoint.searchParams.set('cx', cx);
  endpoint.searchParams.set('q', query);
  endpoint.searchParams.set('num', '10');
  endpoint.searchParams.set('safe', 'active');
  endpoint.searchParams.set('hl', 'en');

  try {
    const response = await fetch(endpoint);
    const payload = await response.json();
    if (!response.ok) return new Response(JSON.stringify({ error: payload.error?.message ?? 'Search provider error.' }), { status: response.status, headers: { 'content-type': 'application/json' } });
    return new Response(JSON.stringify({ items: payload.items ?? [], total: payload.searchInformation?.formattedTotalResults ?? '0' }), { headers: { 'content-type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ error: 'Unable to reach the search provider right now.' }), { status: 502, headers: { 'content-type': 'application/json' } });
  }
}
