import React, { useState, useEffect, useRef } from 'react';
import { 
  Star, Heart, Shield, Sun, Crown, Play, X, Trophy, 
  CheckCircle2, Lock, BookOpen, Lightbulb, Search, ArrowRight,
  Settings, Trash2, LineChart, Store, Sprout, Map as MapIcon,
  ShoppingCart, Coins, HelpCircle, Compass, CreditCard, ShieldCheck,
  Anchor, Sword, Scroll, Gem, PartyPopper, MousePointer2, Sprout as Seedling
} from 'lucide-react';

// ==========================================
// CONFIGURAÇÕES FINANCEIRAS (CHECKOUT)
// ==========================================
const PLAN_PRICES = {
  mensal: "R$ 19,90",
  anual: "R$ 97,00",
  vitalicio: "R$ 249,00"
};

const CHECKOUT_LINKS = {
  mensal: "https://pay.kiwify.com.br/LINK_MENSAL_AQUI",       
  anual: "https://pay.kiwify.com.br/LINK_ANUAL_AQUI",         
  vitalicio: "https://pay.kiwify.com.br/LINK_VITALICIO_AQUI"  
};

const FREE_LEVEL_LIMIT = 3; 
const FREE_AVATAR_SELECTION_LIMIT = 3; 
const GROWTH_TIME = 5; // Segundos para algo crescer na aldeia

// ==========================================
// DADOS DO JOGO BÍBLICO
// ==========================================

const AVATARS = [
  { id: 'davi', name: 'Davi (O Pastorinho)', icon: Shield, color: 'bg-blue-500', plan: 'Grátis', img: '/davi.jpg' },
  { id: 'ester', name: 'Ester (A Rainha)', icon: Star, color: 'bg-pink-500', plan: 'Grátis', img: '/ester.jpg' },
  { id: 'noe', name: 'Noé (O Construtor)', icon: Anchor, color: 'bg-teal-500', plan: 'Grátis', img: '/noe.jpg' }, 
  { id: 'moises', name: 'Moisés (O Libertador)', icon: BookOpen, color: 'bg-orange-500', plan: 'PRO', img: '/moises.jpg' },
  { id: 'maria', name: 'Maria (A Escolhida)', icon: Heart, color: 'bg-rose-400', plan: 'PRO', img: '/maria.jpg' },
  { id: 'rute', name: 'Rute (A Leal)', icon: Sprout, color: 'bg-green-500', plan: 'PRO', img: '/rute.jpg' }, 
  { id: 'salomao', name: 'Rei Salomão', icon: Crown, color: 'bg-yellow-500', plan: 'VIP', img: '/salomao.jpg' },
  { id: 'sansao', name: 'Sansão (O Forte)', icon: Sword, color: 'bg-red-600', plan: 'VIP', img: '/sansao.jpg' }, 
  { id: 'paulo', name: 'Paulo (O Apóstolo)', icon: Scroll, color: 'bg-purple-600', plan: 'VIP', img: '/paulo.jpg' } 
];

const CATEGORIES = {
  profetas: [
    { id: 1, name: 'Elias', verse: '1 Reis 18:38', question: 'Deus respondeu a este profeta enviando fogo do céu.', options: ['Elias', 'Jonas', 'Daniel'] },
    { id: 2, name: 'Jonas', verse: 'Jonas 1:17', question: 'Qual profeta foi engolido por um grande peixe?', options: ['Elias', 'Jonas', 'Isaías'] },
    { id: 3, name: 'Daniel', verse: 'Daniel 6:16', question: 'Quem foi atirado para a cova dos leões, mas Deus o protegeu?', options: ['Ezequiel', 'Samuel', 'Daniel'] },
    { id: 4, name: 'Isaías', verse: 'Isaías 6:8', question: 'Quem disse a Deus: "Eis-me aqui, envia-me a mim"?', options: ['Jeremias', 'Isaías', 'Amós'] },
    { id: 5, name: 'Samuel', verse: '1 Samuel 3:4', question: 'Qual profeta ouviu a voz de Deus enquanto era menino?', options: ['Samuel', 'Eliseu', 'Natã'] }
  ],
  cidades: [
    { id: 7, name: 'Belém', verse: 'Miqueias 5:2', question: 'Em qual cidade nasceu Jesus?', options: ['Nazaré', 'Jerusalém', 'Belém'] },
    { id: 8, name: 'Jericó', verse: 'Josué 6:20', question: 'As muralhas de qual cidade caíram após o povo gritar?', options: ['Babilónia', 'Jericó', 'Nínive'] },
    { id: 9, name: 'Jerusalém', verse: 'Salmos 122:6', question: 'A Bíblia pede para orarmos pela paz de qual cidade santa?', options: ['Jerusalém', 'Damasco', 'Éfeso'] },
    { id: 10, name: 'Nínive', verse: 'Jonas 3:5', question: 'Qual cidade se arrependeu após a pregação de Jonas?', options: ['Társis', 'Nínive', 'Sodoma'] },
    { id: 11, name: 'Nazaré', verse: 'Mateus 2:23', question: 'Em qual cidade Jesus cresceu e passou a sua infância?', options: ['Nazaré', 'Cafarnaum', 'Jericó'] }
  ],
  discipulos: [
    { id: 13, name: 'Pedro', verse: 'Mateus 16:18', question: 'A quem disse Jesus: "Tu és a rocha"?', options: ['João', 'Pedro', 'Tiago'] },
    { id: 14, name: 'João', verse: 'João 13:23', question: 'Quem era conhecido como "o discípulo a quem Jesus amava"?', options: ['João', 'Mateus', 'André'] },
    { id: 15, name: 'Mateus', verse: 'Mateus 9:9', question: 'Qual discípulo trabalhava como cobrador de impostos?', options: ['Filipe', 'Tomé', 'Mateus'] },
    { id: 16, name: 'Tomé', verse: 'João 20:25', question: 'Qual discípulo precisou de ver as marcas de Jesus para acreditar?', options: ['Tomé', 'Judas', 'Simão'] },
    { id: 17, name: 'André', verse: 'João 1:40', question: 'Quem foi o discípulo que apresentou o seu irmão Pedro a Jesus?', options: ['Tiago', 'André', 'Filipe'] }
  ]
};

const INITIAL_LEVELS = [
  { id: 1, title: "O Chamado", theme: "Os Discípulos", category: "discipulos", difficulty: "Fácil", description: "Encontra os pares dos amigos mais próximos de Jesus.", icon: Heart, color: "bg-red-500", shadow: "shadow-red-700", unlocked: true, completed: false, stars: 0 },
  { id: 2, title: "A Voz de Deus", theme: "Os Profetas", category: "profetas", difficulty: "Fácil", description: "Combina os grandes profetas que ouviram a voz do Senhor.", icon: Shield, color: "bg-orange-500", shadow: "shadow-orange-700", unlocked: false, completed: false, stars: 0 },
  { id: 3, title: "Terra Prometida", theme: "As Cidades", category: "cidades", difficulty: "Médio", description: "Relembra as cidades importantes da Bíblia.", icon: Search, color: "bg-green-500", shadow: "shadow-green-700", unlocked: false, completed: false, stars: 0 },
  { id: 4, title: "Pescadores", theme: "Os Discípulos", category: "discipulos", difficulty: "Médio", description: "Um desafio maior! Encontra os doze apóstolos.", icon: Star, color: "bg-blue-500", shadow: "shadow-blue-700", unlocked: false, completed: false, stars: 0 },
  { id: 5, title: "A Visão", theme: "Os Profetas", category: "profetas", difficulty: "Difícil", description: "Apenas os mais sábios conhecem todos os profetas!", icon: Sun, color: "bg-yellow-400", shadow: "shadow-yellow-600", unlocked: false, completed: false, stars: 0 },
  { id: 6, title: "O Reino", theme: "As Cidades", category: "cidades", difficulty: "Difícil", description: "O desafio final das grandes cidades bíblicas.", icon: Crown, color: "bg-purple-500", shadow: "shadow-purple-700", unlocked: false, completed: false, stars: 0 }
];

