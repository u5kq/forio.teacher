# NOA STEP 08 — Schedule & Timetable Exceptions

## What changed
- Date-specific timetable overrides are stored separately from the recurring weekly timetable.
- Create a special timetable for a selected date by copying that weekday's regular periods.
- Each period can be kept normal, changed, cancelled, or marked as a make-up lesson.
- Make-up entries can record the original date.
- Period names and start/end times can be adjusted for a one-day shortened or extended schedule.
- Schedule month/week/day views resolve the date-specific timetable first, then fall back to the weekly timetable.
- The home dashboard uses the same date-specific data for today's lesson list.
- Clicking a special lesson in the calendar opens the matching date in the timetable editor.
- Timetable JSON backup now includes both the recurring timetable and date-specific overrides.

## Storage
- Weekly timetable: `noa.timetable.v1`
- Date-specific overrides: `noa.timetable.exceptions.v1`
- Schedule events: `noa.schedule.events.v1`
- Templates: `noa.timetable.templates.v1`

All records remain in the current browser's local storage. There is no account sync, cloud backup, school-wide publishing, or multi-user collaboration in this step. Export the JSON backup regularly.

## Interaction and visual references
The layout and interaction choices were informed by:
- [Planbook — Teachers](https://www.planbook.com/teachers): weekly/cycle schedules, alternate days, adding/removing an individual class, and moving/copying lessons.
- [DreamClass — Scheduling & Timetables](https://www.dreamclass.io/feature/scheduling-timetables/): recurring and one-off lessons, periods, school events, and conflict-aware scheduling as a future direction.
- [Google Calendar Help — recurring events](https://support.google.com/calendar/answer/37115?hl=en): separating a single occurrence from the recurring series.
- [Microsoft Support — calendar appearance](https://support.microsoft.com/ja-jp/outlook/change-the-appearance-of-your-calendar): day/week/month views and adjustable typography.
- [Microsoft Support — color categories](https://support.microsoft.com/ja-jp/outlook/calendar/assign-a-color-category-to-a-calendar-event-in-outlook): visual category recognition.
- [Material Design 3 — date picker guidance](https://m3.material.io/components/date-pickers/overview): clear date selection and accessible input patterns.

## Design system
- Display/headings and action buttons: M PLUS Rounded 1c.
- Main text and dense schedule details: Zen Maru Gothic.
- Consistent pastel status colors, clear labels, visible keyboard focus, and larger touch targets on mobile.
- No external UI framework or calendar dependency is added.
