const REPO = 'https://github.com/DataTalksClub/production-ai-agents-for-media-generation';
const DOCS = 'https://datatalksclub.github.io/docs/courses/production-ai-agents-generative-media/';
const PLATFORM = 'https://courses.datatalks.club/production-ai-agents-generative-media/';
const PLAYLIST = 'https://www.youtube.com/playlist?list=PLC73BZc0zZKM';
const STORAGE_KEY = 'media-factory-course-tracker-v1';
const MODULES = [
  {
    id: 'module-1', number: '01', short: 'Make it work', title: 'Consistent Media Generation on Serverless GPUs',
    path: '01-consistent-media-generation-on-serverless-gpus',
    dates: '16–29 Nov 2026 · two weeks',
    description: 'Run image, video and audio models on serverless GPUs, compare serving with batch inference, and measure startup, load and generation cost.',
    overview: 'Learn the media model landscape, create a first asset, understand containers and serving versus batch, and measure cost per asset. Course materials warn that GPU workloads can cost money; this tracker itself does not connect to any provider.',
    docs: [
      ['01 · Landscape: Modalities and Model Families', '01-landscape.md', 'Compare media modalities and model families, including size, VRAM, latency, quality and licence.'],
      ['01b · What “Consistent” Means', '01-consistency.md', 'Explore repeatability, seeds and maintaining a recognizable subject across scenes.'],
      ['02 · First Media Generation in a Few Minutes', '02-first-generation.md', 'Deploy an image model through an Endpoint or use the optional GPU DevLab path; save the image and run notes.'],
      ['03 · Containers for Generative AI', '03-containers.md', 'Review the container workflow and what should stay outside the image, such as weights, secrets and outputs.'],
      ['04 · Serving vs Batch Inference', '04-serving-vs-batch.md', 'Compare a serving Endpoint with a batch Job and choose an execution pattern.'],
      ['05 · Measuring Startup, Load and Generation Costs', '05-measuring-costs.md', 'Separate fixed startup/load cost from marginal generation cost per asset.']
    ],
    code: 'Inspect the Module 1 notebooks and scripts: first-generation notebooks, image client, batch inference and cost notebook. The repository README lists these assets; check the current folder because materials can change.',
    labs: [
      ['Make a first media asset', '02-first-generation.md', 'Follow the first-generation notebook, save an image, and record the run metrics. The official guide offers a laptop-to-Endpoint path and an optional GPU DevLab path.'],
      ['Test consistency across settings', '01-consistency.md', 'Compare repeated generations, a changed seed and a changed scene; record which visual traits remain.'],
      ['Compare serving and batch', '04-serving-vs-batch.md', 'Run the same generation pattern as serving and batch inference, then note which use case fits each.'],
      ['Measure run and per-asset costs', '05-measuring-costs.md', 'Record startup, readiness, model load and generation measurements; calculate projected cost per asset.']
    ]
  },
  {
    id: 'module-2', number: '02', short: 'Make it intelligent', title: 'Multi-Agent Media Workflows',
    path: '02-multi-agent-media-workflows',
    dates: '30 Nov–6 Dec 2026',
    description: 'Give an agent GPU workloads as typed tools, then build a planner, generator and reviewer loop that can recover from long-running work.',
    overview: 'The agent runs on CPU and calls GPU workloads as tools. The module progresses from the agent loop and structured tools to long-running work, resume, and a judge loop. Lesson scripts include an offline --fake mode.',
    docs: [
      ['2.1 · The Agent Loop: Deep Dive', '01-agent-loop.md', 'Trace model requests, tool calls and results through an agent loop.'],
      ['2.2 · Tools and Structured Outputs', '02-tools.md', 'Review typed inputs and outputs, validation, retries, timeouts and idempotency.'],
      ['2.3 · GPU Workloads as Agentic Tools', '03-gpu-tools.md', 'Wrap a GPU workload as a tool and compare a direct call with an MCP tool.'],
      ['2.4 · Long-running Tools: Submit, Poll, Resume', '04-long-running-tools.md', 'Track a submitted video job with a durable ticket so the workflow can resume.'],
      ['2.5 · Planner, Generator, Reviewer: the Judge Loop', '05-judge-loop.md', 'Build a rubric-driven loop with attempt caps, runtime gates and metrics.']
    ],
    code: 'Inspect the Module 2 notebooks and scripts: agent-loop, tools, GPU-tools and judge notebooks; MCP server, video tool, review loop, tracing and trace checker.',
    labs: [
      ['Step through the agent loop and typed tools', '01-agent-loop.md', 'Use the notebook to inspect agent messages, tool calls and structured outputs; lesson scripts can run in offline fake mode.'],
      ['Call a GPU model as an agent tool', '03-gpu-tools.md', 'Exercise the image tool directly and/or over MCP, as described in the module.'],
      ['Break and resume a long-running tool', '04-long-running-tools.md', 'Use the documented offline kill/resume cases and verify one video request is reused rather than submitted twice.'],
      ['Test the planner, generator and reviewer loop', '05-judge-loop.md', 'Try the documented fixtures and inspect the trace, verdicts and attempt limits.']
    ]
  },
  {
    id: 'module-3', number: '03', short: 'Make it scale', title: 'Batch Media Generation at Scale',
    path: '03-batch-media-generation-at-scale',
    dates: '7–13 Dec 2026',
    description: 'Fan out batches across serverless Jobs, survive spot interruptions, optimize cost per accepted output and enforce run limits.',
    overview: 'The current module guide covers Jobs, interruption recovery, cost optimization and run limits. Its lesson pages are outlines in the inspected repository snapshot; detailed procedures and runnable code may be incomplete.',
    docs: [
      ['3.1 · Batch Generation with Serverless Jobs', '01-batch-jobs.md', 'Submit a Job, check status, collect results and split a small batch across parallel Jobs.'],
      ['3.2 · Spot GPUs and Surviving Interruptions', '02-spot-and-interruption.md', 'Study spot workloads and recovery without redoing completed records.'],
      ['3.3 · Reducing Media Generation Costs', '03-optimizing-cost.md', 'Compare batching strategies and cost per usable output.'],
      ['3.4 · Keeping Batch Runs Within Limits', '04-run-limits.md', 'Set spending, timeout and acceptance-rate controls for a batch.']
    ],
    code: 'Inspect the Module 3 lesson folder and the shared mediafactory examples. The module guide says lesson code is being filled in; runnable lesson code availability is To verify.',
    labs: [
      ['Practice a small batch across parallel Jobs', '01-batch-jobs.md', 'The lesson says to finish with a summary.json that lists each record as completed or failed and identifies its Job.'],
      ['Simulate an interruption and resume', '02-spot-and-interruption.md', 'Inspect the recovery exercise and confirm that finished records are not regenerated; exact runnable steps are To verify.'],
      ['Compare batch cost configurations', '03-optimizing-cost.md', 'Compare documented records-per-Job/model-load strategies and identify cost per accepted output; exact code is To verify.'],
      ['Test budget, timeout and quality limits', '04-run-limits.md', 'Verify the run stops when a configured limit is exceeded; detailed exercise instructions are To verify.']
    ]
  },
  {
    id: 'module-4', number: '04', short: 'Make it production-ready', title: 'Evaluation, Observability and Production',
    path: '04-evaluation-observability-production',
    dates: '14–20 Dec 2026',
    description: 'Build quality baselines, trace the cost and latency of runs, define an SLO and make a production readiness decision.',
    overview: 'The module guide names four lessons and says there is no separate Module 4 homework: apply this material in the capstone. Some lesson files in the inspected snapshot are outlines; details are To verify.',
    docs: [
      ['4.1 · Evaluating Media Quality', '01-evaluating-media-quality.md', 'Build a golden set with human labels, compare judge verdicts with labels and establish a quality baseline.'],
      ['4.2 · Fine-Tuning for Consistent Style (Optional)', '02-fine-tune-style.md', 'Optional style tuning; retain it only if the regression gate passes. The guide warns this is the most expensive lesson.'],
      ['4.3 · Tracing Runs with MLflow', '03-tracing-mlflow.md', 'Trace a run and calculate success rate, p95 time per asset and cost per accepted asset.'],
      ['4.4 · Production Readiness and Go/No-Go', '04-production-readiness.md', 'Set SLO targets and review recovery, safety, permissions, licences, AI-content marking and readiness.']
    ],
    code: 'Inspect the Module 4 lesson folder and the Module 2 trace checker / Module 3 run outputs it builds on. The Module 4 README describes generated reports; runnable code availability is To verify.',
    labs: [
      ['Label a golden set and check judge agreement', '01-evaluating-media-quality.md', 'Prepare human labels, compare them with judge verdicts and record the quality baseline.'],
      ['Review the optional regression gate', '02-fine-tune-style.md', 'If choosing the optional lesson, check style, prompt adherence and cost against the gate; it may require GPU compute.'],
      ['Trace a 10-record run', '03-tracing-mlflow.md', 'Review per-record cost and latency traces and calculate the stated run metrics.'],
      ['Set an SLO and make a go/no-go decision', '04-production-readiness.md', 'Complete the readiness checklist and write down the capstone go/no-go decision.']
    ]
  }
];

