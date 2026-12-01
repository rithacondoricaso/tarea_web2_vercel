
function Card(props)
{
    return(
        <div className="card">
            <h2>{props.titulo}</h2>
            <p>{props.texto}</p>
        </div>
    );
}

function Pagina1()
{
    return(
        <div>
            <img className="portada"
                src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=900"
            />

            <h1>¡Feliz Navidad!</h1>
            <h3>Que la magia de la Navidad llene tu vida de alegría.</h3>

            <div className="tarjetas">

                <Card
                    titulo="🎁 Regalos y Alegría"
                    texto="Comparte amor en estas fiestas."
                />

                <Card
                    titulo="⛄ Espíritu Navideño"
                    texto="Nunca dejes de soñar."
                />

            </div>
        </div>
    );
}

export default Pagina1;
