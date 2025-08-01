import './TaskItem.css'

function TaskItem({task, onDelete, onToggle}){
   return (
  <div className="task-list">
    <div className="task">
      <p className={task.done ? "task-text completed" : "task-text"}>
        {task.text}
      </p>
      <button className="done-btn" onClick={() => onToggle(task.id)}>
        {task.done ? "Undo" : "Done"}
      </button>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  </div>
);
}

export default TaskItem;