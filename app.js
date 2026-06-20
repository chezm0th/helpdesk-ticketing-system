// ==========================================
// MOCK DATA INITIALIZATION
// ==========================================

const INITIAL_AGENTS = [
  { id: "cm", name: "Chez M0th", initials: "CM", role: "Admin Agent" },
  { id: "av", name: "Alice Vance", initials: "AV", role: "Security Engineer" },
  { id: "bs", name: "Bob Smith", initials: "BS", role: "Network Engineer" },
  { id: "cb", name: "Charlie Brown", initials: "CB", role: "Support Analyst" },
  { id: "unassigned", name: "Unassigned", initials: "--", role: "System Queue" }
];

const DEFAULT_TICKETS = [
  {
    id: "TKT-1001",
    title: "Database latency spikes during peak reporting hours",
    description: "Database CPU usage spikes to 100% every day at 15:00 UTC when the analytical dashboards run. This triggers query timeouts in the web application. We need to optimize index configurations on transaction tables or defer report runs.",
    category: "Technical Support",
    priority: "High",
    status: "In Progress",
    assigneeId: "bs",
    createdTime: Date.now() - (6 * 3600 * 1000), // 6 hours ago
    slaResponseLimit: Date.now() - (2 * 3600 * 1000), // Should have responded 2h ago
    slaResolutionLimit: Date.now() + (6 * 3600 * 1000), // 6h remaining
    slaResponseReplied: true,
    slaResponseBreached: false,
    slaResolutionBreached: false,
    comments: [
      { id: "c1", author: "Bob Smith", text: "I have identified a missing composite index on the transaction logs table. Initiating database backup before performing schema patch.", timestamp: Date.now() - (3 * 3600 * 1000) }
    ],
    timeline: [
      { id: "t1", author: "System", action: "Ticket logged via system alert", timestamp: Date.now() - (6 * 3600 * 1000) },
      { id: "t2", author: "Chez M0th", action: "Assigned ticket to Bob Smith", timestamp: Date.now() - (5.5 * 3600 * 1000) },
      { id: "t3", author: "Bob Smith", action: "Changed status to In Progress", timestamp: Date.now() - (3 * 3600 * 1000) }
    ]
  },
  {
    id: "TKT-1002",
    title: "Critical patch deployment: OpenSSL vulnerability CVE-2026",
    description: "Urgent security advisory issued for OpenSSL. All production load balancers and container hosts must be updated immediately to mitigate potential remote code execution risks.",
    category: "Security & Access",
    priority: "Urgent",
    status: "Open",
    assigneeId: "av",
    createdTime: Date.now() - (15 * 60 * 1000), // 15 mins ago
    slaResponseLimit: Date.now() + (45 * 60 * 1000), // 45 mins left for response
    slaResolutionLimit: Date.now() + (3.75 * 3600 * 1000), // 3h 45m left for resolution
    slaResponseReplied: false,
    slaResponseBreached: false,
    slaResolutionBreached: false,
    comments: [],
    timeline: [
      { id: "t1", author: "Chez M0th", action: "Created security ticket", timestamp: Date.now() - (15 * 60 * 1000) },
      { id: "t2", author: "Chez M0th", action: "Assigned ticket to Alice Vance", timestamp: Date.now() - (14 * 60 * 1000) }
    ]
  },
  {
    id: "TKT-1003",
    title: "VPN Tunnel failure between Jakarta Branch and SG Mainframe",
    description: " Jakarta main site lost connectivity to the main API cluster in Singapore. Tunnel endpoint is unresponsive. Pings to gateway show 100% packet loss. Primary fiber link suspected to be down, checking fallback LTE config.",
    category: "Core Ops & Cloud",
    priority: "Urgent",
    status: "Pending Customer",
    assigneeId: "bs",
    createdTime: Date.now() - (3.5 * 3600 * 1000), // 3.5h ago
    slaResponseLimit: Date.now() - (2.5 * 3600 * 1000), // Breached response time (if not replied)
    slaResolutionLimit: Date.now() + (30 * 60 * 1000), // 30 minutes left for resolution! (Soon to breach)
    slaResponseReplied: true,
    slaResponseBreached: false,
    slaResolutionBreached: false,
    comments: [
      { id: "c1", author: "Bob Smith", text: "Jakarta team, could you please perform a physical power cycle on the Cisco edge router? We cannot reach the serial interface remotely.", timestamp: Date.now() - (2 * 3600 * 1000) }
    ],
    timeline: [
      { id: "t1", author: "Bob Smith", action: "Created routing issue", timestamp: Date.now() - (3.5 * 3600 * 1000) },
      { id: "t2", author: "Bob Smith", action: "Changed status to Pending Customer", timestamp: Date.now() - (2 * 3600 * 1000) }
    ]
  },
  {
    id: "TKT-1004",
    title: "Billing anomaly: Double charge on corporate subscription",
    description: "Client reports invoice #INV-492938 shows double line items for the Enterprise licensing package. Checked stripe ledger, only single charge processed but invoice generated incorrectly in accounting system.",
    category: "Billing & Accounts",
    priority: "Medium",
    status: "Resolved",
    assigneeId: "cb",
    createdTime: Date.now() - (26 * 3600 * 1000), // 26h ago
    slaResponseLimit: Date.now() - (18 * 3600 * 1000),
    slaResolutionLimit: Date.now() - (2 * 3600 * 1000),
    slaResponseReplied: true,
    slaResponseBreached: false,
    slaResolutionBreached: false,
    resolvedTime: Date.now() - (3 * 3600 * 1000), // Resolved 3h ago (Within SLA)
    comments: [
      { id: "c1", author: "Charlie Brown", text: "Regenerated the corrected invoice and emailed it to client. Confirmed Stripe processed only $1,200 instead of $2,400.", timestamp: Date.now() - (4 * 3600 * 1000) },
      { id: "c2", author: "Charlie Brown", text: "Customer verified invoice is correct now. Closing issue.", timestamp: Date.now() - (3 * 3600 * 1000) }
    ],
    timeline: [
      { id: "t1", author: "System", action: "Ticket logged via customer portal", timestamp: Date.now() - (26 * 3600 * 1000) },
      { id: "t2", author: "Chez M0th", action: "Assigned ticket to Charlie Brown", timestamp: Date.now() - (24 * 3600 * 1000) },
      { id: "t3", author: "Charlie Brown", action: "Changed status to Resolved", timestamp: Date.now() - (3 * 3600 * 1000) }
    ]
  },
  {
    id: "TKT-1005",
    title: "New employee desk provisioning - Dev Lead",
    description: "Configure workstation, request AWS IAM accounts, issue hardware security keys, and arrange office security pass for incoming engineering lead starting Monday morning.",
    category: "General Question",
    priority: "Low",
    status: "Open",
    assigneeId: "unassigned",
    createdTime: Date.now() - (4 * 3600 * 1000), // 4 hours ago
    slaResponseLimit: Date.now() + (20 * 3600 * 1000),
    slaResolutionLimit: Date.now() + (68 * 3600 * 1000),
    slaResponseReplied: false,
    slaResponseBreached: false,
    slaResolutionBreached: false,
    comments: [],
    timeline: [
      { id: "t1", author: "System", action: "Auto-created by HR workflow Integration", timestamp: Date.now() - (4 * 3600 * 1000) }
    ]
  }
];

