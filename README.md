# 💸 Finance Dashboard

A clean, interactive finance tracking dashboard built with **React** and **Tailwind CSS**.

## Live Link :

<https://finance-dashboard-navy-seven.vercel.app/>

## 🚀 Key Features

- **Summary Cards**: Dynamic calculation of balance, income, and expenses.
- **Visualizations**: Interactive Bar and Pie charts using Recharts.
- **RBAC (Role-Based Access Control)**: Switch between 'Admin' and 'Viewer' to see UI changes.
- **Search & Filter**: Real-time filtering of transactions.
- **Insights**: Automated breakdown of spending habits.

## 🛠️ Tech Stack

- React (Vite)
- Tailwind CSS
- Lucide React (Icons)
- Recharts (Data Viz)

## 📖 My Approach

I focused on **modular component architecture**. By using `useContext`, I ensured that state management remains scalable. I used `useMemo` for heavy data filtering to ensure the UI stays buttery smooth even if the transaction list grows.

## 📂 Project Structure

```text
src/
├── components/
│   ├── FinanceCharts.jsx     # Logic for Bar and Pie charts (Recharts)
│   ├── Insights.jsx          # AI-driven spending analysis cards
│   ├── SummaryCard.jsx       # Dynamic financial overview (Balance/Income/Exp)
│   └── TransactionTable.jsx  # Responsive Table (Desktop) / Card List (Mobile)
├── context/
│   └── UserProvider.jsx      # Global state management & RBAC logic
├── data/
│   └── mockData.js           # Pre-defined transaction dataset
├── App.jsx                   # Application layout and component orchestration
└── main.jsx                  # Entry point & Context Provider initialization
```

## ⚙️ Installation & Setup

Follow these steps to get the project running locally:

1. Clone the repository:

git clone <https://github.com/nasim-ferdous/financial-dashboard.git>
cd \finance-dashboard

2. Install dependencies:

npm install

3. Run the development server:

npm run dev

### Developed by Nasim Ferdous
