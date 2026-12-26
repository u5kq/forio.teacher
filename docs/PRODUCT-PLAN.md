# Product plan — NOA

## Product goal
A teacher workspace that reduces context switching across lesson preparation, classroom delivery, class administration, staff coordination and routine paperwork.

## Evidence and reference boundary
The requested Staffroom Desk product page (https://staffroom-desk.jp/products/staffroom-desk/) could not be retrieved in this environment, and indexed search did not expose its feature list. Therefore this plan does not claim feature parity or attribute unverified features to that product. Use user-provided screenshots or page text to complete a precise comparison.

## Product principles
- Start from the teacher's daily workflow, not a list of disconnected tools.
- Every module must have a clear input, saved record, next action, and useful output.
- Make status, owner, due date, visibility, and save location explicit.
- Use one consistent page frame: compact header, clear title, one-line purpose, task tabs, working area, records, related actions.
- No decorative empty cards, unexplained bars, fake connectivity indicators, or placeholder controls.
- Mobile and tablet layouts must remain top-aligned, width-contained, and usable by touch.
- The preview stores data locally. Do not enter real student/staff personal data.

## Capability map — current repository audit
Legend: Local = implemented in this browser; Draft = local draft workflow; Shell = navigation/description or limited action; Planned = not implemented as a real shared/production service.

| Area | Current state | Next product work |
|---|---|---|
| Home dashboard | Local summaries and links | Agenda by date, due-soon queue, recent work, quick capture; all counts derived from real local records |
| Staffroom Desk | Local workflow with priority, next action, source, due date, status, search, edit, pin, archive, restore and export | Add date-aware views, task-to-calendar links, reminders, recurring items and improved review/hand-off |
| Worksheet / materials | Draft create, edit, duplicate, search, export via workbench | Structured question editor, reusable question bank, image/diagram placement, page layout, print preview |
| Tests | Draft workbench | Section/question builder, point allocation, total validation, test variants, answer-sheet output |
| Answers / rubrics | Draft workbench | Link to a test, answer-by-question, explanation, partial-credit rubric, consistency check |
| Lesson plan | Draft workbench | Unit sequence, lesson timing, objective, assessment, materials, reusable templates |
| Lesson delivery | Draft workbench | Live lesson agenda, timer, board launch, teacher notes, post-lesson handoff |
| DIGITAL BOARD / BOARD STUDIO | Local drawing and display prototype | Reliable room display handoff, reconnect state, export/import, accessibility and device testing |
| Board / material sharing | Draft workbench | Link or file handoff, visibility and expiry controls; authenticated sharing only after backend exists |
| Timer | Local countdown | Presets, sound/visual alerts, full-screen mode, multiple activity segments |
| QR distribution | Draft workflow | Generate QR from validated URL, preview destination, expiry and access notes; avoid implying secure access control |
| Class roster | Draft-only sample records | Class structure and import/export design; real personal data blocked until approved secure service |
| Attendance | Draft-only sample records | Daily roll, reason/status codes, class summary, correction log; no real records in public preview |
| Submissions | Draft workbench | Assignment list, due dates, submitted/checked/returned states, overdue filter |
| Grading | Draft workbench | Rubric, points, CSV import/export, totals and validation; no real student scores in public preview |
| Announcements | Local drafts | Audience, publish window, read/acknowledgement state; actual distribution needs identity/backend |
| Teacher files | Draft metadata and links | Shared folders, tags, version history, permissions and expiry; backend required |
| Schedule | Local personal events | Week/day views, recurring events, categories, reminders and task links |
| Shared board | Draft workbench | Columns, cards, assignees, comments and change history; multi-user collaboration needs backend |
| Network sharing | JSON export/import and OS share sheet | Document handoff accurately; later add authenticated device pairing and sync service |
| Documents | Draft workbench | Templates, page preview, print/PDF, versioning |
| Data tools | Local backup/restore | Schema validation, preview before restore, partial restore, error recovery |
| Routine work | Draft workbench | Repeatable checklists, due rules, reusable templates |
| AI writing support | Prompt-preparation draft only | Clearly distinguish prompt drafting from actual AI generation; external AI service requires explicit integration |
| Settings / help | Local settings and guidance | Data controls, accessibility, diagnostics, privacy and backup explanations |

## Shared page contract
Each real module should provide:
1. A single clear title and concise purpose.
2. A primary action that creates or starts the relevant work.
3. A record list with search, useful filters, sort and empty state.
4. Edit, duplicate, archive/delete and export where appropriate.
5. Status and save-location feedback that reflects actual behavior.
6. A related-workflow link that carries context only when implemented.
7. Responsive layout with no unexplained whitespace, overflow or inert buttons.

## Staffroom Desk target workflow
- Capture: quick-add a request, paper circulation, meeting follow-up or preparation item.
- Triage: classify by category, priority, due date, owner and source.
- Process: move through Inbox → Planned → In progress → Waiting → Done.
- Connect: create a related calendar event or document reference without duplicating the same record.
- Review: today, overdue, waiting, due soon, completed and archived views.
- Handoff: export a safe backup; shared assignments require authenticated multi-user storage and audit history.

## Wi-Fi and multi-device roadmap
Phase 1: reliable local save plus validated JSON backup/restore and OS share-sheet handoff.
Phase 2: same-network device pairing with short-lived codes, explicit approval, TLS, device revocation and transfer logs.
Phase 3: optional authenticated sync service with role-based access, conflict resolution, offline queue and audit history.
A browser being online is not proof that two devices are on the same Wi-Fi. Never show a connected/synced state unless the connection is actually established.

## Release gates
- No release based only on CSS syntax: verify every page at desktop, iPad landscape/portrait and phone widths.
- Test all navigation, save/edit/delete/export/import and empty/error states.
- Check console errors, horizontal overflow, focus order, keyboard and touch targets.
- Confirm all release labels, asset query versions, manifest and Service Worker cache names match.
- Distinguish source checks, automated browser checks and physical-device checks in release notes.
