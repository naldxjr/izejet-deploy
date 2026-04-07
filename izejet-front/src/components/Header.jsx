import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, CalendarDays, LogIn } from 'lucide-react';

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="bg-[#0D253F] text-white p-4 shadow-md sticky top-0 z-50">
      <div className="max-w-md mx-auto flex justify-between items-center relative">
        
        <Link to="/" onClick={fecharMenu} className="text-2xl font-black tracking-wider">
          Ize<span className="text-[#3B96D2]">Jet</span>
        </Link>

        <button 
          onClick={() => setMenuAberto(!menuAberto)} 
          className="text-white hover:text-[#3B96D2] transition focus:outline-none"
        >
          {menuAberto ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuAberto && (
        <nav className="absolute top-full left-0 w-full bg-[#1A2E35] border-t border-gray-700 shadow-xl flex flex-col py-4 px-6 gap-3 z-40 max-w-md mx-auto right-0">
          
          <Link to="/reservas" onClick={fecharMenu} className="flex items-center gap-3 text-gray-200 hover:text-white hover:bg-gray-700/30 p-3 rounded-lg transition">
            <CalendarDays size={20} className="text-[#3B96D2]" />
            <span className="font-medium">Minhas Reservas</span>
          </Link>

          <Link to="/perfil" onClick={fecharMenu} className="flex items-center gap-3 text-gray-200 hover:text-white hover:bg-gray-700/30 p-3 rounded-lg transition">
            <User size={20} className="text-[#3B96D2]" />
            <span className="font-medium">Meu Perfil</span>
          </Link>

          <div className="h-px w-full bg-gray-600/50 my-2"></div>

          <Link to="/login" onClick={fecharMenu} className="flex items-center justify-center gap-2 bg-[#3B96D2] hover:bg-blue-500 text-white p-3 rounded-lg transition font-bold mt-1 shadow-md">
            <LogIn size={20} />
            <span>Fazer Login</span>
          </Link>

        </nav>
      )}
    </header>
  );
}