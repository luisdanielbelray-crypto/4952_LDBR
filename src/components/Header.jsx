// Fase D (página 6): ejercicio de React.Fragment.
// Se importa React para poder usar React.Fragment de forma explícita.
import React from 'react';

export default function Header({ cart }) {
  return (
    <React.Fragment>
     <header className="py-5 header">
        <div className="container-xl">
          <div className="row justify-content-center justify-content-md-between">
            <div className="col-8 col-md-3">
              <a href="index.html">
                <img
                  className="img-fluid"
                  src="/img/logo.svg"
                  alt="imagen logo"
                />
              </a>
            </div>
            <nav className="col-md-6 a mt-5 d-flex align-items-start justify-content-end">
              <div className="carrito">
                <img
                  className="img-fluid"
                  src="/img/carrito.png"
                  alt="imagen carrito"
                />
                <div id="carrito" className="bg-white p-3">
                  {cart.length === 0 ? (
                    <p className="text-center">
                      El carrito esta vacio
                    </p>
                  ) : (
                    <ul className="w-100 mb-0">
                      {cart.map((computer) => (
                        <li key={computer.id}>
                          {computer.name} - ${computer.price} x {computer.quantity}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

              </div>
            </nav>
          </div>
        </div>
      </header>    
    </React.Fragment>
  );
}
