import { useState } from "react";

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const addTask = () => {
        if (!input.trim()) return;
        setTasks([
            ...tasks,
            {
                id: Date.now(),
                text: input,
                completed: false,
                date: new Date().toLocaleString(),
            },
        ]);
        setInput("");
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const clearCompleted = () => {
        setTasks(tasks.filter((task) => !task.completed));
    };

    const clearAll = () => {
        setTasks([]);
    };

    const remaining = tasks.filter((t) => !t.completed).length;

    const filteredTasks = tasks
        .filter((task) => {
            if (filter === "active") return !task.completed;
            if (filter === "completed") return task.completed;
            return true;
        })
        .filter((task) =>
            task.text.toLowerCase().includes(search.toLowerCase())
        );

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-3xl">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">📋 Todo List</h1>
                    <button
                        onClick={() =>
                            setTasks(tasks.map((t) => ({ ...t, completed: true })))
                        }
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                        Barchasini bajarilgan qilish
                    </button>
                </div>


                <div className="flex flex-col sm:flex-row gap-3 mb-2">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Yangi vazifa..."
                            className="w-full border rounded-lg px-3 py-2 pr-20 focus:outline-none focus:ring focus:ring-blue-300"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && addTask()}
                        />
                        <button
                            onClick={addTask}
                            className="absolute right-1 top-1 bottom-1 px-3 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                            Qoshish
                        </button>
                    </div>

                    <input
                        type="text"
                        placeholder="Qidirish..."
                        className="border rounded-lg px-3 py-2 w-full sm:w-64 focus:outline-none focus:ring focus:ring-blue-300"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>


                <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setFilter("all")}
                            className={`px-3 py-1 rounded-lg ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"
                                }`}
                        >
                            Barchasi
                        </button>
                        <button
                            onClick={() => setFilter("active")}
                            className={`px-3 py-1 rounded-lg ${filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"
                                }`}
                        >
                            Faol
                        </button>
                        <button
                            onClick={() => setFilter("completed")}
                            className={`px-3 py-1 rounded-lg ${filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"
                                }`}
                        >
                            Bajarilgan
                        </button>
                    </div>
                    <span className="text-gray-600">Qolgan: {remaining}</span>
                </div>


                <ul className="space-y-3 max-h-[400px] overflow-y-auto">
                    {filteredTasks.map((task) => (
                        <li
                            key={task.id}
                            className="flex items-center justify-between p-3 border rounded-lg"
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                    className="w-5 h-5"
                                />
                                <div>
                                    <p
                                        className={`${task.completed ? "line-through text-gray-500" : ""
                                            }`}
                                    >
                                        {task.text}
                                    </p>
                                    <span className="text-xs text-gray-400">{task.date}</span>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>


                <div className="flex justify-items-center gap-3 mt-6">
                    <button
                        onClick={clearCompleted}
                        className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                    >
                        Bajarilganlarni tozalash
                    </button>
                    <button
                        onClick={clearAll}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                        Hammasini ochirish
                    </button>
                </div>
            </div>
        </div>
    );
}
