import { defineConfig } from 'astro/config';

// SNSに出す画像のURLは、ドメインから書く必要がある。Vercelでは公開用のドメインが自動で入る
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domain ? `https://${domain}` : 'http://localhost:4500',
  devToolbar: { enabled: false },
});
