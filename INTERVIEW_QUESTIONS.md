# Task 2 — Interview Questions & Answers

Below are concise, interview-ready answers to all 10 questions listed in the Task 2 PDF.

---

### 1. How do you select elements in the DOM?
Common DOM selection methods include:
- `document.getElementById("id")` — selects a single element by its unique ID.
- `document.querySelector("selector")` — returns the **first** element matching a CSS selector.
- `document.querySelectorAll("selector")` — returns a static `NodeList` of **all** matching elements.
- `document.getElementsByClassName("class")` / `document.getElementsByTagName("tag")` — return live `HTMLCollection`s.

---

### 2. What are event listeners?
Event listeners are functions attached to DOM elements (using `element.addEventListener("event", handler)`) that wait for a specific user or browser action—such as `click`, `submit`, `input`, or `keydown`—and execute a callback when that event occurs. Multiple listeners can be attached to the same element without overwriting each other.

---

### 3. Explain event delegation.
Event delegation attaches **one** event listener to a parent container (such as a `<ul>`) instead of adding separate listeners to every child item (`<li>`). When a child is clicked, the event bubbles up to the parent, and `event.target.closest(".selector")` identifies which child triggered it. This saves memory and automatically works for elements added dynamically later.

---

### 4. How do you prevent default behavior in JS?
Call `event.preventDefault()` inside the event handler. For example, calling `event.preventDefault()` inside a form's `submit` listener stops the browser from reloading the page so JavaScript can process the input dynamically.

---

### 5. What is the difference between `var`, `let`, and `const`?
- **`var`**: Function-scoped (or globally scoped), hoisted and initialized as `undefined`, and allows re-declaration and re-assignment.
- **`let`**: Block-scoped (`{ ... }`), hoisted into a Temporal Dead Zone (cannot be used before declaration), allows re-assignment, does **not** allow re-declaration in the same scope.
- **`const`**: Block-scoped, must be initialized at declaration, and cannot be re-assigned (though properties of an object/array declared with `const` can still be mutated).

---

### 6. How does bubbling and capturing work in events?
DOM events propagate in three phases:
1. **Capturing phase**: The event travels **down** from `window` → `document` → ancestors toward the target element (`addEventListener(type, fn, true)` listens here).
2. **Target phase**: The event reaches the actual target element.
3. **Bubbling phase** (default): The event travels **back up** from the target through its ancestors (`addEventListener(type, fn)` listens here by default). You can stop further propagation with `event.stopPropagation()`.

---

### 7. How do you add and remove classes in JS?
Use the element's `classList` API:
- `element.classList.add("active")` — adds a class.
- `element.classList.remove("active")` — removes a class.
- `element.classList.toggle("completed")` — adds the class if missing, or removes it if present.
- `element.classList.contains("active")` — checks whether the class is present.

---

### 8. What is closure in JavaScript?
A **closure** is a function bundled together with references to its surrounding **lexical environment** (the variables in scope where the function was created). Even after the outer function has finished executing, the inner function retains access to those outer variables.

---

### 9. Explain arrow functions.
Arrow functions (`const add = (a, b) => a + b;`) provide a shorter syntax for writing functions in ES6:
- Support implicit return for single-expression bodies.
- Do **not** bind their own `this`, `arguments`, or `super`—instead, `this` is lexically inherited from the enclosing scope.
- Cannot be used as constructors with `new`.

---

### 10. What is the difference between `==` and `===`?
- **`==` (Loose equality)**: Compares values **after** performing type coercion (e.g., `5 == "5"` is `true`).
- **`===` (Strict equality)**: Compares both **value and data type** without type coercion (e.g., `5 === "5"` is `false`). Using `===` is standard best practice to avoid unexpected coercion bugs.
