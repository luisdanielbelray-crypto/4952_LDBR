import { db } from './data/db.js';

import Header from './components/Header.jsx';
import Computer from './components/Computer.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <>
      <Header />

      <main className="container-xl mt-5">
        <h2 className="text-center">
          Nuestra Colección
        </h2>

        <div className="row mt-5">
          {db.map((computer) => (
            <Computer
              key={computer.id}
              computer={computer}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
