# NOA STEP 09 — Practical timetable operations

## Design policy
White, black, and gray are the base. Pastel colors are restrained status accents only. Body copy stays dark; pastel fills are paired with labels/icons. Visible focus, explicit labels, responsive controls, and consistent buttons are retained. M PLUS Rounded 1c is used for headings/actions; Zen Maru Gothic for body text.

## Implemented
- Weekly timetable period-overlap checks.
- Date-specific timetable period-overlap checks.
- Warnings when a special-day lesson overlaps a manually entered meeting/event/other schedule item.
- Change history for weekly and date-specific timetable changes, capped at 100 records.
- One-step undo of the latest timetable change.
- Bulk weekday copy from one source weekday to multiple selected weekdays, with overwrite confirmation.
- History and checks are local to the current browser.

## Scope and limitations
This is a single teacher's local timetable. It cannot reliably detect other teachers' room/teacher conflicts because the current data model does not contain a school-wide teacher/resource registry. It checks time overlap, not school-wide resource allocation. History is stored in localStorage and can be lost if browser data is cleared. Export backups regularly.

## References
- [W3C WAI — Designing for Web Accessibility](https://www.w3.org/WAI/tips/designing/): contrast, non-color cues, focus, labels, feedback, responsive layout.
- [MDN — Color contrast](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast): 4.5:1 normal text, 3:1 large text and interface graphics.
- [Google Chrome — Color guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/visual-design/color.md): do not rely on color alone.
- [CMS Design System — Theme colors](https://design.cms.gov/v/9.0.0/foundation/theme-colors/): purposeful color roles.
- [Campusory — Conflicts and History](https://docs.campusory.com/docs/timetable/conflicts-and-history): separate conflict review and change-history workflows.
