# Reference template

Source: https://achoxen.com/ — inspected 23 December 2026 using live Firecrawl branding, page text, screenshot and public CSS. Captures are saved under .reference/.

## Extracted values

- Jost typography. Body/navigation: 22.4px / 1.5; hero heading: 32px; section headings: 48px / 1.1.
- White background, black text; header #339eec; heading bands #00518c with centered white titles.
- Primary CTA #5f9d17; secondary CTA #008cd5; 4px corners and 0 2px 2px shadows.
- Bootstrap containers and approximately 32px section padding. Local container widths of 1280–1320px are implementation choices matching the observed proportions.

## Layout

Blue navigation; image-left hero; blue section title bands; text-left about section; four feature cards on pale gray; explanatory text; three offers; customer media; benefit list; assurance; numbered ingredients; shipping; repeated offers; comparison tabs; checkout information; FAQs; final offer; blue footer.

Local page follows this pattern, with the requested two-video result section in the customer-media position. Both supplied MP4s use autoplay, loop, muted, playsinline, native controls, error links and a play fallback. Mobile stacking and keyboard behavior are local implementation choices; only the reference desktop screenshot was inspected.

## Assets and content

Horse Peak Gelatin branding and the existing purchase destination are retained. Product images were downloaded from the existing gethorsepeakgelatin.com/bg/Front/images/{2,3,6}-POTES.png sources to assets/. Videos retain the exact supplied maaxentra.vercel.app URLs.

Reference-specific EchoXen imagery, hearing claims, testimonials, certification badges, prices, guarantees and shipping promises are not transferred. Generic feature and assurance graphics occupy corresponding positions without claiming certifications. This is a close template adaptation with different brand assets and content lengths; pixel-for-pixel identity is not established.

## Verification

Local Chrome rendered desktop and 390px mobile layouts. Runtime checks passed for horizontal overflow, menu open/close, comparison tabs and FAQ expansion. Both remote MP4s returned HTTP 200 and reached readyState 4, playing with muted=true, loop=true and no media error. Durations: 60 seconds and 23.56 seconds. JavaScript syntax and local anchor/image checks passed. Native loop behavior was enabled; a complete repeated playback cycle was not timed.
