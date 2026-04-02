import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Star, Gift, PartyPopper, Music, Cake, Sparkles, Sun, 
  Share2, Copy, Check, Edit3, Type, Palette, Image as ImageIcon,
  ChevronLeft
} from 'lucide-react';

// --- CONFIGURAÇÕES DE DESIGN ---
const ICONS = {
  Heart: Heart,
  Star: Star,
  Gift: Gift,
  PartyPopper: PartyPopper,
  Music: Music,
  Cake: Cake,
  Sparkles: Sparkles,
  Sun: Sun
};

const BACKGROUNDS = [
  { id: 'bg-white', name: 'Branco', class: 'bg-white', isDark: false },
  { id: 'bg-cream', name: 'Creme', class: 'bg-orange-50', isDark: false },
  { id: 'bg-gradient-pink', name: 'Rosa Gradiente', class: 'bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400', isDark: true },
  { id: 'bg-gradient-blue', name: 'Azul Sereno', class: 'bg-gradient-to-br from-cyan-100 to-blue-300', isDark: false },
  { id: 'bg-gradient-sunset', name: 'Pôr do Sol', class: 'bg-gradient-to-br from-amber-200 to-orange-400', isDark: false },
  { id: 'bg-gradient-dark', name: 'Noite Estrelada', class: 'bg-gradient-to-br from-gray-900 to-blue-900', isDark: true },
  { id: 'bg-gradient-nature', name: 'Natureza', class: 'bg-gradient-to-br from-green-200 to-emerald-400', isDark: false },
];

const FONTS = [
  { id: 'font-sans', name: 'Moderna', class: 'font-sans' },
  { id: 'font-serif', name: 'Elegante', class: 'font-serif' },
  { id: 'font-mono', name: 'Máquina', class: 'font-mono' }
];

// --- FUNÇÕES UTILITÁRIAS ---
// Codifica o estado para base64 lidando com caracteres especiais (acentos do português)
const encodeData = (data) => {
  try {
    return btoa(encodeURIComponent(JSON.stringify(data)));
  } catch (e) {
    console.error("Erro ao codificar:", e);
    return '';
  }
};

