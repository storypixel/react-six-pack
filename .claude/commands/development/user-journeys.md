Please document the Calcuweighter user experience as clear, end-to-end user journeys.

## Instructions
1. Read the canonical UX docs:
   - `docs/calcuweighter/ui-spec.md`
   - `docs/calcuweighter/screens/00-overview.md`
   - `docs/calcuweighter/screens/02-home.md`
   - `docs/calcuweighter/screens/07-add-pr.md`
   - `docs/calcuweighter/screens/10-plate-loader.md`
   - `docs/calcuweighter/screens/09-settings.md`
   - `docs/calcuweighter/voice-camera-architecture.md`
2. Capture the primary journeys with step-by-step clarity and explicit screen IDs:
   - First launch (empty state) to first PR and percentages
   - Daily workout flow (select percentages, view plate breakdown, adjust)
   - Edit PR weight
   - Save/clear workout and warmup toggle
   - Settings and equipment access
   - Premium flows: voice input and camera scan (including share of translated results)
3. Include a short navigation map table (From -> Action -> To) for key paths.
4. Call out assumptions and legacy flows that are not implemented (per `ui-spec.md`).

## Output
- Create `docs/calcuweighter/user-journeys.md`
- Do not edit other files.
- Keep language concise and unambiguous.
