// Redirige www et http vers l'adresse principale et empêche l'indexation des adresses d'aperçu workers.dev.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.natation.net' || (url.hostname === 'natation.net' && url.protocol === 'http:')) {
      url.hostname = 'natation.net';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(request);
    if (!url.hostname.endsWith('.workers.dev')) return res;
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex');
    return out;
  },
};
