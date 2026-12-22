# Kofi Amoateng

Portfolio site for the Ghanaian painter Kofi Amoateng ([@kofiamoateng_art](https://www.instagram.com/kofiamoateng_art/)). Built with Next.js.

```bash
npm install
npm run dev
```

- **Works** live in `src/data/works.ts`: title, medium, size, year, wall colour and alt text. The same file sets which section each painting hangs in.
- **Images** are in `public/works/<slug>.webp`. They were cropped from Instagram screenshots, so they are about 715px wide. To replace one with a better photo, keep the file name and update `w` and `h` in `works.ts`.
- **Enquiries** copy a message and open an Instagram chat. There is no backend.
