import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0D253F] text-white pt-12 pb-8 mt-auto">
      <div className="max-w-md mx-auto px-6">
        <div className="grid grid-cols-1 gap-8 mb-10">
          
          <div>
            <Link to="/" className="text-2xl font-black tracking-wider block mb-4">
              Ize<span className="text-[#3B96D2]">Jet</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              A maior plataforma de aluguel e cotas de Jet Skis do Brasil. 
              Sua diversão no mar começa aqui, com segurança e praticidade.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg border-b border-gray-700 pb-2">Contato</h3>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <Phone size={18} className="text-[#3B96D2]" />
              <span>(11) 99999-9999</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <Mail size={18} className="text-[#3B96D2]" />
              <span>contato@izejet.com.br</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <MapPin size={18} className="text-[#3B96D2]" />
              <span>Av. Brasil, 123, Campina Grande - PB</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            &copy; 2026 IzeJet - Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}