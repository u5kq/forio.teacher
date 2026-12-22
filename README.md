# forio.teacher

**教育現場の仕事を、ひとつの場所から。**

forio.teacher は、授業づくり・教材制作・教室運営・校内業務を支援する総合プラットフォームです。

- Current version: **v0.2.0**
- Stage: Initial prototype / foundation
- Repository: Public / `main`

## Product principles
1. Teacher-first: 日々の業務に沿った、迷わず使える設計。
2. One workspace: 授業・教材・クラス・校内業務を統合。
3. Multi-device: PC、タブレット、スマートフォン、教室の大型画面を想定。
4. Reliable by design: 接続・保存状態・エラーを明確に伝える。
5. Privacy first: 初期開発はサンプルデータ中心。実在する生徒情報は扱わない。

## Core modules

| Module | Purpose | Status |
|---|---|---|
| Dashboard | 今日の業務・ショートカット | Prototype |
| DIGITAL BOARD | TV display and teacher control | Initial prototype |
| Materials | Worksheets and teaching materials | Planned |
| Tests | Tests, answer keys and explanations | Planned |
| Classes | Class and classroom operations | Planned |
| Schedule | Timetables, lessons and deadlines | Planned |
| Staff space | Notices and shared documents | Planned |
| AI support | Drafting and routine-work assistance | Planned |

## Getting started
The DIGITAL BOARD prototype syncs between tabs in the same browser profile using local browser storage. Cross-device / cross-network realtime sync, authentication, server database and real student-data storage are not included. Open `index.html` in a modern browser or serve the repository root with a static web server.

## Structure
```
.
├── index.html
├── assets/ (styles.css, app.js)
├── docs/ (ARCHITECTURE.md, ROADMAP.md)
└── CHANGELOG.md
```

## Versioning
The application version is displayed in the footer. Every update must change the displayed version and add a newest-first entry to `CHANGELOG.md`.

## Privacy and security
Do not enter real student names, grades, attendance records, contact details, or other personal information into this prototype. Before real-world use, authentication, authorization, secure storage, auditability, retention, backups, and school-policy review are required.

## License
No open-source license has been selected. Public visibility does not automatically grant reuse or redistribution rights.
