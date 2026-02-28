# Tailwind Color Configuration

## Color Choices

- **Primary:** `orange` — Used for buttons, links, key accents
- **Secondary:** `violet` — Used for tags, highlights, secondary elements
- **Neutral:** `stone` — Used for backgrounds, text, borders

## Usage Examples

Primary button: `bg-orange-500 hover:bg-orange-600 text-white`
Secondary badge: `bg-violet-100 text-violet-800`
Neutral text: `text-stone-600 dark:text-stone-400`
Border: `border-stone-200 dark:border-stone-700`
Background: `bg-stone-50 dark:bg-stone-900`

## Exact Brand Colors

The design uses exact hex values for primary and secondary rather than Tailwind swatches:

- Primary (orange): `#FF6B2B` — slightly more vibrant than `orange-500` (`#f97316`)
- Secondary (purple): `#8B5CF6` — matches `violet-500` exactly

When using Tailwind classes for primary actions, `orange-500` is a reasonable approximation.
When using Tailwind classes for secondary elements, `violet-500` is an exact match.

## Semantic Color Mapping

| Purpose | Light Mode | Dark Mode |
|---------|-----------|-----------|
| Page background | `stone-100` | `stone-950` |
| Card/elevated surface | `white` | `stone-900` |
| Input/surface | `stone-100` | `stone-800` |
| Border | `stone-200` | `stone-700` |
| Primary text | `stone-900` | `stone-50` |
| Secondary text | `stone-500` | `stone-400` |
| Disabled text | `stone-400` | `stone-500` |
