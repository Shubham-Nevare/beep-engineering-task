# Beep Jobs — Fresher Job Feed

A mobile-first job discovery platform built for the Beep Engineering Hiring Task. The application processes fictional job listings using Python and provides a responsive Next.js interface for discovering fresher-friendly opportunities.

## Features

- Cleaned and deduplicated fresher job listings
- Case-insensitive search by job title and company
- Dynamic city-based filtering
- Combined search and location filters
- Real-time results count
- Reset filters
- Incremental job loading
- Loading, error and empty states
- Mobile-first responsive design

## Tech Stack

- Next.js — App Router
- React.js
- JavaScript
- Tailwind CSS
- Lucide React
- Python
- Pytest
- JSON

## Python Bug Fixes

| Issue | Solution |
|---|---|
| Case-sensitive city aliases | Normalize input before alias lookup |
| Incorrect minimum experience | Extract and return the minimum numeric value |
| Duplicate job listings | Normalize company, title and city before comparison |

All three original tests pass without modifying the test cases.

## Dataset

- Original job posts: 325
- Cleaned fresher job posts: 164

The frontend consumes a JSON file generated directly from the corrected Python job feed.

## Project Structure

```text
job-feed-starter/
├── data/
│   └── jobs.json
├── jobfeed/
│   ├── __init__.py
│   └── feed.py
├── tests/
│   └── test_feed.py
├── frontend/
│   ├── public/
│   │   └── jobs.json
│   ├── src/
│   │   ├── app/
│   │   └── components/
│   └── package.json
├── export_feed.py
├── ISSUE.md
├── NOTES.md
└── README.md
```

## Getting Started

### 1. Install Python dependencies

```bash
python -m pip install pytest
```

### 2. Run Python tests

```bash
python -m pytest -q
```

### 3. Generate the cleaned job feed

```bash
python export_feed.py
```

### 4. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Production build

```bash
npm run build
```

## Architecture

Original JSON → Python Data Processing → Cleaned JSON → Next.js Frontend

The application uses static JSON and client-side filtering, eliminating the need for a separate backend server or database.

## Design System

The interface uses an ocean-inspired colour palette with deep navy, teal, mint and warm amber accents.

| Colour | Hex |
|---|---|
| Deep Navy | #123047 |
| Ocean Blue | #164F63 |
| Primary Teal | #0F766E |
| Deep Teal | #115E59 |
| Warm Accent | #F59E0B |
| Mint Highlight | #99F6E4 |
| Light Mint | #DFF5F1 |
| Page Background | #F4F7F6 |
| Card White | #FFFFFF |
| Muted Text | #667F8D |
| Soft Border | #DCE7E4 |

## Limitations

- The dataset contains fictional job listings.
- Application links may not lead to real vacancies.
- Data is generated statically rather than retrieved from a live API.
- Hidden test results are unavailable.

## AI Assistance

ChatGPT was used to analyse failing tests, assist with bug fixes, plan the frontend architecture, generate UI components and prepare documentation.

## Author

**Shubham Nevare**

- GitHub: https://github.com/Shubham-Nevare
- LinkedIn: https://www.linkedin.com/in/shubham-nevare-a607a0243

Built for the Beep Engineering Hiring Task.