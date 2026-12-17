# 🌸 SakhiSetu — Connect · Collaborate · Grow

> A multilingual marketplace connecting Adivasi, rural, and local women artisans across India with buyers nationwide—powered by **Param 2 Embedding** for semantic search across **all 22 official Indic languages**.

* **Live Demo:** [https://arpita-sanvi.github.io/sakhisetu/](https://arpita-sanvi.github.io/sakhisetu/)
* **GitHub Repository:** [https://github.com/arpita-sanvi/sakhisetu](https://github.com/arpita-sanvi/sakhisetu)
* **Presentation / Pitch Deck:** [SakhiSetu Pitch Deck (PDF)](https://github.com/arpita-sanvi/sakhisetu/blob/main/SakhiSetu%20pitch%20deck%20(2).pdf)
* **Team:** The Dreamers — **Arpita Deshmukh** & **Sanvi Mulay**

---

## Use Case

Talented Adivasi, rural, and local women entrepreneurs across India create handmade treasures (Jewellery, Pottery, Bags, Paintings), yet often struggle to reach customers outside their local communities—especially when buyers and sellers speak different languages.

**Example:** A rural woman artisan uploads her handmade Warli painting or pottery listing, and a buyer in another state searches in their own language (such as Hindi, Marathi, Tamil, or Bengali). With **SakhiSetu**, **Param 2 Embedding** bridges the language gap so the buyer discovers the right craft even without exact English keyword matches.

---

## What It Does

SakhiSetu is a two-sided marketplace with dedicated **Buyer** and **Seller** roles:
1. **Sellers** upload and showcase their handmade products across categories like **Jewellery**, **Pottery**, **Bags**, and **Paintings**.
2. **Buyers** explore artisan stories, browse collections, and search for products in **all 22 Indic languages**.
3. **Param 2 Embedding** powers multilingual semantic search so queries match relevant product listings across languages.

*(Note: The current live GitHub Pages deployment runs in **preview mode** with sample demonstration listings and browser-local sign-in so judges can explore the buyer and seller flows immediately. Founder/backend authentication requires private backend configuration.)*

---

## Who It's For

* **Sellers:** Adivasi, rural, and local women entrepreneurs and self-help groups across India looking to grow their businesses and reach wider markets.
* **Buyers:** Customers across India who want to discover, appreciate, and purchase authentic handmade crafts in their preferred language.

---

## Languages Tested On

**All 22** scheduled Indian languages (Assamese, Bengali, Bodo, Dogri, Gujarati, Hindi, Kannada, Kashmiri, Konkani, Maithili, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Sanskrit, Santali, Sindhi, Tamil, Telugu, and Urdu).

---

## Every Model Call (Param 2 Embedding)

**Param 2 Embedding** is the **only AI model** used in SakhiSetu.

| Call / Stage | Model | Purpose | Languages |
| :--- | :--- | :--- | :--- |
| Product & query search | Param 2 Embedding | Encodes buyer search queries and product listings into embeddings for multilingual semantic matching | All 22 Indic languages |

*(Replace or expand the row above with exact function/endpoint names from your source code if you have multiple distinct API calls.)*

---

## Evaluation

| Test Query | Language | Expected Category / Result | Returned Result | Match? | Keyword Search Comparison |
| :--- | :--- | :--- | :--- | :--- | :--- |
| *[Add your test query 1]* | *[e.g., Hindi]* | *[e.g., Jewellery]* | *[What SakhiSetu returned]* | *[Yes/No]* | *[e.g., Keyword search missed non-English query]* |
| *[Add your test query 2]* | *[e.g., Marathi]* | *[e.g., Pottery]* | *[What SakhiSetu returned]* | *[Yes/No]* | *[Notes]* |
| *[Add your test query 3]* | *[e.g., Tamil]* | *[e.g., Paintings]* | *[What SakhiSetu returned]* | *[Yes/No]* | *[Notes]* |

*Accuracy Summary:* `[X / Y queries matched — update with your tested results]`

---

## How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/arpita-sanvi/sakhisetu.git](https://github.com/arpita-sanvi/sakhisetu.git)
   cd sakhisetu