const SHOP_ITEMS = [
  { id: 'wheat', name: 'Trigo', emoji: '🌾', price: 10, type: 'plant' },
  { id: 'grape', name: 'Videira', emoji: '🍇', price: 20, type: 'plant' },
  { id: 'tree', name: 'Figueira', emoji: '🌳', price: 30, type: 'plant' },
  { id: 'sheep', name: 'Ovelha', emoji: '🐑', price: 50, type: 'animal' },
  { id: 'servants', name: 'Servos', emoji: '🧑‍🌾', price: 80, type: 'helper' }, 
  { id: 'house', name: 'Casa', emoji: '🏠', price: 50, costWood: 15, type: 'structure' }, 
  { id: 'harvest', name: 'Colher', emoji: '🧺', price: 0, type: 'tool' }, 
];

const MARKET_ITEMS = [
  { id: 'wheat', name: 'Trigo', emoji: '🌾', buy: 15, sell: 10 },
  { id: 'grape', name: 'Uvas', emoji: '🍇', buy: 30, sell: 20 },
  { id: 'wool', name: 'Lã', emoji: '🧶', buy: 60, sell: 40 },
  { id: 'wood', name: 'Lenha', emoji: '🪵', buy: 20, sell: 10 },
  { id: 'meat', name: 'Carne', emoji: '🥩', buy: 50, sell: 25 },
  { id: 'gold', name: 'Ouro', emoji: '🪙', buy: 400, sell: 200 },
];

const JOURNEY_STAGES = [
  { id: 0, name: 'Ur dos Caldeus', desc: 'A tua terra natal. Deus chama-te para uma nova terra.', cost: null },
  { id: 1, name: 'Harã', desc: 'A primeira paragem na longa viagem.', cost: { coins: 50, wheat: 5 } },
  { id: 2, name: 'Canaã', desc: 'A Terra Prometida! A viagem requer mantimentos.', cost: { coins: 80, wheat: 10, wood: 5 } },
  { id: 3, name: 'Egito', desc: 'Houve fome em Canaã, precisas de descer ao Egito.', cost: { coins: 120, grape: 15, meat: 10 } },
  { id: 4, name: 'Betel', desc: 'O regresso com grande riqueza e promessas.', cost: { coins: 200, grape: 20, wood: 15 } },
  { id: 5, name: 'Hebrom', desc: 'Estabeleces-te junto aos carvalhais de Manre.', cost: { coins: 500, wool: 30, meat: 20 } }
];

const getStorage = (key, defaultVal) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultVal;
  } catch (e) {
    return defaultVal;
  }
};

