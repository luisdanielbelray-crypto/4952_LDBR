import { useState, useEffect } from 'react';
import { db } from './data/db.js';

import Ejemplo from './components/Ejemplo.jsx';
import Header from './components/Header.jsx';
import Computer from './components/Computer.jsx';
import Footer from './components/Footer.jsx';

function initialCart() {
  const localStorageCart = localStorage.getItem('cart');

  return localStorageCart
    ? JSON.parse(localStorageCart)
    : [];
}

function App() {
  const [data, setData] = useState([]);
  const [cart, setCart] = useState(initialCart);

// Cargar los 12 productos
useEffect(() => {
  setData(db);
}, []);

// Mostrar el contenido del carrito
useEffect(() => {
  console.log('Carrito de compras:', cart);
}, [cart]);

useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);

// Agregar productos
function addToCart(item) {
  setCart(prevCart => {
    const existComputer = prevCart.findIndex(
      computer => computer.id === item.id
    );

    if (existComputer >= 0) {
      return prevCart.map(computer =>
        computer.id === item.id
          ? { ...computer, quantity: computer.quantity + 1 }
          : computer
      );
    }

    return [...prevCart, { ...item, quantity: 1 }];
  });
}

function removeFromCart(id) {
  setCart(prevCart =>
    prevCart.filter(computer => computer.id !== id)
  );
}

  return (
    <>
      <Header cart={cart} removeFromCart={removeFromCart} />

      <main className="container-xl mt-5">
        <h2 className="text-center">
          Nuestra Colección
        </h2>

        <div className="row mt-5">
          {data.map((computer) => (
            <Computer
              key={computer.id}
              computer={computer}
              addToCart={addToCart}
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
