/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
        formats: ['image/avif', 'image/webp'],
    },
    compress: true,
    poweredByHeader: false,
    generateEtags: true,
    async redirects() {
        return [
            {
                source: '/food-menu',
                destination: '/menu',
                permanent: true,
            },
            {
                source: '/party',
                destination: '/royal-banquet-hall',
                permanent: true,
            },
            {
                source: '/banquet',
                destination: '/royal-banquet-hall',
                permanent: true,
            },
            {
                source: '/hookah',
                destination: '/lounge',
                permanent: true,
            },
            {
                source: '/events',
                destination: '/private-events',
                permanent: true,
            },
        ];
    },
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'DENY',
                    },
                    {
                        key: 'X-XSS-Protection',
                        value: '1; mode=block',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'origin-when-cross-origin',
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