// ==========================================
// STATE MANAGEMENT
// ==========================================

let state = {
  tickets: [],
  agents: [],
  selectedTicketId: null,
  activeView: "dashboard",
  theme: "dark",
  ticketsPerPage: 10,
  currentPage: 1
};

// Initialize State
function initializeState() {
  const localTickets = localStorage.getItem("helpdesk_tickets");
  const localAgents = localStorage.getItem("helpdesk_agents");
  const localTheme = localStorage.getItem("helpdesk_theme");

  if (localTickets && localAgents) {
    state.tickets = JSON.parse(localTickets);
    state.agents = JSON.parse(localAgents);
  } else {
    // Fresh seed
    state.tickets = [...DEFAULT_TICKETS];
    state.agents = [...INITIAL_AGENTS];
    saveStateToLocalStorage();
  }

  state.theme = localTheme || "dark";
  document.body.classList.toggle("light-theme", state.theme === "light");
  updateThemeIconText();

  // Parse location hash for direct loading of subpages
  handleRouting();
}

function saveStateToLocalStorage() {
  localStorage.setItem("helpdesk_tickets", JSON.stringify(state.tickets));
  localStorage.setItem("helpdesk_agents", JSON.stringify(state.agents));
}

function updateThemeIconText() {
  const icon = document.getElementById("theme-icon");
  const text = document.getElementById("theme-text");
  if (state.theme === "light") {
    icon.setAttribute("data-lucide", "sun");
    text.textContent = "Light Mode";
  } else {
    icon.setAttribute("data-lucide", "moon");
    text.textContent = "Dark Mode";
  }
  lucide.createIcons();
}

// ==========================================
// ROUTER & VIEW SWITCHING
// ==========================================

