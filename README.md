# Finance Dashboard UI — Zorvyn Internship Assessment

**🌍 Live Demo:** [https://fin-dashboard-brown.vercel.app/](https://fin-dashboard-brown.vercel.app/)

![Landing Experience](./images/Screenshot%202026-04-05%20at%2018.59.44.png)

A functional, state-driven, and highly polished Finance Dashboard built for the **Frontend Developer Intern assignment at Zorvyn FinTech Pvt. Ltd.** 

This project completely fulfills the core requirements, focusing on pristine user experience, solid state management across components, and responsive data visualization, all operating within a pure-frontend, zero-backend architecture.

---

## 🎯 Approach & Core Requirements

Below is a walkthrough of how the assignment's Core Requirements have been implemented:

### 1. Dashboard Overview
**Requirement:** Summary cards, time-based visualization, and categorical visualization.

*   Implemented a clean grid of **Top-Level KPI Cards** (Balance, Income, Expenses).
*   Integrated **Recharts** to build an interactive, responsive **Balance Trend Line Graph** based off transaction history.
*   Added an auto-calculating **Spending Breakdown Pie Chart** that adapts based on expense categories correctly.

![Dashboard Overview](./images/Screenshot%202026-04-05%20at%2019.00.36.png)

### 2. Transactions Module
**Requirement:** Transaction list with Date, Amount, Category, Type, filtering, and sorting.

*   Built a comprehensive data table rendering the full transaction list.
*   Implemented **Client-side Sorting** allowing the user to toggle arrows to sort strictly by *Date (Asc/Desc)* or *Amount (Asc/Desc)*.
*   Added **Interactive Filtering** via segmented toggle buttons (`All`, `Income`, `Expense`) and a reactive string-match search bar.

![Transactions Table](./images/Screenshot%202026-04-05%20at%2019.00.42.png)

### 3. Basic Role-Based UI (RBAC Simulation)
**Requirement:** Viewer can only see data, Admin can configure/add transactions via a toggle.

*   Role-state is handled globally via React Context. 
*   A persistent control toggle is located at the bottom of the sidebar. When `Viewer` is selected, the UI gracefully falls back to read-only mode.
*   Switching to `Admin` immediately reveals the **Add Transaction** feature and inline **Delete** action triggers on the table layers without page refreshes.

![Admin Mode Addition](./images/Screenshot%202026-04-05%20at%2019.00.47.png)

### 4. Smart Insights Engine
**Requirement:** Highest spending category, monthly comparison, and useful observations.

*   A dedicated route calculating dynamic metrics from the active context state.
*   Computes Month-over-Month expenditure velocity dynamically.
*   Automatically scans the context for the "Highest Spending Category" and dynamically calculates the user's global savings rate vs. income flow.

![Insights Metrics](./images/Screenshot%202026-04-05%20at%2019.00.55.png)

### 5. Seamless State Management & Persistence
The architecture was strictly isolated from complex, unnecessary backends.
*   State is centrally orchestrated via `FinanceContext.tsx`.
*   *(Bonus Enhancement)* Added **Local Storage Persistence**, ensuring data caching between browser reloads so the user experience isn't interrupted upon refresh.

![Additional Views](./images/Screenshot%202026-04-05%20at%2019.01.00.png)

---

## 🛠 Tech Stack & UI Decisions

*   **Core:** React 19 / Next.js 16 (App Router)
*   **Styling:** Custom "Warm Editorial" Design System built directly on **Tailwind CSS v4**. Implements smooth glassmorphism rendering, staggered entrance animations, and a responsive mobile strategy (Mobile-exclusive bottom tab-bar replacing desktop sidebar).
*   **Icons & Vis:** `lucide-react` for semantic vector usage, `recharts` for fluid graph SVGs.

---

## 📦 Local Setup Instructions

Launch the environment in 3 simple steps. No API keys or remote databases are required.

```bash
# 1. Clone the repository
git clone https://github.com/Nesar21/fin-dashboard.git
cd fin-dashboard/frontend

# 2. Install minimal frontend dependencies
npm install

# 3. Spin up the dev server
npm run dev
