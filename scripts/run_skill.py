#!/usr/bin/env python3
"""Python runner and input validator for doc-onboarding-runbook-new-hires."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
