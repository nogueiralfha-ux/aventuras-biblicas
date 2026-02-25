import React, { useState, useEffect, useRef } from 'react';
import { 
  Star, Heart, Shield, Sun, Crown, Play, X, Trophy, 
  CheckCircle2, Lock, BookOpen, Lightbulb, Search, ArrowRight,
  Settings, Trash2, LineChart, Store, Sprout, Map as MapIcon,
  ShoppingCart, Coins, HelpCircle, Compass, CreditCard, ShieldCheck,
  Anchor, Sword, Scroll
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
    { id: 5, name: 'Samuel', verse: '1 Samuel 3:4', question: 'Qual profeta ouviu a voz de Deus enquanto era menino?', options: ['Samuel', 'Eliseu', 'Natã'] },
    { id: 101, name: 'Eliseu', verse: '2 Reis 2:9', question: 'Quem pediu a porção dobrada do espírito de Elias?', options: ['Eliseu', 'Enoque', 'Natã'] },
    { id: 102, name: 'João Batista', verse: 'Mateus 3:4', question: 'Quem batizou Jesus e comia gafanhotos e mel silvestre?', options: ['Pedro', 'João Batista', 'Tiago'] },
    { id: 103, name: 'Moisés', verse: 'Êxodo 3:4', question: 'Deus falou com este profeta através de uma sarça ardente.', options: ['Moisés', 'Arão', 'Josué'] }
  ],
  cidades: [
    { id: 7, name: 'Belém', verse: 'Miqueias 5:2', question: 'Em qual cidade nasceu Jesus?', options: ['Nazaré', 'Jerusalém', 'Belém'] },
    { id: 8, name: 'Jericó', verse: 'Josué 6:20', question: 'As muralhas de qual cidade caíram após o povo gritar?', options: ['Babilónia', 'Jericó', 'Nínive'] },
    { id: 9, name: 'Jerusalém', verse: 'Salmos 122:6', question: 'A Bíblia pede para orarmos pela paz de qual cidade santa?', options: ['Jerusalém', 'Damasco', 'Éfeso'] },
    { id: 10, name: 'Nínive', verse: 'Jonas 3:5', question: 'Qual cidade se arrependeu após a pregação de Jonas?', options: ['Társis', 'Nínive', 'Sodoma'] },
    { id: 11, name: 'Nazaré', verse: 'Mateus 2:23', question: 'Em qual cidade Jesus cresceu e passou a sua infância?', options: ['Nazaré', 'Cafarnaum', 'Jericó'] },
    { id: 104, name: 'Cafarnaum', verse: 'Marcos 2:1', question: 'Cidade onde Jesus fez muitos milagres e curou o paralítico no telhado.', options: ['Cafarnaum', 'Corinto', 'Éfeso'] },
    { id: 105, name: 'Damasco', verse: 'Atos 9:3', question: 'A caminho de qual cidade Saulo viu uma grande luz e ficou cego?', options: ['Damasco', 'Tarso', 'Antioquia'] }
  ],
  discipulos: [
    { id: 13, name: 'Pedro', verse: 'Mateus 16:18', question: 'A quem disse Jesus: "Tu és a rocha"?', options: ['João', 'Pedro', 'Tiago'] },
    { id: 14, name: 'João', verse: 'João 13:23', question: 'Quem era conhecido como "o discípulo a quem Jesus amava"?', options: ['João', 'Mateus', 'André'] },
    { id: 15, name: 'Mateus', verse: 'Mateus 9:9', question: 'Qual discípulo trabalhava como cobrador de impostos?', options: ['Filipe', 'Tomé', 'Mateus'] },
    { id: 16, name: 'Tomé', verse: 'João 20:25', question: 'Qual discípulo precisou de ver as marcas de Jesus para acreditar?', options: ['Tomé', 'Judas', 'Simão'] },
    { id: 17, name: 'André', verse: 'João 1:40', question: 'Quem foi o discípulo que apresentou o seu irmão Pedro a Jesus?', options: ['Tiago', 'André', 'Filipe'] },
    { id: 107, name: 'Filipe', verse: 'João 1:43', question: 'A quem Jesus encontrou e disse simplesmente: "Segue-me"?', options: ['Filipe', 'Bartolomeu', 'Judas'] }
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
  { id: 'servants', name: 'Servos', emoji: '🧑‍🌾', price: 80, type: 'helper', desc: '+Lenha passiva' }, 
  { id: 'house', name: 'Casa', emoji: '🏠', price: 50, costWood: 15, type: 'structure', desc: 'Exige Lenha' }, 
  { id: 'lake', name: 'Lago', emoji: '💧', price: 80, type: 'structure' },
  { id: 'tent', name: 'Tenda', emoji: '⛺', price: 150, type: 'structure' },
  { id: 'harvest', name: 'Colher', emoji: '🧺', price: 0, type: 'tool' }, 
];