const ASSIGNMENTS = [
  {
    id: 'homework-1', moduleId: 'module-1', number: '01', title: 'GPU Media Worker', short: 'Generate and measure 10 media assets',
    due: '2026-11-30T23:59:00+01:00', dueLabel: '30 Nov 2026 · 23:59 (platform timezone)',
    objective: 'Generate 10 media assets in one run with an open model, measure the run and compare self-hosting cost with a per-call API.',
    requirements: [
      'Choose a creative idea, one open model and a modality; run on an Endpoint, DevLab or Job.',
      'Generate 10 assets in one run: one startup/model load, ten generations.',
      'Record startup, model load and each asset time; separate fixed run cost from per-asset cost.',
      'Use the GPU price for the run and project cost per asset at N = 1,000.',
      'Compare the same model (or closest equivalent) against a per-call API price and calculate self-host breakeven volume.',
      'Submit the median generation time per asset and your projected cost per asset.'
    ],
    deliverables: [
      'Your generated assets and a code/notebook link.',
      'Model, modality, execution method and GPU used.',
      'Creative idea and brief explanation.',
      'Median generation time; projected cost per asset at 1,000 assets.',
      'Per-call API price comparison and self-host breakeven calculation.',
      'A learning-in-public post link; do not share credentials.'
    ],
    evaluation: 'The official homework page says questions are about your own run and any honest answer counts. Peer-review criteria beyond that: To verify.',
    source: 'cohorts/2026/homework/01-consistent-media-generation-on-serverless-gpus/homework.md',
    submission: 'https://courses.datatalks.club/production-ai-agents-generative-media/homework/module1'
  },
  {
    id: 'homework-2', moduleId: 'module-2', number: '02', title: 'Media Agent', short: 'Build a traced coffee-ad media agent',
    due: '2026-12-07T23:59:00+01:00', dueLabel: '7 Dec 2026 · 23:59 (platform timezone)',
    objective: 'Build an agent that plans a short video ad, generates and judges a keyframe, retries on a failed fixture, and creates a video from a passing keyframe.',
    requirements: [
      'Use one PydanticAI agent, a vision-capable judge, Sana (or the named alternatives) for the keyframe and Wan2.2-I2V-A14B for video.',
      'Implement PASS / RETRY / WEAK verdicts; retry the fixture keyframe to PASS within an attempt cap.',
      'Run video as a long-running tool with a ticket; submit, poll, save the ID, resume and store the result.',
      'Write events.jsonl for each model request, tool call and check with event_id, kind, name, call_id, workload/workload_id, attempt, verdict, t_gen_s and cost_usd; judge events also include rubric version, judge model and reasons.',
      'Limit the whole homework to at most two video generations. Cache identical GPU tool calls.',
      'Calculate marginal cost per video by step and rejected-generation share; watch the final video and note if it matches the brief.'
    ],
    deliverables: [
      'Code, brief.yaml, fixture_keyframe.png, events.jsonl and final video in a public repository.',
      'Trace evidence showing fixture recovery and a cost breakdown.',
      'Answers about architecture choice, model/tool route, verdict, attempts, steps, cost and rejected share.',
      'A learning-in-public post link; do not share credentials.'
    ],
    evaluation: 'The course page shows a submission form but the public homework instructions describe questions, not a scored rubric. Formal evaluation criteria: To verify.',
    source: 'cohorts/2026/homework/02-multi-agent-media-workflows/homework.md',
    submission: 'https://courses.datatalks.club/production-ai-agents-generative-media/homework/module2'
  },
  {
    id: 'homework-3', moduleId: 'module-3', number: '03', title: 'Factory Scale Challenge', short: 'Run 200 records across 10 parallel spot Jobs',
    due: '2026-12-14T23:59:00+01:00', dueLabel: '14 Dec 2026 · 23:59 (platform timezone)',
    objective: 'Scale the Personalized Media Factory to 200 records, survive a killed Job and resume, then report run and accepted-asset costs.',
    requirements: [
      'Use all 200 records in kids.csv; generate card text, images and voice for each, plus video for a fixed-seed 10-record sample.',
      'Use Sana, Kokoro-82M and Wan2.2-I2V-A14B; run 10 parallel spot Jobs with a timeout on each.',
      'Set a spending budget and minimum acceptance rate; apply your Module 3.3 configuration.',
      'Predict wall time and cost, cancel a Job around 50%, then resume with the same run_id.',
      'Report spot savings, accepted-asset cost, p50/p95 image times, judge pass rate and whether completed items were regenerated.'
    ],
    deliverables: [
      'summary.json submitted on the platform.',
      'Run results for total cost, cost per accepted asset, spot savings and actual vs predicted wall time.',
      'summary.json: records, Jobs, completed/dead-lettered counts, total cost, accepted-asset cost, spot savings, p50/p95 time, judge pass rate and resume proof.',
      'Interruption/resume evidence and a count of previously completed items regenerated.',
      'Configuration that produced the lowest cost per accepted asset.',
      'A learning-in-public post link; do not share credentials.'
    ],
    evaluation: 'The public assignment defines the requested measurements and summary.json, but does not publish a point-by-point scoring rubric. Formal scoring: To verify.',
    source: 'cohorts/2026/homework/03-batch-media-generation-at-scale/homework.md',
    submission: 'https://courses.datatalks.club/production-ai-agents-generative-media/homework/module3'
  }
];

