# NOA

**教育現場の仕事を、ひとつの場所から。**

NOA（旧名称：forio.teacher）は、授業づくり・教材制作・教室運営・校内業務を支援する総合プラットフォームです。

- Current version: **v0.44.0**
- Stage: Interactive local-first prototype
- Repository: Public / `main`

## Device sharing status
- Current cross-device handoff: export/import a JSON backup; transfer it through a trusted local Wi-Fi file-sharing method.
- Direct Wi-Fi pairing and live synchronization are not implemented in this static GitHub Pages preview. They require an authenticated signaling/sync service or a separately hosted local-network service, with access controls and conflict handling.

## Product strategy\nSee [docs/PRODUCT-STRATEGY.md](docs/PRODUCT-STRATEGY.md) for the evidence-based problem map, product architecture and phased roadmap.\n\n## Dashboard overview
- Horizontal task-category navigation for quick access to teaching, classroom, collaboration and daily workflow modules.
- Local summary cards for incomplete tasks, saved library items, registered events and announcements.

## Full renewal roadmap

See [docs/NOA-REBUILD-PLAN.md](docs/NOA-REBUILD-PLAN.md) for the teacher-first rebuild phases, feature acceptance criteria and release gates.

## Product principles
1. Teacher-first: 日々の業務に沿った、迷わず使える設計。
2. One workspace: 授業・教材・クラス・校内業務を統合。
3. Multi-device: PC、タブレット、スマートフォン、教室の大型画面を想定。
4. Reliable by design: 接続・保存状態・エラーを明確に伝える。
5. Privacy first: 初期開発はサンプルデータ中心。実在する生徒情報は扱わない。

## Information architecture

1. Home — 今日の準備デスク、タスク、授業メモ、今日の時間割、ショートカット、開発状態
2. Teaching — DIGITAL BOARD、教材・プリント、テスト制作
3. Classroom — クラス管理、時間割・予定
4. Staff — 校内共有、AIアシスタント
5. Support — 設定・ヘルプ

The navigation is organized around teacher tasks rather than technical subsystems. Planned modules are clearly labeled until implemented.

## Staffroom Desk\n\n- Personal local-first work queue for requests, documents, reminders and classroom preparation.\n- Tracks category, due date, note, priority and status (open / doing / done).\n- Search, filter, summary counts and JSON export.\n- Local browser storage only; no staff-wide synchronization or production personal-data handling.\n\n## Core modules

- My Library: local draft creation, editing, duplication, search, print, and JSON export.
- BOARD STUDIO lesson library: save, open, delete, and portable JSON import/export.
- Command palette: Ctrl/Cmd+K quick actions and module navigation.
- Home agenda: the next seven days of locally saved events, sorted by date and time.
- Local backup/restore: browser-local tasks, notes, schedule and library data.
- Classroom timer, personal schedule and local notice drafts.
- Automatic bell schedule is configured inside Workspace Settings with weekday/time rules, local persistence, volume control and browser-based synthesized chime audio (requires the workspace to remain open and user audio activation).


| Module | Purpose | Status |
|---|---|---|
| Dashboard | 今日の業務・ショートカット | Prototype |
| DIGITAL BOARD | TV display, drawing studio and teacher control | Local prototype |
| Materials | Worksheets and teaching materials | Planned |
| Tests | Tests, answer keys and explanations | Planned |
| Classes | Class and classroom operations | Planned |
| Schedule | Timetables, lessons and deadlines | Planned |
| Staff space | Notices and shared documents | Planned |
| Automatic bell | Weekday/time-based classroom chime schedule | Local prototype |
| AI support | Drafting and routine-work assistance | Planned |

## Getting started
BOARD STUDIO supports pen, marker, eraser, basic shapes, text, image placement, PDF preview, multiple pages, undo/redo, browser-local lesson library, mobile inspector access and keyboard shortcuts. The display can show the saved board snapshot within the same browser profile. All HTML pages display the shared current release number. QR pairing, cross-device / cross-network realtime sync, cloud storage, authentication and real student-data storage are not included. Lesson files can be moved between devices by exporting and importing JSON files. Open `index.html` in a modern browser or serve the repository root with a static web server.

## Structure
```
.
├── index.html\n├── studio.html\n├── board.html\n├── control.html\n├── manifest.webmanifest
├── assets/ (styles.css, app.js, icon.svg, studio.css, studio.js, board.css, board.js)
├── docs/ (ARCHITECTURE.md, ROADMAP.md)
└── CHANGELOG.md
```

## Versioning
The application version is displayed in the footer. Every update must change the displayed version and add a newest-first entry to `CHANGELOG.md`.

## Privacy and security
Do not enter real student names, grades, attendance records, contact details, or other personal information into this prototype. Before real-world use, authentication, authorization, secure storage, auditability, retention, backups, and school-policy review are required.

## License
No open-source license has been selected. Public visibility does not automatically grant reuse or redistribution rights.
