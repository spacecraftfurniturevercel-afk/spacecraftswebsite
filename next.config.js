/** CSP + defense headers (SEC 04). Next/GTM/Razorpay need inline scripts. */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self' https://checkout.razorpay.com https://api.razorpay.com https://js.stripe.com",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.google.com https://www.gstatic.com https://checkout.razorpay.com https://*.razorpay.com https://js.stripe.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://www.google.com https://*.razorpay.com https://lumberjack.razorpay.com https://api.razorpay.com https://checkout.razorpay.com https://nominatim.openstreetmap.org https://api.stripe.com https://*.googleapis.com",
  "frame-src 'self' https://www.google.com https://maps.google.com https://www.googletagmanager.com https://checkout.razorpay.com https://api.razorpay.com https://js.stripe.com",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), usb=(), geolocation=(self), payment=(self), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
]

/** Old Woo-style /shop and /product URLs still get GA landings (404s). */
const legacyShopRedirects = [
  { source: '/contact-us', destination: '/contact', permanent: true },
  { source: '/refund_returns', destination: '/returns-policy', permanent: true },
  { source: '/best-furniture-in-chennai', destination: '/furniture-store-chennai', permanent: true },
  { source: '/shop', destination: '/products', permanent: true },
  { source: '/product-category/:path*', destination: '/products', permanent: true },
  { source: '/shop/page/:n', destination: '/products', permanent: true },
  { source: '/product/:slug', destination: '/products/:slug', permanent: true },
  { source: '/product/:slug/', destination: '/products/:slug', permanent: true },
  { source: '/products/jinli-sliding-study-desk', destination: '/products/jinli-sliding-study-desk-fw-4545', permanent: true },
  { source: '/products/apollo-folding-cot-4-feet', destination: '/products/apollo-folding-cot-4-feet-jf-5210-4f', permanent: true },
  { source: '/products/lombard-space-saving-table', destination: '/products/lombard-pull-out-table', permanent: true },
  { source: '/shop/space-saving-furniture', destination: '/products/category/space-saving-furniture', permanent: true },
  { source: '/shop/sofa-sets', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofasets', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/chairs', destination: '/products/category/chairs', permanent: true },
  { source: '/shop/beds', destination: '/products/category/beds', permanent: true },
  { source: '/shop/tables', destination: '/products/category/tables', permanent: true },
  { source: '/shop/dining-sets', destination: '/products/category/dining-sets', permanent: true },
  { source: '/shop/wardrobe-racks', destination: '/products/category/wardrobe-racks', permanent: true },
  { source: '/shop/beds/bunk-beds', destination: '/products/category/bunk-beds', permanent: true },
  { source: '/shop/beds/sofa-cum-beds', destination: '/products/category/sofa-cum-beds', permanent: true },
  { source: '/shop/beds/sofa-beds', destination: '/products/category/sofa-cum-beds', permanent: true },
  { source: '/shop/beds/metal-cots', destination: '/products/category/metal-cots', permanent: true },
  { source: '/shop/beds/folding-beds', destination: '/products/category/folding-beds', permanent: true },
  { source: '/shop/beds/wooden-beds', destination: '/products/category/wooden-beds', permanent: true },
  { source: '/shop/beds/diwan-beds', destination: '/products/category/diwan-cum-beds', permanent: true },
  { source: '/shop/chairs/study-chairs', destination: '/products/category/study-chairs', permanent: true },
  { source: '/shop/chairs/foldable-chairs', destination: '/products/category/foldable-chairs', permanent: true },
  { source: '/shop/chairs/lazy-chairs', destination: '/products/category/lazy-chairs', permanent: true },
  { source: '/shop/chairs/office-chairs', destination: '/products/category/office-chairs', permanent: true },
  { source: '/shop/tables/foldable-tables', destination: '/products/category/foldable-tables', permanent: true },
  { source: '/shop/tables/study-office-tables', destination: '/products/category/study-tables', permanent: true },
  { source: '/shop/tables/dressing-tables', destination: '/products/category/dressing-tables', permanent: true },
  { source: '/shop/dining-sets/wooden-dinings', destination: '/products/category/wooden-dinings', permanent: true },
  { source: '/shop/wardrobe-racks/shoe-racks', destination: '/products/category/shoe-racks', permanent: true },
  { source: '/shop/wardrobe-racks/wardrobes', destination: '/products/category/wardrobes', permanent: true },
  { source: '/shop/wardrobe-racks/book-racks', destination: '/products/category/book-racks', permanent: true },
  { source: '/shop/sofa-sets/311-sofas', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofa-sets/corner-sofas', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofa-sets/diwans', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofa-sets/recliner-sofas', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofa-sets/2-seater', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofa-sets/2-seater-sofa', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofasets/corner-sofas', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofasets/recliner-sofas', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/sofasets/diwans', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/shop/:cat/:sub/:slug', destination: '/products/:slug', permanent: true },
  { source: '/shop/:cat/:slug', destination: '/products/:slug', permanent: true },
]

/** GSC Soft 404: missing SKUs (old slugs) → live category. */
const gscSoft404ProductRedirects = [
  ['derby-steel-cot', '/products/category/metal-cots'],
  ['terrace-book-self', '/products/category/book-racks'],
  ['keyes-recliner-sofa', '/products/category/sofa-sets'],
  ['verdi-sofa', '/products/category/sofa-sets'],
  ['shibuya-gilli-dining-with-chairs', '/products/category/dining-sets'],
  ['windsor-dining-with-chairs', '/products/category/dining-sets'],
  ['mineral-recliner-sofa', '/products/category/sofa-sets'],
  ['cutler-wardrobe', '/products/category/wardrobes'],
  ['exeter-triple-rack-book-self', '/products/category/book-racks'],
  ['wooden-leg-futon', '/products/category/sofa-cum-beds'],
  ['ballard-sofa', '/products/category/sofa-sets'],
  ['cedar-slope-dining-with-chairs', '/products/category/dining-sets'],
  ['mendocino-corner-sofa', '/products/category/sofa-sets'],
  ['sovetskaya-book-self', '/products/category/book-racks'],
  ['ivanhoe-dining-with-chairs', '/products/category/dining-sets'],
  ['lindcove-dining-with-chairs', '/products/category/dining-sets'],
  ['weaverville-dining-with-chairs', '/products/category/dining-sets'],
  ['glasgow-triple-door-book-self', '/products/category/book-racks'],
  ['vale-book-self', '/products/category/book-racks'],
  ['oslo-foldable-dining-table', '/products/category/foldable-tables'],
  ['jupiter-bunk-cum-futon-cot', '/products/category/bunk-beds'],
  ['olivehurst-shoe-rack', '/products/category/shoe-racks'],
  ['richgrove-wooden-dining', '/products/category/dining-sets'],
  ['bradford-steel-cot', '/products/category/metal-cots'],
  ['brick-wooden-cot', '/products/category/wooden-beds'],
  ['sigma-convertable-bunk-bed', '/products/category/bunk-beds'],
  ['quay-book-self', '/products/category/book-racks'],
  ['joaquin-office-chair', '/products/category/office-chairs'],
  ['matheny-dining-with-chairs', '/products/category/dining-sets'],
  ['moorpark-study-office-table', '/products/category/study-tables'],
  ['somis-study-office-table', '/products/category/study-tables'],
  ['proberta-recliner-sofa', '/products/category/sofa-sets'],
  ['harajuku-corner-sofa', '/products/category/sofa-sets'],
  ['woodland-shoe-rack', '/products/category/shoe-racks'],
  ['rio-sofa-cum-bed-grey', '/products/category/sofa-cum-beds'],
  ['edinburgh-book-self', '/products/category/book-racks'],
  ['clara-office-chair', '/products/category/office-chairs'],
  ['rio-sofa-cum-bed-brown', '/products/category/sofa-cum-beds'],
  ['chelmsford-steel-cot-single', '/products/category/metal-cots'],
  ['solvang-sofa', '/products/category/sofa-sets'],
  ['madison-shoe-rack', '/products/category/shoe-racks'],
  ['alya-laptop-table-height-adjustable', '/products/category/study-tables'],
  ['polaris-dining-table-4-seater', '/products/category/dining-sets'],
  ['patterson-recliner-sofa', '/products/category/sofa-sets'],
  ['mira-steel-cot', '/products/category/metal-cots'],
  ['study-bunker-bed', '/products/category/bunk-beds'],
  ['bristol-bunker-cot', '/products/category/bunk-beds'],
  ['valley-steel-cot', '/products/category/metal-cots'],
  ['bystrom-recliner-sofa', '/products/category/sofa-sets'],
  ['trident-corner-sofa', '/products/category/sofa-sets'],
  ['marysville-office-chair', '/products/category/office-chairs'],
  ['simi-valley-accessories', '/products'],
  ['ridge-book-self', '/products/category/book-racks'],
].map(([slug, destination]) => ({
  source: `/products/${slug}`,
  destination,
  permanent: true,
}))

/** Duplicate / empty tag URLs Google treated as Soft 404. */
const gscSoft404CategoryAliases = [
  { source: '/products/category/sofa-beds', destination: '/products/category/sofa-cum-beds', permanent: true },
  { source: '/products/category/study-office-tables', destination: '/products/category/study-tables', permanent: true },
  { source: '/products/category/3-1-1-sofas', destination: '/products/category/sofa-sets', permanent: true },
  { source: '/products/category/book-shelves', destination: '/products/category/book-racks', permanent: true },
  { source: '/products/category/pooja-racks', destination: '/products/category/wardrobe-racks', permanent: true },
  { source: '/products/category/mattress', destination: '/products', permanent: true },
  { source: '/products/category/folding-dinings', destination: '/products/category/dining-sets', permanent: true },
  { source: '/products/category/futon-beds', destination: '/products/category/sofa-cum-beds', permanent: true },
  { source: '/products/category/diwan-cum-beds', destination: '/products/category/sofa-cum-beds', permanent: true },
  { source: '/products/category/cushion-sofas', destination: '/products/category/sofa-sets', permanent: true },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Image optimization — resized WebP/AVIF via Next/Vercel CDN (cuts Supabase egress)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        port: ''
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: ''
      }
    ],
    formats: ['image/avif', 'image/webp'],
    // Default quality keeps product photos sharp while reducing file size
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn']
    } : false
  },

  // Performance optimizations
  swcMinify: true,
  
  // Enable compression
  compress: true,

  // HTTP headers for security and caching
  async headers() {
    return [
      {
        source: '/hero/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/:path*',
        headers: securityHeaders,
      }
    ]
  },

  // Redirects for SEO
  async redirects() {
    return [
      ...legacyShopRedirects,
      {
        source: '/home',
        destination: '/',
        permanent: true
      },
      // Fix GSC 404s
      {
        source: '/$',
        destination: '/',
        permanent: true
      },
      {
        source: '/products/mcarthur-sofa',
        destination: '/products',
        permanent: true
      },
      // SKU slug → keyword slug redirects (301 permanent)
      {
        source: '/products/jf-5270-3f',
        destination: '/products/3feet-recliner-folding-cot',
        permanent: true
      },
      {
        source: '/products/jf-5210-5f',
        destination: '/products/ancient-folding-cot-5-feet-jf-5210-5f',
        permanent: true
      },
      {
        source: '/products/jf-5210-4f',
        destination: '/products/apollo-folding-cot-4-feet-jf-5210-4f',
        permanent: true
      },
      {
        source: '/products/jf-1155d',
        destination: '/products/cosmo-sofa-cum-bed-double-jf-1155d',
        permanent: true
      },
      {
        source: '/products/jf-9090',
        destination: '/products/fontanka-bunker-cot-jf-9090',
        permanent: true
      },
      {
        source: '/products/fw-4545',
        destination: '/products/jinli-sliding-study-desk-fw-4545',
        permanent: true
      },
      {
        source: '/products/fw-4656',
        destination: '/products/lombard-pull-out-table',
        permanent: true
      },
      {
        source: '/products/jf-5909',
        destination: '/products/luminous-steel-cot-jf-5909',
        permanent: true
      },
      {
        source: '/products/jf-5151',
        destination: '/products/mercury-steel-cot-jf-5151',
        permanent: true
      },
      {
        source: '/products/jf-5555',
        destination: '/products/metal-leg-double-cot-jf-5555',
        permanent: true
      },
      // Dead slug: Taman was never a catalog product; GSC crawled a 404
      {
        source: '/products/taman-bunker-cot',
        destination: '/products/category/bunk-beds',
        permanent: true
      },
      {
        source: '/products/cosmo-sofa-cum-bed-double',
        destination: '/products/cosmo-sofa-cum-bed-double-jf-1155d',
        permanent: true
      },
      ...gscSoft404ProductRedirects,
      ...gscSoft404CategoryAliases,
    ]
    ]
  }
}

// Bundle analyzer (optional)
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

module.exports = withBundleAnalyzer(nextConfig)