const MILESTONES = [
  { id: 'proposal', title: 'Capstone proposal', date: '2026-11-29', due: '2026-11-29T23:59:59+01:00', detail: 'Target: end of Module 1 (29 Nov). Draft a one-page problem, records, two GPU media models and initial budget estimate; exact submission deadline/time is To verify.' },
  { id: 'attempt-1', title: 'Capstone submission · attempt 1', date: '2027-01-15', due: '2027-01-15T23:59:59Z', detail: 'Submit the capstone project. Official capstone documentation specifies 23:59:59 UTC.' },
  { id: 'peer-review-1', title: 'Peer review · attempt 1', date: '2027-01-22', due: '2027-01-22T23:59:59Z', detail: 'Complete peer reviews. Official capstone documentation specifies 23:59:59 UTC.' },
  { id: 'attempt-2', title: 'Capstone submission · attempt 2', date: '2027-01-29', due: '2027-01-29T23:59:59Z', detail: 'Second submission opportunity. Official capstone documentation specifies 23:59:59 UTC.' },
  { id: 'peer-review-2', title: 'Final peer review · attempt 2', date: '2027-02-05', due: '2027-02-05T23:59:59Z', detail: 'Complete final peer reviews. Official capstone documentation specifies 23:59:59 UTC.' }
];

const CAPSTONE_FIELDS = [
  ['idea', 'Project idea', 'One-line idea and intended media output'],
  ['businessProblem', 'Business problem', 'Who is the user, and what problem does this solve?'],
  ['architecture', 'Architecture', 'Record input → agent → GPU tools → checks → storage'],
  ['gpuModels', 'GPU models', 'Model IDs, modality, GPU/preset and licence links'],
  ['agentTools', 'Agent tools', 'List at least two tools and what each does'],
  ['asyncWorkload', 'Async workload', 'Job IDs/tickets, persisted state, polling and resume'],
  ['objectStorage', 'Object storage', 'Where generated assets and run records are stored'],
  ['evaluationSuite', 'Evaluation suite', 'Golden set, human labels, judge comparison, regression gate'],
  ['observability', 'Observability & tracing', 'Per-record trace, metrics, logs and dashboard plan'],
  ['slo', 'SLO', 'Success rate, p95 time and cost per accepted asset targets'],
  ['costReport', 'Cost report', 'Budget, predicted/actual run cost and cost per accepted asset'],
  ['interruptionRecovery', 'Interruption recovery', 'Proof a killed run resumes without repeating completed work'],
  ['finalGithub', 'Final GitHub repository', 'Public repository URL'],
  ['finalSubmission', 'Final submission', 'Submission link / notes']
];

const RUBRIC = [
  ['System', 'Working end-to-end Nebius Serverless AI batch: 100 image/audio records or 10 video records.'],
  ['Agent', 'At least two tools orchestrate long-running GPU jobs with IDs and persisted state.'],
  ['Media', 'At least two GPU media models; generated assets stored in object storage.'],
  ['Cost', 'Cost report explains cost per asset or request.'],
  ['Reliability', 'A killed run resumes without redoing finished work.'],
  ['Observability', 'Per-request trace plus metrics, logs and a dashboard.'],
  ['Reproducibility', 'Public MIT code, pinned versions and inputs; OpenAI- and S3-compatible.'],
  ['Presentation', 'Public write-up explains what was built, how to run it and results.']
];

function lessonLink(module, file) {
  return `${REPO}/blob/main/${module.path}/${file}`;
}

