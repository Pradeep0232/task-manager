import { useState } from "react"; //we import useState to create and manage data in our app.
import TaskItem from "./components/TaskItem";
import './App.css'

function App(){
  const [tasks, setTasks] = useState([]); //tasks will store an array of task objects.
  const [newTask, setNewTask] = useState('');//newTask stores the text from the input field.

  const handleAdd = () => { //handleAdd is called when you click "Add Task"
    if(!newTask.trim()) return; //Avoid adding empty tasks
    setTasks([
      ...tasks, //Adds a new task using the spread operator to keep previous tasks.
      {id: Date.now(), text: newTask, done: false}
    ]);
    setNewTask('');//clear input field
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleDone = (id) => {
    setTasks(tasks.map(task => //map creates a new version of the task list
      task.id === id ? {...task, done: !task.done} : task //if the ID matches, we flip the done value.
    ));
  };


  return(
    <div>
      <h1>TASK MANAGER</h1>
      <div className="task-manager">
      

      <input 
      value={newTask}
      onChange={(e) => setNewTask(e.target.value)}
      placeholder="Add new Task" />

      <button className="add-btn" onClick={handleAdd}>Add Task</button>

      {tasks.length === 0 ? (
        <p>No tasks yet!</p>
      ):(
        tasks.map(task => (
          <TaskItem
          key={task.id}
          task={task}
          onDelete={handleDelete}
          onToggle={toggleDone} />
        ))
      )}
    </div>
    </div>
    
  );
}

export default App;