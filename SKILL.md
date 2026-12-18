---
name: doc-onboarding-runbook-new-hires
description: >-
  Use when: Creating a self-serve onboarding guide for new engineers, product managers, or operations hires. Builds self-serve onboarding handbooks and 30-60-90 day runbooks for new hires covering access setup, local environment bootstrap, architecture orientation, and first-week milestones. Produces: Structured Onboarding Handbook with Day-1 Checklist, Environment Setup, System Map, Glossary, and 30-60-90 Plan. | Kích hoạt khi cần: Xây dựng sổ tay Onboarding và Runbook tự phục vụ cho nhân sự mới - Thiết lập sổ tay onboarding tự phục vụ và runbook 30-60-90 ngày cho nhân sự mới về cấp quyền truy cập, cài đặt môi trường, kiến trúc hệ thống và cột mốc tuần đầu..
---

# Building Self-Serve Engineering and Team Onboarding Handbooks (Xây dựng sổ tay Onboarding và Runbook tự phục vụ cho nhân sự mới)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-onboarding-runbook-new-hires`
> **VI Summary:** Thiết lập sổ tay onboarding tự phục vụ và runbook 30-60-90 ngày cho nhân sự mới về cấp quyền truy cập, cài đặt môi trường, kiến trúc hệ thống và cột mốc tuần đầu.

## 1. When to Use / Khi nào kích hoạt
- Creating a self-serve onboarding guide for new engineers, product managers, or operations hires.
- Replacing ad-hoc Slack onboarding messages with a repeatable, maintained handbook.
- Fixing onboarding bottlenecks where new hires wait days for permissions or environment setup.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Day-1 momentum: a new hire should ship a tiny, low-risk artifact (a PR, doc fix, or test) within their first 3-5 days.
- Self-serve checklists: group tasks by Day 1, Week 1, and Days 30/60/90 with exact links to access portals and owners.
- Living documentation: require every new hire to open one PR fixing anything outdated they encountered during onboarding.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Role & Team Context** | Target role (e.g., Backend Engineer, SRE, CSM) and team domain. |
| **Access & Tooling List** | SSO apps, repos, cloud roles, Slack channels, and ticketing queues needed. |
| **Local Dev / Setup Steps** | Commands, scripts, or container setup required to run and test the stack locally. |
| **30-60-90 Day Expectations** | Key milestones, starter tasks, and people/rituals the hire should join. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- First-PR Rule: Design Week 1 so the new hire completes a verified end-to-end contribution by Day 5.
- Zero Broken Links: Every Slack channel, repo, and portal referenced must have an exact name or URL.
- Acronym Rule: Never use an internal acronym in the onboarding doc without defining it inline or in the glossary.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Listing 40 links with no order of operations or priority.
- [!] Leaving setup instructions tied to an engineer's outdated MacBook from two years ago.
- [!] Focusing 100% on tooling while omitting team norms, communication channels, and decision processes.

### Verification Checklist
- [ ] Structured Onboarding Handbook with Day-1 Checklist, Environment Setup, System Map, Glossary, and 30-60-90 Plan.
- [ ] All internal acronyms defined and key contacts/channels listed.
- [ ] First-week starter milestone clearly specified.
- [ ] Built-in feedback/update step for new hires included.
