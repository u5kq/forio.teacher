# forio.teacher — Product strategy & research

Updated: 2026-12-22  
Purpose: Build a calm, teacher-first workspace that reduces avoidable work rather than adding another disconnected system.

## 1. What the research says

### Japan: teacher workload and stress
- OECD TALIS 2024 Japan country note: full-time lower-secondary teachers report 55.1 working hours per week, compared with the OECD average of 41.
- The most commonly reported stressors include excessive administrative work (63%), addressing parent/guardian concerns (56%), and keeping up with changing requirements (43%).
- Teachers report 8.2 hours per week preparing lessons and 5.2 hours on administrative work.
Source: OECD, Results from TALIS 2024 — Japan. https://www.oecd.org/en/publications/results-from-talis-2024-country-notes_e127f9e2-en/japan_b48b1dd7-en.html

### Japan: school work reform
- MEXT's FY2025 education-board survey reports average monthly overtime at approximately 31 hours for elementary teachers, 40 hours for junior-high teachers, and 33 hours for high-school teachers (FY2024 data).
- MEXT emphasizes workload visibility and the division/optimization of school and teacher responsibilities.
Source: MEXT, FY2025 survey on work-style reform in schools (published March 2026). https://www.mext.go.jp/content/20260304-mxt_kyoikujinzai01-000047785_1.pdf

### Digital tools can create new work
- A National Institute for Educational Policy Research report explains that ICT can streamline lesson preparation, materials, attendance and communication, but onboarding, authoring and system management can also add work.
Source: NIER, 2025 research report on teacher work and ICT. https://www.nier.go.jp/05_kenkyu_seika/pdf_seika/r06/r060709_03_honbun.pdf

### System fragmentation and double entry
- A 2026 survey release focused on younger junior-/senior-high teachers reports difficulty sharing data across systems (37.5%), repeated entry of the same information (30.0%), and inconsistent operation between tools (25.4%). It also reports paper-to-system transcription (35.1%) and manual aggregation (30.6%) as inefficient tasks.
- This is a targeted survey of younger teachers, not a representative survey of all teachers; treat it as a useful signal, not a universal estimate.
Source: Systech IT Solutions survey release, 24 Nov 2026, published by Yokohama Keizai Shimbun. https://www.hamakei.com/index.php/release/689238/

### MEXT's implementation guidance
- MEXT's integrated school affairs system guide warns that introducing a system without redesigning workflows can create paper-plus-system double work, verification uncertainty, and temporary onboarding burdens.
Source: MEXT, Guide to joint procurement/use of integrated school affairs systems. https://www.mext.go.jp/content/20200804-mxt_jogai02-100003179_002.pdf

## 2. Product principles

1. One entry, reuse everywhere: avoid retyping class, lesson, material and schedule information.
2. Calm by default: home screen shows today's work and a few frequent actions; advanced tools live one level deeper.
3. Progressive disclosure: simple defaults, optional advanced controls, searchable commands and templates.
4. Interoperate before replacing: export/import and documented integration points; do not pretend to replace a school's official SIS/gradebook.
5. Trust before automation: show source, status, changes and uncertainty; human confirmation for grades, attendance, messages and official records.
6. Accessibility and resilience: keyboard support, readable contrast, responsive layout, print-friendly output, save status, recovery and offline-friendly drafts.
7. Privacy first: never use real student data in this public prototype. Before deployment, require authentication, role-based access, encryption, retention controls, audit logs, backups and school/board approval.

## 3. Information architecture — teacher tasks, not software categories

### A. TODAY / My Desk
- Today's timetable and lesson launch
- Prioritized task list, deadlines and reminders
- Quick notes and recent/reusable work
- A single "continue where I left off" area

### B. PLAN / Lesson planning
- Weekly timetable, lesson plans, unit maps and curriculum progress
- Reusable lesson templates and shared plans
- Lesson resources, board pages and handouts linked to the same lesson
- Room/equipment requests and preparation checklists

### C. CREATE / Teaching materials
- Worksheet and handout editor with reusable blocks
- Question bank with tags, difficulty, learning objectives and source/license metadata
- Diagrams, maps, graphs, tables, experiments and shared-source question sets
- Print preview, PDF export, accessible digital distribution
- Version history and duplicate/revise workflow

