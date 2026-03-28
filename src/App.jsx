import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import './App.css'; 

function App() {
  // estado para las tareas, leemos del localstorage al inicio para que no se borren
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('mis-tareas-uni');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [];
    }
  });

  // guardamos en localstorage cada que el arreglo de tareas cambia
  useEffect(() => {
    localStorage.setItem('mis-tareas-uni', JSON.stringify(tasks));
  }, [tasks]);

  // funcion para  guardar la tarea nueva
  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  // cambiar el estado de completada o pendiente
  const toggleTask = (taskId) => {
    const tareasActualizadas = tasks.map(tarea => {
      if (tarea.id === taskId) {
        return { ...tarea, completed: !tarea.completed };
      }
      return tarea;
    });
    setTasks(tareasActualizadas);
  };

  return (
    // el enrutamiento con react router
    <BrowserRouter>
      <div className="contenedor-principal">
        <h1>App de Tareas</h1>
        
        <Routes>
          <Route path="/" element={<Home tasks={tasks} toggleTask={toggleTask} />} />
          <Route path="/agregar" element={<AddTask addTask={addTask} />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;