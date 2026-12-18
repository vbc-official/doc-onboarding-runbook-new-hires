#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
