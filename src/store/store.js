import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "../Features/counters/CounterSlice";
import todoReducer from "../Features/todos/todoSlice";

export const store = configureStore({
  reducer: {
    counter: CounterReducer,
    todo: todoReducer,
  },
});

store.subscribe(() => {
  localStorage.setItem("todos", JSON.stringify(store.getState().todo.todos));
});
