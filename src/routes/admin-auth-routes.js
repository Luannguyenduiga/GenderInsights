module.exports = async function (fastify, opts) {
  // Helper to get consistent redirectUri
  const getRedirectUri = (request) => {
    let baseUrl = process.env.CLIENT_URL;
    if (baseUrl) {
      // If CLIENT_URL is explicitly set, use it as the source of truth
      return `${baseUrl.replace(/\/$/, '')}/admin/callback`;
    }
    
    // Fallback to dynamic detection if CLIENT_URL is missing
    const proto = (request.headers['x-forwarded-proto'] || request.protocol || 'https').split(',')[0].trim();
    const host = request.headers['host'] || request.hostname;
    baseUrl = `${proto}://${host}`;
    return `${baseUrl.replace(/\/$/, '')}/admin/callback`;
  };

  fastify.get('/admin/auth', async (request, reply) => {
    const { provider, scope } = request.query;
    
    // Default provider is github if not specified
    const targetProvider = provider || 'github';
    
    if (targetProvider !== 'github') {
      return reply.code(400).send('Unsupported provider');
    }

    const clientId = process.env.OAUTH_CLIENT_ID;
    if (!clientId) {
      return reply.code(500).send('OAUTH_CLIENT_ID is not configured');
    }

    const redirectUri = getRedirectUri(request);
    
    const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
    githubAuthUrl.searchParams.set('client_id', clientId);
    githubAuthUrl.searchParams.set('scope', scope || 'repo,user');
    githubAuthUrl.searchParams.set('redirect_uri', redirectUri);

    return reply.redirect(githubAuthUrl.toString());
  });

  fastify.get('/admin/callback', async (request, reply) => {
    const { code } = request.query;
    
    if (!code) {
      return reply.code(400).send('No authorization code provided');
    }

    const clientId = process.env.OAUTH_CLIENT_ID;
    const clientSecret = process.env.OAUTH_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      return reply.code(500).send('GitHub OAuth credentials are not configured');
    }

    const redirectUri = getRedirectUri(request);

    try {
      const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code: code,
          redirect_uri: redirectUri
        })
      });

      const tokenData = await tokenResponse.json();

      if (tokenData.error) {
        return reply.code(400).send(`GitHub OAuth Error: ${tokenData.error_description || tokenData.error}`);
      }

      const token = tokenData.access_token;

      // The response script required by Decap CMS for External OAuth
      const script = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Authenticating...</title>
        </head>
        <body>
          <script>
            (function() {
              function receiveMessage(e) {
                console.log("Receive message:", e.data);
                if (e.data === "authorizing:github") {
                  window.opener.postMessage(
                    "authorization:github:success:" + JSON.stringify({
                      token: "${token}",
                      provider: "github"
                    }),
                    e.origin
                  );
                }
              }
              window.addEventListener("message", receiveMessage, false);
              // Start handshake
              window.opener.postMessage("authorizing:github", "*");
            })();
          </script>
        </body>
        </html>
      `;

      return reply.type('text/html').send(script);
    } catch (error) {
      fastify.log.error(error);
      return reply.code(500).send('Failed to exchange authorization code for token');
    }
  });
};
