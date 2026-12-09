The purpose is to create a easy overview for myself to keep track of which zones and what i should do at different levelranges in wow forever. It will also show which hotfixes and updates have been deployed.

# WoW Forever – Personal Hub & Leveling Guide

A personal dashboard and leveling companion for **WoW Forever**, automatically maintained and updated by **Hermes Agent**.

## What This Project Does
* **Automated Patch Notes:** Regularly fetches, summarizes, and logs the latest WoW Forever updates so I always have a clean overview of changes.
* **Dynamic Leveling Guide:** Tracks my current character progress, active zone, quest routes, and next destinations as I level up.
* **Accessible Anywhere:** Hosted via GitHub Pages so I can check notes and plan routes from any browser or device.

## Tech Stack & Tools
* **Frontend:** Static HTML, CSS, and JavaScript with client-side Markdown rendering (`marked.js`).
* **Content & Data:** Plain Markdown files (`patch-notes.md` and `level-guide.md`) for easy reading and version control.
* **Automation:** [Hermes Agent](https://github.com) (Nous Research) running scheduled tasks (cron jobs) and custom skills to fetch updates and commit changes.
* **Hosting & Sync:** GitHub + GitHub Pages for automatic deployment on every push.

## Project Structure
* `index.html` – Main web interface with tabs for Patch Notes and Leveling Guide.
* `patch-notes.md` – Summarized patch notes maintained by Hermes.
* `level-guide.md` – Personal leveling route and zone recommendations.
* `AGENT_INSTRUCTIONS.md` – Workflow rules and formatting guidelines for Hermes Agent.
