import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import '../Styles/AddTask.css';
import DeletForm from './DeletForm';
import EditForm from './EditForm';
import FilterButtons from './FilterButtons';

const AddTask = () => {
  // -------------------- States --------------------
  const [addTask, setAddTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // delete modal
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  // edit modal
  const [editOpen, setEditOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  // filter
  const [filter, setFilter] = useState("all");

  // -------------------- Handlers --------------------

  const handleAddTask = () => {
    if (!addTask.trim()) return;

    setTasks([...tasks, { text: addTask, completed: false }]);
    setAddTask('');
  };

  const handleDeleteTask = () => {
    setTasks(tasks.filter((_, i) => i !== deleteIndex));
    setDeleteOpen(false);
  };

  const handleToggleComplete = (index) => {
    const copy = [...tasks];
    copy[index].completed = !copy[index].completed;
    setTasks(copy);
  };

  const handleEditConfirm = () => {
    const updated = [...tasks];
    updated[editIndex].text = editValue;

    setTasks(updated);
    setEditOpen(false);
  };

  // -------------------- Filtered list --------------------

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "uncompleted") return !task.completed;
    return true;
  });

  // -------------------- LocalStorage --------------------

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch {
        setTasks([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // -------------------- UI --------------------

  return (
    <>
      {/* Input */}
      <div className="inputs">
        <input
          type="text"
          value={addTask}
          onChange={(e) => setAddTask(e.target.value)}
          placeholder="Add task"
        />
        <Button variant="contained" onClick={handleAddTask}>
          Send
        </Button>
      </div>

      {/* Filter */}
      <FilterButtons Setfilter={setFilter} />

      {/* Task List */}
      <ul id="taskList">
        {filteredTasks.map((task, index) => (
          <li key={index} className="task-item">

            {/* Checkbox */}
            <input
              type="checkbox"
              className="task-checkbox"
              checked={task.completed}
              onChange={() => handleToggleComplete(index)}
            />

            {/* Text */}
            <span className={`task-text ${task.completed ? "done" : ""}`}>
              {task.text}
            </span>

            {/* Edit */}
            <button
              className="edit-btn"
              onClick={() => {
                setEditIndex(index);
                setEditValue(task.text);
                setEditOpen(true);
              }}
            >
              Edit
            </button>

            {/* Delete */}
            <DeleteOutlinedIcon
              className="delete-icon"
              onClick={() => {
                setDeleteIndex(index);
                setDeleteOpen(true);
              }}
            />
          </li>
        ))}
      </ul>

      {/* Delete Modal */}
      <DeletForm
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteTask}
        title="Are you sure?"
        message="Do you really want to delete this task?"
      />

      {/* Edit Modal */}
      <EditForm
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onConfirm={handleEditConfirm}
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
      />
    </>
  );
};

export default AddTask;
