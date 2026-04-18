# 📘 useReducer Hook (React) — Notes

## 🔹 What is `useReducer`?

`useReducer` is a React Hook used for **state management**, especially when:
- State logic is **complex**
- Multiple sub-values exist
- Next state depends on previous state

It is an alternative to `useState`.

---

## 🔹 Syntax

```js
const [state, dispatch] = useReducer(reducer, initialState);
```

---

## 🔹 Reducer Function

```js
function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}
```

---

## 🔹 Basic Example (Counter)

```jsx
import React, { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "INC":
      return { count: state.count + 1 };
    case "DEC":
      return { count: state.count - 1 };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
```

---

## 🔹 Key Concepts

- **State** → holds data  
- **Action** → describes change  
- **Dispatch** → triggers action  
- **Reducer** → updates state  

---

## 🔹 When to Use

- Complex state logic  
- Multiple related values  
- Better scalability  

---

## 🔹 Summary

- `useReducer` is useful for managing complex state  
- Cleaner than multiple `useState`  
- Uses reducer pattern like Redux  
