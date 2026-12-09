# Development Notes
- City normalization failed because alias matching was case-sensitive.
- Experience parsing returned the last number instead of the minimum.
- Duplicate detection failed because company, title and city were case-sensitive.
- Fixed all three issues without modifying the original tests or function names.
- All three provided Python tests passed.
- Exported 164 cleaned fresher jobs from 325 original job posts.
- Implemented a mobile-first Next.js frontend with search and city filtering.
- Avoided a separate backend API and database to keep the solution lightweight.
- Hidden tests remain unverified; job listings and application URLs are fictional.