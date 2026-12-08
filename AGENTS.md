# Project implementation rules

- Keep texture-pack URL validation in `src/lib/externalPackUrl.ts` for the frontend and repeat the same HTTPS/storage-path checks in `supabase/functions/admin-api/index.ts`, because deployed functions cannot import frontend source.
- Scope public reads of `game_settings` to the canonical row `id = 1`, which supplies the public game menu's active configuration.