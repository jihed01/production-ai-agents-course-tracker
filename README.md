# Production AI Agents Course Tracker

A lightweight personal dashboard for **Production AI Agents for Generative Media — DataTalks.Club**. It uses plain HTML, CSS and JavaScript; there are no build steps, package installs, paid services or cloud accounts required to track progress.

## Run locally

Open `index.html` in a modern browser. For local server behavior, from this folder run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. (If Python is not installed, opening `index.html` directly also works.)

## Using the tracker

- Use the sidebar to navigate the dashboard, four modules, homework and capstone.
- Expand an activity to set its status, personal duration estimate, completion date and notes.
- Homework has separate submission, status, GitHub link, results and notes fields.
- Capstone fields, proposal/review milestones and target dates are editable.
- Changes are saved to this browser's `localStorage`; they remain on this device and browser after closing the tab.
- Use **Export Progress** to download a JSON backup of all tracked fields. **Import Progress** validates a JSON backup and asks before replacing current progress. Before replacement, the current data is retained under a unique local backup key and downloaded as a second JSON backup. Invalid or incompatible files do not replace saved data.
- The export keeps the existing `{ exportedAt, data }` shape and adds a tracker format and schema version. Imports accept prior exports without these markers, as well as a raw progress object.

The tracker does not connect to Nebius, create GPU workloads, send course submissions, or transmit your notes. Do not enter credentials or API keys in personal notes.

## Course information and uncertainty

The official curriculum and repository were reviewed before building the tracker:

- [Course documentation](https://datatalksclub.github.io/docs/courses/production-ai-agents-generative-media/)
- [Curriculum](https://datatalksclub.github.io/docs/courses/production-ai-agents-generative-media/curriculum/)
- [Course GitHub repository](https://github.com/DataTalksClub/production-ai-agents-for-media-generation)
- [Course platform and deadlines](https://courses.datatalks.club/production-ai-agents-generative-media/)
- [Capstone requirements](https://datatalksclub.github.io/docs/courses/production-ai-agents-generative-media/project/)

The repository snapshot contains four modules and three homework specifications. Module 4 explicitly has no separate homework; its content is applied to the capstone. Homework details and the capstone rubric are summarized from the repository. Some Module 3–4 lesson pages are outlines rather than complete instructions, and lesson-by-lesson video mappings and activity durations are not consistently published. These are marked **To verify** in the app rather than filled with invented details.

The course platform shows homework deadlines in the viewer's timezone. Capstone documentation specifies submission and peer-review cutoffs at 23:59:59 UTC, which can display on the following local calendar day in some timezones. Confirm live dates and submission access on the official platform.

## Persistence

Tracker data is stored under the `media-factory-course-tracker-v1` key in browser `localStorage`. Activity status, duration, completion date and notes are stored in `activities`; homework submission/status, links, results and notes in `homework`; capstone notes in `capstone`; and milestone dates/completion in `milestones`. Unknown fields are retained when loading and saving so future content updates do not discard additional progress data.

Import safety backups are stored under unique `media-factory-course-tracker-v1-pre-import-*` keys and are not overwritten by later imports. Clearing browser site data, using another browser/device or opening a private session will not carry data over; keep an exported JSON backup in a safe location.
