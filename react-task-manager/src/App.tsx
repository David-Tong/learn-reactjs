import { useState } from "react";
import type { Task, Filter } from "./types";

export default function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<Filter>("all");
    const [input, setInput] = useState("");
    const [error, setError] = useState("");

    const adddTask = () => {
        const text = input.trim();
        if (text === "") {
            setError("Task can't be empty");
            return;
        }
        const id = crypto.randomUUID();
        setTasks((prev) => [...prev, { id: id, text: text, completed: false }]);
        setInput("");
        setError("");
    };

    const toggleTaskComplete = (id: string) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task,
            ),
        );
    };

    const visibleTasks = tasks.filter((task) => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    return (
        <>
            <div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        // add task
                        adddTask();
                    }}
                >
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            setError("");
                        }}
                    ></input>
                    <button type="submit">Add Task</button>
                    <p role="alert">{error}</p>
                </form>
            </div>
            <div>
                <button
                    type="button"
                    onClick={() => {
                        setFilter("all");
                    }}
                >
                    All
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setFilter("active");
                    }}
                >
                    Active
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setFilter("completed");
                    }}
                >
                    Completed
                </button>
            </div>
            <div>
                {(visibleTasks.length === 0 && <p>No task to display</p>) || (
                    <ul>
                        {visibleTasks.map((task) => (
                            <li key={task.id}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => {
                                            toggleTaskComplete(task.id);
                                        }}
                                    ></input>
                                    {task.text}
                                </label>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}
