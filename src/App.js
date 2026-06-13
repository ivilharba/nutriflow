import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Search, Flame, Clock, ChevronRight } from 'lucide-react';

// Dados dos pratos do NutriFlow
const MENU_ITEMS = [
  {
    id: 1,
    title: "Salada Beet Power",
    category: "vegetariano",
    price: "R$ 28,90",
    calories: "320 kcal",
    time: "15 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    description: "Mix de folhas verdes, beterraba ralada, quinoa crocante, queijo de cabra e molho especial de mostarda e mel.",
    ingredients: ["Alface Americana", "Rúcula", "Beterraba", "Quinoa", "Queijo de Cabra", "Molho Mostarda e Mel"]
  },
  {
    id: 2,
    title: "Frango Grelhado Crocante",
    category: "low carb",
    price: "R$ 34,90",
    calories: "410 kcal",
    time: "20 min",
    // LINK NOVO E TESTADO PARA O FRANGO GRELHADO
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80",
    description: "Peito de frango grelhado com crosta de gergelim amarelo, acompanhado de purê de abóbora e aspargos.",
    ingredients: ["Peito de Frango", "Gergelim", "Purê de Abóbora", "Aspargos", "Azeite de Oliva"]
  },
  {
    id: 3,
    title: "Bowl Energy Vegano",
    category: "vegano",
    price: "R$ 31,00",
    calories: "380 kcal",
    time: "12 min",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    description: "Base de arroz integral, cubos de tofu grelhado, abacate, cubos de beterraba cozida e fatias de manga amarela.",
    ingredients: ["Arroz Integral", "Tofu", "Abacate", "Beterraba", "Manga", "Gergelim Preto"]
  },
  {
    id: 4,
    title: "Zoodles de Abobrinha",
    category: "low carb",
    price: "R$ 29,90",
    calories: "240 kcal",
    time: "15 min",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    description: "Espaguete de abobrinha ao molho pesto caseiro, finalizado com tomates cereja assados e lascas de amêndoas.",
    ingredients: ["Abobrinha", "Molho Pesto", "Tomate Cereja", "Amêndoas", "Manjericão"]
  }
];

const CATEGORIES = [
  { id: 'todos', label: '🌱 Todos' },
  { id: 'low carb', label: '🥩 Low Carb' },
  { id: 'vegetariano', label: '🥗 Vegetariano' },
  { id: 'vegano', label: '🍃 Vegano' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [flippedCardId, setFlippedCardId] = useState(null);

  const filteredItems = activeCategory === 'todos' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleCardFlip = (id) => {
    setFlippedCardId(flippedCardId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-purple-950 text-white font-sans pb-4 selection:bg-yellow-400 selection:text-emerald-950 flex flex-col justify-between">
      
      <div>
        {/* HEADER / TOPO ESTILO IFOOD */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-emerald-950/40 border-b border-emerald-500/20 px-4 py-4 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2.5 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl text-emerald-950 shadow-lg shadow-amber-500/20">
                <Leaf className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-yellow-300 to-purple-300 bg-clip-text text-transparent">
                  NutriFlow
                </h1>
                <p className="text-xs text-emerald-300 font-medium">Cardápio Digital Saudável</p>
              </div>
            </div>

            {/* Barra de Pesquisa */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-emerald-300/60" />
              <input 
                type="text" 
                placeholder="Buscar no NutriFlow..." 
                className="w-full pl-9 pr-4 py-2 bg-emerald-950/60 border border-emerald-500/30 rounded-full text-sm text-white placeholder-emerald-300/50 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>
          </div>
        </header>

        {/* CONTEÚDO PRINCIPAL */}
        <main className="max-w-6xl mx-auto px-4 mt-8">
          
          {/* FILTROS (CATEGORIAS) */}
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none justify-start md:justify-center">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setFlippedCardId(null);
                }}
                className={`px-5 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 shadow-md ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-emerald-950 transform scale-105'
                    : 'bg-emerald-950/50 border border-emerald-500/20 hover:border-emerald-400/50 text-emerald-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* VITRINE DE PRODUTOS */}
          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 justify-items-center"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const isFlipped = flippedCardId === item.id;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-[340px] h-[450px] cursor-pointer group"
                    onClick={() => handleCardFlip(item.id)}
                  >
                    {/* Container com proporções originais recuperadas */}
                    <div className="relative w-full h-full">
                      
                      {/* FRENTE DO CARD (FOTO DO PRATO) */}
                      <div className={`absolute inset-0 w-full h-full bg-gradient-to-b from-emerald-900/90 to-emerald-950 border border-emerald-500/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group-hover:border-yellow-400/40 transition-all duration-300 ${isFlipped ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
                        <div className="relative h-56 w-full overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent" />
                          <span className="absolute top-3 right-3 bg-purple-900/90 backdrop-blur-md border border-purple-400/30 text-purple-200 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                            {item.category}
                          </span>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                              {item.title}
                            </h3>
                            <div className="flex gap-4 text-xs text-emerald-300/80 mb-4">
                              <span className="flex items-center gap-1">
                                <Flame className="w-3.5 h-3.5 text-amber-400" /> {item.calories}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-purple-400" /> {item.time}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-emerald-500/10">
                            <span className="text-2xl font-black text-yellow-400">{item.price}</span>
                            <button className="flex items-center gap-1 text-xs font-bold bg-emerald-800 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl transition-colors border border-emerald-500/20">
                              Ver ingredientes <ChevronRight className="w-3.5 h-3.5 text-yellow-400" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* VERSO DO CARD (INGREDIENTES) */}
                      <div className={`absolute inset-0 w-full h-full bg-gradient-to-br from-purple-950 via-emerald-950 to-purple-900 border-2 border-purple-500/40 rounded-3xl p-6 flex flex-col justify-between shadow-2xl transition-all duration-300 ${isFlipped ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                            <h3 className="text-lg font-bold text-yellow-300">{item.title}</h3>
                          </div>
                          
                          <p className="text-xs text-emerald-200/80 leading-relaxed mb-5">
                            {item.description}
                          </p>

                          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                            Ingredientes:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {item.ingredients.map((ing, idx) => (
                              <span 
                                key={idx} 
                                className="text-xs bg-emerald-900/80 border border-emerald-500/30 px-2.5 py-1 rounded-lg text-emerald-100"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button className="w-full text-center py-2.5 bg-emerald-900/60 hover:bg-emerald-900 text-xs font-bold text-emerald-300 rounded-xl transition-colors border border-emerald-500/20">
                          Voltar para o prato
                        </button>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>

      {/* RODAPÉ ALINHADO E COMPACTO */}
      <footer className="w-full mt-16 py-6 border-t border-emerald-500/10 bg-emerald-950/20 text-center text-xs text-emerald-300/50">
        Desenvolvido por Ingrid Vilharba ® 2026 Todos os direitos reservados
      </footer>
    </div>
  );
}

