# Architecture

## Current prototype
The first milestone is a static responsive front-end. Screens are modular so future capabilities can be developed independently.

## Planned layers
- Presentation: responsive UI for desktop, tablet, phone and classroom display.
- Modules: dashboard, DIGITAL BOARD, materials, tests, classes, schedule, staff space and AI support.
- Application services: identity, permissions, documents, notifications and synchronization.
- Data layer: validated persistence, backups, retention and export.
- Realtime layer: state distribution between teacher-control and classroom-display clients.

## DIGITAL BOARD
A dedicated display route should run on the classroom TV while a separate teacher-control route runs on a trusted device. The display subscribes to room/session state and renders the latest published board state. Evaluate a managed realtime service or WebSocket signaling; WebRTC is not required for simple state synchronization by default.

Test target TV browsers and devices. Do not assume a browser tab can stay alive indefinitely in the background or automatically wake a television.

## Security before real deployment
- Authentication and role-based authorization.
- Room-level access controls and revocable pairing.
- Encrypted transport and secure secret management.
- No public exposure of student personal information.
- Audit events, retention/deletion rules and backups.
- School-policy and applicable legal review.

## Compatibility
Test current Chrome, Safari, iOS/iPadOS Safari, Android browsers, and actual TV browser / casting setups.
