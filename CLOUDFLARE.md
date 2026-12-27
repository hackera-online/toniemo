# Пускане в Cloudflare
1. Storage & Databases → D1 → Create, име `toniemo-chat`. В Console изпълни целия schema.sql (и повторно, ако вече си го пускал).
2. Workers & Pages → Pages проект, свързан с Git репото (или `npx wrangler pages deploy .`). Качването с drag and drop не пуска functions.
3. Settings → Bindings → D1: Variable name `DB` → toniemo-chat.
4. Settings → Variables and Secrets: Secret `ADMIN_KEY` = дълга парола (латински букви и цифри).
5. Redeploy. Админ панел: https://toniemo-auto.com/admin/
