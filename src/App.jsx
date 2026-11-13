import { useState, useEffect } from 'react';
import { db } from './data/db.js';

import Ejemplo from './components/Ejemplo.jsx';
import Header from './components/Header.jsx';
import Computer from './components/Computer.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [data, setData] = useState([]);

  // Cargar los 12 productos
  useEffect(() => {
    setData(db);
  }, []);

  return (
    <>
      <Header />

      <main className="container-xl mt-5">
        <h2 className="text-center">
          Nuestra Colección
        </h2>

        <div className="row mt-5">
          {data.map((computer) => (
            <Computer
              key={computer.id}
              computer={computer}
            />
          ))}
        </div>

        <Ejemplo />
      </main>

      <Footer />
    </>
  );
}

export default App;
