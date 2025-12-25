// next.config.js
const nextConfig = {
  webpack: (config) => {
    config.infrastructureLogging = {
      level: 'error', // hide webpack warnings
    };
    return config;
  },
};

module.exports = nextConfig;
