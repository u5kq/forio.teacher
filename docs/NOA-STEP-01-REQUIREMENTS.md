# NOA STEP 01 — 基本構想・要件定義

- Version: 1.0
- Date: 2026-12-26
- Status: Draft baseline for the 50-step rebuild
- Repository: u5kq/forio.teacher
- Public preview: https://u5kq.github.io/forio.teacher/
- Working branch: noa/step-01-requirements

## 1. Product definition

NOA is a teacher-first work platform that brings lesson preparation, teaching resources, classroom operations, school administration, useful external tools and AI-assisted workflows into one coherent workspace.

**Mission:** 先生に、帰れる時間を。

NOA's success is not measured by the number of features. It is measured by whether teachers can complete necessary work with fewer repeated inputs, fewer tool switches, less rework and a clearer view of what remains.

**Product promise:** 先生の仕事に必要な道具と情報を、ひとつの流れにつなぐ。

NOA must not claim that it guarantees overtime reduction. It should measure actual work time and compare it with a clearly defined baseline before making impact claims.

## 2. Target users and contexts

### Primary users
- Elementary-school teachers
- Junior-high-school teachers
- High-school teachers
- Teachers with classroom, subject, grade-level or administrative responsibilities

### Usage contexts
- PC: primary planning, creation, administration and management workspace.
- Tablet: lesson preparation, classroom operation, board control and document review.
- Smartphone: quick checks, short notes, task updates and simple controls.
- Classroom display: student-facing board, timetable, timer, presentation and announcements.

### Personalization
Onboarding may ask for school stage, role and subjects. These settings should change examples, defaults and shortcuts, not restrict access to useful tools.

## 3. Core user journeys

1. **Start the day:** open one dashboard, understand today's timetable, deadlines, notices and top priorities.
2. **Prepare a lesson:** create or reuse a lesson plan, then link its materials, test, answer key and board pages without entering the same details again.
3. **Teach:** open a student-facing display while keeping private teacher controls and notes on the teacher device.
4. **Finish the lesson:** preserve board/material state, add a brief reflection and carry forward the next action.
5. **Complete school work:** manage requests, documents, meetings, events, recurring tasks and follow-ups from one work queue.
6. **Find a tool:** search NOA's native functions and a curated directory of external teacher tools, then see whether each tool opens externally or has a verified integration.
7. **Improve the workflow:** review actual time spent, repeated work and bottlenecks; choose improvements based on evidence.

## 4. Product architecture and module map

### A. NOA ORIGINAL — native functions
1. HOME — today's work, timetable, priorities, recent items and quick actions.
2. WORK CENTER — requests, documents, tasks, templates, history and workflow automation.
3. LESSON STUDIO — lesson plans, units, objectives, time allocation and reflection.
4. MATERIAL STUDIO — worksheets, handouts, slides, reusable blocks and print/PDF output.
5. TEST LAB — question bank, tests, answer keys, rubrics, marking support and result aggregation.
6. CLASS MANAGER — class workspace, seating, groups, duties and classroom routines.
7. CLASSROOM TOOLS — timer, clock, random selection, activity tools and quizzes.
8. DISPLAY CENTER — teacher control and student-facing external display sessions.
9. DIGITAL BOARD — board writing, shapes, text, images, pages, undo/redo and export.
10. TIMETABLE & SCHOOL MANAGER — timetable, events, meetings, school tasks and schedules.
11. AI ASSISTANT — cross-module drafting, summarization, checking and workflow assistance.
12. ANALYTICS — work-time records, workload patterns and measured improvement.

### B. INTEGRATION — verified external connections
Connect external services only through supported and authorized methods such as official APIs, OAuth, approved file import/export or documented embed options. Display connection state, permissions, last sync and errors. Never imply a service is integrated merely because its website is linked.

### C. TOOLBOX — curated external tool directory
Each entry should include:
- Name, purpose, category and official destination
- Intended school stage / classroom use
- Free, paid or mixed pricing status (with last-checked date)
- Supported devices and account requirements
- Accessibility / language notes where verified
- External link versus verified native integration status
- Last reviewed date and report-a-problem route

NOA must not copy third-party content, bypass account requirements or represent external services as NOA-owned features.

### D. AI AUTOMATION — cross-module workflows
Automations may prepare drafts, organize information, calculate, summarize and suggest next steps. Actions that affect official records or send communications require teacher review and explicit confirmation.

## 5. Information and data model principles

Use shared records so information can be reused across modules. Initial logical entities:
- WorkspaceProfile
- TeacherPreference
- ClassGroup
- Lesson
- LessonSession
- TimetableEntry
- Material
- MaterialVersion
- Question
- Assessment
- Rubric
- Task
- Event
- NoticeDraft
- BoardDocument
- DisplaySession
- ExternalTool
- IntegrationConnection
- WorkTimeRecord
- AuditEvent

Every record should have a stable identifier, created/updated timestamps, clear ownership and a defined storage scope. Add versioning and migration rules before changing persisted formats.

**One entry, reuse everywhere:** class, subject, grade, lesson, dates and linked resources should be selected from existing records where possible.

## 6. Display and device requirements

- Provide a dedicated student-facing display view and a separate teacher control view.
- Public display must never expose teacher-only notes, private task lists, student personal information, grades or account settings.
- Support browser full-screen and practical connection guidance for HDMI, USB-C video output and compatible AirPlay / Chromecast / Miracast receivers.
- Explain that wireless support depends on the device, receiver, browser and school network.
- Do not promise automatic window placement on a second monitor; provide clear manual move-to-display instructions where required.
- For remote or cross-device control, use an authenticated, revocable session with clear connected / disconnected / reconnecting states.
- A lost connection must not silently erase the last displayed board. Show the age/status of the last synchronized content.
- Timetable-driven automatic display switching must be configurable, overridable and safe when the schedule is missing or changed.

