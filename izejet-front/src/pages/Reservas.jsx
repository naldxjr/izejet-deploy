import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Trash2, ArrowRight, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../services/api';

export default function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const usuarioId = localStorage.getItem('usuarioId');

  const buscarReservas = async () => {
    try {
      const resposta = await api.get('/reservas');
      
      const minhasReservas = resposta.data.filter((reserva) => {
        const idDonoDaReserva = reserva.usuario?._id || reserva.usuario;
        return idDonoDaReserva === usuarioId;
      });

      setReservas(minhasReservas);
    } catch (error) {
      setErro('Erro ao carregar suas reservas.');
      toast.error('Não foi possível carregar as reservas.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarReservas();
  }, [usuarioId]);

  const cancelarReserva = async (id) => {
    if (!window.confirm('Deseja realmente cancelar esta reserva?')) return;

    const toastId = toast.loading('Cancelando reserva...');

    try {
      await api.delete(`/reservas/${id}`);
      
      setReservas(prev => prev.filter(r => r._id !== id));
      
      toast.success('Reserva cancelada com sucesso!', { id: toastId });
    } catch (error) {
      toast.error('Erro ao cancelar reserva no servidor.', { id: toastId });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="max-w-md w-full mx-auto px-4 mt-8 mb-10 grow">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#3B96D2]/10 rounded-full flex items-center justify-center shadow-sm">
            <CalendarDays className="text-[#3B96D2]" size={24} />
          </div>
          <h1 className="text-2xl font-black text-[#0D253F]">Minhas Reservas</h1>
        </div>

        {erro && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4 flex items-center gap-2 font-medium">
            <AlertCircle size={18} />
            {erro}
          </div>
        )}

        {carregando ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-[#3B96D2] rounded-full animate-spin"></div>
          </div>
        ) : reservas.length > 0 ? (
          <div className="space-y-4">
            {reservas.map((reserva) => {
              const dataFormatada = reserva.data 
                ? new Date(reserva.data).toLocaleDateString('pt-BR') 
                : 'A combinar com a marina';

              return (
                <div key={reserva._id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 transition hover:shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md mb-2 bg-yellow-100 text-yellow-700">
                        {reserva.status || 'Em Análise'}
                      </span>
                      <h3 className="font-bold text-gray-800 text-lg leading-tight">
                        {reserva.produto?.produto || 'Jet Ski Reservado'}
                      </h3>
                    </div>
                    
                    <button 
                      onClick={() => cancelarReserva(reserva._id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                      title="Cancelar Reserva">
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="space-y-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CalendarDays size={16} className="text-[#3B96D2]" />
                      <span className="font-medium">{dataFormatada}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} className="text-[#3B96D2]" />
                      <span className="font-medium">{reserva.produto?.local || 'Localização IzeJet'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center mt-4">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarDays className="text-gray-400" size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Nenhuma reserva encontrada</h3>
            <p className="text-gray-500 text-sm mb-6">
              Você ainda não alugou nenhuma máquina ou comprou cotas conosco.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 bg-[#3B96D2] hover:bg-blue-500 text-white font-bold py-2.5 px-6 rounded-xl transition shadow-sm"
            >
              Ver Catálogo
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}