export default function App() {
  // ESTADOS PRINCIPAIS
  const [userPlan, setUserPlan] = useState(() => getStorage('ab_plan', 'Grátis'));
  const [avatar, setAvatar] = useState(() => getStorage('ab_avatar', null));
  const [coins, setCoins] = useState(() => getStorage('ab_coins', 100)); 
  const [totalStars, setTotalStars] = useState(() => getStorage('ab_stars', 0));
  const [levels, setLevels] = useState(() => getStorage('ab_levels', INITIAL_LEVELS));
  const [versesRead, setVersesRead] = useState(() => getStorage('ab_verses', 0));
  const [gardenGrid, setGardenGrid] = useState(() => getStorage('ab_garden', Array(30).fill(null)));
  const [activeTool, setActiveTool] = useState(null); 
  const [inventory, setInventory] = useState(() => getStorage('ab_inventory', { wheat: 0, grape: 0, wool: 0, wood: 0, meat: 0, gold: 0 }));
  const [journeyStep, setJourneyStep] = useState(() => getStorage('ab_journey', 0));
  const [screen, setScreen] = useState(avatar ? 'map' : 'avatar'); 

  const [selectedAvatarIds, setSelectedAvatarIds] = useState(() => getStorage('ab_selected_ids', []));

  const gridRef = useRef(gardenGrid);
  useEffect(() => { gridRef.current = gardenGrid; }, [gardenGrid]);

  // AUTO-SAVE
  useEffect(() => {
    localStorage.setItem('ab_plan', JSON.stringify(userPlan));
    localStorage.setItem('ab_avatar', JSON.stringify(avatar));
    localStorage.setItem('ab_coins', JSON.stringify(coins));
    localStorage.setItem('ab_stars', JSON.stringify(totalStars));
    localStorage.setItem('ab_levels', JSON.stringify(levels));
    localStorage.setItem('ab_verses', JSON.stringify(versesRead));
    localStorage.setItem('ab_garden', JSON.stringify(gardenGrid));
    localStorage.setItem('ab_inventory', JSON.stringify(inventory));
    localStorage.setItem('ab_journey', JSON.stringify(journeyStep));
    localStorage.setItem('ab_selected_ids', JSON.stringify(selectedAvatarIds));
  }, [userPlan, avatar, coins, totalStars, levels, versesRead, gardenGrid, inventory, journeyStep, selectedAvatarIds]);
  
  // TIMER DE CRESCIMENTO E PRODUÇÃO PASSIVA
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Servos produzem madeira
      const servantsCount = gridRef.current.filter(item => item?.id === 'servants').length;
      if (servantsCount > 0) {
        setInventory(prev => ({ ...prev, wood: prev.wood + servantsCount }));
      }

      // 2. Plantas crescem
      setGardenGrid(prevGrid => {
        return prevGrid.map(plot => {
          if (plot && plot.growing && plot.age < GROWTH_TIME) {
            return { ...plot, age: plot.age + 1 };
          }
          if (plot && plot.growing && plot.age >= GROWTH_TIME) {
            return { ...plot, growing: false }; // Planta madura!
          }
          return plot;
        });
      });
    }, 1000); 
    return () => clearInterval(interval);
  }, []);

  const [selectedMapLevel, setSelectedMapLevel] = useState(null);
  const [activeLevelDetails, setActiveLevelDetails] = useState(null);
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [hintsAvailable, setHintsAvailable] = useState(0);
  const [showHintModal, setShowHintModal] = useState(false);
  const [activeHint, setActiveHint] = useState(null);
  const [parentGateAnswer, setParentGateAnswer] = useState('');
  const [parentGateError, setParentGateError] = useState(false);

  const playSound = (type) => {
    const sounds = {
      flip: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
      match: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
      win: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
      hint: 'https://assets.mixkit.co/active_storage/sfx/1114/1114-preview.mp3',
      plant: 'https://assets.mixkit.co/active_storage/sfx/2578/2578-preview.mp3',
      error: 'https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3',
      cash: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3' 
    };
    if(sounds[type]) {
      let audio = new Audio(sounds[type]);
      audio.volume = 0.4;
      audio.play().catch(e => console.log("Áudio bloqueado", e));
    }
  };

  const handleSelectAvatar = (a) => {
    playSound('flip');
    if (userPlan === 'Grátis') {
        if (!selectedAvatarIds.includes(a.id)) {
            if (selectedAvatarIds.length >= FREE_AVATAR_SELECTION_LIMIT) {
                playSound('error');
                setScreen('paywall');
                return;
            }
            setSelectedAvatarIds([...selectedAvatarIds, a.id]);
        }
    }
    const hasAccess = a.plan === 'Grátis' || userPlan === 'VIP' || (userPlan === 'PRO' && a.plan !== 'VIP');
    if (hasAccess) setAvatar(a); else setScreen('paywall');
  };

  const handleCheckout = (planName, checkoutUrl) => {
    playSound('cash');
    if (checkoutUrl && checkoutUrl.includes('http') && !checkoutUrl.includes('LINK_MENSAL_AQUI')) {
      window.open(checkoutUrl, '_blank');
    }
    alert(`Redirecionando para o pagamento do plano ${planName}...`);
  };

  const startLevel = (levelData) => {
    if (userPlan === 'Grátis' && levelData.id > FREE_LEVEL_LIMIT) {
      playSound('error');
      setScreen('paywall');
      return;
    }
    playSound('flip');
    setActiveLevelDetails(levelData);
    let pairCount = levelData.difficulty === 'Fácil' ? 3 : levelData.difficulty === 'Médio' ? 4 : 6;
    let initialHints = levelData.difficulty === 'Fácil' ? 3 : levelData.difficulty === 'Médio' ? 2 : 1;
    let shuffledCategory = [...CATEGORIES[levelData.category]].sort(() => Math.random() - 0.5);
    let selectedItems = shuffledCategory.slice(0, pairCount);
    let gameCards = [...selectedItems, ...selectedItems].map((item, index) => ({
      ...item, uniqueId: index, isFlipped: false, isMatched: false
    }));
    gameCards.sort(() => Math.random() - 0.5);
    setCards(gameCards);
    setFlippedIndices([]);
    setMatchedPairs(0);
    setHintsAvailable(initialHints);
    setSelectedMapLevel(null);
    setScreen('game');
  };

  const handleCardClick = (index) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;
    playSound('flip');
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);
    if (newFlippedIndices.length === 2) {
      const idx1 = newFlippedIndices[0];
      const idx2 = newFlippedIndices[1];
      if (cards[idx1].id === cards[idx2].id) {
        playSound('match');
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[idx1].isMatched = true;
          matchedCards[idx2].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          setMatchedPairs(prev => prev + 1);
        }, 600);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[idx1].isFlipped = false;
          resetCards[idx2].isFlipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (cards.length > 0 && matchedPairs === cards.length / 2) {
      setTimeout(() => { playSound('win'); setScreen('victory'); }, 800);
    }
  }, [matchedPairs, cards]);

  const handleHintAnswer = (selectedOption) => {
    if (selectedOption === activeHint.name) {
      playSound('match');
      const newCards = [...cards];
      const pairIndices = newCards.map((c, idx) => c.id === activeHint.id ? idx : -1).filter(idx => idx !== -1);
      pairIndices.forEach(idx => {
        newCards[idx].isFlipped = true;
        newCards[idx].isMatched = true;
      });
      setCards(newCards);
      setMatchedPairs(prev => prev + 1);
      setHintsAvailable(prev => prev - 1);
      setVersesRead(prev => prev + 1); 
      setFlippedIndices([]); 
    } else {
      playSound('error');
      alert('Resposta incorreta! Lê o versículo com calma.');
      setHintsAvailable(prev => prev - 1);
    }
    setShowHintModal(false);
  };

  const completeVictory = () => {
    playSound('flip');
    const earnedStars = activeLevelDetails.difficulty === 'Fácil' ? 1 : activeLevelDetails.difficulty === 'Médio' ? 2 : 3;
    const earnedCoins = activeLevelDetails.difficulty === 'Fácil' ? 50 : activeLevelDetails.difficulty === 'Médio' ? 100 : 150;
    setTotalStars(prev => prev + earnedStars);
    setCoins(prev => prev + earnedCoins);
    setLevels(prevLevels => {
      const newLevels = [...prevLevels];
      const currentIndex = newLevels.findIndex(l => l.id === activeLevelDetails.id);
      newLevels[currentIndex].completed = true;
      if (newLevels[currentIndex].stars < earnedStars) newLevels[currentIndex].stars = earnedStars;
      if (currentIndex + 1 < newLevels.length) newLevels[currentIndex + 1].unlocked = true;
      return newLevels;
    });
    setScreen('map');
  };

  // --- LÓGICA DA ALDEIA (PLANTAR E COLHER) ---
  const handleGridClick = (index) => {
    if (!activeTool) return;

    if (activeTool.id === 'harvest') {
      const plot = gardenGrid[index];
      if (plot && !plot.growing) { // Só colhe se não estiver a crescer
        playSound('plant');
        const newGrid = [...gardenGrid];
        newGrid[index] = null;
        setGardenGrid(newGrid);

        setInventory(prev => {
          const newInv = { ...prev };
          if (plot.id === 'wheat') newInv.wheat += 5; 
          if (plot.id === 'grape') newInv.grape += 8; 
          if (plot.id === 'tree') newInv.wood += 4;  
          if (plot.id === 'sheep') newInv.wool += 3;  
          return newInv;
        });
      } else if (plot && plot.growing) {
        alert("Ainda está a crescer! Espera mais um pouco.");
      }
    } else {
      if (!gardenGrid[index]) {
        const costCoins = activeTool.price || 0;
        const costWood = activeTool.costWood || 0;
        if (coins >= costCoins && inventory.wood >= costWood) {
          playSound('plant');
          setCoins(prev => prev - costCoins);
          if (costWood > 0) setInventory(prev => ({ ...prev, wood: prev.wood - costWood }));
          
          const newGrid = [...gardenGrid];
          // Se for servo ou casa, não precisa de "crescer"
          const needsGrowth = activeTool.type === 'plant' || activeTool.type === 'animal';
          newGrid[index] = { 
            id: activeTool.id, 
            emoji: activeTool.emoji, 
            growing: needsGrowth, 
            age: 0 
          };
          setGardenGrid(newGrid);
        } else {
          playSound('error');
          alert("Recursos insuficientes!");
        }
      }
    }
  };

  const handleMarketTransaction = (item, type) => {
    playSound('flip');
    if (type === 'buy') {
      if (coins >= item.buy) {
        setCoins(prev => prev - item.buy);
        setInventory(prev => ({ ...prev, [item.id]: prev[item.id] + 1 }));
        playSound('win');
      } else alert("Moedas insuficientes!");
    } else if (type === 'sell') {
      if (inventory[item.id] > 0) {
        setInventory(prev => ({ ...prev, [item.id]: prev[item.id] - 1 }));
        setCoins(prev => prev + item.sell);
        playSound('win');
      } else alert(`Não tens ${item.name}!`);
    }
  };

  const handleMigrate = () => {
    const nextStage = JOURNEY_STAGES[journeyStep + 1];
    if (!nextStage) return;
    const cost = nextStage.cost;
    let canAfford = true;
    if (cost.coins && coins < cost.coins) canAfford = false;
    if (cost.wheat && inventory.wheat < cost.wheat) canAfford = false;
    if (cost.grape && inventory.grape < cost.grape) canAfford = false;
    if (cost.wool && inventory.wool < cost.wool) canAfford = false;
    if (cost.wood && inventory.wood < cost.wood) canAfford = false;
    
    if (canAfford) {
      playSound('win');
      if (cost.coins) setCoins(prev => prev - cost.coins);
      setInventory(prev => ({
        ...prev,
        wheat: prev.wheat - (cost.wheat || 0),
        grape: prev.grape - (cost.grape || 0),
        wool: prev.wool - (cost.wool || 0),
        wood: prev.wood - (cost.wood || 0),
      }));
      setJourneyStep(prev => prev + 1);
    } else alert("Faltam recursos para viajar! Vai colher na aldeia.");
  };

  // RENDERS
  const renderPaywall = () => (
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center py-10 px-4 animate-in slide-in-from-bottom-8">
      <div className="w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden border-4 border-indigo-200">
        <div className="bg-indigo-600 p-8 text-center relative">
          <button onClick={() => { playSound('flip'); setScreen('avatar'); }} className="absolute top-6 right-6 bg-indigo-500 hover:bg-indigo-400 p-2 rounded-full text-white transition-colors"><X size={24} /></button>
          <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg"><Crown size={40} className="text-yellow-700" /></div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2 uppercase">
            {userPlan === 'Grátis' ? "Limite Grátis Alcançado!" : "Subscrição Necessária"}
          </h1>
          <p className="text-indigo-200 text-lg font-medium max-w-xl mx-auto leading-tight">
            Para continuares a escolher novos heróis e libertares as fases finais do mapa, escolhe um plano seguro para o teu filho!
          </p>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-4 border-slate-200 rounded-3xl p-6 flex flex-col hover:border-sky-400 transition-all">
            <h3 className="text-xl font-black text-slate-700 mb-1">O Peregrino</h3>
            <div className="text-4xl font-black text-sky-600 mb-6">{PLAN_PRICES.mensal}<span className="text-lg text-slate-400">/mês</span></div>
            <button onClick={() => handleCheckout('PRO', CHECKOUT_LINKS.mensal)} className="w-full py-3 rounded-xl font-bold bg-sky-100 text-sky-700 hover:bg-sky-200 transition-colors">Assinar Mensal</button>
          </div>
          <div className="border-4 border-yellow-400 rounded-3xl p-6 flex flex-col transform md:-translate-y-4 shadow-xl bg-gradient-to-b from-white to-yellow-50">
            <h3 className="text-xl font-black text-slate-800 mb-1">Herói da Fé</h3>
            <div className="text-4xl font-black text-yellow-600 mb-6">{PLAN_PRICES.anual}<span className="text-lg text-slate-400">/ano</span></div>
            <button onClick={() => handleCheckout('VIP', CHECKOUT_LINKS.anual)} className="w-full py-4 rounded-xl font-black bg-yellow-400 text-yellow-900 hover:bg-yellow-50 shadow-md">Assinar Agora</button>
          </div>
          <div className="border-4 border-slate-200 rounded-3xl p-6 flex flex-col hover:border-purple-400 transition-all">
            <h3 className="text-xl font-black text-slate-700 mb-1">Herança Eterna</h3>
            <div className="text-4xl font-black text-purple-600 mb-6">{PLAN_PRICES.vitalicio}</div>
            <button onClick={() => handleCheckout('VIP', CHECKOUT_LINKS.vitalicio)} className="w-full py-3 rounded-xl font-bold bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors">Acesso Vitalício</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAvatarSelection = () => (
    <div className="min-h-screen bg-sky-200 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-[40px] p-8 shadow-2xl w-full max-w-5xl border-4 border-sky-300 text-center relative overflow-hidden">
        <div className="absolute top-4 right-4 bg-slate-100 px-4 py-1 rounded-full border-2 border-slate-200 flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase">Status:</span>
          <span className={`text-sm font-black ${userPlan === 'VIP' ? 'text-yellow-600' : userPlan === 'PRO' ? 'text-orange-600' : 'text-slate-700'}`}>{userPlan || 'Grátis'}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-sky-800 mb-2 mt-6 uppercase leading-none">Escolhe o teu Herói!</h1>
        <p className="text-sky-600 mb-8 font-medium">
            {userPlan === 'Grátis' ? `Ainda podes testar mais ${Math.max(0, FREE_AVATAR_SELECTION_LIMIT - selectedAvatarIds.length)} heróis diferentes.` : 'Acesso ilimitado a todos os heróis!'}
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {['Grátis', 'PRO', 'VIP'].map(plan => (
            <div key={plan} className={`rounded-3xl p-5 border-2 flex flex-col items-center ${plan === 'Grátis' ? 'bg-slate-50 border-slate-200' : plan === 'PRO' ? 'bg-orange-50 border-orange-200' : 'bg-yellow-50 border-yellow-300'}`}>
              <h3 className="font-bold text-slate-500 mb-4 uppercase text-xs tracking-widest">{plan}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
                {AVATARS.filter(a => a.plan === plan).map(a => {
                  const hasAccess = a.plan === 'Grátis' || userPlan === 'VIP' || (userPlan === 'PRO' && a.plan !== 'VIP');
                  return (
                    <button key={a.id} onClick={() => handleSelectAvatar(a)} className={`flex flex-col items-center p-3 rounded-2xl transition-all relative h-48 md:h-56 ${avatar?.id === a.id ? 'bg-sky-100 border-4 border-sky-400 shadow-lg' : 'bg-white border-2 border-slate-100'}`}>
                      <div className="w-full h-28 md:h-36 rounded-xl overflow-hidden mb-2 bg-slate-50">
                         <img src={a.img} alt={a.name} className="w-full h-full object-contain" onError={(e) => { e.target.onerror = null; e.target.src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${a.id}`; }} />
                      </div>
                      <span className="font-bold text-slate-700 text-center text-xs leading-tight">{a.name}</span>
                      {!hasAccess && <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center"><Lock size={20} className="text-slate-800" /></div>}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => avatar ? setScreen('map') : alert('Escolhe um herói!')} className={`mt-10 mx-auto py-4 px-12 rounded-full shadow-lg border-b-4 transition-all flex items-center gap-3 font-black text-xl text-white ${avatar ? 'bg-green-500 border-green-700 active:translate-y-1' : 'bg-slate-300 border-slate-400 cursor-not-allowed'}`}>Entrar no Mundo <ArrowRight size={24} /></button>
      </div>
    </div>
  );

  const renderMap = () => {
    const isGameComplete = levels.every(l => l.completed) && journeyStep >= JOURNEY_STAGES.length - 1;

    return (
        <div className="min-h-screen bg-sky-300 relative overflow-hidden select-none pb-32 pt-24 animate-in fade-in">
          <header className="fixed top-0 left-0 right-0 z-30 flex justify-between items-center p-4 bg-white/40 backdrop-blur-md border-b-4 border-white/50 shadow-md">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 bg-white border-4 border-white rounded-full flex items-center justify-center shadow-lg cursor-pointer overflow-hidden`} onClick={() => setScreen('avatar')}>
                 <img src={avatar?.img} alt={avatar?.name} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${avatar?.id}`; }} />
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-black text-blue-900 drop-shadow-sm leading-tight leading-none">{avatar?.name.split(' ')[0]}</h1>
                <div className="bg-blue-600 text-white px-3 py-0.5 rounded-full border border-blue-400 mt-1 shadow-sm w-fit">
                    <p className="text-[10px] font-black uppercase tracking-widest">Status: {userPlan || 'Grátis'}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="hidden md:flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-full px-4 py-2 font-black text-white shadow-md"><Star size={20} /> <span>{totalStars}</span></div>
              <button onClick={() => setScreen('rules')} className="flex items-center gap-2 bg-sky-500 border-b-4 border-sky-700 rounded-full px-4 py-2 text-white shadow-md hover:bg-sky-400 transition-colors font-black text-xs">
                <HelpCircle size={20} /> <span>Tutorial do Jogo</span>
              </button>
              <button onClick={() => setScreen('parent_gate')} className="w-12 h-12 bg-slate-700 border-b-4 border-slate-900 rounded-full flex items-center justify-center text-white shadow-md hover:bg-slate-600 transition-colors"><Settings size={24} /></button>
            </div>
          </header>
    
          {isGameComplete && (
              <div className="max-w-xl mx-auto mb-12 bg-yellow-400 p-8 rounded-[40px] border-4 border-white shadow-2xl flex flex-col items-center text-center animate-bounce z-40 relative">
                  <PartyPopper size={60} className="text-white mb-4" />
                  <h2 className="text-3xl font-black text-yellow-900 uppercase leading-none mb-2">Herói da Fé Concluído!</h2>
                  <p className="text-yellow-800 font-bold text-lg leading-tight">Chegaste ao Reino e venceste todos os desafios! Continua a cuidar da tua aldeia.</p>
                  <button onClick={() => setScreen('parent_gate')} className="mt-6 bg-yellow-600 text-white px-6 py-2 rounded-full font-black uppercase text-sm">Reiniciar Jogo (Pais)</button>
              </div>
          )}
    
          <main className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="absolute top-10 bottom-10 w-4 bg-orange-200/50 rounded-full z-0 border-x-2 border-dashed border-orange-400/50"></div>
            <div className="flex flex-col-reverse gap-24 w-full relative z-10">
              {levels.map((level, index) => {
                const isPremiumLock = userPlan === 'Grátis' && level.id > FREE_LEVEL_LIMIT;
                return (
                  <div key={level.id} className={`relative flex flex-col items-center ${index % 2 === 0 ? 'self-start ml-12 md:ml-20' : 'self-end mr-12 md:mr-20'}`}>
                    <div className="bg-white px-5 py-2 rounded-2xl border-4 border-slate-300 shadow-xl mb-3 text-[14px] font-black uppercase text-slate-800 tracking-tighter min-w-[160px] text-center transform -rotate-2">
                      Fase {level.id}: {level.title}
                    </div>
                    <button 
                      onClick={() => { if(level.unlocked) { startLevel(level); } }} 
                      className={`relative w-28 h-28 rounded-full flex items-center justify-center z-10 transition-transform ${level.unlocked ? 'cursor-pointer hover:scale-110 shadow-2xl' : 'cursor-not-allowed grayscale opacity-70'} ${level.color} border-6 border-white ${level.shadow} border-b-12 active:border-b-4`}
                    >
                      {level.unlocked ? (level.completed ? <CheckCircle2 size={54} className="text-white shadow-sm" /> : <level.icon size={54} className="text-white shadow-sm" />) : <Lock size={44} className="text-slate-200" />}
                      {isPremiumLock && (
                        <div className="absolute -top-3 -right-3 bg-indigo-600 text-white p-3 rounded-full border-4 border-white shadow-2xl animate-pulse"><Gem size={24} /></div>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </main>
          <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-4">
            <button onClick={() => setScreen('journey')} className="bg-amber-600 text-white font-black px-6 py-5 rounded-full shadow-2xl border-b-[8px] border-amber-800 transition-transform active:scale-95 flex items-center gap-3">
                <Compass size={36} /> <span className="font-black uppercase tracking-widest text-lg">Jornada</span>
            </button>
            <button onClick={() => setScreen('garden')} className="bg-green-500 text-white font-black px-6 py-5 rounded-full shadow-2xl border-b-[8px] border-green-700 flex items-center gap-3 transition-transform active:scale-95">
                <Sprout size={36} /> <span className="font-black uppercase tracking-widest text-lg leading-none">Minha Aldeia</span>
            </button>
          </div>
        </div>
      );
  };

  const renderGarden = () => (
    <div className="min-h-screen bg-green-50 flex flex-col animate-in fade-in pb-32">
      {/* HEADER DA ALDEIA COM TODOS OS PONTOS/RECURSOS */}
      <header className="sticky top-0 z-20 flex flex-wrap justify-between items-center p-3 bg-white border-b-4 border-green-200 shadow-md">
        <button onClick={() => setScreen('map')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 border-b-4 border-slate-900 active:translate-y-1"> <MapIcon size={18} /> Mapa</button>
        
        <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-2 md:mt-0">
          <div className="flex items-center gap-1.5 bg-amber-700 border-b-4 border-amber-900 rounded-xl px-3 py-1.5 font-black text-white text-sm shadow-sm" title="Lenha">🪵 {inventory.wood}</div>
          <div className="flex items-center gap-1.5 bg-yellow-500 border-b-4 border-yellow-700 rounded-xl px-3 py-1.5 font-black text-white text-sm shadow-sm" title="Trigo">🌾 {inventory.wheat}</div>
          <div className="flex items-center gap-1.5 bg-purple-600 border-b-4 border-purple-800 rounded-xl px-3 py-1.5 font-black text-white text-sm shadow-sm" title="Uvas">🍇 {inventory.grape}</div>
          <div className="flex items-center gap-1.5 bg-slate-100 border-b-4 border-slate-300 rounded-xl px-3 py-1.5 font-black text-slate-700 text-sm shadow-sm" title="Lã">🧶 {inventory.wool}</div>
          <div className="flex items-center gap-1.5 bg-red-600 border-b-4 border-red-800 rounded-xl px-3 py-1.5 font-black text-white text-sm shadow-sm" title="Carne">🥩 {inventory.meat}</div>
          
          <button onClick={() => setScreen('market')} className="bg-orange-500 text-white font-bold py-2 px-3 rounded-xl border-b-4 border-orange-700 uppercase text-xs active:translate-y-1">Mercado</button>
          <div className="flex items-center gap-1.5 bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-3 py-1.5 font-black text-white text-sm shadow-sm">🪙 {coins}</div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-3xl bg-green-500 p-4 rounded-[50px] shadow-2xl border-8 border-green-600">
          <div className="grid grid-cols-5 md:grid-cols-6 gap-3">
            {gardenGrid.map((plot, index) => (
              <div 
                key={index} 
                onClick={() => handleGridClick(index)} 
                className={`aspect-square rounded-3xl border-b-8 flex items-center justify-center text-5xl cursor-pointer transition-all relative overflow-hidden
                  ${plot ? 'bg-green-400 border-green-700 hover:scale-105' : 'bg-green-400/50 border-green-500/50 hover:bg-green-300'}
                  ${activeTool?.id === 'harvest' && plot && !plot.growing ? 'animate-pulse ring-4 ring-yellow-400' : ''}`}
              >
                {plot ? (
                    plot.growing ? (
                        <div className="flex flex-col items-center">
                            <Seedling size={40} className="text-green-800 animate-bounce" />
                            <div className="w-8 h-1.5 bg-green-900/30 rounded-full mt-1 overflow-hidden">
                                <div className="h-full bg-yellow-400 transition-all duration-1000" style={{ width: `${(plot.age / GROWTH_TIME) * 100}%` }}></div>
                            </div>
                        </div>
                    ) : (
                        <span className="drop-shadow-lg">{plot.emoji}</span>
                    )
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-slate-200 p-4 shadow-2xl z-30 overflow-x-auto flex gap-4 scrollbar-hide">
          {SHOP_ITEMS.map(item => {
            const isSelected = activeTool?.id === item.id;
            const canAfford = (coins >= (item.price || 0) && inventory.wood >= (item.costWood || 0)) || item.id === 'harvest';
            return (
              <button key={item.id} onClick={() => { playSound('flip'); setActiveTool(isSelected ? null : item); }} className={`flex-shrink-0 flex flex-col items-center justify-center p-4 rounded-3xl border-4 transition-all min-w-[110px] ${isSelected ? 'bg-sky-100 border-sky-400 scale-105 shadow-md -translate-y-2' : 'bg-slate-50 border-slate-200'} ${!canAfford && !isSelected ? 'opacity-50 grayscale' : ''}`}>
                <span className="text-4xl mb-1">{item.emoji}</span>
                <span className="font-bold text-slate-700 text-[11px] uppercase leading-tight text-center">{item.name}</span>
                <span className="text-[10px] font-black mt-1 bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                    {item.price > 0 ? `${item.price}C` : item.id === 'harvest' ? 'AÇÃO' : ''}
                </span>
              </button>
            )
          })}
      </div>
    </div>
  );

  const renderMarket = () => (
    <div className="min-h-screen bg-orange-100 flex flex-col animate-in slide-in-from-right">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 border-b-4 border-orange-200 shadow-md">
        <button onClick={() => setScreen('garden')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl border-b-4 border-slate-900">Voltar</button>
        <h1 className="text-2xl font-black text-orange-800 uppercase tracking-tighter text-center flex-1">Trocas da Aldeia</h1>
        <div className="bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-4 py-2 font-black text-white shadow-md">🪙 {coins}</div>
      </header>
      <div className="p-4 md:p-8 max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pb-20">
        {MARKET_ITEMS.map(item => (
          <div key={item.id} className="bg-white p-5 rounded-3xl border-2 border-slate-200 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4"><div className="text-5xl bg-slate-50 p-2 rounded-2xl border">{item.emoji}</div><div><h3 className="font-black text-slate-700 text-xl">{item.name}</h3><p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Tens: {inventory[item.id]}</p></div></div>
            <div className="flex flex-col gap-2">
              <button onClick={() => handleMarketTransaction(item, 'sell')} className="bg-green-100 text-green-700 font-black py-2 px-4 rounded-xl border-b-4 border-green-300 text-xs uppercase transition-all active:translate-y-1 active:border-b-0">Vender +{item.sell}c</button>
              <button onClick={() => handleMarketTransaction(item, 'buy')} className="bg-sky-100 text-sky-700 font-black py-2 px-4 rounded-xl border-b-4 border-sky-300 text-xs uppercase transition-all active:translate-y-1 active:border-b-0">Comprar -{item.buy}c</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderJourney = () => (
    <div className="min-h-screen bg-amber-100 flex flex-col animate-in fade-in pb-12 overflow-y-auto">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 border-b-4 border-amber-200 shadow-md">
        <button onClick={() => setScreen('map')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl border-b-4 border-slate-900 uppercase text-xs">Voltar</button>
        <h1 className="text-2xl font-black text-amber-800 uppercase tracking-tighter leading-none text-center flex-1">Caminhada da Fé</h1>
        <div className="w-20"></div>
      </header>
      <div className="flex-1 w-full max-w-2xl mx-auto mt-8 p-4">
        <div className="relative flex flex-col-reverse gap-12 pl-8 border-l-8 border-dashed border-amber-300 ml-6 py-12">
          {JOURNEY_STAGES.map((stage, index) => {
            const isCompleted = index <= journeyStep;
            const isCurrent = index === journeyStep;
            return (
              <div key={stage.id} className={`relative flex flex-col gap-4 items-start ${isCompleted ? 'opacity-100' : 'opacity-60 grayscale'}`}>
                <div className={`absolute -left-[54px] w-14 h-14 rounded-full border-4 border-amber-100 flex items-center justify-center text-2xl z-10 shadow-xl ${isCurrent ? 'bg-amber-400 animate-pulse' : isCompleted ? 'bg-green-500 text-white' : 'bg-slate-300'}`}>{isCurrent ? '📍' : isCompleted ? <CheckCircle2 size={32} /> : '🔒'}</div>
                <div className={`bg-white p-8 rounded-[40px] shadow-lg border-4 w-full transition-all ${isCurrent ? 'border-amber-400 scale-105 ring-8 ring-amber-400/20' : isCompleted ? 'border-green-400' : 'border-slate-300'}`}>
                  <div className="bg-slate-50 px-4 py-1 rounded-full border-2 border-slate-100 inline-block mb-3 shadow-sm">
                    <h3 className="text-2xl font-black text-slate-800 uppercase leading-none">{stage.name}</h3>
                  </div>
                  <p className="text-slate-600 mb-6 font-medium italic text-lg leading-relaxed">"{stage.desc}"</p>
                  {index === journeyStep + 1 && stage.cost && (
                    <div className="bg-amber-50 p-6 rounded-[32px] border-2 border-amber-200 shadow-inner">
                        <p className="text-xs font-black text-amber-800 uppercase mb-3 tracking-widest text-center">Recursos para Avançar:</p>
                        <div className="flex justify-center flex-wrap gap-4 mb-6">
                            {stage.cost.coins && <span className="bg-white px-4 py-2 rounded-2xl font-black text-lg shadow-sm border border-amber-200">🪙 {stage.cost.coins}</span>}
                            {stage.cost.wheat && <span className="bg-white px-4 py-2 rounded-2xl font-black text-lg shadow-sm border border-amber-200">🌾 {stage.cost.wheat}</span>}
                            {stage.cost.grape && <span className="bg-white px-4 py-2 rounded-2xl font-black text-lg shadow-sm border border-amber-200">🍇 {stage.cost.grape}</span>}
                            {stage.cost.wool && <span className="bg-white px-4 py-2 rounded-2xl font-black text-lg shadow-sm border border-amber-200">🧶 {stage.cost.wool}</span>}
                        </div>
                        <button onClick={handleMigrate} className="bg-amber-500 text-white font-black py-4 px-6 rounded-2xl border-b-4 border-amber-700 uppercase text-sm w-full shadow-lg hover:bg-amber-400 active:translate-y-1 active:border-b-0 transition-all">Migrar para {stage.name}</button>
                    </div>
                  )}
                  {isCompleted && !isCurrent && <div className="flex items-center gap-2 text-green-600 font-black text-xs uppercase bg-green-50 px-4 py-1.5 rounded-full border border-green-200 w-fit"><CheckCircle2 size={14} /> Cidade Alcançada</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderGame = () => (
    <div className="min-h-screen bg-sky-100 flex flex-col items-center p-4 pt-6 animate-in slide-in-from-bottom-8">
      <div className="w-full max-w-3xl bg-white rounded-3xl p-4 mb-6 shadow-md border-4 border-sky-200 flex justify-between items-center z-10">
        <div className="flex items-center gap-4"><div className={`w-12 h-12 rounded-full flex items-center justify-center text-white border-4 border-white ${avatar?.color} shadow-sm`}><avatar.icon size={20} /></div><h2 className="font-black text-slate-700 text-lg uppercase">{activeLevelDetails?.title}</h2></div>
        <button onClick={useHint} disabled={hintsAvailable <= 0} className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black transition-transform active:scale-95 border-b-4 ${hintsAvailable > 0 ? 'bg-yellow-400 text-yellow-900 border-yellow-600 shadow-md' : 'bg-slate-200 text-slate-400 border-slate-300'}`}><Lightbulb size={20} /> Pista ({hintsAvailable})</button>
      </div>
      <div className="flex-1 w-full max-w-3xl flex items-center justify-center z-10">
        <div className={`grid gap-3 w-full grid-cols-4 md:grid-cols-6`}>{cards.map((card, index) => (
            <div key={card.uniqueId} onClick={() => handleCardClick(index)} className="aspect-[3/4] relative cursor-pointer" style={{perspective: '1000px'}}>
              <div className={`w-full h-full transition-transform duration-500 relative rounded-2xl ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`} style={{transformStyle: 'preserve-3d', transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)'}}>
                <div className="absolute inset-0 bg-sky-500 rounded-2xl border-[6px] border-sky-300 flex items-center justify-center shadow-inner" style={{backfaceVisibility: 'hidden'}}><Star size={40} className="text-sky-300 opacity-60" /></div>
                <div className={`absolute inset-0 rounded-2xl border-[6px] flex flex-col items-center justify-center text-center p-2 bg-white ${card.isMatched ? 'border-green-400 bg-green-50' : 'border-slate-200'} shadow-lg`} style={{backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}><span className={`font-black text-[11px] md:text-xs uppercase tracking-tight leading-none ${card.isMatched ? 'text-green-700' : 'text-slate-700'}`}>{card.name}</span></div>
              </div>
            </div>
          ))}</div>
      </div>
      {showHintModal && activeHint && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[40px] w-full max-w-lg p-10 shadow-2xl border-8 border-yellow-400 text-center animate-in zoom-in-95">
            <BookOpen size={60} className="text-yellow-600 mx-auto mb-6" />
            <h2 className="text-3xl font-black text-slate-800 mb-2 uppercase leading-none">Segredo Bíblico!</h2>
            <p className="text-xl font-medium text-slate-700 mb-6 leading-relaxed">Procura na tua Bíblia: <strong className="text-sky-700 bg-sky-50 px-2 py-1 rounded-xl border border-sky-100">{activeHint.verse}</strong>.</p>
            <div className="bg-slate-50 p-6 rounded-3xl border-2 border-slate-100 mb-8 shadow-inner"><p className="text-xl font-black text-slate-600 italic leading-tight">"{activeHint.question}"</p></div>
            <div className="grid grid-cols-1 gap-4">{activeHint.options.map(opt => (<button key={opt} onClick={() => handleHintAnswer(opt)} className="bg-white border-4 border-slate-100 hover:border-sky-400 py-4 rounded-2xl transition-all text-xl font-black shadow-sm active:translate-y-1">{opt}</button>))}</div>
          </div>
        </div>
      )}
    </div>
  );

  const renderVictory = () => (
    <div className="min-h-screen bg-green-400 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 p-4">
      <div className="bg-white rounded-[50px] p-12 shadow-2xl text-center border-8 border-white max-w-md w-full">
        <Trophy size={80} className="text-yellow-500 mx-auto mb-8 drop-shadow-md" />
        <h1 className="text-5xl font-black text-green-500 mb-2 uppercase tracking-tighter">Glória a Deus!</h1>
        <p className="text-xl text-slate-600 font-bold mb-10 leading-tight">Completaste esta etapa da jornada bíblica com sucesso.</p>
        <button onClick={completeVictory} className="w-full bg-green-500 text-white font-black text-2xl py-6 rounded-3xl shadow-lg border-b-[8px] border-green-700 active:translate-y-2 active:border-b-0 uppercase transition-all tracking-widest">Continuar</button>
      </div>
    </div>
  );

  const renderParentGate = () => {
    const checkAnswer = () => { if (parentGateAnswer === '24') { setParentGateError(false); setParentGateAnswer(''); setScreen('dashboard'); } else { setParentGateError(true); setParentGateAnswer(''); } };
    return (
      <div className="min-h-screen bg-slate-800 flex flex-col items-center justify-center p-4 animate-in fade-in">
        <div className="bg-white rounded-[40px] p-10 max-w-sm w-full text-center shadow-2xl animate-in zoom-in-95 border-4 border-slate-300">
          <Lock size={44} className="text-slate-600 mx-auto mb-6" />
          <h2 className="text-2xl font-black text-slate-800 mb-2 uppercase tracking-tighter">Portal dos Pais</h2>
          <p className="text-slate-500 font-medium mb-8 text-sm">Resolve este cálculo para provar que és um adulto:</p>
          <div className="bg-slate-100 rounded-3xl p-6 mb-8 text-4xl font-black text-slate-700 shadow-inner">8 x 3 = ?</div>
          <input type="number" value={parentGateAnswer} onChange={(e) => setParentGateAnswer(e.target.value)} placeholder="Resposta" className={`w-full text-center text-3xl font-black p-5 rounded-2xl border-4 outline-none mb-6 transition-all ${parentGateError ? 'border-red-400 bg-red-50 text-red-700' : 'border-slate-200 focus:border-sky-400'}`} />
          <div className="flex gap-4"><button onClick={() => setScreen('map')} className="flex-1 bg-slate-100 text-slate-700 font-black py-4 rounded-2xl border border-slate-200 uppercase text-xs">Sair</button><button onClick={checkAnswer} className="flex-1 bg-sky-500 text-white font-black py-4 rounded-2xl border-b-4 border-sky-700 shadow-md uppercase text-xs active:translate-y-1">Entrar</button></div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => {
    const resetProgress = () => { if(window.confirm("Atenção: Isto apagará todo o progresso (Estrelas, Moedas, Fazenda e Avatares usados). Continuar?")) { setUserPlan('Grátis'); setAvatar(null); setCoins(100); setTotalStars(0); setVersesRead(0); setLevels(INITIAL_LEVELS); setGardenGrid(Array(30).fill(null)); setInventory({ wheat: 0, grape: 0, wool: 0, wood: 0, meat: 0, gold: 0 }); setJourneyStep(0); setSelectedAvatarIds([]); localStorage.clear(); setScreen('avatar'); } };
    return (
      <div className="min-h-screen bg-slate-100 p-4 md:p-10 animate-in fade-in">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center bg-white p-8 rounded-[40px] shadow-sm mb-8 border-2 border-slate-200">
            <div><h1 className="text-3xl font-black text-slate-800 uppercase tracking-tighter leading-none">Painel de Controlo</h1><p className="text-slate-500 font-bold mt-2 uppercase text-xs tracking-widest">Plano Ativo: <strong className="text-sky-600">{userPlan || 'Grátis'}</strong></p></div>
            <button onClick={() => setScreen('map')} className="bg-slate-800 text-white px-8 py-3 rounded-2xl font-black uppercase text-xs hover:bg-slate-700 transition-colors">Voltar ao Jogo</button>
          </div>

          <div className="bg-white p-8 rounded-[40px] shadow-sm mb-10 border-2 border-slate-200">
            <h3 className="font-black text-slate-700 mb-6 uppercase text-sm tracking-widest border-b pb-2">Gestão de Subscrição (Teste)</h3>
            <div className="flex flex-wrap gap-4">
              {['Grátis', 'PRO', 'VIP'].map(p => (
                <button key={p} onClick={() => { playSound('match'); setUserPlan(p); }} className={`px-8 py-4 rounded-2xl font-black border-2 transition-all uppercase text-xs tracking-widest ${userPlan === p ? 'bg-sky-500 text-white border-sky-600 shadow-xl scale-105' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}`}>
                  Libertar {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-white p-6 rounded-3xl border-2 text-center shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Moedas</p><p className="text-4xl font-black text-slate-700">{coins}</p></div>
            <div className="bg-white p-6 rounded-3xl border-2 text-center shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Estrelas</p><p className="text-4xl font-black text-slate-700">{totalStars}</p></div>
            <div className="bg-white p-6 rounded-3xl border-2 text-center shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Versículos</p><p className="text-4xl font-black text-slate-700">{versesRead}</p></div>
            <div className="bg-white p-6 rounded-3xl border-2 text-center shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Heróis</p><p className="text-4xl font-black text-slate-700">{selectedAvatarIds.length}/3</p></div>
          </div>
          
          <button onClick={resetProgress} className="bg-red-50 text-red-600 px-8 py-5 rounded-[30px] font-black flex items-center gap-3 shadow-md uppercase text-sm hover:bg-red-600 hover:text-white transition-all w-full md:w-fit"><Trash2 size={24} /> Limpar Dados e Começar de Novo</button>
        </div>
      </div>
    );
  };

  const renderRules = () => (
    <div className="min-h-screen bg-sky-50 flex flex-col animate-in fade-in overflow-y-auto pb-20">
      <header className="sticky top-0 z-20 flex justify-between items-center p-6 bg-white border-b-4 border-sky-200 shadow-md">
        <button onClick={() => setScreen('map')} className="bg-slate-700 text-white font-black py-2 px-6 rounded-2xl border-b-4 border-slate-900 uppercase text-xs">Voltar</button>
        <h1 className="text-2xl font-black text-sky-800 uppercase tracking-tighter text-center leading-none">Tutorial do Jogo</h1>
        <div className="w-20"></div>
      </header>

      <div className="flex-1 p-6 md:p-12 max-w-4xl mx-auto w-full">
        <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-blue-900 mb-2 uppercase leading-none">Olá, Herói da Fé! 👋</h2>
            <p className="text-blue-600 font-bold text-lg">Aprende a jogar as tuas Aventuras Bíblicas!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[40px] border-4 border-blue-200 shadow-lg relative pt-14">
            <div className="absolute -top-6 left-8 w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white font-black text-2xl border-4 border-white shadow-lg">1</div>
            <div className="text-5xl mb-4 text-center">🧠</div>
            <h3 className="text-xl font-black text-blue-900 uppercase text-center mb-2">Jogo da Memória</h3>
            <p className="text-slate-600 font-medium text-center leading-tight">Joga no Mapa para ganhar Moedas. Se tiveres dúvidas, abre a tua Bíblia no versículo que o jogo indicar!</p>
          </div>

          <div className="bg-white p-8 rounded-[40px] border-4 border-green-200 shadow-lg relative pt-14">
            <div className="absolute -top-6 left-8 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white font-black text-2xl border-4 border-white shadow-lg">2</div>
            <div className="text-5xl mb-4 text-center">🌾</div>
            <h3 className="text-xl font-black text-green-900 uppercase text-center mb-2">Plantar e Crescer</h3>
            <p className="text-slate-600 font-medium text-center leading-tight">Na Aldeia, planta sementes 🌱. Espera que cresçam até ficarem maduras antes de usares a cesta 🧺 para colher!</p>
          </div>

          <div className="bg-white p-8 rounded-[40px] border-4 border-amber-200 shadow-lg relative pt-14">
            <div className="absolute -top-6 left-8 w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center text-white font-black text-2xl border-4 border-white shadow-lg">3</div>
            <div className="text-5xl mb-4 text-center">🧑‍🌾</div>
            <h3 className="text-xl font-black text-amber-900 uppercase text-center mb-2">Servos de Deus</h3>
            <p className="text-slate-600 font-medium text-center leading-tight">Os Servos trabalham para ti e geram Lenha 🪵 automaticamente. Usa a lenha para construir casas 🏠!</p>
          </div>

          <div className="bg-white p-8 rounded-[40px] border-4 border-orange-200 shadow-lg relative pt-14">
            <div className="absolute -top-6 left-8 w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white font-black text-2xl border-4 border-white shadow-lg">4</div>
            <div className="text-5xl mb-4 text-center">⚖️</div>
            <h3 className="text-xl font-black text-orange-900 uppercase text-center mb-2">O Mercado</h3>
            <p className="text-slate-600 font-medium text-center leading-tight">Vende o Trigo, as Uvas e a Lã no Mercado para ganhar mais Moedas e comprar Ouro precioso 🪙!</p>
          </div>
        </div>

        <button onClick={() => setScreen('map')} className="mt-12 w-full bg-blue-600 text-white font-black py-6 rounded-[30px] shadow-xl text-2xl uppercase tracking-widest active:translate-y-2 transition-all">Estou pronto! 🚀</button>
      </div>
    </div>
  );

  return (
    <div className="font-sans select-none overflow-x-hidden">
      {screen === 'avatar' && renderAvatarSelection()}
      {screen === 'paywall' && renderPaywall()}
      {screen === 'map' && renderMap()}
      {screen === 'garden' && renderGarden()}
      {screen === 'market' && renderMarket()}
      {screen === 'journey' && renderJourney()}
      {screen === 'game' && renderGame()}
      {screen === 'victory' && renderVictory()}
      {screen === 'parent_gate' && renderParentGate()}
      {screen === 'dashboard' && renderDashboard()}
      {screen === 'rules' && renderRules()}
    </div>
  );
}