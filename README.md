# Production Build Branch

This branch is generated automatically by GitHub Actions.

Do not commit manually to this branch.

Source ref: 8f07c37a60e2939f3903dc0e7327e460488c5df2
Source commit: 8f07c37a60e2939f3903dc0e7327e460488c5df2
Built at: 2026-12-26T09:19:52Z

## Server deployment

```bash
cd /var/www/bspmr-web
git pull origin build
pm2 restart ecosystem.config.cjs --only bspmr-web --update-env
pm2 save
```
