import React from "react";
import styles from "./todo-form.module.css";

export const TodoForm = ({ handleChange, addTask, tarea }) => {
  return (
    <form className={styles.container} onSubmit={addTask}>
      <input
        type="text"
        value={tarea}
        placeholder="Ingresa la Tarea"
        onChange={handleChange}
        className={styles.input}
      />
      <button type="submit">Agregar</button>
    </form>
  );
};
