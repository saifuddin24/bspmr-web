# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: 9a73c4e6fa8318571a7982b2a3fde2579551b5a3
Source commit: 9a73c4e6fa8318571a7982b2a3fde2579551b5a3
Built at: 2026-12-26T07:01:58Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
