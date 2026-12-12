# Task 2: To-Do List Web App (Vanilla JavaScript)

A front-end **To-Do List Web App** built using **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6)** for the **Elevate Labs Web Development Internship (Task 2)**.

## Objective

Create a dynamic To-Do list where users can:
- **Add** new tasks dynamically (instant UI update without page reload).
- **Mark tasks complete / incomplete** (toggles `.completed` styling).
- **Remove** individual tasks or clear all completed tasks.
- **Filter** tasks by `All`, `Active`, or `Completed`, with automatic `localStorage` persistence.

## Key Concepts Applied

- **DOM Manipulation**: Selecting elements (`getElementById`, `querySelectorAll`) and dynamically creating/appending `<li>` items (`document.createElement`, `appendChild`).
- **Event Handling & Delegation**: Using `addEventListener` on the form (`event.preventDefault()`) and delegating click events on the `<ul>` list container (`event.target.closest(...)`) for complete and delete actions.
- **JavaScript ES6 & State Management**: `const`/`let`, arrow functions, array methods (`filter`, `find`, `forEach`), and `classList` toggling.

## Project Structure

```text
elevate-labs-task-2-todo-app/
├── index.html              # App layout with input form, filters, and task list container
├── style.css               # Responsive styling and completed-task visual states
├── script.js               # Vanilla JS DOM manipulation, event delegation, and state logic
├── INTERVIEW_QUESTIONS.md  # Answers to all 10 interview questions from Task 2
└── README.md               # Project documentation
```

## How to Run Locally

1. Open this folder in **VS Code**.
2. Right-click `index.html` and choose **Open with Live Server**.
3. Test adding tasks, toggling completion, deleting tasks, and switching filters in Chrome without any page reload.
