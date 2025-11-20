import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";// Importando estilos globais
import './index.css'
// Importando componentes e páginas
import { Footer } from "./Componentes/Footer"
import { Home } from "./pages/Home/Home.jsx";
import { Destinos } from "./pages/Destinos/Destinos.jsx";
import { Ofertas } from "./pages/Ofertas/Ofertas.jsx";
import { Contato } from "./pages/Contato/Contato.jsx"; 

ReactDOM.createRoot(document.getElementById("root")).render(  // ponto de entrada da aplicção
  <React.StrictMode>
    <BrowserRouter>
      <main style={{ flexGrow: 1 }}>
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/Destinos" element={<Destinos />} />
           <Route path="/Ofertas" element={<Ofertas />} />
           <Route path="/Contato" element={<Contato />} />
        </Routes>
      </main>
      <Footer /> { }
    </BrowserRouter>
  </React.StrictMode>
);
