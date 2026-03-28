import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

function Home({ tasks, toggleTask }) {
  return (
    <div>
      <h2>Mis Tareas</h2>
      
      <Link to="/agregar">
        <Button text="Nueva Tarea" />
      </Link>
      
      <div className="lista-tareas">
        {/* req de renderizado condicional: mensaje por si no hay nada guardado */}
        {tasks.length === 0 ? (
          <p className="mensaje-vacio">No hay tareas pendientes. Agrega una nueva</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`tarjeta-tarea ${task.completed ? 'completada' : ''}`}>
              <span>{task.text}</span>
              <Button 
                text={task.completed ? 'Desmarcar' : 'Completar'} 
                onClick={() => toggleTask(task.id)} 
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;