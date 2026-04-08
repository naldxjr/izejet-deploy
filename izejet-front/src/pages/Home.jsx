import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Header from '../components/Header';
import JetSkiCard from '../components/JetSkiCard';
import api from '../services/api';
import Footer from '../components/Footer';

export default function Home() {
  const [jetskis, setJetskis] = useState([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function buscarJetskis() {
      try {
        const resposta = await api.get('/catalogo');
        setJetskis(resposta.data);
      } catch (erro) {
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    }
    buscarJetskis();
  }, []);

  const jetskisFiltrados = jetskis.filter((jet) => {
    const termo = busca.toLowerCase();
    const nomeJet = jet.produto?.toLowerCase() || '';
    const localJet = jet.local?.toLowerCase() || '';
    return nomeJet.includes(termo) || localJet.includes(termo);
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <Header />
      
      <main className="max-w-md mx-auto">
        <div className="bg-[#0D253F] px-6 py-8 rounded-b-3xl shadow-lg mb-6">
          <h1 className="text-3xl font-black text-white mb-2 leading-tight">
            Encontre o Jet Ski <br/>
            <span className="text-[#3B96D2]">dos seus sonhos</span>
          </h1>
          <p className="text-gray-300 text-sm mb-6">
            Alugue ou compre cotas das melhores máquinas do mercado.
          </p>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={20} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full bg-white text-gray-800 rounded-xl pl-12 pr-4 py-3.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3B96D2] font-medium" 
              placeholder="Buscar por modelo ou local..." 
            />
          </div>
        </div>

        <div className="px-4">
          <div className="flex justify-between items-center mb-6 mt-4">
            <h2 className="text-xl font-bold text-gray-800">Recomendados para você</h2>
            <button className="text-xs font-bold px-3 py-1.5 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition">
              Ver todos
            </button>
          </div>

          {carregando ? (
            <div className="flex flex-col items-center justify-center mt-12 gap-3">
              <div className="w-10 h-10 border-4 border-gray-300 border-t-[#3B96D2] rounded-full animate-spin"></div>
              <p className="text-gray-500 font-medium">Buscando máquinas...</p>
            </div>
          ) : jetskisFiltrados.length > 0 ? (
            jetskisFiltrados.map((jet) => (
              <JetSkiCard 
                key={jet._id}
                id={jet._id}
                tag={jet.tag || "Aluguel"}
                titulo={jet.produto}
                local={jet.local || "A combinar"}
                preco={`R$ ${jet.preco}`}
                imagem={jet.imagem || "https://cdn.paytour.com.br/assets/images/passeios-2000295/adfba342517735e729a50e20eea7bd83/WhatsApp%20Image%202025-02-26%20at%2020.05.02_optimized.webp"} 
              />
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 shadow-sm mt-4">
              <Search size={32} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-600 font-medium">Nenhum Jet Ski encontrado.</p>
              <p className="text-sm text-gray-400 mt-1">Tente buscar por outro nome.</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}