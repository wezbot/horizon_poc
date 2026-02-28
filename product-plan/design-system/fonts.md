# Typography Configuration

## Google Fonts Import

Add to your HTML `<head>` or CSS:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

## Font Usage

- **Headings:** Space Grotesk (wght 600–700)
- **Body text:** Space Grotesk (wght 400–500)
- **Code/technical:** JetBrains Mono (wght 400–500)

## Tailwind Configuration

```js
// In your CSS (Tailwind v4) or tailwind.config.js (v3):
fontFamily: {
  sans: ['Space Grotesk', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace'],
}
```

## CSS Baseline

Add to your global CSS to apply Space Grotesk everywhere by default:

```css
body {
  font-family: 'Space Grotesk', sans-serif;
}

code, pre, .mono {
  font-family: 'JetBrains Mono', monospace;
}
```

## Font Scale

The components use these approximate sizes:

| Use | Size | Weight |
|-----|------|--------|
| Page title | 24px / 1.5rem | 700 |
| Section heading | 18px / 1.125rem | 600 |
| Body | 14px / 0.875rem | 400 |
| Label/caption | 12px / 0.75rem | 500–600 |
| Micro/badge | 10–11px | 500–600 |
| Mono data | 13–14px | 400–500 |
