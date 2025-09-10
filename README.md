# 🖥️ CNAPP Dashboard – Frontend Assignment

A pixel-perfect, dynamic dashboard built with **React.js + Tailwind CSS + Redux Toolkit**, implementing widget management as per the assignment requirements.

Users can:
- View dashboard categories and their widgets.
- Add new widgets via a right-side modal drawer.
- Remove widgets using ❌ or via the modal checklist.
- Search widgets by **name or description** across categories.
- Manage widgets dynamically (add/remove) with **Redux state management**.

---

## 🚀 Tech Stack

- **React.js (Vite)** – UI library
- **Tailwind CSS** – styling & responsive design
- **Redux Toolkit + React Redux** – local state management
- **JSON (local)** – mock data for categories, widgets, and activity

---

## 📂 Project Structure
assessment/
│── public/                  # Static assets
│── src/
│   ├── app/                 # Redux store
│   │   └── store.js
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── CategorySection.jsx
│   │   ├── WidgetCard.jsx
│   │   └── AddWidgetModal.jsx
│   ├── features/            # Redux slices
│   │   └── categoriesSlice.js
│   ├── data/
│   │   └── dashboard.json   # Initial categories, widgets, activity
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point (with Redux Provider)
│   └── index.css            # Tailwind setup
│── package.json
└── README.md


**🛠️ Local Setup Guide**

Follow these steps to run the application locally:

1. Clone the repository
git clone <your-repo-url>
cd assessment

2. Install dependencies

Make sure you have Node.js 18+ installed.

npm install

3. Run development server
npm run dev


Now open the app at the URL shown in your terminal (usually http://localhost:5173).

**📌 Features Implemented **

Dynamic Dashboard from JSON

Dashboard is rendered from dashboard.json via Redux initial state.

Supports multiple categories (e.g., CSPM Executive Dashboard).

Add Widget

Right-side modal drawer.

Input widget name & description.

Assign to a category and type (text, chart, table).

On Apply changes, widget is added to the selected category.

Remove Widget

❌ button on each widget card.

OR via Manage widgets checklist inside modal (uncheck → Apply changes).

Search

Search bar in header filters widgets by name or description.

Categories with no matching widgets are hidden.

Redux Toolkit Integration

Widgets and categories stored in Redux slice.

addWidget and removeWidget reducers manage state.

App wrapped with Provider for store access.

UI reacts instantly to widget state changes.

Responsive & Styled

Tailwind CSS with consistent spacing, shadows, and typography.

Modal drawer, category sections, and widget cards styled for readability.

**🧪 Workflow Testing Guide**

Use this guide to test all required assignment flows.

1. Load Dashboard

Run npm run dev.

Ensure categories and widgets from dashboard.json appear.

2. Add a Widget

Click Add Widget in header or category.

Enter:

Widget name → e.g., “Top Risks”

Description → any text

Click Apply changes.

✅ New widget appears in the chosen category.

3. Remove a Widget

Option A: Click ❌ on a widget card → it disappears.

Option B: Open Add Widget modal, uncheck one widget, click Apply changes → it is removed from the dashboard.

4. Search Widgets

Type part of a widget’s name or description in the header search bar.

✅ Only matching widgets show.

Clear the input → all widgets return.

5. Combined Flow

Open modal.

Add a new widget and uncheck an existing one.

Click Apply changes.

✅ New widget is added, unchecked widget removed in one action.

**✅ Assignment Compliance**

JSON-driven dashboard – implemented.

Add/remove widgets dynamically – implemented.

Random text placeholders – supported.

Add widget via modal – implemented.

Remove widget via ❌ or modal checklist – implemented.

Search functionality – implemented.

Local store management tool – Redux Toolkit integrated.

