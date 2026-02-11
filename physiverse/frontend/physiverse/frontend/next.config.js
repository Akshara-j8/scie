/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    swcMinify: false,
  },
  webpack: (config) => {
    config.module.rules = config.module.rules.map(rule => {
      if (rule.test && rule.test.toString().includes('tsx')) {
        rule.use = rule.use.map(use => {
          if (use.loader === 'next-swc-loader') {
            return {
              loader: 'babel-loader',
              options: {
                presets: ['next/babel'],
              },
            };
          }
          return use;
        });
      }
      return rule;
    });
    return config;
  },
}

module.exports = nextConfig
