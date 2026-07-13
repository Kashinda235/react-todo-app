import { useState } from "react";

const Task = ({ tasks, onEdit, onDelete }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleEditClick = (index, task) => {
    setEditIndex(index);
    setEditValue(task);
  };

  const handleSave = (index) => {
    onEdit(index, editValue);
    setEditIndex(null);
    setEditValue("");
  };

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div className="border-b py-2" key={index}>
          {editIndex === index ? (
            <div className="flex gap-2">
              <input 
                className="flex-1 border rounded px-2 py-1" 
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
              />
              <button 
              className="bg-green-500 text-white px-3 py-1 rounded" 
              onClick={() => handleSave(index)}>Save</button>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <span>{task}</span>
              <div className="flex gap-2">
              <button 
                className="bg-blue-500 text-white px-2 py-1 rounded" 
                onClick={() => handleEditClick(index, task)}>E</button>
              <button 
                className="bg-red-500 text-white px-2 py-1 rounded" 
                onClick={() => onDelete(index)}>D</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Task;