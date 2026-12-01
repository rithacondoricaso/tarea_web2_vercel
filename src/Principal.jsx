
import {Link, Routes, Route} from 'react-router-dom';

import Pagina1 from './Pagina1';
import Pagina2 from './Pagina2';
import Pagina3 from './Pagina3';
import Pagina4 from './Pagina4';
import Pagina5 from './Pagina5';

function Principal()
{
    return(
        <div className="contenedor">

            <header>
                <h1>🎅 Navidad Mágica 🎄</h1>
                <p>Comparte la alegría de estas fiestas ✨</p>
            </header>

            <nav>
                <Link to="/">Inicio</Link>
                <Link to="/pag2">Carrusel</Link>
                <Link to="/pag3">Galería</Link>
                <Link to="/pag4">Actividades</Link>
                <Link to="/pag5">Más</Link>
            </nav>

            <div className="cuerpo">

                <main>
                    <Routes>
                        <Route path="/" element={<Pagina1/>}/>
                        <Route path="/pag2" element={<Pagina2/>}/>
                        <Route path="/pag3" element={<Pagina3/>}/>
                        <Route path="/pag4" element={<Pagina4/>}/>
                        <Route path="/pag5" element={<Pagina5/>}/>
                    </Routes>
                </main>

                <aside>
                    <h3>Redes Sociales</h3>
                    <p>📘 Facebook</p>
                    <p>📸 Instagram</p>
                    <p>▶️ YouTube</p>
                </aside>

            </div>

            <footer>
                <p>🎄 Ritha Condori Caso 🎄</p>
            </footer>

        </div>
    );
}

export default Principal;
