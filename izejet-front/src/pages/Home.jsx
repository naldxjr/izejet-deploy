import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import JetSkiCard from '../components/JetSkiCard';

export default function Home() {
  const [jetskis, setJetskis] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function buscarJetskis() {
      try {
        const resposta = await axios.get('http://localhost:5000/api/catalogo');
        console.log("Dados do Banco:", resposta.data);
        setJetskis(resposta.data);
        setCarregando(false);
      } catch (erro) {
        console.error("Erro ao buscar catálogo:", erro);
        setCarregando(false);
      }
    }
    buscarJetskis();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <Header />

      <main className="p-4 max-w-md mx-auto">
        <div className="flex justify-between items-center my-6">
          <h2 className="text-2xl font-bold text-[#0D253F]">Jetskis disponíveis</h2>
          <button className="text-xs font-semibold px-3 py-1 border border-gray-200 rounded-md bg-white text-gray-600">
            Ver todos
          </button>
        </div>
        {carregando ? (
          <p className="text-center text-gray-500 mt-10">Carregando catálogo...</p>
        ) : (
          jetskis.map((jet) => (
            <JetSkiCard
              key={jet._id}
              tag={jet.tag || "Aluguel"}
              titulo={jet.produto}
              local={jet.local || "A combinar"}
              preco={`R$ ${jet.preco}`}
              imagem={jet.imagem || "https://cdn.paytour.com.br/assets/images/passeios-2000295/ac6e8839ae58ca639b38e9b3de8f558c/WhatsApp%20Image%202025-02-26%20at%2019.56.42%20(1)_optimized.webp"}
            />
          ))
        )}
      </main>
    </div>
  );
}