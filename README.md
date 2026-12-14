# LS Mobile Valeting - concept demo

A mobile-first, one-page redesign of [lsmv.co.uk](https://www.lsmv.co.uk/).
Plain HTML, CSS and JavaScript. No build step, package install or framework.
Original charcoal / light-blue theme and business logo retained.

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
- Update the section introduction in `index.html` when real reviews have been added. There is deliberately no invented aggregate star rating, review count or review schema.

## Edit photos and prices

- Replace each gallery `.gallery-art` block in `index.html` with an image of actual work, for example:
  ```html
  <img src="./assets/interior.webp" alt="Cleaned seats and carpets after an interior valet" width="1000" height="700" loading="lazy" decoding="async">
  ```
  Remove the corresponding placeholder caption. Use compressed WebP/JPEG, accurate alt text, explicit dimensions and lazy loading below the fold. Remove or obscure customer number plates where appropriate.
- The hero is an existing LS Mobile Valeting paint-correction photo; the gallery remains placeholders as requested. Confirm the owner's permission to reuse supplied business assets before commercial launch.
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
Hero source: `194610_2d0ac53cb9894bfb8758ee64c786722b~mv2.png` on the same hosting, optimised to JPEG.

## Accessibility and performance

- Responsive, bounded layouts; fluid typography; no external fonts, embeds or analytics.
- Semantic headings, form labels, visible keyboard focus, skip link, accessible price tables, native disclosure controls and a mobile tap-to-call link.
- GSAP / ScrollTrigger are locally hosted, with subtle one-time reveals. Reduced-motion preferences disable them; content stays available if the animation libraries fail.
- The only demo credit is the requested line at the top and bottom. No tiled watermark or extra designer branding.
- Demo pages are `noindex, nofollow`. Before an authorised production launch, remove those meta tags and the `X-Robots-Tag` header in `netlify.toml`, confirm business details, replace placeholders and supply the business's approved privacy information.

## Third-party assets

GSAP 3.14.2 and ScrollTrigger are vendored from the official npm distribution via jsDelivr. Their original license headers are retained; see [the GSAP standard license](https://gsap.com/standard-license/).
The original business logo/photo belong to their respective rights holders. The Google mark identifies the review platform, not a Google endorsement. No Google review text has been copied.
