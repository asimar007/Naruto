# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primarily the owner (Asim), opening the page for a quick personal boost of motivation, on phone or desktop. Not built for recruiters or a general fan audience.

## Product Purpose

A single page of Naruto quotes to read in a moment and come back to. Success: it gives a calm, repeatable lift each visit, quick to read and pleasant to return to.

## Operating Context

Opened from a bookmark or link on a phone or laptop, often in a short break. Deployed as a static Next.js page (Vercel).

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS 4, bun. Single static route `/`.
- Optional looping background music (`public/naruto.m4a`, pre-scaled to 20% volume because iOS ignores `audio.volume`). Never autoplays.
- Undecided: whether music, the background art and the "NARUTO" title stay in the design. The owner did not mark them as fixed.

## Brand Commitments

- The six quotes stay word for word (currently in `app/page.tsx`). Do not add quotes or speaker attributions unless the owner supplies them.

## Evidence on Hand

- Six quotes in `app/page.tsx`.
- Fan art `public/naruto.webp` (2560×1285, carries the artist's DeviantArt watermark; licensing unverified).
- Favicon `public/naruto.png` (narutomaki swirl).
- Music `public/naruto.m4a` (licensing unverified).
- No other copy, art or data. Do not fabricate any.

## Product Principles

1. A visit should take seconds and still land: the quote is the point.
2. Calm over spectacle: motivation, not a fan-site sugar rush.
3. Worth returning to: something should feel fresh on repeat visits without new content.
4. Fast and light on a phone.

## Accessibility & Inclusion

Respect `prefers-reduced-motion`; keep text readable over any imagery; keyboard reachable.
