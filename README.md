# Filter UI Upgrade

A responsive HTML/CSS/JavaScript reconstruction of the **FILTER UI UPGRADE** shown in the uploaded 15.27-second video.

## What the video shows

### Basic Filter UI
- Search text field
- Category dropdown
- Status dropdown
- Date Range field
- Blue Search button

### Premium Filter UI
- Filter icon and “Filters” heading
- Active filter count badge (video initially shows “4 Active”)
- Clear All and Apply Filters actions
- Search field with clear (×) control
- Category and Status dropdowns
- Date Range dropdown with Today, Last 7 Days, Last 30 Days and Custom presets
- Active filter chips for Category, Status, Date and Priority
- HTML and CSS code preview panels

The visible CSS sample includes `.input-box, .dropdown-btn` styling, 60px height, 2px border, 14px radius, white background, flex alignment and hover border color. The implementation adapts sizing to the compact video layout while retaining the same visual treatment.

## Implemented interactions
- Basic Search submits and displays the chosen filter values.
- Premium search, category and status controls update active filter chips.
- Clear search button clears the search term.
- Clicking a chip removes that individual filter.
- Clear All resets all premium filters.
- Apply Filters displays a summary of active filters.
- Date range menu supports Today, Last 7 Days, Last 30 Days and Custom.
- Custom date range exposes From and To date inputs.
- Outside click and Escape close the date menu.
- Responsive desktop and mobile layout.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
filter-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video shows the filter controls and some HTML/CSS snippets, but the full source text is too small to read reliably. This project reconstructs the visible layout and implements working filter interactions; it is not a byte-for-byte copy of the creator's original source. The Search and Apply actions demonstrate local filter state only; no backend records or database are connected.
