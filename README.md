# LS Mobile Valeting - concept demo

A mobile-first, one-page redesign of [lsmv.co.uk](https://www.lsmv.co.uk/).
Plain HTML, CSS and JavaScript. No build step, package install or framework.
Glossy black (`#0A0A0A`), off-white and amber-orange (`#FF7A1A`), with locally hosted Anton / Inter fonts.
The original business logo is retained and displayed in monochrome to fit the new palette.

## Quick configuration

Edit `site-config.js`:

```js
const SITE_CONFIG = Object.freeze({
  showManagementBanner: true, // Set false to remove the hero banner and its spacing.
  carsDetailed: null,         // Replace with the business's verified total, e.g. an integer.
  googleRating: 4.6,          // Actual listing rating, checked 14 December 2026.
  tiktokUrl: ""               // Add the real https://www.tiktok.com/@handle URL.
});
```

- The requested **Under new management, same trusted service** banner is on in this concept. Confirm the statement before a production launch; one boolean switches it off.
- The years counter is calculated from establishment in March 2008. A car-count number has not been invented: until a verified total is entered, that stat shows a dash and an explicit setup note. Entering a total enables its counter automatically.
- The rating counter uses the verified **4.6 out of 5**, not a fabricated 5.0. This is independent of the six labelled review-card placeholders.
- Instagram links to the profile on the original business website. TikTok links lead to the social preview until its real profile is configured; no handle or published posts are fabricated.
- WhatsApp links use the supplied business number, `https://wa.me/447985611793`. Confirm that the number is enabled for WhatsApp before launch.
- The social grid contains four clearly labelled unpublished post placeholders, not embedded Instagram or TikTok content.

## Deploy to Netlify

1. Sign in to Netlify and choose **Add new project / Import an existing project**.
2. Connect GitHub and select `jmattikofi1-ai/ls-mobile-valeting-demo`.
3. Use branch `main`, leave the base directory and build command empty, and set the publish directory to `.` (repository root). `netlify.toml` already sets the publish directory.
4. Deploy. Alternatively, drag the folder containing `index.html` onto Netlify's manual deploy screen.
5. In the site's **Forms** area, enable **form detection**, then redeploy. Netlify must process the HTML to register the `quote` form.
6. Verify that the form named **quote** appears. Submit a test from the deployed Netlify URL, confirm the inline success message, and check the verified submissions in Netlify.

No booking or payment system is included. All submissions are quote enquiries.
The success state appears only after a successful POST; a failed request keeps the fields intact and offers a phone fallback.
JavaScript is required to submit; phone and email work without it. `thanks.html` is also provided as the native Netlify form action.

## Turn on email notifications

1. Open the Netlify project's **Forms > Submission notifications** (older dashboards may show **Project configuration > Notifications > Form submission notifications**).
2. Add an **Email notification**, select the **quote** form and enter the owner's confirmed receiving email address. The current site lists `Lsmobilevaleting@hotmail.co.uk`; confirm this with the owner before enabling.
3. Save. If Netlify sends a recipient confirmation email, the owner must click **Confirm** before notifications start. Depending on the team's account, the recipient may need to be a Netlify team member.
4. Submit a test enquiry and verify both its arrival in Netlify and the email in the owner's inbox/spam folder. The form's `email` field provides the reply-to address.
5. Check the account's current Forms usage allowance/billing and spam filters. Email notifications apply to verified submissions; inspect spam and dashboard submissions if an email is missing.

Email delivery is not enabled by this repository alone. It needs the above account configuration and an end-to-end test.
See [Netlify form notifications](https://docs.netlify.com/manage/forms/notifications/).

## GitHub Pages

In **Settings > Pages**, choose **Deploy from a branch**, **main**, **/(root)**, then save.
`index.html` is at the root, all local asset/navigation paths are relative and `.nojekyll` disables Jekyll processing.

Expected URL: <https://jmattikofi1-ai.github.io/ls-mobile-valeting-demo/>

**GitHub Pages is a static preview, not a form backend.** The form's submit button is disabled there and explains how to call or email instead. On a Netlify/custom-domain deployment, submission is enabled. The form is also disabled on localhost and `file:` previews. Host any custom domain on Netlify, not a generic static server; only Netlify will process this form.

## Edit reviews

Open `reviews.js`. `REVIEW_LINK` is at the top.

- It uses the direct Google write-review URL for place ID `ChIJm8ZoXNU4dkgRu1elKjS1-Mw`, verified against the live Google listing's name, website and phone number. Google may require sign-in.
- If the listing changes, replace it with the owner's **Google Business Profile > Ask for reviews > Copy link** URL. Also update the fallback `href` on `#review-link` in `index.html` for visitors without JavaScript.
- The `reviews` array contains six **clearly labelled placeholders**, not fabricated testimonials.
- Replace each `firstName`, `rating` (integer 1-5) and `text` with a genuine, verified Google review, then set `placeholder: false`.
- Use only the reviewer's first name; preserve their actual wording and star rating. Do not convert lower ratings to five stars.
- Update the section introduction in `index.html` when real reviews have been added. There is no invented review count or review schema. The separate Google stat is the verified listing rating, not an average of placeholder cards.
- The carousel scrolls automatically only while visible, pauses on hover/focus and stops after manual interaction. Use its pause/play and previous/next controls. Duplicate loop cards are inert and hidden from assistive technology.

## Edit photos and prices

- Photographs are downloaded into `images/`, compressed to WebP and served locally. `hero-mobile.webp` is a smaller portrait source for phones; `hero.webp` is a landscape crop for wider screens.
- The photo-led service cards and masonry gallery use free Pexels stock photography. They are clearly identified as illustrative/editorial stock, not as completed LS jobs. When replacing them with real work, change the image, alt text and caption together.
- Use explicit dimensions and `loading="lazy"` below the fold. Keep the hero eager with `fetchpriority="high"`. Blur customer number plates where appropriate.
- The before/after feature uses the original business's genuine paint-correction photographs of the same vehicle, taken at different angles. It does not falsely combine two stock cars or claim exact image alignment. Mouse/touch dragging and keyboard arrow keys control a native range input.
- Core card prices are in each `data-prices` attribute in `index.html`: car, small SUV/4x4, large 4x4/7-seater, small van, medium van, large van, XL van, minibus/campervan. Update the comparison table at the same time.
- All specialist services, optional extras, protection prices and geographic minimums are in the HTML, available without JavaScript.
- Current site inconsistencies are not silently resolved: Kimpton is in two minimum-spend bands and is flagged for confirmation; service-specific leather reconditioning and seat-count conditioning are listed separately.
- Silver Seal includes both current promotional and original advertised prices. Confirm that the offer, preparation costs, insurance and guarantee conditions remain current.

## Source audit

Services and prices checked against the following public pages on 14 December 2026. Descriptions are rewritten for the redesign; prices and conditions retain the published facts.

- [Cars, 4x4s and 7-seaters](https://www.lsmv.co.uk/cars-4x4s-7seater-services)
- [Vans, minibuses and campervans](https://www.lsmv.co.uk/vans-minibuses-campervan-services)
- [Wash and HD Polish](https://www.lsmv.co.uk/washandhighdefinitionpolish)
- [Mini Valet](https://www.lsmv.co.uk/minivalet)
- [Interior Valet](https://www.lsmv.co.uk/interiorvalet)
- [Full Valet](https://www.lsmv.co.uk/fullvalet)
- [Detailing, correction and paint touch-up](https://www.lsmv.co.uk/detailingandpaintcorrection)
- [Silver Seal protection](https://www.lsmv.co.uk/protectionandgaurd)
- [Convertible roof treatment and colour restoration](https://www.lsmv.co.uk/convertablerooftreatment)
- [Other vehicles](https://www.lsmv.co.uk/vehicleservices)
- [Coverage and minimum spends](https://www.lsmv.co.uk/areaswecover)
- [Business background](https://www.lsmv.co.uk/aboutusandfrequentlyaskedquestions)
- [Contact details](https://www.lsmv.co.uk/contactus)
- [Verified Google listing](https://www.google.com/maps/search/?api=1&query=LS+Mobile+Valeting&query_place_id=ChIJm8ZoXNU4dkgRu1elKjS1-Mw)

Brand logo source: `194610_dd928b3cd2eb4c8a9815327725970d09~mv2.jpg` on the original site's Wix media hosting.
Comparison sources: `194610_51d706dc37e64396ac672b0501e1735a~mv2.png` (before) and `194610_2d0ac53cb9894bfb8758ee64c786722b~mv2.png` (after) on the same hosting, optimised to WebP.

### Free stock photography

Downloaded from Pexels and used under the [Pexels license](https://www.pexels.com/license/). No paid assets, hotlink dependencies or implied endorsements. The images are cropped/optimised; they are not offered for standalone resale.

| Local file | Source |
| --- | --- |
| `hero.webp`, `hero-mobile.webp` | [Sports car in a garage, photo 6166025](https://www.pexels.com/photo/black-and-silver-porsche-911-6166025/) |
| `foam-wash.webp` | [Foam-covered car, photo 5693659](https://www.pexels.com/photo/car-covered-in-foam-in-a-car-wash-5693659/) |
| `wash-detail.webp` | [Snow-foam wash, photo 4876648](https://www.pexels.com/photo/luxury-car-under-foam-at-car-wash-4876648/) |
| `polishing.webp` | [Machine polishing, photo 14231701](https://www.pexels.com/photo/a-person-polishing-the-car-s-body-14231701/) |
| `interior.webp` | [Leather interior, photo 3635688](https://www.pexels.com/photo/luxury-car-interior-with-leather-seats-and-steering-wheel-3635688/) |
| `water-beading.webp` | [Water droplets, photo 17216298](https://www.pexels.com/photo/water-drop-metal-and-plastic-car-parts-17216298/) |

## Accessibility and performance

- Responsive, bounded layouts; fluid typography; locally hosted fonts; no embeds, analytics or third-party runtime requests.
- The logo and grain are pre-rendered WebP assets; the browser does not need to generate procedural SVG noise. Scroll reveals are batched, with transforms created only as content enters view.
- Semantic headings, form labels, visible keyboard focus, skip link, accessible price tables, native disclosure controls and a mobile tap-to-call link.
- GSAP / ScrollTrigger / Lenis are locally hosted. Lenis smooths wheel input on fine-pointer devices, while phones keep native touch scrolling. No scroll hijacking or page pinning.
- The hero has a slow Ken Burns zoom; service names scroll in a marquee; prices and CTAs have restrained amber glows; fine-pointer devices get magnetic button hover.
- **Pause motion** in the hero stops the zoom, marquee, smooth scrolling, reveals, counters and review autoplay. System reduced-motion preferences take priority. Animation is also suspended in background tabs. Content remains visible if animation libraries fail, and no-JavaScript visitors get a static page.
- Reviews have separate pause and navigation controls. The comparison remains a static split without JavaScript. No animated content is required to read prices or contact the business.
- Performance target: Lighthouse Performance >=85 on mobile and desktop. Test the actual deployed URL with mobile/desktop presets, not just a desktop browser resized to 375px. Demo `noindex` remains intentional even though it affects the SEO audit.
- The only demo credit is the requested line at the top and bottom. No tiled watermark or extra designer branding.
- Demo pages are `noindex, nofollow`. Before an authorised production launch, remove those meta tags and the `X-Robots-Tag` header in `netlify.toml`, confirm business details, replace placeholders and supply the business's approved privacy information.

## Third-party assets

GSAP 3.14.2 and ScrollTrigger are vendored from the official npm distribution via jsDelivr. Their original license headers are retained; see [the GSAP standard license](https://gsap.com/standard-license/).
Lenis 1.3.17 is MIT licensed; its license is included in `assets/vendor/Lenis-LICENSE.txt`.
Anton and Inter are distributed under the SIL Open Font License; the original license files are included in `assets/fonts/`.
The original business logo/comparison photos belong to their respective rights holders. Confirm permission before commercial launch. The Google mark identifies the review platform, not a Google endorsement. No Google review text has been copied.
