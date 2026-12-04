import nextConstants from 'next/constants.js';

const { PHASE_DEVELOPMENT_SERVER } = nextConstants;

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  // Keep `next dev` (.next-dev) separate from `next build` (.next) so running a build while the dev server is active never deletes or overwrites live dev chunks.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  reactStrictMode: true,
  webpack: (config) => {
    // Disable Webpack persistent disk caching to prevent PackFileCacheStrategy ENOENT and corrupted .pack.gz file locks
    config.cache = false;
    return config;
  },
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://gpvyatfnnkrsrckarxbh.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwdnlhdGZubmtyc3Jja2FyeGJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMyOTEyNzIsImV4cCI6MjEwODg2NzI3Mn0.1v5HSfsgDA-rWVKb6ftLO-fjQg6Cp2y4wtsNp9H9j9A',
  },
});

export default nextConfig;

