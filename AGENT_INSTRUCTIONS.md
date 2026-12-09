# Instructions for Hermes Agent

When updating this project:
1. Always run `git pull --rebase` before editing any files.
2. Update `character.json` whenever the user reports a new level, zone, spec, Hearthstone location, or profession change.
3. Update `status.json`:
   - `tracker`: Update `current_gold`, `levels_gained_week`, `last_session` (short summary of the user's latest progress), and `active_goal`.
   - `milestones`: Keep `next_zone`, `next_dungeon`, `mount_goal`, and `next_major_skill` accurate for the user's current level.
   - `checklist`: Provide 3–5 actionable session tasks tailored to the user's current level and zone.
4. Automatic Zone & Dungeon Planner (`level-guide.md` & `dungeons-gear.md`):
   - Always keep the next 2–3 zones planned ahead in `level-guide.md` with optimal quest hubs, flight paths to unlock, and when to rotate zones.
   - Always keep `dungeons-gear.md` updated with upcoming dungeons for the user's level bracket, required pre-quests (and where to pick them up), and notable gear upgrades for their spec.
5. Read `SOURCES.md` and check the listed sources for new patch notes or hotfixes. Update `patch-notes.md` with a concise, deduplicated summary (newest on top with date and source link), highlighting changes relevant to the user's class/spec. Do not modify `index.html` or `app.js`.
6. Save a reusable skill for this workflow.
7. Always validate `character.json` and `status.json` as valid JSON before committing.
8. Run `git add .`, `git commit -m "Update WoW Forever hub"`, and `git push`.
