import { createSlice } from "@reduxjs/toolkit";

const loadTodos = () => {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const initialState = {
  todos: loadTodos(),
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find((elm) => elm.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    dltTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todos.find((elm) => elm.id === id);
      if (todo && text.trim()) {
        todo.text = text;
      }
    },
  },
});

export const { addTodo, toggleTodo, editTodo, dltTodo } = todoSlice.actions;
export default todoSlice.reducer;
