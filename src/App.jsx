import React from 'react'
import { useState } from 'react'


const Task = ( {tasks, onEdit, onDelete} ) => {

  const list = tasks.map((task, index) => (
    <li key={index}>
      {task}
      <button onClick={() => onEdit(index)}>E</button>
      <button onClick={() => onDelete(index)}>D</button>
    </li>
  ))
  return (
    <div>
      <ul>
        {list}
      </ul>
    </div>
  )
}

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState('');

  const handleChange = ( e ) => {
    const { name, value } = e.target

    if (name === 'task') setTask(value)
  }
  
  const addTask = () => {
   setTasks([...tasks, task])

   setTask('');
  }
  
  const handleEdit = (index) => {
    console.log("Edting :", index)
  }

  const handleDelete = (index) => {
    const newTasks = tasks.filter((task, idx) => idx !== index)

    setTasks(newTasks)
  }
  
  
  return (
    <div>
      <h1> Welcome to To Do App </h1>
      <h3> {task} </h3>

      <input 
      id='task' 
      type='text' 
      name='task' 
      value={task} 
      placeholder='Enter a Task'
      onChange={handleChange}
      />
      <button name='addTask' onClick={addTask}> Add + </button>

    <Task 
    tasks={tasks}
    onEdit={handleEdit}
    onDelete={handleDelete}
    />
      
    </div>
  )
}

export default App
