import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../Features/todos/todoSlice'

const Todoform = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch()

    const handleSbmt = (e) => {
        e.preventDefault()
        if (!text.trim()) return;
        dispatch(addTodo(text))
        setText('')
    }

    return (
        <form onSubmit={handleSbmt} className="flex gap-2 mb-4">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="enter your task"
                className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-sm text-gray-800 outline-none focus:border-indigo-500"
            />
            <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
                add
            </button>
        </form>
    )
}

export default Todoform