import type { APIRoute } from 'astro';

const GOOGLE_CERT_AUTHORITY = 'f08c47fec0942fa0';

export const GET: APIRoute = () => {
  const client = import.meta.env.PUBLIC_ADSENSE_CLIENT as string | undefined;
  if (!client) return new Response('Not found', { status: 404 });
  const publisher = client.replace(/^ca-/, '');
  return new Response(`google.com, ${publisher}, DIRECT, ${GOOGLE_CERT_AUTHORITY}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
