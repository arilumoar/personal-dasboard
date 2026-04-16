import { useTodo } from "../hooks/use-todo/use-todo";
import { TodoForm } from "../components/todo-form/todo-form";
import { TodoItem } from "../components/todo-item/todo-item";

import styles from "./todo.module.css";

export function TodoPage() {
  const { addTask, borrarTarea, taskName, tareas, setTareas, handleChange } =
    useTodo();

  return (
    <>
      <h2>Todo List</h2>
      <TodoForm
        handleChange={handleChange}
        addTask={addTask}
        tarea={taskName}
      />

      {tareas.length > 1 && (
        <button onClick={() => setTareas([])}>Vaciar Tareas</button>
      )}

      <div className={styles.todo__list}>
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            id={tarea.id}
            tarea={tarea}
            borrarTarea={borrarTarea}
          />
        ))}
      </div>
    </>
  );
}
