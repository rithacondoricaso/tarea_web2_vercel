
import {useState} from 'react';

function Pagina4()
{
    const [contador, setContador] = useState(0);

    const sumar = () =>
    {
        setContador(contador + 1);
    }

    const restar = () =>
    {
        if(contador > 0)
        {
            setContador(contador - 1);
        }
    }

    return(
        <div>

            <h2>🎁 Contador de Regalos</h2>

            <div className="actividad">

                <h1>🎁</h1>

                <h1>{contador}</h1>

                <p>Regalos</p>

                <button onClick={sumar}>Sumar +</button>

                <button onClick={restar}>Restar -</button>

            </div>

            <h3>⭐ ¡Que la magia de la Navidad te acompañe!</h3>

        </div>
    );
}

export default Pagina4;
