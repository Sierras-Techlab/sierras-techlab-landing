# Social Preview Design

## Goal

Replace the generic Vercel preview shown by messaging and social platforms with a branded Sierras Techlab Open Graph image.

## Design

- Generate a 1200 × 630 PNG through Next.js `app/opengraph-image.tsx`.
- Use the dark Sierras Techlab background, the green brand mark, the studio name, and the phrase “Soluciones digitales a medida”.
- Keep the composition readable at small preview sizes with generous spacing and high contrast.
- Add Twitter card metadata so platforms that use Twitter metadata receive the same branded preview.

## Verification

- Test the image route exports and response content type.
- Verify the rendered route returns a PNG at 1200 × 630.
- Run tests, lint, and the production build with npm.