function handleRouting() {
  const hash = window.location.hash.replace("#", "");
  const parts = hash.split("/");
  const mainView = parts[0] || "dashboard";

  // Navigation menu highlight
  const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
  navItems.forEach(item => {
    if (item.getAttribute("data-view") === mainView) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Switch panels
  const panels = document.querySelectorAll(".view-panel");
  panels.forEach(panel => panel.classList.remove("active"));

  if (mainView === "ticket-detail" && parts[1]) {
    state.selectedTicketId = parts[1];
    const detailPanel = document.getElementById("ticket-detail-view");
    detailPanel.classList.add("active");
    renderTicketDetailView();
  } else {
    const targetPanel = document.getElementById(`${mainView}-view`);
    if (targetPanel) {
      targetPanel.classList.add("active");
      state.activeView = mainView;

      // Trigger views rendering
      if (mainView === "dashboard") {
        renderDashboardView();
      } else if (mainView === "tickets") {
        state.currentPage = 1; // reset page pagination
        renderTicketsListView();
      } else if (mainView === "kanban") {
        renderKanbanView();
      }
    } else {
      // Fallback
      document.getElementById("dashboard-view").classList.add("active");
      state.activeView = "dashboard";
      renderDashboardView();
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateTo(hash) {
  window.location.hash = hash;
}

// ==========================================
// LIVE SLA TIMER COUNTER ENGINE
// ==========================================

function calculateSlaLimits(priority) {
  const now = Date.now();
  let responseMs = 0;
  let resolutionMs = 0;

  switch (priority) {
    case "Urgent":
      responseMs = 1 * 60 * 60 * 1000;      // 1 Hr
      resolutionMs = 4 * 60 * 60 * 1000;    // 4 Hr
      break;
    case "High":
      responseMs = 4 * 60 * 60 * 1000;      // 4 Hr
      resolutionMs = 12 * 60 * 60 * 1000;   // 12 Hr
      break;
    case "Medium":
      responseMs = 8 * 60 * 60 * 1000;      // 8 Hr
      resolutionMs = 24 * 60 * 60 * 1000;   // 24 Hr
      break;
    case "Low":
    default:
      responseMs = 24 * 60 * 60 * 1000;     // 24 Hr
      resolutionMs = 72 * 60 * 60 * 1000;    // 72 Hr
      break;
  }

  return {
    slaResponseLimit: now + responseMs,
    slaResolutionLimit: now + resolutionMs
  };
}

// Formats a ms duration to HH:MM:SS (supporting negative values for breach)
function formatDuration(diffMs) {
  const isBreached = diffMs < 0;
  const absDiff = Math.abs(diffMs);

  const hours = Math.floor(absDiff / (3600 * 1000));
  const mins = Math.floor((absDiff % (3600 * 1000)) / (60 * 1000));
  const secs = Math.floor((absDiff % (60 * 1000)) / 1000);

  const pad = (num) => String(num).padStart(2, '0');
  const formattedStr = `${pad(hours)}:${pad(mins)}:${pad(secs)}`;

  return {
    text: isBreached ? `-${formattedStr}` : formattedStr,
    breached: isBreached
  };
}

// Background loop updating timers across active elements
let timerInterval = setInterval(updateLiveTimers, 1000);

function updateLiveTimers() {
  const now = Date.now();
  let stateChanged = false;

  state.tickets.forEach(ticket => {
    // If ticket is resolved/closed, the SLA clock stops.
    const isCompleted = ticket.status === "Resolved" || ticket.status === "Closed";

    // 1. Response SLA
    if (!ticket.slaResponseReplied && !isCompleted) {
      const respDiff = ticket.slaResponseLimit - now;
      if (respDiff <= 0 && !ticket.slaResponseBreached) {
        ticket.slaResponseBreached = true;
        stateChanged = true;
      }
    }

    // 2. Resolution SLA
    if (!isCompleted) {
      const resolDiff = ticket.slaResolutionLimit - now;
      if (resolDiff <= 0 && !ticket.slaResolutionBreached) {
        ticket.slaResolutionBreached = true;
        stateChanged = true;
      }
    }
  });

  if (stateChanged) {
    saveStateToLocalStorage();
    renderKpiMetrics(); // Refresh KPI values if count of breaches increases
  }

  // Update DOM timer elements based on active view
  if (state.activeView === "dashboard") {
    updateDashboardTimers(now);
  } else if (state.activeView === "tickets") {
    updateTicketsListTimers(now);
  } else if (state.activeView === "kanban") {
    updateKanbanTimers(now);
  }

  // Always update details page if open
  if (window.location.hash.startsWith("#ticket-detail")) {
    updateDetailViewTimers(now);
  }
}

// Update DOM elements helper helper
function updateTimerElement(el, targetTime, isMet) {
  if (!el) return;

  if (isMet) {
    el.textContent = "MET";
    el.className = "sla-time on-time";
    return;
  }

  const diff = targetTime - Date.now();
  const format = formatDuration(diff);
  el.textContent = format.text;

  if (format.breached) {
    el.className = "sla-time breached";
  } else if (diff < 30 * 60 * 1000) { // Under 30 minutes
    el.className = "sla-time warning";
  } else {
    el.className = "sla-time on-time";
  }
}

// ==========================================
// RENDER VIEW: DASHBOARD
// ==========================================

let analyticsChart = null; // Store chart instance

function renderKpiMetrics() {
  const activeTickets = state.tickets.filter(t => t.status !== "Resolved" && t.status !== "Closed");
  const progressTickets = state.tickets.filter(t => t.status === "In Progress");
  const breachedTickets = state.tickets.filter(t => 
    (t.status !== "Resolved" && t.status !== "Closed" && t.slaResolutionBreached) ||
    (!t.slaResponseReplied && t.status !== "Resolved" && t.status !== "Closed" && t.slaResponseBreached)
  );
  
  // Count tickets resolved today
  const startOfToday = new Date().setHours(0,0,0,0);
  const resolvedTodayTickets = state.tickets.filter(t => 
    t.status === "Resolved" && t.resolvedTime && t.resolvedTime >= startOfToday
  );

  document.getElementById("kpi-open-count").textContent = activeTickets.length;
  document.getElementById("kpi-progress-count").textContent = progressTickets.length;
  document.getElementById("kpi-breach-count").textContent = breachedTickets.length;
  document.getElementById("kpi-resolved-count").textContent = resolvedTodayTickets.length;
}

function renderDashboardView() {
  renderKpiMetrics();
  initAnalyticsChart();

  // SLA warnings display (Top 5 active tickets closest to breach)
  const warningsContainer = document.getElementById("dashboard-sla-warnings");
  warningsContainer.innerHTML = "";

  const activeTickets = state.tickets
    .filter(t => t.status !== "Resolved" && t.status !== "Closed")
    .sort((a, b) => a.slaResolutionLimit - b.slaResolutionLimit)
    .slice(0, 4);

  if (activeTickets.length === 0) {
    warningsContainer.innerHTML = `
      <div style="text-align: center; padding: 20px; color: var(--text-muted); font-size: 13px;">
        <i data-lucide="shield-check" style="font-size: 24px; margin-bottom: 8px; color: var(--success);"></i>
        <div>All systems within SLA bounds.</div>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  activeTickets.forEach(ticket => {
    const pColor = getPriorityColor(ticket.priority);
    const item = document.createElement("div");
    item.className = "sla-quick-status";
    item.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 4px; overflow: hidden; max-width: 60%;">
        <span class="sla-quick-status-label" style="font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${ticket.title}
        </span>
        <span style="font-family: monospace; font-size: 11px; color: var(--text-muted);">
          ${ticket.id} • <span style="color: ${pColor}">${ticket.priority}</span>
        </span>
      </div>
      <div style="text-align: right;">
        <div class="sla-time on-time dashboard-timer" data-ticket-id="${ticket.id}">--:--:--</div>
        <div class="sla-label">Resolution limit</div>
      </div>
    `;
    warningsContainer.appendChild(item);
  });

  // Recent Active Tickets table
  const tbody = document.getElementById("recent-tickets-tbody");
  tbody.innerHTML = "";

  const recent = [...state.tickets]
    .sort((a, b) => b.createdTime - a.createdTime)
    .slice(0, 5);

  recent.forEach(ticket => {
    const tr = document.createElement("tr");
    tr.onclick = () => navigateTo(`ticket-detail/${ticket.id}`);

    const agent = state.agents.find(a => a.id === ticket.assigneeId) || { name: "Unassigned" };
    const pColor = getPriorityColor(ticket.priority);

    tr.innerHTML = `
      <td><span class="ticket-id-tag">${ticket.id}</span></td>
      <td>
        <div class="ticket-cell-title">
          <span class="ticket-title-link">${ticket.title}</span>
          <span style="font-size: 11px; color: var(--text-muted);">${ticket.category}</span>
        </div>
      </td>
      <td>${agent.name}</td>
      <td>
        <span class="priority-badge">
          <span class="priority-dot" style="background-color: ${pColor}"></span>
          ${ticket.priority}
        </span>
      </td>
      <td><span class="badge ${getStatusBadgeClass(ticket.status)}">${ticket.status}</span></td>
      <td>
        <div class="recent-table-timer" data-ticket-id="${ticket.id}">--:--:--</div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  updateLiveTimers(); // Kickstart values
  lucide.createIcons();
}

function updateDashboardTimers(now) {
  // Update timers on dashboard warning list
  document.querySelectorAll(".dashboard-timer").forEach(el => {
    const tId = el.getAttribute("data-ticket-id");
    const t = state.tickets.find(tick => tick.id === tId);
    if (t) updateTimerElement(el, t.slaResolutionLimit, t.status === "Resolved" || t.status === "Closed");
  });

  // Update timers on dashboard recent table
  document.querySelectorAll(".recent-table-timer").forEach(el => {
    const tId = el.getAttribute("data-ticket-id");
    const t = state.tickets.find(tick => tick.id === tId);
    if (t) updateTimerElement(el, t.slaResolutionLimit, t.status === "Resolved" || t.status === "Closed");
  });
}

function initAnalyticsChart() {
  const ctx = document.getElementById("analytics-chart").getContext("2d");
  
  if (analyticsChart) {
    analyticsChart.destroy();
  }

  // Count tickets by Category for visual display
  const categoryCounts = {};
  state.tickets.forEach(t => {
    categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
  });

  const categories = Object.keys(categoryCounts);
  const dataCounts = Object.values(categoryCounts);

  // If no tickets, load dummy categories for placeholder
  const chartLabels = categories.length ? categories : ["Tech Support", "Security", "Ops", "Billing", "General"];
  const chartData = dataCounts.length ? dataCounts : [12, 19, 3, 5, 2];

  // Configure chart colors based on current mode
  const isDark = state.theme === "dark";
  const gridColor = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)";
  const textColor = isDark ? "#9ca3af" : "#475569";

  analyticsChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: chartLabels,
      datasets: [{
        label: 'Active Tickets by Category',
        data: chartData,
        backgroundColor: [
          'rgba(99, 102, 241, 0.65)',
          'rgba(239, 68, 68, 0.65)',
          'rgba(59, 130, 246, 0.65)',
          'rgba(245, 158, 11, 0.65)',
          'rgba(16, 185, 129, 0.65)'
        ],
        borderColor: [
          '#6366f1',
          '#ef4444',
          '#3b82f6',
          '#f59e0b',
          '#10b981'
        ],
        borderWidth: 1.5,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor,
            font: {
              family: 'Inter',
              size: 11
            }
          }
        },
        y: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor,
            stepSize: 1,
            font: {
              family: 'Inter',
              size: 11
            }
          }
        }
      }
    }
  });
}

// ==========================================
// RENDER VIEW: TICKETS LIST
// ==========================================

function renderTicketsListView() {
  const statusFilter = document.getElementById("filter-status").value;
  const priorityFilter = document.getElementById("filter-priority").value;
  const assigneeFilter = document.getElementById("filter-assignee").value;
  const searchVal = document.getElementById("global-search").value.toLowerCase();

  // Apply filters
  let filtered = state.tickets.filter(ticket => {
    const matchesStatus = (statusFilter === "ALL") || (ticket.status === statusFilter);
    const matchesPriority = (priorityFilter === "ALL") || (ticket.priority === priorityFilter);
    
    let matchesAssignee = true;
    if (assigneeFilter === "ME") {
      matchesAssignee = (ticket.assigneeId === "cm");
    } else if (assigneeFilter === "UNASSIGNED") {
      matchesAssignee = (ticket.assigneeId === "unassigned" || !ticket.assigneeId);
    }

    const matchesSearch = 
      ticket.title.toLowerCase().includes(searchVal) ||
      ticket.description.toLowerCase().includes(searchVal) ||
      ticket.id.toLowerCase().includes(searchVal) ||
      ticket.category.toLowerCase().includes(searchVal);

    return matchesStatus && matchesPriority && matchesAssignee && matchesSearch;
  });

  // Sort: show open/urgent first by default
  filtered.sort((a, b) => {
    if (a.status === "Resolved" || a.status === "Closed") return 1;
    if (b.status === "Resolved" || b.status === "Closed") return -1;
    return a.slaResolutionLimit - b.slaResolutionLimit;
  });

  const totalCountEl = document.getElementById("ticket-total-count");
  totalCountEl.textContent = `Showing ${filtered.length} of ${state.tickets.length} tickets`;

  const tbody = document.getElementById("tickets-list-tbody");
  const emptyState = document.getElementById("tickets-empty-state");
  tbody.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.style.display = "block";
    document.getElementById("tickets-list-table").style.display = "none";
    document.getElementById("prev-page-btn").disabled = true;
    document.getElementById("next-page-btn").disabled = true;
    document.getElementById("pagination-info").textContent = "Showing 0 pages";
    return;
  }

  emptyState.style.display = "none";
  document.getElementById("tickets-list-table").style.display = "table";

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / state.ticketsPerPage);
  if (state.currentPage > totalPages) state.currentPage = totalPages || 1;

  const startIdx = (state.currentPage - 1) * state.ticketsPerPage;
  const pageItems = filtered.slice(startIdx, startIdx + state.ticketsPerPage);

  pageItems.forEach(ticket => {
    const tr = document.createElement("tr");
    tr.onclick = () => navigateTo(`ticket-detail/${ticket.id}`);

    const agent = state.agents.find(a => a.id === ticket.assigneeId) || { name: "Unassigned" };
    const pColor = getPriorityColor(ticket.priority);

    tr.innerHTML = `
      <td><span class="ticket-id-tag">${ticket.id}</span></td>
      <td>
        <div class="ticket-cell-title">
          <span class="ticket-title-link">${ticket.title}</span>
          <span style="font-size: 11px; color: var(--text-muted);">${ticket.category}</span>
        </div>
      </td>
      <td>${ticket.category}</td>
      <td>
        <span class="priority-badge">
          <span class="priority-dot" style="background-color: ${pColor}"></span>
          ${ticket.priority}
        </span>
      </td>
      <td>
        <span style="display: flex; align-items: center; gap: 8px;">
          <span class="kanban-card-avatar" style="width: 20px; height: 20px; font-size: 8px;">${agent.initials}</span>
          ${agent.name}
        </span>
      </td>
      <td><span class="badge ${getStatusBadgeClass(ticket.status)}">${ticket.status}</span></td>
      <td>
        <div class="sla-timer-display">
          <span class="list-table-timer" data-ticket-id="${ticket.id}">--:--:--</span>
          <span class="sla-label" style="font-size: 9px;">resolution</span>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Configure Pagination Buttons
  document.getElementById("pagination-info").textContent = `Page ${state.currentPage} of ${totalPages}`;
  document.getElementById("prev-page-btn").disabled = state.currentPage === 1;
  document.getElementById("next-page-btn").disabled = state.currentPage === totalPages;

  updateLiveTimers();
  lucide.createIcons();
}

function updateTicketsListTimers(now) {
  document.querySelectorAll(".list-table-timer").forEach(el => {
    const tId = el.getAttribute("data-ticket-id");
    const t = state.tickets.find(tick => tick.id === tId);
    if (t) updateTimerElement(el, t.slaResolutionLimit, t.status === "Resolved" || t.status === "Closed");
  });
}

// ==========================================
// RENDER VIEW: KANBAN BOARD
// ==========================================

function renderKanbanView() {
  const statuses = ["Open", "In Progress", "Pending Customer", "Resolved", "Closed"];
  
  statuses.forEach(status => {
    const colTickets = state.tickets.filter(t => t.status === status);
    
    // Update count badge
    let countId = "kanban-count-open";
    let containerId = "kanban-container-open";
    if (status === "In Progress") { countId = "kanban-count-progress"; containerId = "kanban-container-progress"; }
    else if (status === "Pending Customer") { countId = "kanban-count-pending"; containerId = "kanban-container-pending"; }
    else if (status === "Resolved") { countId = "kanban-count-resolved"; containerId = "kanban-container-resolved"; }
    else if (status === "Closed") { countId = "kanban-count-closed"; containerId = "kanban-container-closed"; }

    document.getElementById(countId).textContent = colTickets.length;
    
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    colTickets.forEach(ticket => {
      const pColor = getPriorityColor(ticket.priority);
      const agent = state.agents.find(a => a.id === ticket.assigneeId) || { name: "Unassigned", initials: "--" };
      const card = document.createElement("div");
      
      card.className = "kanban-card";
      card.setAttribute("draggable", "true");
      card.setAttribute("data-ticket-id", ticket.id);
      
      card.innerHTML = `
        <div class="kanban-card-meta">
          <span class="kanban-card-id">${ticket.id}</span>
          <span class="priority-badge" style="font-size: 11px;">
            <span class="priority-dot" style="background-color: ${pColor}"></span>
            ${ticket.priority}
          </span>
        </div>
        <div class="kanban-card-title">${ticket.title}</div>
        <div class="kanban-card-footer">
          <div class="kanban-card-assignee">
            <div class="kanban-card-avatar" title="${agent.name}">${agent.initials}</div>
            <span>${agent.name.split(' ')[0]}</span>
          </div>
          <div style="text-align: right;">
            <div class="kanban-timer" data-ticket-id="${ticket.id}" style="font-size: 11px; font-family: monospace; font-weight: 600;">--:--:--</div>
          </div>
        </div>
      `;

      // Double click to open detail
      card.ondblclick = () => navigateTo(`ticket-detail/${ticket.id}`);

      // Drag events
      card.addEventListener("dragstart", (e) => {
        card.classList.add("dragging");
        e.dataTransfer.setData("text/plain", ticket.id);
      });
      
      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
      });

      container.appendChild(card);
    });
  });

  setupKanbanDragDropHandlers();
  updateLiveTimers();
}

function updateKanbanTimers(now) {
  document.querySelectorAll(".kanban-timer").forEach(el => {
    const tId = el.getAttribute("data-ticket-id");
    const t = state.tickets.find(tick => tick.id === tId);
    if (t) updateTimerElement(el, t.slaResolutionLimit, t.status === "Resolved" || t.status === "Closed");
  });
}

function setupKanbanDragDropHandlers() {
  const columns = document.querySelectorAll(".kanban-column");
  columns.forEach(col => {
    col.addEventListener("dragover", (e) => {
      e.preventDefault(); // Required to allow drop
      const container = col.querySelector(".kanban-cards-container");
      container.style.backgroundColor = "rgba(99, 102, 241, 0.04)";
    });

    col.addEventListener("dragleave", () => {
      const container = col.querySelector(".kanban-cards-container");
      container.style.backgroundColor = "transparent";
    });

    col.addEventListener("drop", (e) => {
      e.preventDefault();
      const container = col.querySelector(".kanban-cards-container");
      container.style.backgroundColor = "transparent";

      const ticketId = e.dataTransfer.getData("text/plain");
      const targetStatus = col.getAttribute("data-status");

      const ticket = state.tickets.find(t => t.id === ticketId);
      if (ticket && ticket.status !== targetStatus) {
        const oldStatus = ticket.status;
        ticket.status = targetStatus;

        // Auto audit timeline logs
        const timelineLog = {
          id: "t_" + Date.now(),
          author: "Chez M0th", // Current mock agent active
          action: `Moved ticket status from ${oldStatus} to ${targetStatus}`,
          timestamp: Date.now()
        };

        // If resolving, log resolved time
        if (targetStatus === "Resolved") {
          ticket.resolvedTime = Date.now();
        } else {
          delete ticket.resolvedTime;
        }

        ticket.timeline.push(timelineLog);
        saveStateToLocalStorage();
        renderKanbanView(); // re-render board
      }
    });
  });
}

// ==========================================
// RENDER VIEW: TICKET DETAILS
// ==========================================

function renderTicketDetailView() {
  const ticket = state.tickets.find(t => t.id === state.selectedTicketId);
  if (!ticket) {
    navigateTo("tickets");
    return;
  }

  // Basic meta
  document.getElementById("detail-ticket-id").textContent = ticket.id;
  document.getElementById("detail-ticket-title").textContent = ticket.title;
  document.getElementById("detail-ticket-category").textContent = ticket.category;
  
  const createdDate = new Date(ticket.createdTime);
  document.getElementById("detail-ticket-created").textContent = createdDate.toLocaleString();
  
  const statusBadge = document.getElementById("detail-ticket-status-badge");
  statusBadge.className = `badge ${getStatusBadgeClass(ticket.status)}`;
  statusBadge.textContent = ticket.status;

  document.getElementById("detail-ticket-desc").textContent = ticket.description;

  // Render dropdown selectors
  const statusSelect = document.getElementById("detail-status-select");
  statusSelect.value = ticket.status;

  const assigneeSelect = document.getElementById("detail-assignee-select");
  assigneeSelect.innerHTML = "";
  state.agents.forEach(agent => {
    const opt = document.createElement("option");
    opt.value = agent.id;
    opt.textContent = agent.name;
    assigneeSelect.appendChild(opt);
  });
  assigneeSelect.value = ticket.assigneeId;

  // SLA Header card
  const slaCard = document.getElementById("detail-sla-card");
  slaCard.className = `glass-card sla-detail-card ${ticket.priority.toLowerCase()}`;
  document.getElementById("detail-sla-tier-name").textContent = `${ticket.priority.toUpperCase()} SLA TIMERS`;

  // On dropdown modification events
  statusSelect.onchange = () => {
    const oldVal = ticket.status;
    const newVal = statusSelect.value;
    if (oldVal !== newVal) {
      ticket.status = newVal;
      
      if (newVal === "Resolved") {
        ticket.resolvedTime = Date.now();
      } else {
        delete ticket.resolvedTime;
      }

      ticket.timeline.push({
        id: "t_" + Date.now(),
        author: "Chez M0th",
        action: `Status modified manually to ${newVal}`,
        timestamp: Date.now()
      });
      saveStateToLocalStorage();
      renderTicketDetailView();
    }
  };

  assigneeSelect.onchange = () => {
    const oldVal = ticket.assigneeId;
    const newVal = assigneeSelect.value;
    if (oldVal !== newVal) {
      ticket.assigneeId = newVal;
      const oldAgent = state.agents.find(a => a.id === oldVal) || { name: "Unassigned" };
      const newAgent = state.agents.find(a => a.id === newVal) || { name: "Unassigned" };
      
      ticket.timeline.push({
        id: "t_" + Date.now(),
        author: "Chez M0th",
        action: `Reassigned ticket from ${oldAgent.name} to ${newAgent.name}`,
        timestamp: Date.now()
      });
      saveStateToLocalStorage();
      renderTicketDetailView();
    }
  };

  // Render Timeline Audit list
  const timelineContainer = document.getElementById("detail-timeline-container");
  timelineContainer.innerHTML = "";
  
  // Sort timeline chronologically descending
  const timelineSorted = [...ticket.timeline].sort((a,b) => b.timestamp - a.timestamp);
  
  timelineSorted.forEach(item => {
    const tItem = document.createElement("div");
    tItem.className = "timeline-item";
    tItem.innerHTML = `
      <div class="timeline-dot"></div>
      <div style="font-weight: 500;">${item.action}</div>
      <div style="color: var(--text-muted); font-size: 11px; margin-top: 2px;">
        by ${item.author} • ${new Date(item.timestamp).toLocaleTimeString()}
      </div>
    `;
    timelineContainer.appendChild(tItem);
  });

  // Render Comments List
  renderCommentsList(ticket);
  
  updateLiveTimers();
  lucide.createIcons();
}

function renderCommentsList(ticket) {
  const container = document.getElementById("detail-comments-container");
  container.innerHTML = "";

  if (ticket.comments.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 13px;">
        No discussion notes logged yet. Post an internal message below.
      </div>
    `;
    return;
  }

  ticket.comments.forEach(comment => {
    const comEl = document.createElement("div");
    comEl.className = "comment-item";
    comEl.innerHTML = `
      <div class="kanban-card-avatar" style="border: 1px solid var(--accent); background: var(--bg-tertiary);">${comment.author.substring(0,2).toUpperCase()}</div>
      <div class="comment-item-body">
        <div class="comment-item-header">
          <span class="comment-author">${comment.author}</span>
          <span class="comment-time">${new Date(comment.timestamp).toLocaleTimeString()}</span>
        </div>
        <div class="comment-text">${comment.text}</div>
      </div>
    `;
    container.appendChild(comEl);
  });

  // Scroll to bottom of chat area
  container.scrollTop = container.scrollHeight;
}

function updateDetailViewTimers(now) {
  const ticket = state.tickets.find(t => t.id === state.selectedTicketId);
  if (!ticket) return;

  const isCompleted = ticket.status === "Resolved" || ticket.status === "Closed";

  // First response
  const respEl = document.getElementById("detail-sla-resp-time");
  updateTimerElement(respEl, ticket.slaResponseLimit, ticket.slaResponseReplied || isCompleted);
  
  // Resolution
  const resolEl = document.getElementById("detail-sla-resol-time");
  updateTimerElement(resolEl, ticket.slaResolutionLimit, isCompleted);
}

// ==========================================
// TICKET SUBMISSION ACTION
// ==========================================

function handleNewTicketSubmission(e) {
  e.preventDefault();

  const title = document.getElementById("ticket-title").value;
  const category = document.getElementById("ticket-category").value;
  const priority = document.getElementById("ticket-priority").value;
  const assigneeId = document.getElementById("ticket-assignee").value;
  const description = document.getElementById("ticket-description").value;

  const count = state.tickets.length;
  const newId = `TKT-${1000 + count + 1}`;

  const slaTargets = calculateSlaLimits(priority);

  const newTicket = {
    id: newId,
    title: title,
    description: description,
    category: category,
    priority: priority,
    status: "Open",
    assigneeId: assigneeId,
    createdTime: Date.now(),
    slaResponseLimit: slaTargets.slaResponseLimit,
    slaResolutionLimit: slaTargets.slaResolutionLimit,
    slaResponseReplied: false,
    slaResponseBreached: false,
    slaResolutionBreached: false,
    comments: [],
    timeline: [
      {
        id: "t_1",
        author: "Chez M0th",
        action: "Ticket created manually inside control interface",
        timestamp: Date.now()
      }
    ]
  };

  // If assignee is set immediately (not unassigned), log it
  if (assigneeId !== "unassigned") {
    const agent = state.agents.find(a => a.id === assigneeId);
    newTicket.timeline.push({
      id: "t_2",
      author: "Chez M0th",
      action: `Assigned ticket to ${agent.name}`,
      timestamp: Date.now()
    });
  }

  state.tickets.push(newTicket);
  saveStateToLocalStorage();

  // Reset form
  document.getElementById("create-ticket-form").reset();

  // Route to Tickets
  navigateTo("tickets");
}

function handleCommentSubmission() {
  const commentText = document.getElementById("new-comment-text").value.trim();
  if (!commentText) return;

  const ticket = state.tickets.find(t => t.id === state.selectedTicketId);
  if (!ticket) return;

  // Add Comment
  const newComment = {
    id: "c_" + Date.now(),
    author: "Chez M0th",
    text: commentText,
    timestamp: Date.now()
  };
  
  ticket.comments.push(newComment);

  // Stop response SLA timer if not already done, since agent has replied!
  let slaResponseUpdateText = "";
  if (!ticket.slaResponseReplied) {
    ticket.slaResponseReplied = true;
    slaResponseUpdateText = " & First Response SLA Met";
  }

  // Audit timeline log
  ticket.timeline.push({
    id: "t_" + Date.now(),
    author: "Chez M0th",
    action: `Added reply note${slaResponseUpdateText}`,
    timestamp: Date.now()
  });

  saveStateToLocalStorage();
  document.getElementById("new-comment-text").value = "";
  renderTicketDetailView();
}

// ==========================================
// MOCK DATA RESET CONTROLS
// ==========================================

function handleResetShowcaseData() {
  localStorage.removeItem("helpdesk_tickets");
  localStorage.removeItem("helpdesk_agents");
  state.tickets = [...DEFAULT_TICKETS];
  state.agents = [...INITIAL_AGENTS];
  saveStateToLocalStorage();
  alert("Showcase Mock Data successfully reset to standard template baseline.");
  navigateTo("dashboard");
}

function handleForceDemoSlaBreach() {
  // Find first active ticket, reduce resolution SLA limit to 10 seconds from now
  const active = state.tickets.find(t => t.status !== "Resolved" && t.status !== "Closed");
  if (active) {
    active.slaResolutionLimit = Date.now() + 10 * 1000; // 10 seconds remaining!
    active.slaResolutionBreached = false;
    saveStateToLocalStorage();
    alert(`Demo notice: SLA for ticket ${active.id} set to expire in 10 seconds. Check dashboard/ticket view to observe the red timer flashing.`);
    navigateTo("dashboard");
  } else {
    alert("No active tickets found. Please create an active ticket first.");
  }
}

// ==========================================
// COLOR HELPER MATH
// ==========================================

function getPriorityColor(priority) {
  switch (priority) {
    case "Urgent": return "var(--priority-urgent)";
    case "High": return "var(--priority-high)";
    case "Medium": return "var(--priority-medium)";
    case "Low": return "var(--priority-low)";
    default: return "var(--text-muted)";
  }
}

function getStatusBadgeClass(status) {
  switch (status) {
    case "Open": return "status-open";
    case "In Progress": return "status-progress";
    case "Pending Customer": return "status-pending";
    case "Resolved": return "status-resolved";
    case "Closed": return "status-closed";
    default: return "";
  }
}

// ==========================================
// EVENT INITIALIZATION HANDLERS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // Bind views switching navigation click events
  const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const view = item.getAttribute("data-view");
      navigateTo(view);
    });
  });

  // Header quick ticket launch
  document.getElementById("header-new-ticket-btn").onclick = () => navigateTo("create-ticket");

  // Router listener
  window.addEventListener("hashchange", handleRouting);

  // Search input events (re-renders tickets view instantly as you type)
  document.getElementById("global-search").addEventListener("input", () => {
    if (state.activeView === "tickets") {
      state.currentPage = 1;
      renderTicketsListView();
    } else {
      navigateTo("tickets");
    }
  });

  // Ticket filters
  document.getElementById("filter-status").onchange = renderTicketsListView;
  document.getElementById("filter-priority").onchange = renderTicketsListView;
  document.getElementById("filter-assignee").onchange = renderTicketsListView;

  // Pagination clicks
  document.getElementById("prev-page-btn").onclick = () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderTicketsListView();
    }
  };
  document.getElementById("next-page-btn").onclick = () => {
    state.currentPage++;
    renderTicketsListView();
  };

  // Detail panel back btn
  document.getElementById("detail-back-btn").onclick = () => {
    // Return back to tickets list
    navigateTo("tickets");
  };

  // Comment post btn
  document.getElementById("submit-comment-btn").onclick = handleCommentSubmission;

  // Create Ticket Form
  document.getElementById("create-ticket-form").onsubmit = handleNewTicketSubmission;
  document.getElementById("create-ticket-cancel-btn").onclick = () => navigateTo("tickets");

  // Populate Assignee Select on Create Ticket screen
  const createAssigneeSelect = document.getElementById("ticket-assignee");
  createAssigneeSelect.innerHTML = "";
  INITIAL_AGENTS.forEach(agent => {
    const opt = document.createElement("option");
    opt.value = agent.id;
    opt.textContent = agent.name;
    createAssigneeSelect.appendChild(opt);
  });
  createAssigneeSelect.value = "unassigned";

  // Reset controls
  document.getElementById("reset-mock-btn").onclick = handleResetShowcaseData;
  document.getElementById("trigger-sla-breach-btn").onclick = handleForceDemoSlaBreach;

  // Theme Toggle Button
  document.getElementById("theme-toggle").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("helpdesk_theme", state.theme);
    document.body.classList.toggle("light-theme", state.theme === "light");
    updateThemeIconText();

    // Redraw chart if active
    if (state.activeView === "dashboard") {
      initAnalyticsChart();
    }
  };

  // Init state
  initializeState();
});
