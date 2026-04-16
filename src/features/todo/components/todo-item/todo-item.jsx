import React, { useState } from "react";
import styles from "./todo-item.module.css";

export const TodoItem = ({ tarea, borrarTarea }) => {
  const [completada, setCompletada] = useState(tarea.completada);

  return (
    <div
      className={
        completada
          ? styles[("containerTarea", "containerTareaCompletada")]
          : styles.containerTarea
      }
    >
      <h2 className={completada ? styles.completada : styles.noCompletada}>
        {tarea.tarea}
      </h2>

      <div className={styles.task__actions}>
        <button
          className={styles.completar}
          onClick={() => setCompletada(!completada)}
        >
          {completada ? "No completada!" : "Completada"}
        </button>

        <button
          onClick={() => borrarTarea(tarea.id)}
          className={styles.eliminar}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};
