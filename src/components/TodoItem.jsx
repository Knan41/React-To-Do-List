import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTodo, editTodo, dltTodo } from '../Features/todos/todoSlice'

const TodoItem = ({ todo }) => {
    const dispatch = useDispatch()
    const [isEditing, setIsEditing] = useState(false)
    const [draft, setDraft] = useState(todo.text)

    const handleSave = () => {
        if (!draft.trim()) return;
        dispatch(editTodo({ id: todo.id, text: draft }))
        setIsEditing(false)
    }

    return (
        <li className="flex items-center justify-between gap-2 p-3 rounded-lg border border-gray-200 bg-white">
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        className="flex-1 px-2 py-1 rounded-md border border-indigo-400 text-sm outline-none"
                        autoFocus
                    />
                </>
            ) : (
                <span
                    onClick={() => dispatch(toggleTodo(todo.id))}
                    className={`flex-1 text-sm cursor-pointer ${
                        todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                    }`}
                >
                    {todo.text}
                </span>
            )}

            <div className="flex gap-1">
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium hover:bg-gray-200"
                >
                    🖊
                </button>
                <button
                    onClick={() => dispatch(dltTodo(todo.id))}
                    className="px-2 py-1 rounded-md bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100"
                >
                    delete
                </button>
            </div>
        </li>
    )
}

export default TodoItem