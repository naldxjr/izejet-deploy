import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // <-- IMPORTAÇÃO NOVA
import Home from './pages/Home';
import Login from './pages/Login';
import Reservas from './pages/Reservas';
import Perfil from './pages/Perfil';
import Cadastro from './pages/Cadastro';
import Detalhes from './pages/Detalhes';
import RotaProtegida from './components/RotaProtegida';

export default function App() {
  return (
    <BrowserRouter>
      {/* O TOASTER FICA AQUI, FORA DAS ROTAS */}
      <Toaster position="top-center" reverseOrder={false} /> 
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/jetski/:id" element={<Detalhes />} />
        
        <Route 
          path="/reservas" 
          element={
            <RotaProtegida>
              <Reservas />
            </RotaProtegida>
          } 
        />
        
        <Route 
          path="/perfil" 
          element={
            <RotaProtegida>
              <Perfil />
            </RotaProtegida>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}