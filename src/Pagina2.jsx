
function Pagina2()
{
    return(
        <div>

            <h2>🎄 Carrusel Navideño</h2>

            <div id="carrusel" className="carousel slide"
                data-bs-ride="carousel">

                <div className="carousel-inner">

                    <div className="carousel-item active">
                        <img
                            src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900"
                            className="d-block w-100"
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://images.unsplash.com/photo-1512909006721-3d6018887383?w=900"
                            className="d-block w-100"
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?w=900"
                            className="d-block w-100"
                        />
                    </div>

                </div>

                <button className="carousel-control-prev"
                    type="button" data-bs-target="#carrusel"
                    data-bs-slide="prev">

                    <span className="carousel-control-prev-icon"></span>

                </button>

                <button className="carousel-control-next"
                    type="button" data-bs-target="#carrusel"
                    data-bs-slide="next">

                    <span className="carousel-control-next-icon"></span>

                </button>

            </div>

            <h3>La Navidad es amor, familia y esperanza ❤️</h3>

        </div>
    );
}

export default Pagina2;
