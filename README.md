# Versalo landing page

Fictional Shopify translation product landing page built as a static site (HTML/CSS/JS, zero dependencies).

## Live demo

https://sanetchek.github.io/versalo-landing/

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Checks covered

- Exact headline: `Sell in 30 languages by Friday`
- Three benefit blocks, Starter pricing at `$19/month`
- Signup form with inline name/email validation and no-reload success
- `window.dataLayer.push({ event: "generate_lead", plan: "starter" })` on valid submit
- SEO: title, meta description, Open Graph tags, canonical URL
