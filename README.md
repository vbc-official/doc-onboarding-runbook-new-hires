# Building Self-Serve Engineering and Team Onboarding Handbooks (Xây dựng sổ tay Onboarding và Runbook tự phục vụ cho nhân sự mới)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-onboarding-runbook-new-hires` | **License:** MIT

- **EN:** Builds self-serve onboarding handbooks and 30-60-90 day runbooks for new hires covering access setup, local environment bootstrap, architecture orientation, and first-week milestones.
- **VI:** **Xây dựng sổ tay Onboarding và Runbook tự phục vụ cho nhân sự mới** - Thiết lập sổ tay onboarding tự phục vụ và runbook 30-60-90 ngày cho nhân sự mới về cấp quyền truy cập, cài đặt môi trường, kiến trúc hệ thống và cột mốc tuần đầu.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Building Self-Serve Engineering and Team Onboarding Handbooks** (**Xây dựng sổ tay Onboarding và Runbook tự phục vụ cho nhân sự mới**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Creating a self-serve onboarding guide for new engineers, product managers, or operations hires.
- Replacing ad-hoc Slack onboarding messages with a repeatable, maintained handbook.
- Fixing onboarding bottlenecks where new hires wait days for permissions or environment setup.

**Sample Prompts (EN / VI):**
- *"Use `doc-onboarding-runbook-new-hires` to execute Building Self-Serve Engineering and Team Onboarding Handbooks for my current project."*
- *"Áp dụng skill `doc-onboarding-runbook-new-hires` (Xây dựng sổ tay Onboarding và Runbook tự phục vụ cho nhân sự mới) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Building Self-Serve Engineering and Team Onboarding Handbooks."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Day-1 momentum: a new hire should ship a tiny, low-risk artifact (a PR, doc fix, or test) within their first 3-5 days.
- Self-serve checklists: group tasks by Day 1, Week 1, and Days 30/60/90 with exact links to access portals and owners.
- Living documentation: require every new hire to open one PR fixing anything outdated they encountered during onboarding.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Role & Team Context** | Target role (e.g., Backend Engineer, SRE, CSM) and team domain. |
| **Access & Tooling List** | SSO apps, repos, cloud roles, Slack channels, and ticketing queues needed. |
| **Local Dev / Setup Steps** | Commands, scripts, or container setup required to run and test the stack locally. |
| **30-60-90 Day Expectations** | Key milestones, starter tasks, and people/rituals the hire should join. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Role & Team Context": "<Target role (e.g., Backend Engineer, SRE, CSM) a>",
  "Access & Tooling List": "<SSO apps, repos, cloud roles, Slack channels, an>",
  "Local Dev / Setup Steps": "<Commands, scripts, or container setup required t>",
  "30-60-90 Day Expectations": "<Key milestones, starter tasks, and people/ritual>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Design the Pre-Start and Day-1 Access Checklist
  - List every account, VPN, repo permission, and hardware/tool check needed on Day 1, with the exact request channel or IT portal link.
  - Include key team rituals (standups, demos, on-call shadowing) and a 'Who to Ask for What' directory.

### Step 2: Write the Local Environment Quickstart
  - Provide copy-pasteable commands to clone repos, install toolchains, seed local data, and run the test suite.
  - Add a 'Common Setup Errors' section addressing known OS or M-series/Windows quirks.

### Step 3: Create the Architecture & Domain Orientation Map
  - Summarize the top 5 services, repos, or business workflows in plain language with links to deeper docs.
  - Include a glossary of internal acronyms, project codenames, and customer terms.

### Step 4: Define the 30-60-90 Day Milestone Plan
  - Week 1: complete setup, pair with buddy, and land a starter PR or shadow a core workflow.
  - Days 30 / 60 / 90: define concrete ownership milestones (first feature/project shipped, on-call readiness, independent execution).

### Step 5: Add the New-Hire Feedback Loop
  - Add a mandatory Week-2 checklist item: 'Update one stale instruction in this handbook via PR.'
  - Assign a handbook owner and quarterly review date.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- First-PR Rule: Design Week 1 so the new hire completes a verified end-to-end contribution by Day 5.
- Zero Broken Links: Every Slack channel, repo, and portal referenced must have an exact name or URL.
- Acronym Rule: Never use an internal acronym in the onboarding doc without defining it inline or in the glossary.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Listing 40 links with no order of operations or priority.
- [!] Leaving setup instructions tied to an engineer's outdated MacBook from two years ago.
- [!] Focusing 100% on tooling while omitting team norms, communication channels, and decision processes.

### Verification Checklist
- [ ] Structured Onboarding Handbook with Day-1 Checklist, Environment Setup, System Map, Glossary, and 30-60-90 Plan.
- [ ] All internal acronyms defined and key contacts/channels listed.
- [ ] First-week starter milestone clearly specified.
- [ ] Built-in feedback/update step for new hires included.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-onboarding-runbook-new-hires.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-onboarding-runbook-new-hires` (Windows) or `~/.gemini/config/plugins/doc-onboarding-runbook-new-hires` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-onboarding-runbook-new-hires/` into `.agents/skills/doc-onboarding-runbook-new-hires` or `.claude/skills/doc-onboarding-runbook-new-hires`.

### Repository Layout / Cấu trúc tệp
```text
doc-onboarding-runbook-new-hires/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-onboarding-runbook-new-hires/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
