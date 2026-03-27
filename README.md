# Winston Companion Vision 2 – Example HITL Agent

A prototype with two entry modes: **Focussed** (HITL actions) and **Curious** (Q&A, knowledge base, analytics). Source: [tyfairclough-sr/winston_companion_vision_2](https://github.com/tyfairclough-sr/winston_companion_vision_2).

## Flow

**Start:** User opens Companion and chooses a mode.

- **Focussed mode**  
  1. User sees an alert banner: “You have N action(s) awaiting your confirmation” with a link to the actions list.  
  2. Prioritised actions are listed (high/medium) with title, detail, and which agent will run.  
  3. User clicks **Confirm** on an action (minimal HITL).  
  4. Companion simulates running the correct agent and updating the ATS; the Activity log shows each step.

- **Curious mode**  
  User is presented with three cards:  
  - **Q&A agent** – Ask questions about jobs, candidates, or interviews.  
  - **Knowledge base agent** – Ask how to do things in the ATS; answers from help centre articles with a link to the relevant article; thumbs up/down to indicate if the article was helpful.  
  - **Analytics & recent data** – Ask analytics questions or view recent history of cumulative data collected.

## How to run

**Don’t paste the code into the browser** — that won’t run it. Open the file instead:

1. **Use the single-file version (recommended):**  
   In Finder, open your clone of this repo (e.g. `winston_companion_vision_2`) and **double-click `companion.html`**.  
   It will open in your default browser and work without any server.  
   Everything (HTML, CSS, JS) is in that one file.

2. **From Terminal:**  
   ```bash
   cd path/to/winston_companion_vision_2
   open companion.html
   ```

3. **From your browser:**  
   File → Open File… (or Ctrl+O / Cmd+O) → choose `companion.html` from the project root folder.

**If you use the multi-file version** (`index.html` + `styles.css` + `app.js`), open `index.html` the same way (double-click or File → Open File). All three files must stay in the same folder.

## What you’ll see

- **Alert banner** at the top with pending count and “Review in Companion”.
- **Companion** section with 3 sample actions (e.g. schedule interview, send rejection, move candidate in pipeline).
- **Confirm** on any action → brief “confirming” state → Activity log entries for agent execution and ATS update.
- When all are confirmed, the banner hides and the list shows “No actions pending.”

## Customisation

- **Actions**: Edit the `pendingActions` array in `app.js` to add/change actions and priorities.
- **Agents**: Each action has an `agent` field (e.g. `scheduling-agent`, `outreach-agent`, `ats-sync-agent`); replace the simulated execution with real agent calls and ATS API calls as needed.
