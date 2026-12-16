/** @type {import('next').NextConfig} */
const API_URL = process.env.API_HOST;

const nextConfig = {
  agentRules: false,
  allowedDevOrigins: ['dev.mywords.pro'],
  env: {
    APP_VERSION: process.env.APP_VERSION,
    OAUTH_GOOGLE_ID: process.env.OAUTH_GOOGLE_ID,
    API_URL: API_URL,
  },
  compress: true,
  experimental: {
    useTypeScriptCli: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_URL ?? ''}/api/:path*`,
      },
      {
        source: '/authorize',
        destination: `${API_URL ?? ''}/authorize`,
      },
    ];
  },
};

module.exports = nextConfig;
