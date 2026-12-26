module.exports = {
  apps: [
    {
      name: 'bspmr-web',
      cwd: __dirname,
      script: './.output/server/index.mjs',
      instances: 1,
      exec_mode: 'fork',
      watch: false,
      autorestart: true,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0',
        PORT: '3000',
        NITRO_HOST: '0.0.0.0',
        NITRO_PORT: '3000',
      },
    },
  ],
};
