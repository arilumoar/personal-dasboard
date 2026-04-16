import React, { useState } from "react";

export function useTodo() {
  const [taskName, setTaskName] = useState("");
  const [tareas, setTareas] = useState([]);

  const handleChange = (e) => {
    setTaskName(e.target.value);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (taskName.trim === "") {
      alert("Debes agregar algo");
      return;
    }

    const nuevaTarea = {
      id: Date.now(),
      tarea: taskName,
      completada: false,
    };

    const totalTareas = [nuevaTarea, ...tareas];
    setTareas(totalTareas);
    setTaskName("");
  };

  const borrarTarea = (id) => {
    const tareasActualizadas = tareas.filter((tarea) => {
      return tarea.id !== id;
    });

    setTareas(tareasActualizadas);
  };

  return {
    tareas,
    addTask,
    taskName,
    setTareas,
    borrarTarea,
    handleChange,
  };
}
