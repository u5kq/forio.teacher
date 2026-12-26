# NOA STEP 05 — Home dashboard
## References reviewed
- Teacher dashboard systematic review: https://www.researchgate.net/publication/378919768_Design_Principles_for_Teacher_Dashboards_to_Support_In-Class_Learning
  - Prioritize simplicity, glanceability, modularity, and information that supports teacher judgment.
- Teacher dashboard UX case study: https://www.alexandratragut.com/teacherdashboard
  - Group related teacher work, surface key questions, and show summary before deeper detail.
- Teacher-focused workflow example: https://www.tithimondal.in/blog/designing-for-teachers-and-school-staff
  - Today's classes, pending work, and notices should be easy to scan.
- Material Design 3 color roles: https://m3.material.io/styles/color/roles
  - Use color semantically and preserve contrast; color is not the only status cue.

## Design decisions
- Start with today's overview, not a dense analytics wall.
- Three compact summary cards; then schedule and to-do; notices below.
- Keep schedule and notices explicitly labeled as sample content until real data modules exist.
- To-do list is functional and stored only in this browser/device via localStorage.
- No accounts, cloud sync, or real school/student data are connected in this step.
- Preserve keyboard navigation, mobile responsive layout, reduced-motion preferences, and existing typography.
