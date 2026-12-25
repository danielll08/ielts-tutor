# Reading Card Images and Sizing

## Intent
Restore the missing images in the Reading catalog and make its passage cards feel more compact without changing any lessons or practice behavior.

## Goals and constraints
- Render each passage's existing `imageUrl` and `imageAlt`; all 22 catalog passages already have these fields.
- Reduce card padding, vertical spacing, minimum height, and action-button height while keeping titles, status, metadata, and both timed and untimed actions readable.
- Preserve search, filters, sorting, pagination, saved drafts, and all passage/question content.
- Do not alter the exam room or Writing interface.

## Approaches
- Add images and compact the current cards in place (selected): minimal change and reuses the curated per-passage artwork.
- Add a separate image-mapping layer: unnecessary because all current catalog items already have image metadata.
- Replace the two-column catalog with a denser multi-column grid: risks cramped action buttons and is not needed to reduce card height.

## Design
Show a shallow, cropped cover image at the top of each Reading card with descriptive alt text. Tighten the existing card's spacing and controls so the image does not make the catalog feel oversized. Keep the current responsive grid and every existing interaction unchanged.

## Acceptance
Every Reading card displays its matching image, cards are visibly more compact than before, mobile and dark-theme presentation remain legible, and build/content validation pass.
