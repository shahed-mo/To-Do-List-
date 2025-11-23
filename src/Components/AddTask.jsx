import React from 'react'
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState,useEffect } from "react";
import { Task } from '@mui/icons-material';
import '../Styles/AddTask.css'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DeletForm from './DeletForm';
import EditForm from './EditForm';
import FilterButtons from './FilterButtons';

const AddTask = () => {
    const [AddTask,setAddTask]=useState('');
    const [Tasks,setTasks]=useState([]);
    const [DeletMessage,SetDeletMessage]=useState(false)
    const [taskIndexToDelete, setTaskIndexToDelete] = useState(null);
    const [editValue,SeteditValue]=useState("");
    const [OpenEditForm,SetOpenEditForm]=useState(false);
    const [taskIndexToEdit, setTaskIndexToEdit] = useState(null);
    const [filter,Setfilter]=useState("all");


    const FilterToggle =Tasks.filter((task)=>{
      if(filter=="completed") return task.completed;
      if(filter=="uncompleted") return !task.completed;
      return true;
    })
    function EditINput(){
      const UpdateTaskVal=[...Tasks];
      UpdateTaskVal[taskIndexToEdit].text=editValue;
      setTasks(UpdateTaskVal);
      SetOpenEditForm(false)
    }

    function HandelInput(){
        if(AddTask.trim()==="") return;

        setTasks([...Tasks,{text:AddTask,completed:false}]);
        setAddTask("")
    }
    function deletTask(){
        const tasks = Tasks.filter((_,i)=> i!==taskIndexToDelete);
        setTasks(tasks)
         SetDeletMessage(false); 
    }

    function toggleCompelet(index){
      const copy =[...Tasks];
      copy[index].completed= !copy[index].completed;
      setTasks(copy)
    }

   const li = FilterToggle.map((t, index) => {
  return (
    <li key={index} className="task-item">

      {/* checkbox */}
      <input type="checkbox" className="task-checkbox" checked={t.completed} onChange={()=>toggleCompelet(index)}/>

      {/* النص */}
      <span className={`task-text ${t.completed ? "done" : ""}`}> {t.text}</span>


      {/* Edit */}
      <button className="edit-btn" onClick={()=>{
        setTaskIndexToEdit(index);
        SeteditValue(t.text)
        SetOpenEditForm(true);
      }}>Edit</button>

      {/* Delete Icon */}
      <DeleteOutlinedIcon
        className="delete-icon"
        onClick={() => {
          setTaskIndexToDelete(index);
          SetDeletMessage(true);
        }}
      />
    </li>
  );
});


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
  if (Tasks.length > 0) {
    localStorage.setItem("tasks", JSON.stringify(Tasks));
  }
}, [Tasks]);


  return (
    <>
    <div className="inputs">
    <input type="text" value={AddTask} onChange={(e)=>setAddTask(e.target.value)} placeholder='Add task'/>
      <Button variant="contained" onClick={HandelInput}>
        Send
      </Button>
    </div>
    <FilterButtons Setfilter={Setfilter}/>
     <ul id='taskList'>{li}</ul>
     {/* mOdel Open */}
     <DeletForm
     open={DeletMessage}
     onClose={()=>SetDeletMessage(false)}
     onConfirm={deletTask}
     title="Are you sure?"
     message="Do you really want to delete this task?"
     />
     {<EditForm 
     open={OpenEditForm}
     onClose={()=>SetOpenEditForm(false)}
     onConfirm={EditINput}
     value={editValue}
     onChange={(e)=>SeteditValue(e.target.value)}
     />}
    </>
  )
}

export default AddTask