function makeActivities(module) {
  const activities = [];
  module.docs.forEach((lesson, index) => activities.push({
    id: `${module.id}-doc-${index + 1}`, type: 'Documentation', group: 'Read documentation',
    title: lesson[0], description: lesson[2], url: lessonLink(module, lesson[1]), duration: 'To verify'
  }));
  activities.push({
    id: `${module.id}-videos`, type: 'Video', group: 'Watch videos',
    title: `Module ${module.number} lesson recordings`, description: 'Check the official playlist for recordings. The module README says lesson video links are coming soon; a lesson-by-lesson mapping and viewing time are To verify.',
    url: PLAYLIST, duration: 'To verify'
  });
  activities.push({
    id: `${module.id}-code`, type: 'GitHub resource', group: 'Inspect code & notebooks',
    title: `Inspect Module ${module.number} code and notebooks`, description: module.code,
    url: `${REPO}/tree/main/${module.path}`, duration: 'To verify'
  });
  module.labs.forEach((lab, index) => activities.push({
    id: `${module.id}-lab-${index + 1}`, type: 'Practical lab', group: 'Run practical labs',
    title: lab[0], description: lab[2], url: lessonLink(module, lab[1]), duration: 'To verify'
  }));
  const assignment = ASSIGNMENTS.find(item => item.moduleId === module.id);
  if (assignment) {
    activities.push({
      id: assignment.id, type: 'Homework', group: 'Complete homework',
      title: `Homework ${assignment.number} · ${assignment.title}`, description: assignment.objective,
      url: assignment.submission, duration: 'To verify'
    });
    activities.push({
      id: `${assignment.id}-validate`, type: 'Validation', group: 'Validate deliverables',
      title: `Validate Homework ${assignment.number} deliverables`, description: assignment.deliverables.join(' '),
      url: lessonLink(module, 'README.md'), duration: 'To verify'
    });
  } else {
    activities.push({
      id: `${module.id}-capstone-apply`, type: 'Capstone milestone', group: 'Apply to capstone',
      title: 'Apply Module 4 in the capstone', description: 'There is no Module 4 homework. Apply the golden set and quality baseline, run SLO check, readiness checklist and go/no-go decision in your capstone.',
      url: `${REPO}/tree/main/projects`, duration: 'To verify'
    });
    activities.push({
      id: `${module.id}-validate`, type: 'Validation', group: 'Validate deliverables',
      title: 'Validate production readiness evidence', description: 'Confirm the capstone brief includes evaluation results, SLO pass/fail, readiness notes and a written go/no-go decision. This is a capstone checkpoint, not a separate homework submission.',
      url: lessonLink(module, '04-production-readiness.md'), duration: 'To verify'
    });
  }
  return activities;
}

const ACTIVITIES = Object.fromEntries(MODULES.map(module => [module.id, makeActivities(module)]));
const initialState = () => ({ activities: {}, homework: {}, capstone: {}, milestones: {} });
let state = initialState();
let storageError = '';
let loadError = false;
let rawStorageValue = null;

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validateProgressData(value) {
  if (!isRecord(value)) throw new Error('The backup must contain a JSON object.');
  const hasData = Object.prototype.hasOwnProperty.call(value, 'data');
  const hasProgressCollection = ['activities', 'homework', 'capstone', 'milestones']
    .some(key => Object.prototype.hasOwnProperty.call(value, key));
  const isExport = hasData && (
    !hasProgressCollection ||
    Object.prototype.hasOwnProperty.call(value, 'exportedAt') ||
    Object.prototype.hasOwnProperty.call(value, 'format') ||
    Object.prototype.hasOwnProperty.call(value, 'schemaVersion')
  );
  if (isExport && value.format && value.format !== 'media-factory-course-tracker') {
    throw new Error('This backup belongs to an unsupported tracker.');
  }
  if (isExport && value.schemaVersion != null && (!Number.isInteger(value.schemaVersion) || value.schemaVersion > 1 || value.schemaVersion < 1)) {
    throw new Error(`Unsupported backup schema version: ${value.schemaVersion}.`);
  }
  const data = isExport ? value.data : value;
  if (!isRecord(data)) throw new Error('The backup does not contain a valid progress object.');
  ['activities', 'homework', 'capstone', 'milestones'].forEach(key => {
    if (Object.prototype.hasOwnProperty.call(data, key) && !isRecord(data[key])) {
      throw new Error(`The "${key}" collection must be a JSON object.`);
    }
  });
  ['activities', 'homework', 'milestones'].forEach(key => {
    Object.entries(data[key] || {}).forEach(([id, record]) => {
      if (!isRecord(record)) throw new Error(`The "${key}" entry "${id}" is not compatible.`);
    });
  });
  return {
    ...data,
    activities: data.activities || {},
    homework: data.homework || {},
    capstone: data.capstone || {},
    milestones: data.milestones || {}
  };
}

try {
  rawStorageValue = localStorage.getItem(STORAGE_KEY);
  if (rawStorageValue) state = validateProgressData(JSON.parse(rawStorageValue));
} catch (error) {
  loadError = true;
  storageError = `Could not read saved tracker data: ${error.message} Your existing browser storage was left untouched and new edits will not overwrite it. Use the clear action only if you intend to remove the saved data.`;
}

function escapeHTML(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function saveState() {
  if (loadError) {
    showStorageWarning();
    return false;
  }
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
    rawStorageValue = serialized;
    const status = document.getElementById('save-status');
    status.textContent = 'Progress saved on this device.';
    document.getElementById('storage-warning').hidden = true;
    storageError = '';
    return true;
  } catch (error) {
    storageError = `Could not save your changes in this browser: ${error.message}. Your latest changes are still visible but may not persist. Export your data to keep a copy.`;
    showStorageWarning();
    return false;
  }
}

function showStorageWarning() {
  const warning = document.getElementById('storage-warning');
  warning.textContent = storageError;
  warning.hidden = !storageError;
}

