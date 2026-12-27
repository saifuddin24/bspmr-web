# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: b53a96eb8e6bd0ef3379f589a86f8d9f4f95c4f2
Source commit: b53a96eb8e6bd0ef3379f589a86f8d9f4f95c4f2
Built at: 2026-12-27T03:49:38Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
