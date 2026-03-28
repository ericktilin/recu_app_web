import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';

function AddTask({ addTask }) {
  const [text, setText] = useState('');
  const [error, setError] = useState(''); // estado para error personalizado
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    // validacion 1: quitar espacios al inicio y final
    const textoLimpio = text.trim();

    // checar que no lo manden vacio
    if (!textoLimpio) {
      setError('la tarea no puede estar vacía o tener solo espacios.');
      return; 
    }

    // validacion 2: checar que tenga minimo una letra
    let tieneLetras = false;
    const letrasAbecedario = "abcdefghijklmnñopqrstuvwxyzáéíóú";
    const textoEnMinusculas = textoLimpio.toLowerCase();

    for (let i = 0; i < textoEnMinusculas.length; i++) {
      if (letrasAbecedario.includes(textoEnMinusculas[i])) {
        tieneLetras = true; 
        break; 
      }
    }

    // si solo pusieron numeros o simbolos mandar errror 
    if (!tieneLetras) {
      setError('la tarea debe contenerr al menos una letra.');
      return;
    }

    // todo biene, limpiamos el error, creamos la tarea y regresamos al home
    setError('');
    addTask({ 
      id: Date.now(), 
      text: textoLimpio, 
      completed: false 
    });
    
    navigate('/'); 
  };

  return (
    <div>
      <h2>Agregar Nueva Tarea</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <Input 
          placeholder="Escribe tu tarea aquí..." 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        
        {/* mostramos el error si es que hay uno */}
        {error && <div className="caja-error">{error}</div>}
        
        <div className="botones-formulario">
          <Button text="Guardar Tarea" type="submit" />
          <Link to="/">
            <Button text="Cancelar" />
          </Link>
        </div>
      </form>
    </div>
  );
}

export default AddTask;