const MARKET_ITEMS = [
  { id: 'fruit', name: 'Frutas', emoji: '🍎', buy: 10, sell: 5 },
  { id: 'wood', name: 'Lenha', emoji: '🪵', buy: 20, sell: 10 },
  { id: 'meat', name: 'Carne', emoji: '🥩', buy: 50, sell: 25 },
  { id: 'horse', name: 'Cavalo', emoji: '🐎', buy: 150, sell: 75 }, 
  { id: 'camel', name: 'Camelo', emoji: '🐪', buy: 200, sell: 100 }, 
  { id: 'gold', name: 'Ouro', emoji: '🪙', buy: 400, sell: 200 },
];

const JOURNEY_STAGES = [
  { id: 0, name: 'Ur dos Caldeus', desc: 'A tua terra natal. Deus chama-te para uma nova terra.', cost: null },
  { id: 1, name: 'Harã', desc: 'A primeira paragem na longa viagem.', cost: { coins: 50, fruit: 5 } },
  { id: 2, name: 'Canaã', desc: 'A Terra Prometida! A viagem requer mantimentos e uma montada.', cost: { camel: 1, fruit: 10, wood: 5 } },
  { id: 3, name: 'Egito', desc: 'Houve fome em Canaã, precisas de descer ao Egito.', cost: { horse: 1, fruit: 15, meat: 10 } },
  { id: 4, name: 'Betel', desc: 'O regresso com grande riqueza e promessas.', cost: { gold: 1, fruit: 20, camel: 1 } },
  { id: 5, name: 'Hebrom', desc: 'Estabeleces-te junto aos carvalhais de Manre.', cost: { gold: 2, horse: 2, meat: 20 } }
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
  const [inventory, setInventory] = useState(() => getStorage('ab_inventory', { fruit: 0, wood: 0, meat: 0, gold: 0, horse: 0, camel: 0 }));
  const [journeyStep, setJourneyStep] = useState(() => getStorage('ab_journey', 0));
  const [screen, setScreen] = useState(avatar ? 'map' : 'avatar'); 

  // Referência para o grid atualizado (usado no timer passivo)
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
  }, [userPlan, avatar, coins, totalStars, levels, versesRead, gardenGrid, inventory, journeyStep]);
  
  // TIMER PASSIVO (SERVOS GERAM LENHA)
  useEffect(() => {
    const interval = setInterval(() => {
      const servantsCount = gridRef.current.filter(item => item === '🧑‍🌾').length;
      if (servantsCount > 0) {
        setInventory(prev => ({ ...prev, wood: prev.wood + servantsCount }));
      }
    }, 5000); 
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
    const hasAccess = 
      a.plan === 'Grátis' || 
      userPlan === 'VIP' || 
      (userPlan === 'PRO' && a.plan !== 'VIP');

    if (hasAccess) {
      setAvatar(a);
    } else {
      setScreen('paywall');
    }
  };

  const handleCheckout = (planName, checkoutUrl) => {
    playSound('cash');
    if (checkoutUrl && checkoutUrl.includes('http') && !checkoutUrl.includes('LINK_MENSAL_AQUI')) {
      window.open(checkoutUrl, '_blank');
    }
    // IMPORTANTE: Removido setUserPlan daqui para evitar liberação automática.
    alert(`Redirecionando para o pagamento do plano ${planName}...\n\nO jogo será liberado após a confirmação da sua subscrição.`);
  };

  const startLevel = (levelData) => {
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

  const useHint = () => {
    if (hintsAvailable <= 0) return;
    const unmatchedCards = cards.filter(c => !c.isMatched);
    if (unmatchedCards.length === 0) return;
    playSound('hint');
    const randomCard = unmatchedCards[Math.floor(Math.random() * unmatchedCards.length)];
    setActiveHint(randomCard);
    setShowHintModal(true);
  };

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
      alert('Ops! Lê a passagem bíblica com atenção.');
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

  const handleGridClick = (index) => {
    if (!activeTool) return;
    if (activeTool.id === 'harvest') {
      if (gardenGrid[index]) {
        playSound('plant');
        const itemEmoji = gardenGrid[index];
        const newGrid = [...gardenGrid];
        newGrid[index] = null;
        setGardenGrid(newGrid);
        setInventory(prev => {
          const newInv = { ...prev };
          if (itemEmoji === '🌾') newInv.fruit += 3; 
          if (itemEmoji === '🍇') newInv.fruit += 6; 
          if (itemEmoji === '🌳') newInv.wood += 4;  
          if (itemEmoji === '🐑') newInv.meat += 3;  
          return newInv;
        });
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
          newGrid[index] = activeTool.emoji;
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
    if (cost.fruit && inventory.fruit < cost.fruit) canAfford = false;
    if (cost.wood && inventory.wood < cost.wood) canAfford = false;
    if (canAfford) {
      playSound('win');
      if (cost.coins) setCoins(prev => prev - cost.coins);
      setInventory(prev => ({
        ...prev,
        fruit: prev.fruit - (cost.fruit || 0),
        wood: prev.wood - (cost.wood || 0),
      }));
      setJourneyStep(prev => prev + 1);
    } else alert("Faltam recursos para viajar!");
  };

  // RENDERS
  const renderPaywall = () => (
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center py-10 px-4 animate-in slide-in-from-bottom-8">
      <div className="w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden border-4 border-indigo-200">
        <div className="bg-indigo-600 p-8 text-center relative">
          <button onClick={() => { playSound('flip'); setScreen('avatar'); }} className="absolute top-6 right-6 bg-indigo-500 hover:bg-indigo-400 p-2 rounded-full text-white transition-colors"><X size={24} /></button>
          <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg"><Crown size={40} className="text-yellow-700" /></div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">Desbloqueia a Aventura Completa!</h1>
          <p className="text-indigo-200 text-lg font-medium max-w-xl mx-auto">Apoia o desenvolvimento cristão do teu filho num ambiente 100% seguro.</p>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-4 border-slate-200 rounded-3xl p-6 flex flex-col hover:border-sky-400 transition-colors">
            <h3 className="text-xl font-black text-slate-700 mb-1">O Peregrino</h3>
            <div className="text-4xl font-black text-sky-600 mb-6">{PLAN_PRICES.mensal}<span className="text-lg text-slate-400">/mês</span></div>
            <button onClick={() => handleCheckout('PRO', CHECKOUT_LINKS.mensal)} className="w-full py-3 rounded-xl font-bold bg-sky-100 text-sky-700 hover:bg-sky-200 transition-colors">Assinar Mensal</button>
          </div>
          <div className="border-4 border-yellow-400 rounded-3xl p-6 flex flex-col transform md:-translate-y-4 shadow-xl bg-gradient-to-b from-white to-yellow-50">
            <h3 className="text-xl font-black text-slate-800 mb-1">Herói da Fé</h3>
            <div className="text-4xl font-black text-yellow-600 mb-6">{PLAN_PRICES.anual}<span className="text-lg text-slate-400">/ano</span></div>
            <button onClick={() => handleCheckout('VIP', CHECKOUT_LINKS.anual)} className="w-full py-4 rounded-xl font-black bg-yellow-400 text-yellow-900 hover:bg-yellow-50 shadow-md">Assinar Agora</button>
          </div>
          <div className="border-4 border-slate-200 rounded-3xl p-6 flex flex-col hover:border-purple-400 transition-colors">
            <h3 className="text-xl font-black text-slate-700 mb-1">Herança Eterna</h3>
            <div className="text-4xl font-black text-purple-600 mb-6">{PLAN_PRICES.vitalicio}</div>
            <button onClick={() => handleCheckout('VIP', CHECKOUT_LINKS.vitalicio)} className="w-full py-3 rounded-xl font-bold bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors">Assinar Vitalício</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAvatarSelection = () => (
    <div className="min-h-screen bg-sky-200 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-[40px] p-8 shadow-2xl w-full max-w-5xl border-4 border-sky-300 text-center relative overflow-hidden">
        <div className="absolute top-4 right-4 bg-slate-100 px-4 py-1 rounded-full border-2 border-slate-200 flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase">O teu Plano:</span>
          <span className={`text-sm font-black ${userPlan === 'VIP' ? 'text-yellow-600' : userPlan === 'PRO' ? 'text-orange-600' : 'text-slate-700'}`}>{userPlan}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-sky-800 mb-2 mt-6">Escolhe o teu Avatar!</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          {['Grátis', 'PRO', 'VIP'].map(plan => (
            <div key={plan} className={`rounded-3xl p-5 border-2 flex flex-col items-center ${plan === 'Grátis' ? 'bg-slate-50 border-slate-200' : plan === 'PRO' ? 'bg-orange-50 border-orange-200' : 'bg-yellow-50 border-yellow-300'}`}>
              <h3 className="font-bold text-slate-500 mb-4 uppercase text-xs">{plan}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
                {AVATARS.filter(a => a.plan === plan).map(a => {
                  const hasAccess = a.plan === 'Grátis' || userPlan === 'VIP' || (userPlan === 'PRO' && a.plan !== 'VIP');
                  return (
                    <button key={a.id} onClick={() => handleSelectAvatar(a)} className={`flex flex-col items-center p-3 rounded-2xl transition-all relative h-48 md:h-56 ${avatar?.id === a.id ? 'bg-sky-100 border-4 border-sky-400' : 'bg-white border-2 border-slate-100'}`}>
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
        <button onClick={() => avatar ? setScreen('map') : alert('Escolhe um avatar!')} className={`mt-10 mx-auto py-4 px-12 rounded-full shadow-lg border-b-4 transition-all flex items-center gap-3 font-black text-xl text-white ${avatar ? 'bg-green-500 border-green-700' : 'bg-slate-300 border-slate-400'}`}>Entrar no Mundo <ArrowRight size={24} /></button>
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="min-h-screen bg-sky-300 relative overflow-hidden select-none pb-32 pt-24 animate-in fade-in">
      <header className="fixed top-0 left-0 right-0 z-30 flex justify-between items-center p-4 bg-white/40 backdrop-blur-md border-b-4 border-white/50">
        <div className="flex items-center gap-3">
          <div className={`w-14 h-14 bg-white border-4 border-white rounded-full flex items-center justify-center shadow-lg cursor-pointer overflow-hidden`} onClick={() => setScreen('avatar')}>
             <img src={avatar?.img} alt={avatar?.name} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${avatar?.id}`; }} />
          </div>
          <h1 className="text-2xl font-black text-white drop-shadow-md">{avatar?.name.split(' ')[0]}</h1>
        </div>
        <div className="flex gap-2">
          <div className="hidden md:flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-full px-4 py-2 font-black text-white shadow-md"><Star size={20} /> <span>{totalStars}</span></div>
          <button onClick={() => setScreen('rules')} className="w-12 h-12 bg-sky-500 border-b-4 border-sky-700 rounded-full flex items-center justify-center text-white"><HelpCircle size={24} /></button>
          <button onClick={() => setScreen('parent_gate')} className="w-12 h-12 bg-slate-700 border-b-4 border-slate-900 rounded-full flex items-center justify-center text-white"><Settings size={24} /></button>
        </div>
      </header>
      <main className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <div className="absolute top-10 bottom-10 w-4 bg-orange-200/50 rounded-full z-0 border-x-2 border-dashed border-orange-400/50"></div>
        <div className="flex flex-col-reverse gap-20 w-full relative z-10">
          {levels.map((level, index) => (
            <div key={level.id} className={`relative flex flex-col items-center ${index % 2 === 0 ? 'self-start ml-12 md:ml-20' : 'self-end mr-12 md:mr-20'}`}>
              <button onClick={() => { if(level.unlocked) { playSound('flip'); setSelectedMapLevel(level); } }} className={`relative w-24 h-24 rounded-full flex items-center justify-center z-10 transition-transform ${level.unlocked ? 'cursor-pointer hover:scale-110 shadow-lg' : 'cursor-not-allowed grayscale opacity-70'} ${level.color} border-4 border-white ${level.shadow} border-b-8 active:border-b-4`}>
                {level.unlocked ? (level.completed ? <CheckCircle2 size={44} className="text-white" /> : <level.icon size={44} className="text-white" />) : <Lock size={36} className="text-slate-200" />}
              </button>
            </div>
          ))}
        </div>
      </main>
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
        <button onClick={() => setScreen('journey')} className="bg-amber-600 text-white font-black p-4 rounded-full shadow-2xl border-b-[6px] border-amber-800"><Compass size={28} /></button>
        <button onClick={() => setScreen('garden')} className="bg-green-500 text-white font-black px-6 py-4 rounded-full shadow-2xl border-b-[6px] border-green-700 flex items-center gap-3"><Sprout size={28} /> <span className="hidden md:inline">Aldeia</span></button>
      </div>
      {selectedMapLevel && (
        <div className="fixed inset-0 bg-sky-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-sm overflow-hidden border-8 border-white shadow-2xl">
            <div className={`${selectedMapLevel.color} p-8 relative flex flex-col items-center text-center`}>
              <button onClick={() => setSelectedMapLevel(null)} className="absolute top-4 right-4 bg-white/20 rounded-full p-2"><X size={24} className="text-white" /></button>
              <h2 className="text-3xl font-black text-white drop-shadow-sm uppercase">{selectedMapLevel.title}</h2>
            </div>
            <div className="p-6 bg-slate-50 flex flex-col items-center">
              <p className="text-slate-600 font-medium mb-6">"{selectedMapLevel.description}"</p>
              <button onClick={() => startLevel(selectedMapLevel)} className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-black text-xl text-white ${selectedMapLevel.color} border-b-[6px] ${selectedMapLevel.shadow} active:translate-y-1 active:border-b-0`}>Jogar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderGarden = () => (
    <div className="min-h-screen bg-green-200 flex flex-col animate-in fade-in pb-32">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/60 backdrop-blur-md border-b-4 border-white/70">
        <button onClick={() => setScreen('map')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 border-b-4 border-slate-900">Mapa</button>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-amber-700 border-b-4 border-amber-900 rounded-xl px-3 py-2 font-black text-white shadow-md">🪵 {inventory.wood}</div>
          <button onClick={() => setScreen('market')} className="bg-orange-500 text-white font-bold py-2 px-3 rounded-xl border-b-4 border-orange-700">Mercado</button>
          <div className="flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-3 py-2 font-black text-white shadow-md">🪙 {coins}</div>
        </div>
      </header>
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-green-400 p-4 rounded-3xl shadow-xl border-8 border-green-500">
          <div className="grid grid-cols-5 md:grid-cols-6 gap-2">
            {gardenGrid.map((item, index) => (
              <div key={index} onClick={() => handleGridClick(index)} className={`aspect-square rounded-2xl border-b-4 flex items-center justify-center text-4xl cursor-pointer ${item ? 'bg-green-300 border-green-500' : 'bg-green-300/50 border-green-400/50'}`}>{item}</div>
            ))}
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-slate-200 p-4 shadow-xl z-30 overflow-x-auto flex gap-4 scrollbar-hide">
          {SHOP_ITEMS.map(item => {
            const isSelected = activeTool?.id === item.id;
            const canAfford = (coins >= (item.price || 0) && inventory.wood >= (item.costWood || 0)) || item.id === 'harvest';
            return (
              <button key={item.id} onClick={() => { playSound('flip'); setActiveTool(isSelected ? null : item); }} className={`flex-shrink-0 flex flex-col items-center justify-center p-3 rounded-2xl border-4 transition-all min-w-[90px] ${isSelected ? 'bg-sky-100 border-sky-400 scale-105' : 'bg-slate-50 border-slate-200'} ${!canAfford && !isSelected ? 'opacity-50 grayscale' : ''}`}>
                <span className="text-3xl mb-1">{item.emoji}</span>
                <span className="font-bold text-slate-700 text-[10px]">{item.name}</span>
                <span className="text-[9px] font-black">{item.price > 0 ? `${item.price}C` : item.id === 'harvest' ? 'AÇÃO' : ''}</span>
              </button>
            )
          })}
      </div>
    </div>
  );

  const renderMarket = () => (
    <div className="min-h-screen bg-orange-100 flex flex-col animate-in slide-in-from-right">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 border-b-4 border-orange-200">
        <button onClick={() => setScreen('garden')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl border-b-4 border-slate-900">Voltar</button>
        <h1 className="text-2xl font-black text-orange-800">Mercado</h1>
        <div className="bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-4 py-2 font-black text-white shadow-md">🪙 {coins}</div>
      </header>
      <div className="p-4 md:p-8 max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-4">
        {MARKET_ITEMS.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-2xl border-2 border-slate-200 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4"><div className="text-4xl">{item.emoji}</div><div><h3 className="font-black text-slate-700">{item.name}</h3><p className="text-xs font-bold text-slate-400">Tens: {inventory[item.id]}</p></div></div>
            <div className="flex flex-col gap-2">
              <button onClick={() => handleMarketTransaction(item, 'sell')} className="bg-green-100 text-green-700 font-bold py-2 px-4 rounded-lg border-b-4 border-green-300">Vender +{item.sell}</button>
              <button onClick={() => handleMarketTransaction(item, 'buy')} className="bg-sky-100 text-sky-700 font-bold py-2 px-4 rounded-lg border-b-4 border-sky-300">Comprar -{item.buy}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderJourney = () => (
    <div className="min-h-screen bg-amber-100 flex flex-col animate-in fade-in pb-12">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 border-b-4 border-amber-200 shadow-sm">
        <button onClick={() => setScreen('map')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl border-b-4 border-slate-900">Mapa</button>
        <h1 className="text-2xl font-black text-amber-800">A Jornada</h1>
        <div className="w-20"></div>
      </header>
      <div className="flex-1 w-full max-w-4xl mx-auto mt-8 p-4">
        <div className="relative flex flex-col-reverse gap-12 pl-8 border-l-8 border-dashed border-amber-300 ml-4 py-10">
          {JOURNEY_STAGES.map((stage, index) => {
            const isCompleted = index <= journeyStep;
            const isCurrent = index === journeyStep;
            return (
              <div key={stage.id} className={`relative flex flex-col gap-4 items-start ${isCompleted ? 'opacity-100' : 'opacity-60 grayscale'}`}>
                <div className={`absolute -left-[46px] w-12 h-12 rounded-full border-4 border-amber-100 flex items-center justify-center text-xl z-10 shadow-lg ${isCurrent ? 'bg-amber-400 animate-pulse' : isCompleted ? 'bg-green-500' : 'bg-slate-300'}`}>{isCurrent ? '📍' : isCompleted ? '✔️' : '🔒'}</div>
                <div className={`bg-white p-6 rounded-3xl shadow-md border-4 w-full ${isCurrent ? 'border-amber-400' : isCompleted ? 'border-green-400' : 'border-slate-300'}`}>
                  <h3 className="text-2xl font-black text-slate-800">{stage.name}</h3>
                  <p className="text-slate-600 mb-4">{stage.desc}</p>
                  {index === journeyStep + 1 && stage.cost && (
                    <button onClick={handleMigrate} className="bg-amber-500 text-white font-bold py-3 px-6 rounded-xl border-b-4 border-amber-700">Migrar para {stage.name}</button>
                  )}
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
        <div className="flex items-center gap-4"><div className={`w-12 h-12 rounded-full flex items-center justify-center text-white border-4 border-white ${avatar?.color}`}><avatar.icon size={20} /></div><h2 className="font-black text-slate-700">{activeLevelDetails?.title}</h2></div>
        <button onClick={useHint} disabled={hintsAvailable <= 0} className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-transform active:scale-95 border-b-4 ${hintsAvailable > 0 ? 'bg-yellow-400 text-yellow-900 border-yellow-600' : 'bg-slate-200 text-slate-400 border-slate-300'}`}><Lightbulb size={20} /> Pista ({hintsAvailable})</button>
      </div>
      <div className="flex-1 w-full max-w-3xl flex items-center justify-center z-10">
        <div className={`grid gap-3 w-full grid-cols-4 md:grid-cols-6`}>{cards.map((card, index) => (
            <div key={card.uniqueId} onClick={() => handleCardClick(index)} className="aspect-[3/4] relative cursor-pointer" style={{perspective: '1000px'}}>
              <div className={`w-full h-full transition-transform duration-500 relative rounded-2xl ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`} style={{transformStyle: 'preserve-3d', transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)'}}>
                <div className="absolute inset-0 bg-sky-500 rounded-2xl border-[6px] border-sky-300 flex items-center justify-center" style={{backfaceVisibility: 'hidden'}}><Star size={40} className="text-sky-300 opacity-60" /></div>
                <div className={`absolute inset-0 rounded-2xl border-[6px] flex flex-col items-center justify-center text-center p-2 bg-white ${card.isMatched ? 'border-green-400 bg-green-50' : 'border-slate-200'}`} style={{backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}><span className={`font-black text-xs md:text-sm ${card.isMatched ? 'text-green-700' : 'text-slate-700'}`}>{card.name}</span></div>
              </div>
            </div>
          ))}</div>
      </div>
      {showHintModal && activeHint && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg p-8 shadow-2xl border-8 border-yellow-400 text-center animate-in zoom-in-95">
            <BookOpen size={48} className="text-yellow-600 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-slate-800 mb-2">Segredo Bíblico!</h2>
            <p className="text-lg font-medium text-slate-700 mb-4 leading-relaxed">Abre a tua Bíblia em <strong className="text-sky-700">{activeHint.verse}</strong>.</p>
            <p className="text-lg font-black text-slate-600 italic mb-6">"{activeHint.question}"</p>
            <div className="grid grid-cols-1 gap-3">{activeHint.options.map(opt => (<button key={opt} onClick={() => handleHintAnswer(opt)} className="bg-white border-4 border-slate-100 hover:border-sky-400 py-3 rounded-xl transition-all text-lg font-bold">{opt}</button>))}</div>
          </div>
        </div>
      )}
    </div>
  );

  const renderVictory = () => (
    <div className="min-h-screen bg-green-400 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
      <div className="bg-white rounded-[40px] p-10 shadow-2xl text-center border-8 border-white max-w-md w-full">
        <Trophy size={60} className="text-yellow-500 mx-auto mb-6" />
        <h1 className="text-4xl font-black text-green-500 mb-2">Vitória!</h1>
        <button onClick={completeVictory} className="w-full bg-green-500 text-white font-black text-2xl py-5 rounded-3xl shadow-lg border-b-[6px] border-green-700 active:translate-y-1">Continuar</button>
      </div>
    </div>
  );

  const renderParentGate = () => {
    const checkAnswer = () => { if (parentGateAnswer === '24') { setParentGateError(false); setParentGateAnswer(''); setScreen('dashboard'); } else { setParentGateError(true); setParentGateAnswer(''); } };
    return (
      <div className="min-h-screen bg-slate-800 flex flex-col items-center justify-center p-4 animate-in fade-in">
        <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-in zoom-in-95">
          <Lock size={36} className="text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-slate-800 mb-2">Acesso aos Pais</h2>
          <div className="bg-slate-100 rounded-xl p-4 mb-6 text-3xl font-black text-slate-700">8 x 3 = ?</div>
          <input type="number" value={parentGateAnswer} onChange={(e) => setParentGateAnswer(e.target.value)} placeholder="Resposta" className={`w-full text-center text-2xl font-bold p-4 rounded-xl border-4 outline-none mb-4 ${parentGateError ? 'border-red-400' : 'border-slate-200'}`} />
          <div className="flex gap-3"><button onClick={() => setScreen('map')} className="flex-1 bg-slate-200 text-slate-700 font-bold py-4 rounded-xl">Voltar</button><button onClick={checkAnswer} className="flex-1 bg-sky-500 text-white font-bold py-4 rounded-xl border-b-4 border-sky-700">Entrar</button></div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => {
    const resetProgress = () => { if(window.confirm("Apagar tudo?")) { setUserPlan('Grátis'); setAvatar(null); setCoins(100); setTotalStars(0); setVersesRead(0); setLevels(INITIAL_LEVELS); setGardenGrid(Array(30).fill(null)); setInventory({ fruit: 0, wood: 0, meat: 0, gold: 0, horse: 0, camel: 0 }); setJourneyStep(0); localStorage.clear(); setScreen('avatar'); } };
    return (
      <div className="min-h-screen bg-slate-100 p-4 md:p-8 animate-in fade-in">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm mb-6 border-2 border-slate-200">
            <div><h1 className="text-2xl font-black text-slate-800">Painel dos Pais</h1><p className="text-slate-500 font-medium">Plano Atual: <strong className="text-sky-600">{userPlan}</strong></p></div>
            <button onClick={() => setScreen('map')} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Voltar</button>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm mb-8 border-2 border-slate-200">
            <h3 className="font-black text-slate-700 mb-4">Mudar Plano Manualmente (Para Testes)</h3>
            <div className="flex gap-4">
              {['Grátis', 'PRO', 'VIP'].map(p => (
                <button key={p} onClick={() => setUserPlan(p)} className={`px-6 py-3 rounded-xl font-bold border-2 ${userPlan === p ? 'bg-sky-500 text-white border-sky-600' : 'bg-slate-50 text-slate-600'}`}>{p}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-2xl border-2 text-center"><p className="text-xs font-bold text-slate-400 uppercase">Moedas</p><p className="text-3xl font-black">{coins}</p></div>
            <div className="bg-white p-4 rounded-2xl border-2 text-center"><p className="text-xs font-bold text-slate-400 uppercase">Estrelas</p><p className="text-3xl font-black">{totalStars}</p></div>
            <div className="bg-white p-4 rounded-2xl border-2 text-center"><p className="text-xs font-bold text-slate-400 uppercase">Versículos</p><p className="text-3xl font-black">{versesRead}</p></div>
            <div className="bg-white p-4 rounded-2xl border-2 text-center"><p className="text-xs font-bold text-slate-400 uppercase">Jornada</p><p className="text-3xl font-black">{journeyStep}/5</p></div>
          </div>
          
          <button onClick={resetProgress} className="bg-red-500 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 shadow-sm"><Trash2 size={20} /> Zerar Todo o Progresso</button>
        </div>
      </div>
    );
  };

  const renderRules = () => (
    <div className="min-h-screen bg-sky-100 flex flex-col animate-in fade-in">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 border-b-4 border-sky-200 shadow-sm"><button onClick={() => setScreen('map')} className="bg-slate-700 text-white font-bold py-2 px-4 rounded-xl border-b-4 border-slate-900">Mapa</button><h1 className="text-2xl font-black text-sky-800">Como Jogar</h1><div className="w-20"></div></header>
      <div className="flex-1 p-4 md:p-8 max-w-3xl mx-auto w-full pb-12"><div className="grid gap-6">
          <div className="bg-white p-6 rounded-3xl border-4 border-sky-200 shadow-md flex gap-4">
            <div className="text-4xl">🎮</div>
            <div><h2 className="text-xl font-black text-slate-800">Aventuras Bíblicas</h2><p className="text-slate-600 font-medium">Joga os níveis de memória para ganhares moedas e estrelas!</p></div>
          </div>
          <div className="bg-white p-6 rounded-3xl border-4 border-yellow-200 shadow-md flex gap-4">
            <div className="text-4xl">🧑‍🌾</div>
            <div><h2 className="text-xl font-black text-slate-800">Servos de Deus</h2><p className="text-slate-600 font-medium">Compra Servos na loja da Aldeia. Eles trabalham sozinhos e geram Lenha (🪵) a cada 5 segundos!</p></div>
          </div>
        </div></div>
    </div>
  );

  return (
    <div className="font-sans select-none">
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