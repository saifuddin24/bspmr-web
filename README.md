# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: fe20cedba7105611fa748860fe303e5dd1eb2313
Source commit: fe20cedba7105611fa748860fe303e5dd1eb2313
Built at: 2026-12-26T09:24:49Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