## 7. Workload reduction and measurement

Track separately:
- Actual work duration, entered or measured with user consent
- NOA task duration
- Editing and correction time after generated output
- Baseline duration and how it was established
- Repeated-entry or tool-switch count where measurable
- Estimated time saved versus observed time saved

Do not label generated content as time saved. Do not compare unlike tasks or claim causal impact from a simple before/after comparison without noting limitations. Analytics should help teachers identify work to simplify, not rank or monitor teachers.

## 8. Privacy, safety and trust requirements

The current public GitHub Pages preview is a local-first prototype. Do not enter real student names, grades, attendance records, guardian contact details or confidential staff information.

Before any production use with personal or school data, the system requires:
- Authentication and role-based authorization
- Secure transport and protected storage
- School / board approval and applicable policy review
- Data minimization, retention and deletion controls
- Audit history for sensitive changes
- Backup, restore and incident recovery procedures
- Explicit integration permissions and revocation
- Human confirmation for grades, attendance, official records and outgoing messages

AI requests must minimize personal data, identify uncertain or generated content and leave final decisions with the teacher.

## 9. Current implementation boundary

As of this baseline:
- The app is hosted as a static GitHub Pages preview.
- Browser-local storage is the primary persistence mechanism.
- JSON export/import is the available manual cross-device handoff.
- A production account system, shared multi-teacher database, cloud sync, authenticated real-time display sessions and production AI services are not established by the static preview.
- External tools may be listed and opened, but this does not make them integrated.
- Native features must be labeled accurately as implemented, prototype, planned or unavailable.

Any future feature that needs a backend must include its service, authentication, permission, cost, privacy and maintenance plan before being represented as operational.

## 10. Non-goals and explicit exclusions

- Replacing a school's official student information system or gradebook without an approved integration.
- Making high-stakes educational decisions autonomously.
- Sending parent/guardian or staff communications without teacher review.
- Scraping, copying or republishing third-party tools or protected content.
- Promising that every external monitor or wireless protocol works with every device.
- Collecting student data merely because a feature could use it.
- Adding features that increase setup, duplicate entry or ongoing teacher administration without a clear benefit.

## 11. Global acceptance criteria

A feature is not complete merely because its screen exists. Each applicable item must pass:
1. Purpose and target user are clear.
2. Main workflow works end to end.
3. Create, edit, reopen, duplicate and delete/archive behave correctly where relevant.
4. Validation, empty, loading, success and error states are present.
5. Save status and storage scope are explicit.
6. Existing data remains readable and migration is tested.
7. Related modules reuse existing information rather than request duplicate entry.
8. Keyboard, touch and responsive layouts work on supported screen sizes.
9. Privacy and permission boundaries are tested.
10. Export/print/recovery paths work where relevant.
11. Source checks and browser/device checks are recorded separately.
12. Documentation and release notes match the actual implementation.

## 12. 50-step delivery map

| Range | Workstream | Steps |
|---|---|---|
| 01–05 | Product foundation and shared platform | 01 requirements; 02 AUTO WORK CENTER; 03 TOOLBOX; 04 DISPLAY CENTER; 05 shared platform foundation |
| 06–12 | Lesson and material creation | 06 LESSON STUDIO; 07 lesson flow; 08 MATERIAL STUDIO; 09 templates; 10 slides/documents; 11 DIGITAL BOARD; 12 board library/export |
| 13–18 | Tests and assessment | 13 TEST LAB; 14 question bank; 15 answer/score rules; 16 marking support; 17 aggregation; 18 analysis |
| 19–25 | Class and school operations | 19 CLASS MANAGER; 20 roster model; 21 attendance/duties; 22 seating; 23 events; 24 teams/roles; 25 SCHOOL MANAGER |
| 26–31 | Connected classroom | 26 external display; 27 teacher/student view split; 28 timetable display; 29 AUTO CLASSROOM; 30 classroom tools; 31 announcements |
| 32–37 | AI and automation | 32 AI ASSISTANT; 33 document drafting; 34 material generation; 35 workflow automation; 36 schedule automation; 37 cross-module workflows |
| 38–41 | Integrations and extension | 38 official service integrations; 39 file interoperability; 40 TOOLBOX curation; 41 API/extension foundation |
| 42–44 | Workload measurement | 42 work-time analytics; 43 overtime/workload comparison; 44 improvement suggestions |
| 45–47 | UX and accessibility | 45 full UI refinement; 46 multi-device optimization; 47 accessibility |
| 48–50 | Security and release | 48 security/permissions; 49 full regression testing; 50 release and operational validation |

## 13. STEP 01 completion checklist

- [x] Existing repository, public URL and current product documents inspected
- [x] Product mission and target users defined
- [x] Native / integration / external directory / AI automation boundaries defined
- [x] Core user journeys defined
- [x] Shared data principles defined
- [x] External display requirements defined
- [x] Privacy and current prototype limitations documented
- [x] Global acceptance criteria defined
- [x] 50-step delivery map recorded
- [ ] Review this baseline against actual user priorities before treating it as a frozen specification

## 14. Next step

STEP 02 — AUTO WORK CENTER: inspect existing task/document workflows, map current data structures and storage keys, then implement a unified work queue and automation flow without breaking existing records.
