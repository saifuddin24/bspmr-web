# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: 02121233ff8f96fb0433f8c1b05c85a887cad1d9
Source commit: 02121233ff8f96fb0433f8c1b05c85a887cad1d9
Built at: 2026-12-26T05:38:36Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