const decodeData = (encodedStr) => {
  try {
    return JSON.parse(decodeURIComponent(atob(encodedStr)));
  } catch (e) {
    console.error("Erro ao decodificar:", e);
    return null;
  }
};

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  const [isViewing, setIsViewing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  
  // Estado padrão do cartão
  const [cardData, setCardData] = useState({
    title: 'Feliz Aniversário!',
    message: 'Que o seu dia seja repleto de alegrias, sorrisos e momentos inesquecíveis. Você merece tudo de bom hoje e sempre!',
    bgId: 'bg-gradient-pink',
    fontId: 'font-sans',
    iconName: 'PartyPopper',
    textColor: '#ffffff',
    iconColor: '#ffffff'
  });

  // Verifica a URL ao carregar a página
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('card');
    
    if (dataParam) {
      const decoded = decodeData(dataParam);
      if (decoded) {
        setCardData(decoded);
        setIsViewing(true);
      }
    }
  }, []);

  const handleCreateNew = () => {
    window.history.pushState({}, '', window.location.pathname);
    setIsViewing(false);
    setCardData({
      title: 'Um cartão especial',
      message: 'Escreva sua mensagem aqui...',
      bgId: 'bg-white',
      fontId: 'font-sans',
      iconName: 'Heart',
      textColor: '#333333',
      iconColor: '#ef4444'
    });
  };

  const handleShare = () => {
    const encoded = encodeData(cardData);
    const link = `${window.location.origin}${window.location.pathname}?card=${encoded}`;
    setGeneratedLink(link);
  };

  const copyToClipboard = () => {
    // Usando execCommand como fallback seguro para iframes
    const textArea = document.createElement("textarea");
    textArea.value = generatedLink;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Falha ao copiar', err);
    }
    document.body.removeChild(textArea);
  };

  // Renderiza o visual do cartão em si
  const CardPreview = ({ data, isInteractive = false }) => {
    const bg = BACKGROUNDS.find(b => b.id === data.bgId) || BACKGROUNDS[0];
    const font = FONTS.find(f => f.id === data.fontId) || FONTS[0];
    const IconComponent = ICONS[data.iconName] || Heart;

    return (
      <div 
        className={`w-full max-w-lg aspect-[4/5] rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col items-center justify-center text-center transition-all duration-500 relative overflow-hidden ${bg.class} ${font.class}`}
        style={{ color: data.textColor }}
      >
        {/* Efeito de brilho de fundo opcional */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none">
           <div className="absolute -top-24 -left-24 w-48 h-48 bg-white rounded-full blur-3xl"></div>
           <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 w-full animate-fade-in">
          <div 
            className="p-4 rounded-full bg-white/10 backdrop-blur-sm shadow-inner"
            style={{ color: data.iconColor }}
          >
            <IconComponent size={64} strokeWidth={1.5} />
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight break-words w-full">
            {data.title || 'Sem Título'}
          </h1>
          
          <div className="w-16 h-1 rounded-full bg-current opacity-30 my-2"></div>
          
          <p className="text-lg md:text-xl leading-relaxed whitespace-pre-wrap break-words w-full opacity-90">
            {data.message || 'Sua mensagem aparecerá aqui...'}
          </p>
        </div>
      </div>
    );
  };

  // --- TELA DE VISUALIZAÇÃO (RECEBEDOR DO LINK) ---
  if (isViewing) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="animate-scale-in w-full max-w-lg flex justify-center">
          <CardPreview data={cardData} />
        </div>
        
        <div className="mt-12 text-center animate-fade-in-up">
          <p className="text-gray-500 mb-4">Gostou? Crie o seu próprio cartão!</p>
          <button 
            onClick={handleCreateNew}
            className="flex items-center gap-2 mx-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-indigo-500/30 active:scale-95"
          >
            <Sparkles size={20} />
            Criar meu Cartão
          </button>
        </div>
      </div>
    );
  }

  // --- TELA DE EDIÇÃO (CRIADOR) ---
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <Gift className="h-6 w-6" />
            <span className="text-xl font-bold tracking-tight text-gray-900">Cartões<span className="text-indigo-600">Mágicos</span></span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          
          {/* PAINEL DE CONTROLE (ESQUERDA) */}
          <div className="w-full lg:w-1/2 space-y-6 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-1">
                <Edit3 className="text-indigo-500" size={24} />
                Personalize seu Cartão
              </h2>
              <p className="text-gray-500 text-sm">Preencha os detalhes e veja a mágica acontecer ao lado.</p>
            </div>

            <div className="space-y-5">
              {/* Textos */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                    <Type size={16}/> Título
                  </label>
                  <input 
                    type="text" 
                    value={cardData.title}
                    onChange={e => setCardData({...cardData, title: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                    placeholder="Ex: Feliz Aniversário!"
                    maxLength={40}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Mensagem</label>
                  <textarea 
                    value={cardData.message}
                    onChange={e => setCardData({...cardData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none min-h-[120px]"
                    placeholder="Escreva algo especial..."
                    maxLength={300}
                  />
                  <div className="text-right text-xs text-gray-400 mt-1">{cardData.message.length}/300</div>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Aparência */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Palette size={16}/> Tema & Cores
                </label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* Fundo */}
                  <div className="space-y-2">
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Fundo</span>
                    <div className="flex flex-wrap gap-2">
                      {BACKGROUNDS.map(bg => (
                        <button
                          key={bg.id}
                          onClick={() => setCardData({
                            ...cardData, 
                            bgId: bg.id,
                            // Auto-ajusta cor do texto baseado no fundo se o usuário não mudou muito
                            textColor: bg.isDark ? '#ffffff' : '#1f2937'
                          })}
                          className={`w-8 h-8 rounded-full shadow-sm border-2 transition-transform hover:scale-110 ${bg.class} ${cardData.bgId === bg.id ? 'border-indigo-600 scale-110' : 'border-transparent'}`}
                          title={bg.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Fonte */}
                  <div className="space-y-2">
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Fonte</span>
                    <select 
                      value={cardData.fontId}
                      onChange={e => setCardData({...cardData, fontId: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {FONTS.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <input 
                      type="color" 
                      value={cardData.textColor}
                      onChange={e => setCardData({...cardData, textColor: e.target.value})}
                      className="w-8 h-8 rounded cursor-pointer border-0 p-0"
                    />
                    <span className="text-sm text-gray-600">Cor do Texto</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="color" 
                      value={cardData.iconColor}
                      onChange={e => setCardData({...cardData, iconColor: e.target.value})}
                      className="w-8 h-8 rounded cursor-pointer border-0 p-0"
                    />
                    <span className="text-sm text-gray-600">Cor do Ícone</span>
                  </div>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Ícones */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <ImageIcon size={16}/> Ícone Principal
                </label>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(ICONS).map(([name, IconComponent]) => (
                    <button
                      key={name}
                      onClick={() => setCardData({...cardData, iconName: name})}
                      className={`p-3 rounded-xl transition-all ${cardData.iconName === name ? 'bg-indigo-100 text-indigo-600 ring-2 ring-indigo-500 ring-offset-2' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                    >
                      <IconComponent size={24} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Ação de Compartilhar */}
            <div className="pt-6 mt-6 border-t border-gray-100">
              {generatedLink ? (
                <div className="bg-green-50 p-4 rounded-xl border border-green-100 animate-fade-in">
                  <p className="text-green-800 text-sm font-medium mb-2 flex items-center gap-1">
                    <Check size={16} /> Link gerado com sucesso!
                  </p>
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      readOnly 
                      value={generatedLink}
                      className="flex-1 px-3 py-2 bg-white border border-green-200 rounded-lg text-sm text-gray-600 outline-none"
                    />
                    <button 
                      onClick={copyToClipboard}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors font-medium text-sm"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <p className="text-xs text-green-600 mt-2">Envie este link para quem você deseja surpreender!</p>
                </div>
              ) : (
                <button 
                  onClick={handleShare}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl flex justify-center items-center gap-2 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 active:scale-[0.98]"
                >
                  <Share2 size={20} />
                  Gerar Link de Compartilhamento
                </button>
              )}
            </div>
          </div>

          {/* PREVIEW (DIREITA) */}
          <div className="w-full lg:w-1/2 flex flex-col items-center sticky top-24">
            <div className="mb-4 text-center lg:hidden">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Pré-visualização</h3>
            </div>
            
            {/* Wrapper de celular para apresentação (opcional mas bonito) */}
            <div className="w-full max-w-lg relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
              <div className="relative bg-white/50 backdrop-blur-xl p-4 md:p-6 rounded-[2rem] shadow-xl border border-white/50">
                <CardPreview data={cardData} isInteractive={true} />
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Adicionando alguns keyframes customizados do Tailwind via tag style para as animações */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}} />
    </div>
  );
}