### D. ASSESS / Tests and feedback
- Test/quiz builder, answer key and explanation authoring
- Rubric and criteria builder
- Marking workflow, comment bank and feedback drafts
- Aggregation/import/export with explicit validation and human review
- No automated high-stakes decisions or unreviewed grade changes

### E. CLASS / Classroom support
- Class overview, seating chart and group maker
- Attendance/late/early-leave workflow (only after approved integration and access controls)
- Assignment distribution, submission status and missing-work follow-up
- Learning/participation notes with minimal-data design
- Student support and meeting preparation, with restricted permissions

### F. CONNECT / Communication and collaboration
- Parent/guardian communication drafts, templates and contact history
- Staff announcements, shared files, meeting notes and action items
- Event/field-trip planning, forms, permission workflows and checklists
- Shared calendars and handover notes
- Delivery/read status only when supported by an actual messaging provider

### G. OPERATE / School operations
- Forms, requests, approvals and document templates
- Equipment/facility booking and inventory
- Duty/rotation schedules, events and annual calendar
- Workload and recurring-task visibility
- Exportable reports and audit-friendly change history

### H. SUPPORT / Personal workflow and help
- Search across tools and content
- AI drafting/summarizing with privacy boundaries and source citations
- Guided onboarding, role-specific help and accessible quick mode
- Preferences, data portability, backups and connected services

## 4. Problem → design response

| Observed pain | Product response | Guardrail |
|---|---|---|
| Admin work and changing requirements | reusable forms, checklists, deadline dashboard, versioned templates | never silently submit official forms |
| Parent/guardian communication stress | response templates, message drafts, follow-up reminders | teacher reviews every outgoing message |
| Lesson preparation time | lesson-linked plans, materials, board and reusable templates | no claims that AI output is classroom-ready |
| Duplicate entry and disconnected tools | shared records, CSV/PDF import-export, integration adapters | field mapping and duplicate detection before import |
| Paper + digital double work | print-ready output and digital distribution from one source | preserve print workflow where required |
| Manual marking and aggregation | rubric, comment bank, assisted aggregation and validation | human checks all marks and official results |
| Different digital skill levels | simple mode, guided setup, consistent controls | no forced complex onboarding |
| Finding files and latest versions | one searchable library, tags, ownership and version history | clear permissions and retention |
| Classroom behavior/support | structured observation notes and meeting prep | sensitive notes access-restricted; minimal collection |

## 5. Priorities

### P0 — foundation and trust
- Simple home, global search, consistent navigation and accessible responsive design
- Local-first drafts with visible save state, export/import and recovery
- Shared data model for class, lesson, timetable, materials and tasks
- Clear "prototype / planned / available" status labels
- Privacy model and threat review before real school data

### P1 — daily teacher value
- Weekly timetable and calendar
- Lesson planner linked to materials and digital board
- Worksheet editor and reusable material library
- Test builder, answer key and rubric
- Shared templates, print preview and PDF export

### P2 — class and staff operations
- Assignment and submission workflows
- Class tools, seating/group planning and support notes
- Parent communication drafts and staff hub
- Meeting notes, requests, event planning and facility booking

### P3 — integrations and intelligence
- Approved SIS/LMS/calendar/storage integrations
- Secure multi-user collaboration and cross-device sync
- AI assistant with citations, data minimization and approval gates
- Aggregation and workflow automation after permissions and audit are ready

## 6. What not to build

- Another isolated tool that makes teachers enter the same data twice.
- A huge dashboard full of cards, charts and status widgets.
- AI features that make up facts, send messages or change grades without review.
- A fake "cloud sync" or "live" label for browser-local data.
- A replacement for official school records without formal integration, security and approval.
- Features whose only value is adding more clicks or requiring teachers to learn another workflow.

## 7. Evidence limitations

Public surveys differ in sample, population and question wording. OECD TALIS is the broad international benchmark; MEXT reports official workload indicators; the 2026 young-teacher survey is narrower and should not be generalized to all staff. This strategy is a product hypothesis to validate with teacher interviews and usability tests, not proof that one app can solve every structural staffing or policy problem.
