# Pricing Card Component

Reusable, accessible pricing card built from a broken original snippet.
Drop `pricing-card.html` into any project and call `createCard()` to render
as many plan cards as you need.

---

## Original prompt (verbatim)

```
<!DOCTYPE html>
<html>
<head>
  <style>
    .pricing {
      width: 300px;
      margin: auto;
      background-color: #fff;
      box-shdow: 0 0 10px #ccc;
      padding: 10px;
      text-align: left;
    }
    .title  { font-size: 22px; font-weight: bold; }
    .price  { font-size: 18px; color: green; }
    .features { list-style: none; padding-left: 0; }
    .features li { padding: 4px; border-bottom: 1px solid #eee; }
    .btn { background: blue; color: white; padding: 10px 20px; border: none; margin-top: 10px; }
    .btn:hover { background: darkblue; }
  </style>
</head>
<body>
  <div class="pricing">
    <h2 class="title">Basic Plan<h2>    <!-- broken closing tag -->
    <p class="price">$9.99 /month</p>
    <ul class="features">
      <li>1 GB Storage</li>
      <li>Basic Support</li>
      <li>All Core Features</li>
    </ul>
    <button class="btn">Start Trial</button>
  </div>
</body>
</html>
```

---

## Bugs identified and fixed

| # | Location | Bug | Fix applied |
|---|----------|-----|-------------|
| 1 | CSS `.pricing` | `box-shdow` — typo, property silently ignored | Corrected to `box-shadow` |
| 2 | CSS `.btn` | `display` not set; button shrinks to content, can't be full-width | Added `display: block; width: 100%` |
| 3 | CSS `.price` | `color: green` — bare keyword, no design intent | Replaced with brand blue `#185FA5` |
| 4 | CSS `.btn` | `background: blue` — bare keyword | Replaced with `#185FA5` / `#0C447C` on hover |
| 5 | HTML `<h2>` | Closing tag written as `<h2>` instead of `</h2>` — breaks DOM structure | Corrected to `</h2>` |
| 6 | HTML `.features li` | `border-bottom` on each item misaligns with icon/text layout | Removed border; replaced with flex row + consistent gap |
| 7 | Layout | No flex column on card — button floats mid-card when content varies | Card is now `display: flex; flex-direction: column` so button pins to bottom |
| 8 | Layout | No `lang` on `<html>`, no `charset` or `viewport` meta — fails a11y and mobile | Added `lang="en"`, `charset`, and `viewport` meta |

---

## Refactored API

The card is now a plain JS factory function — no framework required.

```js
createCard(config) → HTMLElement
```

### Parameters

| Parameter  | Type       | Default         | Description                              |
|------------|------------|-----------------|------------------------------------------|
| `title`    | `string`   | `'Plan'`        | Plan name shown as heading               |
| `price`    | `string`   | `'Free'`        | Price string, e.g. `'$9.99'`            |
| `period`   | `string`   | `''`            | Billing cadence, e.g. `'/month'`         |
| `priceNote`| `string`   | `''`            | Sub-price note, e.g. `'Billed annually'` |
| `desc`     | `string`   | `''`            | Short plan description                   |
| `features` | `array`    | `[]`            | `[{ label, included }]` — see below      |
| `ctaLabel` | `string`   | `'Get started'` | Button text                              |
| `ctaStyle` | `string`   | `'primary'`     | `'primary'` or `'secondary'`             |
| `badge`    | `string`   | `''`            | Optional badge, e.g. `'Most popular'`    |
| `featured` | `boolean`  | `false`         | Adds a blue border ring                  |
| `onCta`    | `function` | alert           | Button click handler                     |

### Feature list format

```js
features: [
  { label: '50 GB Storage' },              // included: true by default
  { label: 'Custom Domain', included: false } // shown with ✕ + muted style
]
```

---

## Usage example

```html
<!-- Mount point -->
<div id="my-card"></div>

<script src="pricing-card.html"></script>   <!-- or inline the <script> block -->
<script>
  document.getElementById('my-card').appendChild(createCard({
    title:    'Basic Plan',
    price:    '$9.99',
    period:   '/month',
    desc:     'Everything you need to get started.',
    features: [
      { label: '1 GB Storage' },
      { label: 'Basic Support' },
      { label: 'All Core Features' },
      { label: 'Custom Domain', included: false }
    ],
    ctaLabel: 'Start Trial',
    ctaStyle: 'secondary',
    onCta:    () => window.location.href = '/signup'
  }));
</script>
```

---

## File structure

```
pricing-card.html   ← standalone component + demo (open in any browser)
README.md           ← this file
```

---

## Browser support

Works in all modern browsers (Chrome, Firefox, Safari, Edge) with no build step,
no dependencies, and no framework required.
