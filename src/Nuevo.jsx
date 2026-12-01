import {useState} from 'react';

function Nuevo()
{
    const [contador, setContador]=useState(0);

    const sumar=() =>
    {
        setContador(contador+1);
    }

    return(
        <div>
            <h1>Contador</h1>
            <h2>Contador: {contador}</h2>
            <button onClick={sumar}>Incrementar contador</button>
        </div>
    );
}

export default Nuevo;