function downloadJson(value, filename) {
  const file = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function progressExport(data, extra) {
  return {
    format: 'media-factory-course-tracker',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    ...extra,
    data
  };
}

function activityValue(id) {
  return state.activities[id] || {};
}

function activityStatus(id) {
  if (id.startsWith('homework-') && !id.endsWith('-validate')) {
    return state.homework[id]?.status || activityValue(id).status || 'Not started';
  }
  return activityValue(id).status || 'Not started';
}

function activityCount(moduleId) {
  return ACTIVITIES[moduleId].length;
}

function completedActivityCount(moduleId) {
  return ACTIVITIES[moduleId].filter(item => activityStatus(item.id) === 'Completed').length;
}

function courseProgress() {
  const all = Object.values(ACTIVITIES).flat();
  const done = all.filter(item => activityStatus(item.id) === 'Completed').length;
  const milestoneDone = MILESTONES.filter(item => state.milestones[item.id]?.done).length;
  const total = all.length + MILESTONES.length;
  return { done: done + milestoneDone, total, percent: total ? Math.round((done + milestoneDone) * 100 / total) : 0 };
}

function formatDate(value, options) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return 'To verify';
  return new Intl.DateTimeFormat(undefined, options || { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

function localDateToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function shortDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '<span>--</span>';
  return `<span>${escapeHTML(new Intl.DateTimeFormat(undefined, { month: 'short' }).format(date))}</span><strong>${date.getDate()}</strong>`;
}

function relativeDeadline(due) {
  const diff = new Date(due).getTime() - Date.now();
  if (diff < 0) return 'Overdue';
  const days = Math.ceil(diff / 86400000);
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `In ${days} days`;
}

function deadlineItems() {
  const assignments = ASSIGNMENTS.map(item => ({
    id: item.id, title: `Homework ${item.number} · ${item.title}`, due: item.due, kind: 'Homework',
    href: '#homework', done: (state.homework[item.id]?.status || activityStatus(item.id)) === 'Completed'
  }));
  const milestones = MILESTONES.map(item => ({
    id: item.id, title: item.title, due: item.due, kind: 'Capstone',
    href: '#capstone', done: Boolean(state.milestones[item.id]?.done)
  }));
  return [...assignments, ...milestones].sort((a, b) => new Date(a.due) - new Date(b.due));
}

function deadlineClass(item) {
  if (item.done) return 'completed';
  return new Date(item.due).getTime() < Date.now() ? 'overdue' : '';
}

function displayDeadline(item) {
  if (item.done) return 'Completed';
  const relative = relativeDeadline(item.due);
  return relative;
}

function statusTag(status) {
  const css = status === 'Completed' ? 'green' : status === 'In progress' ? 'amber' : '';
  return `<span class="tag ${css}">${escapeHTML(status)}</span>`;
}

function moduleHref(moduleId) {
  return `#${moduleId}`;
}

function renderDashboard() {
  const progress = courseProgress();
  const upcoming = deadlineItems().filter(item => !item.done && new Date(item.due).getTime() >= Date.now()).slice(0, 4);
  const overdue = deadlineItems().filter(item => !item.done && new Date(item.due).getTime() < Date.now());
  const remaining = Object.values(ACTIVITIES).flat().filter(item => activityStatus(item.id) !== 'Completed').length +
    MILESTONES.filter(item => !state.milestones[item.id]?.done).length;
  const completedAssignments = ASSIGNMENTS.filter(item => (state.homework[item.id]?.status || activityStatus(item.id)) === 'Completed');
  const next = deadlineItems().find(item => !item.done && new Date(item.due).getTime() >= Date.now());
  return `
    <div class="page-wrap">
      <section class="hero-panel">
        <div class="hero-copy">
          <div class="eyebrow">PERSONAL LEARNING DASHBOARD</div>
          <h1>Production AI Agents<br>for Generative Media</h1>
          <p class="page-intro">Build, scale and monitor agents that run image, video and audio models on serverless GPUs. Keep your learning, deliverables and project milestones in one place.</p>
          <div class="source-links">
            <a class="source-pill" href="${DOCS}" target="_blank" rel="noreferrer">Course docs ↗</a>
            <a class="source-pill" href="${DOCS}curriculum/" target="_blank" rel="noreferrer">Curriculum ↗</a>
            <a class="source-pill" href="${REPO}" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a class="source-pill" href="${PLATFORM}" target="_blank" rel="noreferrer">Course platform ↗</a>
          </div>
        </div>
        <div class="hero-progress">
          <div class="hero-progress-label">Overall course progress</div>
          <div class="hero-progress-value">${progress.percent}<small>%</small></div>
          <div class="progress-track"><span style="width:${progress.percent}%"></span></div>
          <div class="hero-progress-note">${progress.done} of ${progress.total} tracked activities and milestones</div>
        </div>
      </section>

      <section class="metrics-grid" aria-label="Course summary">
        <article class="metric-card">
          <div class="metric-heading">Next deadline <span class="metric-icon">◷</span></div>
          <div class="metric-value">${next ? escapeHTML(formatDate(next.due, { day: 'numeric', month: 'short' })) : '—'}</div>
          <div class="metric-caption">${next ? escapeHTML(next.title) : 'No upcoming deadline'}</div>
        </article>
        <article class="metric-card ${overdue.length ? 'danger' : ''}">
          <div class="metric-heading">Overdue tasks <span class="metric-icon">!</span></div>
          <div class="metric-value">${overdue.length}</div>
          <div class="metric-caption">${overdue.length ? 'Review missed dates on the platform' : 'You are up to date'}</div>
        </article>
        <article class="metric-card">
          <div class="metric-heading">Completed homework <span class="metric-icon">✓</span></div>
          <div class="metric-value">${completedAssignments.length}<small style="font:500 13px 'Segoe UI',sans-serif;color:#879189"> / 3</small></div>
          <div class="metric-caption">Three assignments; Module 4 has no homework</div>
        </article>
        <article class="metric-card warning">
          <div class="metric-heading">Remaining activities <span class="metric-icon">↗</span></div>
          <div class="metric-value">${remaining}</div>
          <div class="metric-caption">Uncompleted course activities and milestones</div>
        </article>
      </section>

      <section class="two-column">
        <article class="panel">
          <div class="panel-head"><div><h2>Module progress</h2><p>Recommended order from the official curriculum</p></div><a class="link-small" href="#module-1">Open modules →</a></div>
          <div class="panel-body">
            ${MODULES.map(module => {
              const percent = Math.round(completedActivityCount(module.id) * 100 / activityCount(module.id));
              return `<div class="module-progress-row">
                <div class="module-progress-name"><a href="${moduleHref(module.id)}">${module.number} · ${escapeHTML(module.short)}</a><small>${escapeHTML(module.dates)}</small></div>
                <div class="progress-track"><span style="width:${percent}%"></span></div>
                <div class="progress-percent">${percent}%</div>
              </div>`;
            }).join('')}
          </div>
        </article>
        <article class="panel">
          <div class="panel-head"><div><h2>Upcoming tasks</h2><p>Homework and capstone deadlines</p></div><a class="link-small" href="#homework">View all →</a></div>
          <div class="panel-body task-list">
            ${upcoming.length ? upcoming.map(item => `
              <div class="task-row ${deadlineClass(item)}">
                <div class="task-date">${shortDate(item.due)}</div>
                <div><a href="${item.href}" class="task-name">${escapeHTML(item.title)}</a><div class="task-meta">${escapeHTML(item.kind)} · ${escapeHTML(formatDate(item.due))}</div></div>
                <span class="task-status ${new Date(item.due) - Date.now() < 7 * 86400000 ? 'due' : ''}">${escapeHTML(displayDeadline(item))}</span>
              </div>`).join('') : '<div class="empty-state">No upcoming deadlines. Check the capstone page for completed milestones.</div>'}
          </div>
        </article>
      </section>

      ${overdue.length ? `<section class="panel" style="margin-top:15px">
        <div class="panel-head"><div><h2>Overdue tasks</h2><p>Confirm current dates and submission status on the course platform</p></div></div>
        <div class="panel-body task-list">${overdue.map(item => `<div class="task-row overdue"><div class="task-date">${shortDate(item.due)}</div><div><a href="${item.href}" class="task-name">${escapeHTML(item.title)}</a><div class="task-meta">${escapeHTML(item.kind)} · Deadline passed</div></div><span class="task-status overdue">Overdue</span></div>`).join('')}</div>
      </section>` : ''}

      <h2 class="section-title">Your course path</h2>
      <section class="module-grid">
        ${MODULES.map(module => {
          const percent = Math.round(completedActivityCount(module.id) * 100 / activityCount(module.id));
          return `<article class="module-card">
            <div class="module-card-top"><div><span class="module-number">MODULE ${module.number}</span><h3>${escapeHTML(module.short)}</h3></div>${statusTag(`${percent}%`)}</div>
            <p>${escapeHTML(module.description)}</p>
            <div class="module-card-foot"><div class="progress-track"><span style="width:${percent}%"></span></div><span>${percent}% complete</span><a class="link-small" href="${moduleHref(module.id)}">Open →</a></div>
          </article>`;
        }).join('')}
      </section>
      <div class="notice notice-info">Course materials can change. Lesson-level video mapping and estimated activity times are not consistently specified in the public sources and are marked “To verify.” Deadlines are shown in your browser’s local timezone; confirm the official platform before submitting.</div>
    </div>`;
}

const GROUPS = ['Read documentation', 'Watch videos', 'Inspect code & notebooks', 'Run practical labs', 'Complete homework', 'Apply to capstone', 'Validate deliverables'];

function renderActivity(activity) {
  const saved = activityValue(activity.id);
  const status = activityStatus(activity.id);
  const isHomework = activity.type === 'Homework';
  const duration = saved.duration || activity.duration || 'To verify';
  const completedAt = saved.completedAt || '';
  return `<article class="activity-card" data-activity-card="${activity.id}">
    <details>
      <summary>
        <span class="activity-type-icon">${activity.type === 'Documentation' ? 'D' : activity.type === 'Video' ? '▶' : activity.type === 'Homework' ? 'H' : activity.type === 'Practical lab' ? '↗' : activity.type === 'Validation' ? '✓' : 'C'}</span>
        <span class="activity-main"><span class="activity-title">${escapeHTML(activity.title)}</span><span class="activity-subtitle">${escapeHTML(activity.type)} · ${escapeHTML(saved.duration || activity.duration || 'Time estimate: To verify')}</span></span>
        ${statusTag(status)}<span class="chevron">⌄</span>
      </summary>
      <div class="activity-details">
        <p class="activity-description">${escapeHTML(activity.description)}</p>
        <a class="activity-link" href="${escapeHTML(activity.url)}" target="_blank" rel="noreferrer">Open official resource ↗</a>
        <div class="activity-fields">
          <div class="field status-control"><label for="${activity.id}-status">Status</label><select id="${activity.id}-status" data-activity="${activity.id}" data-key="status">${['Not started', 'In progress', 'Completed'].map(value => `<option ${status === value ? 'selected' : ''}>${value}</option>`).join('')}</select></div>
          <div class="field"><label for="${activity.id}-duration">Your time estimate</label><input id="${activity.id}-duration" type="text" placeholder="To verify" value="${escapeHTML(duration === 'To verify' ? '' : duration)}" data-activity="${activity.id}" data-key="duration"></div>
          <div class="field"><label for="${activity.id}-completed">Completion date</label><input id="${activity.id}-completed" type="date" value="${escapeHTML(completedAt)}" data-activity="${activity.id}" data-key="completedAt"></div>
          <div class="field field-notes"><label for="${activity.id}-notes">Personal notes</label><textarea id="${activity.id}-notes" placeholder="Add notes, questions or what you learned…" data-activity="${activity.id}" data-key="notes">${escapeHTML(saved.notes || '')}</textarea></div>
        </div>
      </div>
    </details>
  </article>`;
}

function renderModule(module) {
  const activities = ACTIVITIES[module.id];
  const completed = completedActivityCount(module.id);
  const percent = Math.round(completed * 100 / activities.length);
  const nextHomework = ASSIGNMENTS.find(item => item.moduleId === module.id);
  return `<div class="page-wrap">
    <div class="page-heading-row">
      <div><div class="eyebrow">MODULE ${module.number} · ${escapeHTML(module.dates)}</div><h1>${escapeHTML(module.title)}</h1><p class="page-intro">${escapeHTML(module.description)}</p></div>
      <div class="heading-actions"><a class="button-secondary" href="${REPO}/tree/main/${module.path}" target="_blank" rel="noreferrer">Open module on GitHub ↗</a></div>
    </div>
    <section class="module-summary">
      <div class="summary-box"><div class="summary-label">Module overview</div><p>${escapeHTML(module.overview)}</p>${nextHomework ? `<div class="deadline-banner"><div class="deadline-banner-icon">◷</div><div><strong>Homework ${nextHomework.number} deadline · ${escapeHTML(nextHomework.dueLabel)}</strong><span>Confirm submission status and the current deadline on the official course platform.</span></div></div>` : `<div class="notice notice-info">No separate homework for Module 4. Apply this material in the capstone project.</div>`}</div>
      <div class="summary-box summary-stat"><div class="progress-ring">${percent}%</div><div><strong>${completed} of ${activities.length}</strong><small>tracked activities completed</small></div></div>
    </section>
    ${GROUPS.filter(group => activities.some(item => item.group === group)).map(group => {
      const subset = activities.filter(item => item.group === group);
      return `<section class="activity-section"><h2 class="activity-section-heading">${escapeHTML(group)} <span>${subset.length} ${subset.length === 1 ? 'activity' : 'activities'}</span></h2>${subset.map(renderActivity).join('')}</section>`;
    }).join('')}
    <div class="notice notice-info">Activity durations are not provided consistently in official materials. “To verify” means no estimate has been published; enter your own estimate as you work. The original course materials may be updated after this tracker snapshot.</div>
  </div>`;
}

function homeworkValue(id) {
  return state.homework[id] || {};
}

function homeworkStatus(id) {
  return homeworkValue(id).status || activityValue(id).status || 'Not started';
}

function renderBullets(items) {
  return `<ul>${items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
}

function renderHomeworkCard(item) {
  const saved = homeworkValue(item.id);
  const status = homeworkStatus(item.id);
  const submitted = Boolean(saved.submitted);
  return `<article class="assignment-card">
    <div class="assignment-heading">
      <div><div class="eyebrow">HOMEWORK ${item.number} · ${escapeHTML(item.moduleId.replace('module-', 'MODULE '))}</div><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.objective)}</p></div>
      <div class="assignment-deadline"><small>Official deadline</small><strong>${escapeHTML(item.dueLabel)}</strong></div>
    </div>
    <div class="assignment-columns">
      <section class="assignment-block"><h3>Objectives & technical requirements</h3>${renderBullets(item.requirements)}</section>
      <section class="assignment-block"><h3>Expected deliverables</h3>${renderBullets(item.deliverables)}</section>
    </div>
    <div class="assignment-note"><strong>Evaluation criteria:</strong> ${escapeHTML(item.evaluation)} <a class="link-small" href="${REPO}/blob/main/${item.source}" target="_blank" rel="noreferrer">Read full assignment ↗</a></div>
    <div class="homework-fields">
      <div class="homework-field"><label for="${item.id}-status">Submission status</label><select id="${item.id}-status" data-homework="${item.id}" data-key="status">${['Not started', 'In progress', 'Completed'].map(value => `<option ${status === value ? 'selected' : ''}>${value}</option>`).join('')}</select></div>
      <div class="homework-field"><label for="${item.id}-submitted">Submitted</label><div class="inline-control"><input type="text" readonly value="${submitted ? 'Marked submitted' : 'Not marked submitted'}"><input id="${item.id}-submitted" type="checkbox" aria-label="Mark Homework ${item.number} submitted" data-homework="${item.id}" data-key="submitted" ${submitted ? 'checked' : ''}></div></div>
      <div class="homework-field"><label for="${item.id}-github">Personal GitHub link</label><input id="${item.id}-github" type="url" placeholder="https://github.com/…" value="${escapeHTML(saved.github || '')}" data-homework="${item.id}" data-key="github"></div>
      <div class="homework-field"><label for="${item.id}-result">Results / score</label><input id="${item.id}-result" type="text" placeholder="Record your results or score" value="${escapeHTML(saved.result || '')}" data-homework="${item.id}" data-key="result"></div>
      <div class="homework-field full"><label for="${item.id}-notes">Personal notes</label><textarea id="${item.id}-notes" placeholder="Keep your results, lessons learned and follow-up notes…" data-homework="${item.id}" data-key="notes">${escapeHTML(saved.notes || '')}</textarea></div>
      <div class="homework-field full"><a class="button" href="${item.submission}" target="_blank" rel="noreferrer">Open official submission page ↗</a></div>
    </div>
  </article>`;
}

function renderHomework() {
  return `<div class="page-wrap">
    <div class="eyebrow">YOUR SUBMISSIONS</div><h1>Homework tracker</h1>
    <p class="page-intro">Three assignments are documented in the public course repository. Module 4 has no separate homework. Track your submission status, personal repository, results and notes here.</p>
    <div class="notice notice-warning">Deadlines below are taken from the course platform as displayed in its local timezone. Verify current deadlines, submission access and any score on the official platform. The course platform notes that enrollment approval is required to submit.</div>
    <div class="homework-grid" style="margin-top:14px">${ASSIGNMENTS.map(renderHomeworkCard).join('')}</div>
  </div>`;
}

function renderCapstoneField(field) {
  const [id, label, placeholder] = field;
  const value = state.capstone[id] || '';
  const multiline = ['businessProblem', 'architecture', 'gpuModels', 'agentTools', 'asyncWorkload', 'objectStorage', 'evaluationSuite', 'observability', 'slo', 'costReport', 'interruptionRecovery', 'finalSubmission'].includes(id);
  return `<article class="capstone-card"><div class="capstone-card-head"><strong>${escapeHTML(label)}</strong><span>PERSONAL NOTES</span></div><div class="capstone-field"><label class="sr-only" for="capstone-${id}">${escapeHTML(label)}</label>${multiline ? `<textarea id="capstone-${id}" data-capstone="${id}" placeholder="${escapeHTML(placeholder)}">${escapeHTML(value)}</textarea>` : `<input id="capstone-${id}" type="${id === 'finalGithub' ? 'url' : 'text'}" data-capstone="${id}" placeholder="${escapeHTML(placeholder)}" value="${escapeHTML(value)}">`}</div></article>`;
}

function renderMilestones() {
  return MILESTONES.map(item => {
    const saved = state.milestones[item.id] || {};
    const dateLabel = item.id === 'proposal' ? 'Target date' : 'Official date';
    return `<div class="milestone-row">
      <div><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.detail)} · ${dateLabel}: ${escapeHTML(formatDate(item.date))}</small></div>
      <input type="date" aria-label="Your target date for ${escapeHTML(item.title)}" value="${escapeHTML(saved.date || item.date)}" data-milestone="${item.id}" data-key="date">
      <input type="checkbox" aria-label="Mark ${escapeHTML(item.title)} complete" data-milestone="${item.id}" data-key="done" ${saved.done ? 'checked' : ''}>
    </div>`;
  }).join('');
}

function renderCapstone() {
  return `<div class="page-wrap">
    <div class="eyebrow">YOUR FINAL PROJECT</div><h1>Capstone project</h1>
    <p class="page-intro">Build and publicly share a production multimodal agent using at least two GPU media models. Capture your project proposal, architecture, production evidence and final submission as you work.</p>
    <div class="notice notice-info">Official requirements include a batch of 100 records for image/audio or 10 for video, a golden set and quality baseline, per-record observability, a per-run SLO and proof of recovery. The project is intended to run on Nebius Serverless AI. This tracker does not create GPU resources or call Nebius.</div>
    <section class="panel" style="margin-top:14px">
      <div class="panel-head"><div><h2>Capstone deadlines</h2><p>Course documentation gives peer-review deadlines in UTC; target dates are editable.</p></div><a class="link-small" href="${DOCS}project/" target="_blank" rel="noreferrer">Official project requirements ↗</a></div>
      <div class="panel-body milestone-list">${renderMilestones()}</div>
    </section>
    <h2 class="section-title">Project brief & production checklist</h2>
    <section class="capstone-grid">${CAPSTONE_FIELDS.map(renderCapstoneField).join('')}</section>
    <h2 class="section-title">Official peer-review rubric</h2>
    <section class="rubric-grid">${RUBRIC.map(item => `<article class="rubric-item"><strong>${escapeHTML(item[0])}</strong><small>${escapeHTML(item[1])}</small></article>`).join('')}</section>
    <div class="notice notice-warning">Architecture and deliverable fields are prompts for your own project notes, not pre-filled assumptions. The official proposal template asks for exact model IDs/revisions, input schema, acceptance criteria and an initial cost estimate. Always check model licences and live GPU prices.</div>
  </div>`;
}

const PAGE_LABELS = {
  dashboard: 'Overview', 'module-1': 'Module 1 · Make it work', 'module-2': 'Module 2 · Make it intelligent',
  'module-3': 'Module 3 · Make it scale', 'module-4': 'Module 4 · Production-ready', homework: 'Homework', capstone: 'Capstone'
};

function currentPage() {
  const page = window.location.hash.replace(/^#/, '') || 'dashboard';
  return Object.prototype.hasOwnProperty.call(PAGE_LABELS, page) ? page : 'dashboard';
}

function render(options) {
  const page = currentPage();
  const openActivities = options && options.preserveOpen ?
    Array.from(document.querySelectorAll('.activity-card details[open]')).map(details => details.closest('.activity-card').dataset.activityCard) : [];
  const content = page === 'dashboard' ? renderDashboard() :
    MODULES.some(module => module.id === page) ? renderModule(MODULES.find(module => module.id === page)) :
    page === 'homework' ? renderHomework() : renderCapstone();
  document.getElementById('page-content').innerHTML = content;
  openActivities.forEach(id => {
    const details = document.querySelector(`[data-activity-card="${id}"] details`);
    if (details) details.open = true;
  });
  document.getElementById('current-location').textContent = PAGE_LABELS[page];
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.page === page));
  showStorageWarning();
}

document.addEventListener('input', event => {
  const target = event.target;
  if (target.dataset.activity) {
    const { activity: id, key } = target.dataset;
    state.activities[id] = { ...(state.activities[id] || {}), [key]: target.value };
    if (key === 'status' && target.value === 'Completed' && !state.activities[id].completedAt) {
      state.activities[id].completedAt = localDateToday();
    }
    if (id.startsWith('homework-') && !id.endsWith('-validate')) {
      state.homework[id] = { ...(state.homework[id] || {}), [key]: target.value };
    }
    saveState();
    if (key === 'status') render({ preserveOpen: true });
  } else if (target.dataset.homework) {
    const { homework: id, key } = target.dataset;
    state.homework[id] = { ...(state.homework[id] || {}), [key]: key === 'submitted' ? target.checked : target.value };
    if (key === 'status') {
      state.activities[id] = { ...(state.activities[id] || {}), status: target.value };
      if (target.value === 'Completed' && !state.activities[id].completedAt) {
        state.activities[id].completedAt = localDateToday();
      }
    }
    saveState();
    if (key === 'status') render({ preserveOpen: true });
  } else if (target.dataset.capstone) {
    state.capstone[target.dataset.capstone] = target.value;
    saveState();
  } else if (target.dataset.milestone) {
    const { milestone: id, key } = target.dataset;
    state.milestones[id] = { ...(state.milestones[id] || {}), [key]: key === 'done' ? target.checked : target.value };
    saveState();
  }
});

window.addEventListener('hashchange', render);

document.getElementById('reset-progress').addEventListener('click', () => {
  const confirmed = window.confirm('Clear all course progress, notes and personal capstone details saved in this browser? This cannot be undone. Export your data first if you need a backup.');
  if (!confirmed) return;
  state = initialState();
  try {
    localStorage.removeItem(STORAGE_KEY);
    storageError = '';
    loadError = false;
  } catch (error) {
    storageError = `Could not clear local tracker data: ${error.message}`;
  }
  render();
});

document.getElementById('export-data').addEventListener('click', () => {
  const extra = loadError ? { unparsedStorage: rawStorageValue } : {};
  downloadJson(progressExport(state, extra), 'media-factory-course-tracker.json');
  document.getElementById('save-status').textContent = 'Progress exported as media-factory-course-tracker.json.';
});

document.getElementById('import-data').addEventListener('click', () => {
  document.getElementById('import-file').click();
});

document.getElementById('import-file').addEventListener('change', async event => {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;

  try {
    const importedState = validateProgressData(JSON.parse(await file.text()));
    const confirmed = window.confirm(`Replace the progress currently saved in this browser with "${file.name}"? A backup of your current data will be saved first.`);
    if (!confirmed) {
      document.getElementById('save-status').textContent = 'Progress import cancelled. Existing data was not changed.';
      return;
    }

    const currentRaw = localStorage.getItem(STORAGE_KEY);
    const backedUpAt = new Date().toISOString();
    const backup = progressExport(state, { backupOfStorage: currentRaw, backupReason: 'before-import' });
    const backupBase = `${STORAGE_KEY}-pre-import-${backedUpAt.replace(/[:.]/g, '-')}`;
    let backupKey = backupBase;
    let suffix = 1;
    while (localStorage.getItem(backupKey) !== null) {
      backupKey = `${backupBase}-${suffix}`;
      suffix += 1;
    }
    localStorage.setItem(backupKey, JSON.stringify(backup));
    downloadJson(backup, `media-factory-course-tracker-before-import-${backedUpAt.slice(0, 10)}.json`);

    const serialized = JSON.stringify(importedState);
    localStorage.setItem(STORAGE_KEY, serialized);
    state = importedState;
    rawStorageValue = serialized;
    loadError = false;
    storageError = '';
    render();
    document.getElementById('save-status').textContent = 'Progress restored. A pre-import backup was saved on this device and downloaded.';
  } catch (error) {
    storageError = `Could not import progress: ${error.message} Existing saved data was not replaced.`;
    showStorageWarning();
    document.getElementById('save-status').textContent = 'Progress import failed. Existing saved data was not replaced.';
  } finally {
    input.value = '';
  }
});

render();
