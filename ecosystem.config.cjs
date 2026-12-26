module.exports = {
  apps: [
    {
      name: 'nuxt-app',
      script: './.output/server/index.mjs',
      cwd: '/var/www/your-project',

      instances: 1,
      exec_mode: 'fork',

      env_production: {
        NODE_ENV: 'production',
        NUXT_PUBLIC_API_BASE: 'https://api.bspmr.org',
        NUXT_API_SECRET: 'your-secret-key',
      },
    },
  ],
}