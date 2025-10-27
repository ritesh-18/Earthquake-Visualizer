# Earthquake Visualizer

**What it does**

- Visualizes earthquake events from the USGS "past day" feed on an interactive map.
- Provides a filter for minimum magnitude and a sidebar list of events.

**Tech**

- React + Vite
- react-leaflet + leaflet
- Plain CSS

**Run**

```bash
npm install
npm run dev
# open http://localhost:5173
```

---

# Level 1 (ChatGPT work) — what to share

The challenge asks you to **share the link to ChatGPT work** showing how you approached the problem. I can’t produce a shareable ChatGPT link from here, but here’s exactly what to include in your ChatGPT conversation or how to generate a shareable link:

1. Keep the important ChatGPT messages — your prompt (the take-home instructions) and my responses.
2. In the ChatGPT UI (left sidebar), open the conversation and use the **Share** or **Share chat** option (if available) to generate a public link. If you’re using the ChatGPT app, copy the messages into a plain text file or into a gist and include that link in your submission.
3. If you want a short README-style snippet to paste in ChatGPT for traceability, use this prompt:

Save the conversation or use ChatGPT share feature and include the link in your submission.

---

# Deployment tips (quick)

- **CodeSandbox**: create a new sandbox → choose "Import from GitHub" or "Create Sandbox" → drag files. Vite sandboxes work.
- **StackBlitz**: create new project → pick "Import from GitHub" or paste files.
- **Vercel**: connect repo, `npm run build` uses Vite — set framework to Vite.

---

# Possible next additions (optional)

- Marker clustering for dense regions.
- Time-range selector (past hour, day, week — pull different USGS feeds).
- Heatmap overlay.
- Save favorite events / permalink.

---

If you’d like, I can:

- Convert this into a single-file CodeSandbox ready export,
- Add clustering or time-range tabs,
- Or switch this to Svelte (your choice).

Which would you prefer me to do next?
