# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: 3c9ac36829885e0abeeea95c3e742e6c367638d6
Source commit: 3c9ac36829885e0abeeea95c3e742e6c367638d6
Built at: 2026-12-26T09:25:40Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
