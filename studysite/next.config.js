const dev = process.env.NODE_ENV !== 'production';
const headers = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value:
    "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; " +
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}; frame-src https://www.google.com https://maps.google.com; connect-src 'self'${dev ? ' ws: wss:' : ''}; frame-ancestors 'none'` },
];
module.exports = { poweredByHeader: false, async headers() { return [{ source: '/:path*', headers }]; } };
