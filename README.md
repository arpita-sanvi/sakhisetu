# 🌸 SakhiSetu — Connect · Collaborate · Grow

**A multilingual marketplace concept connecting rural, Adivasi and local women artisans with customers across India.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-682431?style=for-the-badge)](https://arpita-sanvi.github.io/sakhisetu/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-24292f?style=for-the-badge&logo=github)](https://github.com/arpita-sanvi/sakhisetu)

**Team:** The Dreamers — Arpita Deshmukh & Sanvi Mulay

---

## Animated website preview

![Animated SakhiSetu website preview](assets/sakhisetu-website-preview.svg)

*The SVG preview includes gentle floating artwork, softly pulsing decorative accents and staggered entrance animations for the category and product cards. Motion automatically reduces when a visitor has enabled reduced-motion preferences. Open the [live demo](https://arpita-sanvi.github.io/sakhisetu/) to explore the interactive website.*

## The idea

Across India, talented women create beautiful handmade products—jewellery, pottery, bags, paintings and more. Many makers have limited access to customers beyond their villages or local communities. Language differences and limited digital reach can make it even harder to find buyers.

SakhiSetu aims to bridge this gap through a shared digital marketplace where makers can present their work and customers can discover crafts from different communities.

## Use case

Imagine a woman artisan in a village listing a handmade Warli painting. A customer in another state wants to discover traditional art but searches in their own language. SakhiSetu is designed to make product discovery more accessible across languages, helping buyers find relevant crafts without relying only on exact English keywords.

## What the website offers

- **Buyer and seller entry points:** visitors can explore the marketplace and open a buyer or seller preview account.
- **Product catalogue:** sample listings across jewellery, pottery, bags and paintings.
- **Product details:** view a product's description, maker label, category and sample price.
- **Wishlist:** save sample products in the current browser.
- **Artisan stories and mission:** highlight the people, skills and heritage behind handmade products.
- **Language selector:** choose from the languages currently listed in the interface.
- **Search interface:** browse the sample catalogue using the current keyword search.

## Multilingual AI search — planned integration

The project is designed around **BharatGen Param 2 Embedding** for multilingual semantic product discovery. The intended flow is:

1. Create text descriptions for product listings.
2. Generate embeddings for the product descriptions and a buyer's search query.
3. Compare the query embedding with product embeddings.
4. Return the most relevant listings, even when the buyer and product descriptions use different languages.

**Current implementation note:** the published GitHub Pages site is a front-end demonstration. In the current `index.html`, `SEMANTIC_SEARCH_API` is an empty configuration value, so the live page currently falls back to keyword search and displays a message that semantic search needs backend setup. Param 2 Embedding is the intended model integration; do not treat semantic search as live until a secure backend endpoint is configured and tested.

The founder sign-in also expects a server endpoint at `/api/auth/owner`, which is not provided by a static GitHub Pages deployment. Never put private API keys or founder credentials in browser-side JavaScript or commit them to this repository.

## Who it's for

- **Artisans and sellers:** rural, Adivasi and local women entrepreneurs, makers and self-help groups who want to showcase their work.
- **Buyers:** people across India who want to discover handmade products and learn about the makers behind them.

## Main product categories

| Category | Examples |
| --- | --- |
| Jewellery | Handmade ornaments and accessories |
| Pottery | Decorative and utility pottery |
| Bags | Handcrafted and woven bags |
| Paintings | Folk art and handmade paintings |

The live catalogue contains demonstration content. Product listings, maker identities, prices and availability should be verified before using the site for real orders.

## Technology

- **HTML, CSS and JavaScript** — single-page front end.
- **Browser localStorage** — saves preview wishlist and sample product data on the current device.
- **GitHub Pages** — static website hosting.
- **BharatGen Param 2 Embedding** — intended multilingual semantic-search model, pending secure backend integration.

## Run locally

No build tools are required for the current static preview.

```bash
git clone https://github.com/arpita-sanvi/sakhisetu.git
cd sakhisetu
```

Open `index.html` in a browser, or serve the folder with a local static server.

## Deployment

The project is published with GitHub Pages:

**Live website:** https://arpita-sanvi.github.io/sakhisetu/

To update the static site, commit your changes to the repository's publishing branch and check the GitHub Pages deployment status in repository settings.

## Evaluation checklist

Use real test runs to complete this section before presenting model-performance claims.

| Test query | Query language | Relevant product expected | Result observed | Match? |
| --- | --- | --- | --- | --- |
| Add a real test query | Hindi | Add expected category | Add observed result | Yes / No |
| Add a real test query | Marathi | Add expected category | Add observed result | Yes / No |
| Add a real test query | Tamil | Add expected category | Add observed result | Yes / No |

**Evaluation summary:** Add the number of successful matches and total queries after testing the connected semantic-search backend. Do not report untested accuracy.

## Project links

- **Live website:** https://arpita-sanvi.github.io/sakhisetu/
- **Source code:** https://github.com/arpita-sanvi/sakhisetu
- **SVG website preview:** [assets/sakhisetu-website-preview.svg](assets/sakhisetu-website-preview.svg)
- **Pitch deck:** [SakhiSetu pitch deck (PDF)](SakhiSetu%20pitch%20deck%20(2).pdf)

---

Made with purpose by **The Dreamers** — Arpita Deshmukh & Sanvi Mulay.

**SakhiSetu — Connect. Collaborate. Grow.**