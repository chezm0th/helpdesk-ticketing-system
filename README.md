# Modern Helpdesk & Ticketing System SPA

A premium, interactive, responsive **Helpdesk / Ticketing System** template built as a showcase project. It features an advanced dashboard, dynamic ticket management, an interactive Kanban board, and a real-time SLA countdown engine.

This application is built with a **zero-dependency** front-end architecture, allowing it to run completely client-side. The state is fully persisted in the browser's `localStorage`, making it ideal for hosting on static servers such as **GitLab Pages**.

## 🌟 Key Features

1. **Dashboard & Analytics:** Real-time metrics tracking total open tickets, pending customer updates, average resolution times, and SLA compliance. Includes dynamic graphs rendered with Chart.js.
2. **Ticket Management:** View tickets in a clean, filterable data grid. Includes sorting by priority, category, assignee, and text searching.
3. **Interactive Kanban Board:** Visualize workflow status columns (Open, In Progress, Pending Customer, Resolved, Closed). Features drag-and-drop actions for rapid status updates.
4. **Service Level Agreement (SLA) Engine:** Computes SLA timers for response and resolution according to ticket priority (Urgent, High, Medium, Low). The app runs background timers that update remaining times in real-time, warning users when a breach is imminent.
5. **Detailed Ticket History & Assignment:** Reassign tickets to team members, leave notes/comments, and view a complete audit trail (timeline log) of every action taken.
6. **Sleek Aesthetic:** Tech-focused dark mode design featuring glassmorphism, responsive grid layout, custom scrollbars, and fluid animations.

---

## 🛠️ Technology Stack

- **Markup:** HTML5 (semantic layout)
- **Styles:** Vanilla CSS3 (Custom properties, grid layout, Flexbox, custom animations)
- **Logic:** Vanilla JavaScript (ES6+ Modules, state management, hash routing)
- **Icons:** Lucide Icons (CDN)
- **Charts:** Chart.js (CDN)

---

## 🚀 Running Locally

Since this app is a purely static SPA, you can open it in any modern browser.

### Option 1: Double Click
Simply open `index.html` directly in your browser.

### Option 2: Local Dev Server (Recommended)
Running through a local web server provides the best experience.

**Using python:**
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

**Using Node.js (npx):**
```bash
npx serve
```
Then visit: `http://localhost:3000`

---

## 🌐 Deployment to GitLab Pages

This repository comes preconfigured with `.gitlab-ci.yml`. To deploy it to your GitLab pages portfolio:

1. Create a new project in GitLab under your namespace (e.g., `gitlab.com/chezm0th/helpdesk-ticketing-system`).
2. Add this directory as a Git repository:
   ```bash
   git init
   git remote add origin git@gitlab.com:chezm0th/helpdesk-ticketing-system.git
   git add .
   git commit -m "Initial commit of Helpdesk showcase template"
   git branch -M main
   git push -u origin main
   ```
3. The GitLab CI/CD runner will automatically run the deployment pipeline.
4. Once completed, your site will be live at `https://chezm0th.gitlab.io/helpdesk-ticketing-system/`.
