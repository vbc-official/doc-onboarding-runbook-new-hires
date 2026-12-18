#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="409"
SKILL_SLUG="doc-onboarding-runbook-new-hires"
REPO_URL="https://github.com/vbc-official/doc-onboarding-runbook-new-hires.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Role & Team Context" "Target role (e.g., Backend Engineer, SRE, CSM) and team domain."
  printf '  - %s: %s\n' "Access & Tooling List" "SSO apps, repos, cloud roles, Slack channels, and ticketing queues needed."
  printf '  - %s: %s\n' "Local Dev / Setup Steps" "Commands, scripts, or container setup required to run and test the stack locally."
  printf '  - %s: %s\n' "30-60-90 Day Expectations" "Key milestones, starter tasks, and people/rituals the hire should join."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Structured Onboarding Handbook with Day-1 Checklist, Environment Setup, System Map, Glossary, and 30-60-90 Plan."
  printf '%s\n' "2. [ ] All internal acronyms defined and key contacts/channels listed."
  printf '%s\n' "3. [ ] First-week starter milestone clearly specified."
  printf '%s\n' "4. [ ] Built-in feedback/update step for new hires included."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Design the Pre-Start and Day-1 Access Checklist"
  printf '   - %s\n' "List every account, VPN, repo permission, and hardware/tool check needed on Day 1, with the exact request channel or IT portal link."
  printf '   - %s\n' "Include key team rituals (standups, demos, on-call shadowing) and a 'Who to Ask for What' directory."
  printf '%s\n' "2. Write the Local Environment Quickstart"
  printf '   - %s\n' "Provide copy-pasteable commands to clone repos, install toolchains, seed local data, and run the test suite."
  printf '   - %s\n' "Add a 'Common Setup Errors' section addressing known OS or M-series/Windows quirks."
  printf '%s\n' "3. Create the Architecture & Domain Orientation Map"
  printf '   - %s\n' "Summarize the top 5 services, repos, or business workflows in plain language with links to deeper docs."
  printf '   - %s\n' "Include a glossary of internal acronyms, project codenames, and customer terms."
  printf '%s\n' "4. Define the 30-60-90 Day Milestone Plan"
  printf '   - %s\n' "Week 1: complete setup, pair with buddy, and land a starter PR or shadow a core workflow."
  printf '   - %s\n' "Days 30 / 60 / 90: define concrete ownership milestones (first feature/project shipped, on-call readiness, independent execution)."
  printf '%s\n' "5. Add the New-Hire Feedback Loop"
  printf '   - %s\n' "Add a mandatory Week-2 checklist item: 'Update one stale instruction in this handbook via PR.'"
  printf '   - %s\n' "Assign a handbook owner and quarterly review date."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "First-PR Rule: Design Week 1 so the new hire completes a verified end-to-end contribution by Day 5."
  printf '  * %s\n' "Zero Broken Links: Every Slack channel, repo, and portal referenced must have an exact name or URL."
  printf '  * %s\n' "Acronym Rule: Never use an internal acronym in the onboarding doc without defining it inline or in the glossary."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
