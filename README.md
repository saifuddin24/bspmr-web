# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: 4ac9f9d10e56cc52fc7c7c3ea0cc49c63f6a3ebf
Source commit: 4ac9f9d10e56cc52fc7c7c3ea0cc49c63f6a3ebf
Built at: 2026-12-26T06:56:23Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
