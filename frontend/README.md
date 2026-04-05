# FinDash - Finance Dashboard UI

A beautifully designed, purely static frontend Finance Dashboard built for the Frontend Developer Internship assignment. 

## 🚀 Features

* **Dashboard Overview:** Visualize financial health instantly via Summary Cards, Recharts Line Graphs, and Spending Breakdown Pie Charts.
* **Transactions Management:** View, search, and sort transactions (by Date and Amount). Includes a type filter (Income/Expense).
* **Role-Based Access Control (RBAC):** Simulated via React Context. Viewers are restricted to read-only capabilities, while Admins have full access to Add/Delete transactions.
* **Financial Insights:** Intelligent observations like Savings Rate, Highest Spending Category, and Month-over-Month expenditure comparisons.
* **Responsive Design:** Utilizes a Desktop Sidebar and a custom Bottom Navigation Bar for flawless Mobile UX.
* **Data Persistence:** Transactions are stored seamlessly in the browser's `localStorage` so data is not lost on refresh.

## 🛠 Tech Stack

* **Framework:** Next.js (App Router), React
* **Styling:** Tailwind CSS V4
* **Visuals:** Recharts, Lucide React (Icons)
* **State Management:** React Context API + LocalStorage

## 📦 Setup & Run

No backend required!

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open [http://localhost:3000](http://localhost:3000)

## 🎨 Design Decisions

* **Minimalism & Data Density:** Focused on keeping whitespace clear so numbers and trends immediately catch the eye without overwhelming the user.
* **Serverless Front-end:** Removed database bindings in favor of localStorage to allow for zero-configuration, one-click deployments on platforms like Vercel.
