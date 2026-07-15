# 📋 React Multi-Category Todo App

A modern and flexible **task management application** built with React that allows users to organize tasks into multiple customizable categories such as Work, Home, Academics, and more.

---

## Features

* Create and manage multiple **Action Cards**
* Add, edit, delete, and mark jobs as complete
* Organize **jobs** efficiently under different **actions**

---

## Concept

Unlike traditional todo apps that use a single list, this application introduces a **multi-category system** where:

* Users can create **custom categories** aka **Actions**
* Each Action acts as a **container (card)**
* Each card holds its own list of **tasks/jobs**

This improves productivity by keeping tasks organized and context-specific.

---

## Tech Stack

* **Frontend:** React.js + Vite
* **State Management:** React Hooks
* **Styling:** CSS + Tailwind + Material Ui + Lucid-Icons

---

## 📁 Project Structure

```
src/
│
├── assets/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
│
├── components/
│   ├── action/
│   │   ├── ActionCard.jsx
│   │   ├── ActionsList.jsx
│   │   ├── JodEdit.jsx
│   │   ├── Jobitem.jsx
│   │   └── JobsList.jsx
│   │
│   ├── Dashboard.jsx
│   ├── only-export-component.jsx
│   └── Task.jsx
│
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/Kashinda235/react-todo-app.git
```

2. Navigate to the project directory:

```bash
cd react-todo-app
```

3. Install dependencies:

```bash
npm install
```

4. Run the app:

```bash
npm run dev
```

---

## Usage

* Add a new **Action** (e.g., Work, Home, Academics)
* Add tasks inside each category
* Mark tasks as completed
* Edit or delete tasks anytime
* Remove Actions if no longer needed

---

## Future Improvements

* Drag and drop tasks between categories
* Responsive and mobile-friendly design
* Dark mode support

---

# Work in Progress

## Contributing

Contributions are welcome! 🤝
Feel free to fork the repo and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙌 Acknowledgements

Inspired by modern task management tools like Trello and Notion.
