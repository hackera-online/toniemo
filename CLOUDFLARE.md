# Пускане в Cloudflare

Сайтът се качва към съществуващия Worker `toniemo` с Workers Builds.
Командата за deploy остава `npx wrangler deploy`.

HTML страниците остават в корена на хранилището, за да могат да се качват през GitHub.

## Какво трябва да е настроено в Cloudflare

Статичният сайт се публикува и без база и парола. Чатът, посещенията и `/admin/` работят след тези стъпки:

1. Storage & Databases → D1.
   - Ако вече има база `toniemo-chat`, ползвай нея.
   - Ако няма, създай база с име `toniemo-chat`.
2. Отвори базата → Console и изпълни целия `schema.sql`. Ако таблиците вече съществуват, пусни го пак — командите са `IF NOT EXISTS`.
3. Workers & Pages → Worker `toniemo` → Settings → Bindings.
   - Production: D1 binding Variable name `DB` → база `toniemo-chat`.
   - `wrangler.jsonc` вече очаква binding `DB` към база `toniemo-chat`. Не измисляй database ID в хранилището.
   - Pull request preview-ите нямат тази база, докато не се сложи отделен Preview D1. Статичните страници пак се отварят.
4. Settings → Variables and Secrets:
   - Secret `ADMIN_KEY` = дълга парола (латински букви и цифри).
   - Не записвай паролата в GitHub.
5. Пусни нов deploy (Retry build или нов commit).
6. Админ панел: https://toniemo-auto.com/admin/

Ако първият deploy не може да създаде или върже D1, в Build API token добави право **Account → D1 → Edit**, после Retry build.

Не качвай `CLOUDFLARE.md`, `CNAME`, `schema.sql`, `worker.js`, `wrangler.jsonc` и папката `functions/` като публични файлове — deploy ги изключва сам.
