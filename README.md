# Dspace D13 — frontend prototype

Phase 1: Vietnamese editorial homepage and `/apply`, built with Next.js App Router, TypeScript and Tailwind CSS. DSpace Sans is served locally. Program naming, venues and FAQs live in `lib/content.ts` so they can later be supplied by Sanity without redesigning the pages.

## Run locally

Use Node.js 24 and npm 11.

```sh
npm ci
npm run dev
```

Production validation: `npm run build`, then `npm run start`. Type validation: `npm run typecheck`.

## Review and future phases

The homepage contains program introduction, audience, sponsorship, venues, process, FAQ and final CTA. `/apply` embeds the public Tally demo form WOG65R. Responses go to the form owner’s Tally account; Airtable is not yet connected. There are no accounts or published projects. Venue photographs supplied by Dspace are resized to a maximum of 2200px and stored locally as WebP. The official Dspace logo is converted from the supplied PDF to SVG, preserving vector artwork and its blue gradient.

After design approval: add Sanity schemas and editor access for homepage copy, banners, images, venues and FAQs; introduce a separate Projects / Stories document type and routes when needed. Replace the content provider with published CMS data. Connect the approved Tally form to Airtable using the services' supported integration, configure submission consent and verify a test application arrives. No credentials belong in source control. Preview and validate on Vercel before requesting production publication approval.

For non-technical editors, Phase 3 will provide a Sanity editing interface; in this prototype content still lives in source files. Tally is embedded and a Vercel preview is configured. Sanity and Airtable are not configured yet.

## Stable design review URL

Use https://d13-project.vercel.app for user reviews. After each approved preview update, deploy with `vercel deploy --target preview --project dspace-companion-program`, verify the new deployment, then point the review alias at that deployment with `vercel alias set <deployment-url> d13-project.vercel.app --scope dspacesale`. Verify `/` and `/apply` on the stable URL. This alias points to a preview deployment; do not promote production without explicit approval.

## Tally demo preparation

The `/apply` page supports a Tally embed using `NEXT_PUBLIC_TALLY_FORM_ID` (public ID, not a credential). If it is unset, the current placeholder remains. `docs/tally-demo-form.md` provides the suggested demo questions. The configured public demo form is https://tally.so/r/WOG65R; its ID is in lib/content.ts and can be overridden with NEXT_PUBLIC_TALLY_FORM_ID. No test submission has been made. Configure this ID for Preview deployments; keep it out of Production until approval. Airtable is not connected yet.

Keep the legacy review alias `dspace-companion-review.vercel.app` pointing to the same verified deployment as `d13-project.vercel.app` after every preview update, because existing reviewer links still use it. Verify the venue categories on both hosts.
