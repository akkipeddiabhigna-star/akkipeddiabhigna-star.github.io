# Candid photos for the "What my world looks like" strip

Drop your own photos in this folder, then list them in `content/gallery.ts`.

- Formats: JPG, PNG, or WebP.
- A mix of portrait and landscape looks best.
- Aim for 6–9 photos. With fewer than 3, the whole section stays hidden.
- Keep each file under ~1 MB if you can (resize large phone photos first) so the
  page stays fast. `next/image` will still optimize them further.

Example filenames: `hiking.jpg`, `home-desk.jpg`, `travel-porto.jpg`.
Then in `content/gallery.ts`:

    { src: "/world/hiking.jpg", alt: "Hiking Torrey Pines at sunset", caption: "Trails near home", aspect: "3/4" }
