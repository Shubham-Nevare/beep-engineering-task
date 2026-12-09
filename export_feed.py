import json
from pathlib import Path
from jobfeed.feed import load, fresher_feed

BASE_DIR = Path(__file__).resolve().parent

jobs = load(BASE_DIR / "data" / "jobs.json")
cleaned_jobs = fresher_feed(jobs)

output = BASE_DIR / "frontend" / "public" / "jobs.json"

output.parent.mkdir(parents=True, exist_ok=True)

with open(output, "w", encoding="utf-8") as file:
    json.dump(cleaned_jobs, file, indent=2, ensure_ascii=False)

print(f"Original jobs: {len(jobs)}")
print(f"Fresher jobs: {len(cleaned_jobs)}")
print("Job feed exported successfully!")