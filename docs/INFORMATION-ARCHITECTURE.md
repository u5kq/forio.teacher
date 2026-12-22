# forio.teacher — Information Architecture

## Product principle
A teacher should be able to reach the next task in one or two actions. The interface stays calm and compact; complexity belongs inside focused workspaces, not on the home screen. A single piece of information should be entered once and reused with explicit permissions.

## Global shell
- Home: today's work, urgent deadlines, next lessons, recent files, pinned shortcuts.
- Global search: search functions, lessons, materials, documents and shared resources.
- Notifications: mentions, announcements, due dates, share invitations and device status.
- Quick create: worksheet, test, lesson plan, document, notice, timer.
- Workspace switcher: school / department / grade / personal space (future authenticated release).
- Settings and Help: always available, separate from teaching tools.

## Primary navigation

### 1. 授業をつくる — PLAN & CREATE
1. 教材・プリント制作
   - A4/A3/B5 page setup, margins, columns, headers/footers
   - question blocks, drag reorder, shared stimulus passages, images, maps, charts, tables, diagrams
   - subject/grade/unit templates, reusable question bank, print preview, PDF export
   - accessibility: readable type sizes, grayscale-friendly patterns, alt text
2. テスト制作
   - sections and subquestions, points, difficulty, learning objective mapping
   - question bank reuse, randomized variants, paper layout, answer sheet
   - versioning and duplicate detection
3. 解答・解説制作
   - model answers, scoring rubric, partial-credit rules, common misconceptions
   - link answer/explanation to each question; separate teacher and student versions
4. 授業計画
   - unit map, yearly/term plan, lesson objectives, assessment plan, materials checklist
   - lesson template, time allocation, reflection and next-step notes

### 2. 授業を進める — TEACH
1. 授業を進める: lesson timeline, activity steps, teacher prompts, transitions, quick launch.
2. DIGITAL BOARD: teacher editor and a separate display-only page.
3. 板書・資料共有: attach prepared materials to a lesson, create a view-only student link or QR.
4. タイマー: activity presets, interval timer, quiet visual countdown; control on teacher device.
5. QRコード配布: link/file/session QR, expiry, revoke, audience scope, scan preview.

### 3. クラスを管理する — CLASS
1. クラス名簿: class groups, import/export, minimum necessary fields.
2. 出欠管理: attendance states, date view, correction history, export.
3. 提出物管理: assignments, due dates, submission state, reminders, return status.
4. 採点・集計補助: rubric, score entry, formulas, distribution and export.
Sensitive student records must not be used in the public prototype. Production use requires school approval, authentication, access controls, audit and retention policies.

### 4. 学校内で共有する — STAFF & COLLABORATION
1. 校内お知らせ: audience, priority, read confirmation, expiry.
2. 先生同士の資料共有: searchable library, subject/grade/tags, preview, owner, version, reuse/copy, comment and access scope.
3. スケジュール: personal, class, grade, school calendars; recurring events, deadlines, conflict view.
4. 共有ボード: sticky notes, agenda, ideas, meeting action items, owners and due dates.
5. ネットワーク共有: school workspace, room/display pairing, connected devices, transfer queue, sync state, revocation and audit trail.

### 5. 日常業務を効率化する — OPERATIONS
1. 書類・文書制作: letters, reports, meeting agendas/minutes, forms and templates.
2. データ整理: CSV import/export, column mapping, duplicate checks, filters, safe previews.
3. 定型業務補助: checklists, reusable workflows, recurring reminders, batch operations with confirmation.
4. AIによる文章作成支援: draft, rewrite, summarize, tone adjustment, proofreading and structured extraction. Never silently send or publish; teacher reviews before use.

### 6. システム — SETTINGS & HELP
- アカウント: profile, sign-in methods, workspace membership, role.
- 表示: theme, density, font size, language, reduced motion, home shortcuts.
- 通知: in-app/email preferences, quiet hours, priority.
- 保存とデータ: storage destination, export, import, backup, restore, retention and deletion.
- ネットワーク: connection health, pairing, allowed domains, offline behavior.
- 端末: registered displays, names, last seen, revoke, session expiry.
- 権限とセキュリティ: roles, sharing scopes, audit history, session management.
- AI設定: approved tools, data boundary, history, teacher confirmation.
- ヘルプ: search, tutorials, keyboard shortcuts, troubleshooting, status page.

## DIGITAL BOARD display contract
The classroom display is not an app dashboard. It must show only the teacher-authored board content: writing, shapes, placed images/documents and selected lesson material. No logo, navigation, menus, toolbar, cursor controls, device list, timer, clock, connection badge or app chrome. All editing and controls stay on the teacher device. Display page should fit the available screen, use large legible content, and recover gracefully after reconnect. A blank board is preferable to showing demo copy as if it were live teaching content.

## Network and sharing model
- Workspace: school / department / grade / class / personal.
- Roles: workspace admin, teacher/editor, viewer, temporary guest. Permissions are least-privilege.
- Pairing: teacher signs in, creates short-lived QR or code, display confirms pairing, session can be revoked at any time.
- Transport: HTTPS APIs for durable records; authenticated realtime channel for board and presence; reconnect with bounded retry and explicit sync conflict handling.
- Persistence: server-side database with tenant isolation, encryption in transit/at rest, backups, retention and deletion policy.
- Sharing: owner, audience, view/edit rights, expiry, download permission, version history.
- Audit: sign-in, pairing, permission change, export, share and deletion events.
- Offline: local draft queue, clear pending/synced/conflict states; never imply cloud sync when offline.
- Privacy: collect minimum data; student names/attendance/grades require school authorization and strict role checks. Do not use real personal data in public preview.

## Shared data relationships
Lesson → lesson plan → materials → test → answer/explanation → board session.
Class → roster → attendance → assignments/submissions → grading.
Workspace → members/roles → notices → shared files → schedule → shared boards.
Device → pairing session → display target → active board session.

## Build sequence
1. Usable shell, navigation, search, settings and help.
2. Local-first lesson/material creation and print/PDF output.
3. Lesson calendar, teacher file library and shared templates.
4. Board display/control split and reliable authenticated pairing.
5. Class workflows with permissions, audit and school-approved data model.
6. Staff collaboration and documents.
7. AI assistance with review-before-use and strict data boundaries.

## Release rule
A module is marked implemented only when its core workflow can be completed, data persistence is clear, empty/error/loading states exist, keyboard/mobile behavior is checked, and privacy implications are documented.
