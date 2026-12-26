# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: d740c2d7e6c3f62bfa9850accfaabc2d9a202bb8
Source commit: d740c2d7e6c3f62bfa9850accfaabc2d9a202bb8
Built at: 2026-12-26T06:40:35Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
