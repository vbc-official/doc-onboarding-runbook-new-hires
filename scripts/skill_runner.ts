import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "409",
  "slug": "doc-onboarding-runbook-new-hires",
  "title": "Building Self-Serve Engineering and Team Onboarding Handbooks",
  "description": "Builds self-serve onboarding handbooks and 30-60-90 day runbooks for new hires covering access setup, local environment bootstrap, architecture orientation, and first-week milestones.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Role & Team Context",
      "detail": "Target role (e.g., Backend Engineer, SRE, CSM) and team domain."
    },
    {
      "field": "Access & Tooling List",
      "detail": "SSO apps, repos, cloud roles, Slack channels, and ticketing queues needed."
    },
    {
      "field": "Local Dev / Setup Steps",
      "detail": "Commands, scripts, or container setup required to run and test the stack locally."
    },
    {
      "field": "30-60-90 Day Expectations",
      "detail": "Key milestones, starter tasks, and people/rituals the hire should join."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Design the Pre-Start and Day-1 Access Checklist",
      "actions": [
        "List every account, VPN, repo permission, and hardware/tool check needed on Day 1, with the exact request channel or IT portal link.",
        "Include key team rituals (standups, demos, on-call shadowing) and a 'Who to Ask for What' directory."
      ]
    },
    {
      "stepTitle": "Write the Local Environment Quickstart",
      "actions": [
        "Provide copy-pasteable commands to clone repos, install toolchains, seed local data, and run the test suite.",
        "Add a 'Common Setup Errors' section addressing known OS or M-series/Windows quirks."
      ]
    },
    {
      "stepTitle": "Create the Architecture & Domain Orientation Map",
      "actions": [
        "Summarize the top 5 services, repos, or business workflows in plain language with links to deeper docs.",
        "Include a glossary of internal acronyms, project codenames, and customer terms."
      ]
    },
    {
      "stepTitle": "Define the 30-60-90 Day Milestone Plan",
      "actions": [
        "Week 1: complete setup, pair with buddy, and land a starter PR or shadow a core workflow.",
        "Days 30 / 60 / 90: define concrete ownership milestones (first feature/project shipped, on-call readiness, independent execution)."
      ]
    },
    {
      "stepTitle": "Add the New-Hire Feedback Loop",
      "actions": [
        "Add a mandatory Week-2 checklist item: 'Update one stale instruction in this handbook via PR.'",
        "Assign a handbook owner and quarterly review date."
      ]
    }
  ],
  "rules": [
    "First-PR Rule: Design Week 1 so the new hire completes a verified end-to-end contribution by Day 5.",
    "Zero Broken Links: Every Slack channel, repo, and portal referenced must have an exact name or URL.",
    "Acronym Rule: Never use an internal acronym in the onboarding doc without defining it inline or in the glossary."
  ],
  "pitfalls": [
    "Listing 40 links with no order of operations or priority.",
    "Leaving setup instructions tied to an engineer's outdated MacBook from two years ago.",
    "Focusing 100% on tooling while omitting team norms, communication channels, and decision processes."
  ],
  "checklist": [
    "Structured Onboarding Handbook with Day-1 Checklist, Environment Setup, System Map, Glossary, and 30-60-90 Plan.",
    "All internal acronyms defined and key contacts/channels listed.",
    "First-week starter milestone clearly specified.",
    "Built-in feedback/update step for new hires included."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
