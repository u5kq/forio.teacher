# Product roadmap

## Workspace polish and performance (v0.14.0)
- [x] Browser back/forward navigation and mobile menu close behavior.
- [x] Pastel visual tokens across main workspace and board tools.
- [x] Replace main SVG and iOS home-screen app icons.
- [x] Cache core static assets for repeat visits and basic offline fallback.
- [x] Remove external font imports from board tools to avoid render-blocking third-party requests.
- [ ] Measure real load time and interaction on iPhone, iPad, desktop and classroom display.


## Display and navigation refinements (v0.10.0)
- [x] Remove duplicate network-sharing navigation entry.
- [x] Make DIGITAL BOARD display a clean content-only screen: no app header, logo, navigation, controls, clock, timer or connection status.
- [x] Prioritize board text and teacher-authored material image on the full display surface.
- [ ] Add true cross-device display pairing and realtime delivery.
- [ ] Add display-safe fallback, reconnect indicator in teacher control (not on the board), and remote screen lock.
\n\n## Full workspace architecture (v0.9.0)\n- [x] Navigation grouped by five teacher workflows plus system settings\n- [x] Individual module routes for materials, tests, answers, lesson plans, lesson flow, board, sharing, timer, QR, class roster, attendance, submissions, grading, announcements, teacher files, calendar, shared board, network, documents, data, routines and AI writing\n- [x] Network sharing and settings information architecture\n- [ ] Implement secure cloud identity, device pairing and multi-user synchronization\n- [ ] Implement each authoring and management workflow with shared data model\n\nProduct direction and research basis: [PRODUCT-STRATEGY.md](PRODUCT-STRATEGY.md).

## Identity and interface\n- [x] Simplified home: daily desk + four primary shortcuts, decorative/duplicated blocks removed
- [x] Original application icon and web manifest
- [x] Independent color system and BOARD STUDIO visual identity
- [x] Task-based navigation and grouped module directory\n- [x] Module search and clear planned/available status labels\n- [x] Home daily task list and lesson memo (browser-local prototype)
- [ ] Full design-system coverage across every module
- [x] Initial mobile inspector access and keyboard shortcuts
- [ ] Full accessibility and responsive QA across target devices

## DIGITAL BOARD
- [x] Dedicated classroom display view
- [x] Teacher control prototype
- [x] BOARD STUDIO with pen, marker, eraser, text and basic shapes
- [x] Image placement and PDF preview
- [x] Multiple pages, undo/redo and local lesson library
- [x] Fullscreen control
- [ ] QR pairing with expiring/revocable classroom session
- [ ] Cross-device and cross-network realtime synchronization
- [ ] Secure cloud persistence and reconnect handling
- [ ] Remote page control and display status
- [ ] Graph/table authoring and richer shape controls
- [ ] PDF page import and annotation layer

## Teaching tools
- [ ] Materials and worksheet editor
- [ ] Test and answer-key builder
- [ ] PDF export and print preview
- [ ] Reusable templates and asset library

## Classroom operations
- [x] Simple daily timetable entry (browser-local prototype)\n- [ ] Weekly timetable, recurring periods and calendar view
- [ ] Class tools and seating charts
- [ ] Assignment / submission workflow
- [ ] Aggregation and reporting tools

## Staff workspace
- [ ] Notices and shared documents
- [ ] Meeting notes and task tracking
- [ ] Role-aware collaboration

## Secure connected platform
- [ ] Authentication and permissions
- [ ] Secure persistence and backup
- [ ] Realtime collaboration
- [ ] Privacy, retention and audit controls
- [ ] AI-assisted workflows with safe data boundaries

## Release discipline
Each release updates the footer version, newest-first changelog and roadmap. Mark features complete only after implementation and verification.
