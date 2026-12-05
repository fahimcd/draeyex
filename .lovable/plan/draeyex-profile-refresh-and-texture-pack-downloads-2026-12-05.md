# DRAEYEX profile refresh and texture-pack downloads

## Scope
- Refresh the homepage as a clean creator profile using the uploaded Minecraft avatar as the site logo, with concise YouTube, Discord, and texture-pack links.
- Keep texture packs on their own `/texturepack` page and remove unrelated sections and links from the public-facing navigation.
- Replace texture-pack file uploads in `/admin` with externally hosted direct download URLs. Allow optional externally hosted preview-image URLs; do not upload pack files or previews to app storage.
- Keep `/admin` available for pack management. Existing pack records remain until their links are updated or removed.

## Technical details
- No database migration is needed: keep the current `texture_packs.file_url` and `image_url` fields.
- Validate URLs in the admin page and admin function, save URLs as ordinary pack metadata, and link visitors directly to each download URL.
- Add a small URL-validation test, store the uploaded logo through the project asset flow, and derive the favicon from that same image.

Confirm and I'll build it end-to-end.