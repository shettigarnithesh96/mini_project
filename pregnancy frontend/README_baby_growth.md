# Baby Growth Weeks — Setup

This file documents the generated baby growth dataset, icons, and how to import them into your React app.

Files added:
- `baby_growth_weeks.json` — JSON array of week entries (week 4 through 40) with exact medically provided values.
- `assets/week_images/week{N}.svg` — simple SVG placeholders for weeks 4–40.
- `src/components/WeeklyBabySizeCard.jsx` — presentational card component showing the week's image, size name, length and weight.
- `src/models/BabyGrowthWeek.ts` — TypeScript model for the baby growth week entries.

How to load the JSON and display a grid of cards in a React component:

```jsx
import babyData from '../baby_growth_weeks.json'
import WeeklyBabySizeCard from './components/WeeklyBabySizeCard'

export default function GrowthGrid(){
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16 }}>
      {babyData.map(w => (
        <WeeklyBabySizeCard key={w.weekNumber} week={w} />
      ))}
    </div>
  )
}
```

How to reference the SVG assets in React:
- Because the files are under `assets/week_images/` in the public path, use the `imagePath` field in the JSON (e.g. `/assets/week_images/week4.svg`) as the `src` property for `<img>`.

Notes:
- These SVGs are simple placeholders so they look consistent in the UI. Replace them with hand-drawn or optimized icons later.
- The JSON values strictly match the values you provided.
