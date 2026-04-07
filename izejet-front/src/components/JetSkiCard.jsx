import { MapPin } from 'lucide-react';

export default function JetSkiCard({ imagem, tag, titulo, local, preco }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
      <div className="relative h-48 w-full bg-gray-200 flex items-center justify-center text-center">
        
        <img 
          src={imagem} 
          alt={titulo} 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        <span className="absolute top-3 left-3 z-10 bg-[#1A2E35] text-white text-xs font-bold px-3 py-1 rounded-md">
          {tag}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg mb-2">{titulo}</h3>
        <div className="flex items-center text-gray-400 text-sm mb-3">
          <MapPin size={16} className="mr-1" />
          <span>{local}</span>
        </div>
        <p className="text-[#3B96D2] font-bold text-md">
          {preco}
        </p>
      </div>
    </div>
  );
}