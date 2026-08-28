import React from 'react'
import { useSelector } from 'react-redux'
import TodoItem from './TodoItem'

const TodoList = () => {
    const todos = useSelector((state) => state.todo.todos)

    return (
        <ul className="flex flex-col gap-2">
            {todos.map((elm) => (
                <TodoItem key={elm.id} todo={elm} />
            ))}
        </ul>
    )
}

export default TodoList