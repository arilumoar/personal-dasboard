import React from 'react'

export const Form = ({handleChange, addTask, tarea}) => {
    return (
        <div>
            <form onSubmit={addTask}>
                <input type="text" value={tarea} placeholder='Ingresa la Tarea' onChange={handleChange}/>
                <button type="submit">Agregar</button>
            </form>
        </div>
    )
}

