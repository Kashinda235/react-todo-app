import React from 'react'
import { useState } from 'react';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { text: input, done: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  return (
    <div>
      <div>
        <div>
          <h1>To-Do List</h1>

          <div>
            <input
              placeholder="Add a task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />
            <button onClick={addTask}>Add</button>
          </div>

          <div>
            {tasks.map((task, index) => (
                <div>
                  <button
                    onClick={() => toggleTask(index)}
                  > Edit </button>
                  <span>
                    {task.text}
                  </span>
                <button onClick={() => deleteTask(index)}> Delete
                </button>
                </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
