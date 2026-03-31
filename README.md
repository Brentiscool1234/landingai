# Ad Creative Generator

A React-based tool that turns a structured CSV of product/audience data into ready-to-use ad copy variations, packaged as individual JSON files.

## Features

- **CSV upload** — drag-and-drop or file picker
- **Validation** — flags any row with missing required fields before generation; flagged rows are skipped with a clear report
- **Creative engine** — template-based copy generation producing a `headline`, `primary_text`, and `description` per variation
- **Per-variation JSON output** — each row produces its own `variation_N.json` inside an `ad-creatives/` folder
- **Zip download** — all files bundled as `ad-creatives.zip` with a `manifest.json` index
- **Copy to clipboard** — individual JSON cards can be copied inline

## CSV Format

| Column | Required | Description |
|---|---|---|
| `product_name` | ✓ | Name of the product or service |
| `audience_segment` | ✓ | Target audience description |
| `pain_point` | ✓ | The problem the audience faces |
| `desired_outcome` | ✓ | What the audience wants to achieve |

Column headers are **case-insensitive** and spaces are normalised to underscores automatically.

A sample CSV is available at `public/samples/sample-ads.csv`.

## Output Structure

```
ad-creatives.zip
└── ad-creatives/
    ├── manifest.json          # index of all variations
    ├── variation_1.json
    ├── variation_2.json
    └── ...
```

Each `variation_N.json`:

```json
{
  "variation_id": "variation_1",
  "source_row": 1,
  "inputs": {
    "product_name": "NovaSleep Pro",
    "audience_segment": "busy professionals",
    "pain_point": "not getting enough restful sleep",
    "desired_outcome": "wake up energized and focused every morning"
  },
  "creative": {
    "headline": "Wake up energized and focused every morning with NovaSleep Pro",
    "primary_text": "If you're a busy professional tired of not getting enough restful sleep...",
    "description": "NovaSleep Pro — your shortcut to wake up energized and focused every morning."
  },
  "generated_at": "2026-03-31T00:00:00.000Z"
}
```

## Development

```bash
npm install
npm run dev
```

```bash
npm run build   # production build
npm run preview # preview production build
```
