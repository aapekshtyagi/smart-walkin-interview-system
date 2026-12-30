<p align="center">
  <img src="assets/banner.png" alt="Smart Walk-in Interview System" width="100%">
</p>

<h1 align="center">Smart Walk-in Interview System</h1>
<p align="center"><b>QR check-in → auto queue number → "come in now" and "you're next" emails.<br>No registers. No shouting names. No crowded HR desk.</b></p>

<p align="center">
  <img src="https://img.shields.io/badge/Google%20Forms-7248B9?logo=googleforms&logoColor=white">
  <img src="https://img.shields.io/badge/Google%20Sheets-34A853?logo=googlesheets&logoColor=white">
  <img src="https://img.shields.io/badge/Apps%20Script-4285F4?logo=google&logoColor=white">
  <img src="https://img.shields.io/badge/Gmail-EA4335?logo=gmail&logoColor=white">
  <img src="https://img.shields.io/badge/Cost-%E2%82%B90-success">
</p>

> [!NOTE]
> **Showcase repository.** This repo explains the idea, the flow and the design. It does not ship the production code, and all names and pictures use made-up demo data.

---

## The problem

On a walk-in interview day, 50–100 candidates arrive at once. HR has to:

- write every name in a register and collect resumes by hand,
- keep telling people "please wait, you'll be called",
- walk out and **call names out loud** after every interview,
- answer "how long will it take?" again and again.

The result is a crowded desk, lost time and a poor first impression of the company.

## The solution

| Step | What happens | Who does it |
|---|---|---|
| 1 | Candidate scans a **QR code** at the entrance | Candidate |
| 2 | A short **Google Form** (name, phone, email, role, resume link) | Candidate |
| 3 | Details land straight in the **HR sheet**; a **queue number** is given | System |
| 4 | Candidate gets an **email with their number** ("You are No. 14") | System |
| 5 | HR finishes an interview and clicks **Done** | HR (1 click) |
| 6 | The **next candidate** gets "Please come in now"; the one after gets **"You're next, please be ready"** | System |

<p align="center"><img src="assets/flow.png" alt="Flow" width="92%"></p>

```mermaid
flowchart LR
  A[QR code at entry] --> B[Google Form]
  B --> C[(HR Sheet - queue)]
  C --> D[Email: your number is 14]
  E[HR clicks Done] --> C
  C --> F[Email to No. 15: come in now]
  C --> G[Email to No. 16: you're next]
```

## Screens (demo data)

| Candidate email | HR panel | Waiting-area view |
|---|---|---|
| <img src="assets/screen_mail.png" width="260"> | <img src="assets/screen_hr.png" width="260"> | <img src="assets/screen_board.png" width="260"> |

## Why it works

- **Zero cost, zero install** – runs on Google Forms, Sheets and Apps Script that HR already has.
- **One click for HR** – the only action is "Done"; everything else is automatic.
- **Candidates are never lost** – everyone is in the sheet with a time stamp and a number.
- **Fair and transparent** – first come, first served, and candidates know their position.
- **Ready-made record** – after the day, HR has a clean list for shortlisting and follow-up.

## Impact

- No manual registration or name-calling on interview days.
- HR spends its time on interviews, not on queue management.
- Calmer waiting area and a more professional candidate experience.

## Design decisions

1. **Email instead of an app** – every candidate already has email; nothing to download.
2. **"You're next" heads-up** – the person after the current one is warned early, so there are no gaps between interviews.
3. **Sheet as the single source of truth** – HR can sort, filter and export without any new tool.

## Tech

`Google Forms` · `Google Sheets` · `Google Apps Script` (form trigger, queue logic, `MailApp`) · `QR code`

See [`docs/HOW_IT_WORKS.md`](docs/HOW_IT_WORKS.md) for the full flow and [`src/Code.gs`](src/Code.gs) for the structure (outline only).

## About me

Built by **Aapeksh Tyagi**, Sales & BI analyst who likes turning manual work into one-click systems.
More: [Pulse – Sales Intelligence Portal](https://github.com/aapekshtyagi/pulse-sales-intelligence-portal) · [Daily Sales Reports Automation](https://github.com/aapekshtyagi/Daily-Sales-Reports-Automation) · [LinkedIn](https://www.linkedin.com/in/aapekshtyagi)

⭐ If you like the idea, star the repo.

---
<sub>© Aapeksh Tyagi. All rights reserved. Shared to show the idea and design; not licensed for reuse.</sub>
