import React, { useState, useEffect } from 'react';
import { 
  Star, Heart, Shield, Sun, Crown, Play, X, Trophy, 
  CheckCircle2, Lock, BookOpen, Lightbulb, Search, ArrowRight,
  Settings, Trash2, LineChart, Store, Sprout, Map as MapIcon,
  ShoppingCart, Coins, HelpCircle, Compass, CreditCard, ShieldCheck,
  Anchor, Sword, Scroll
} from 'lucide-react';

// ==========================================
// DADOS DO JOGO BÍBLICO
// ==========================================

// AVATARES AGORA APONTAM PARA IMAGENS LOCAIS NA PASTA "public"
const AVATARS = [
  // Grátis
  { id: 'davi', name: 'Davi (O Pastorinho)', icon: Shield, color: 'bg-blue-500', plan: 'Grátis', img: '/davi.jpg' },
  { id: 'ester', name: 'Ester (A Rainha)', icon: Star, color: 'bg-pink-500', plan: 'Grátis', img: '/ester.jpg' },
  { id: 'noe', name: 'Noé (O Construtor)', icon: Anchor, color: 'bg-teal-500', plan: 'Grátis', img: '/noe.jpg' }, 
  
  // PRO
  { id: 'moises', name: 'Moisés (O Libertador)', icon: BookOpen, color: 'bg-orange-500', plan: 'PRO', img: '/moises.jpg' },
  { id: 'maria', name: 'Maria (A Escolhida)', icon: Heart, color: 'bg-rose-400', plan: 'PRO', img: '/maria.jpg' },
  { id: 'rute', name: 'Rute (A Leal)', icon: Sprout, color: 'bg-green-500', plan: 'PRO', img: '/rute.jpg' }, 

  // VIP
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
    { id: 6, name: 'Jeremias', verse: 'Jeremias 1:5', question: 'Conhecido como o profeta chorão, escolhido antes de nascer.', options: ['Jeremias', 'Ezequiel', 'Oseias'] },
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
    { id: 12, name: 'Babilónia', verse: 'Daniel 1:1', question: 'Para onde foram levados Daniel e os seus amigos como cativos?', options: ['Roma', 'Egito', 'Babilónia'] },
    { id: 104, name: 'Cafarnaum', verse: 'Marcos 2:1', question: 'Cidade onde Jesus fez muitos milagres e curou o paralítico no telhado.', options: ['Cafarnaum', 'Corinto', 'Éfeso'] },
    { id: 105, name: 'Damasco', verse: 'Atos 9:3', question: 'A caminho de qual cidade Saulo viu uma grande luz e ficou cego?', options: ['Damasco', 'Tarso', 'Antioquia'] },
    { id: 106, name: 'Éfeso', verse: 'Apocalipse 2:1', question: 'Qual foi a primeira das 7 igrejas a receber uma carta no Apocalipse?', options: ['Éfeso', 'Esmirna', 'Pérgamo'] }
  ],
  discipulos: [
    { id: 13, name: 'Pedro', verse: 'Mateus 16:18', question: 'A quem disse Jesus: "Tu és a rocha"?', options: ['João', 'Pedro', 'Tiago'] },
    { id: 14, name: 'João', verse: 'João 13:23', question: 'Quem era conhecido como "o discípulo a quem Jesus amava"?', options: ['João', 'Mateus', 'André'] },
    { id: 15, name: 'Mateus', verse: 'Mateus 9:9', question: 'Qual discípulo trabalhava como cobrador de impostos?', options: ['Filipe', 'Tomé', 'Mateus'] },
    { id: 16, name: 'Tomé', verse: 'João 20:25', question: 'Qual discípulo precisou de ver as marcas de Jesus para acreditar?', options: ['Tomé', 'Judas', 'Simão'] },
    { id: 17, name: 'André', verse: 'João 1:40', question: 'Quem foi o discípulo que apresentou o seu irmão Pedro a Jesus?', options: ['Tiago', 'André', 'Filipe'] },
    { id: 18, name: 'Tiago', verse: 'Atos 12:2', question: 'Qual discípulo, irmão de João, foi o 1º apóstolo martirizado?', options: ['Tiago', 'Pedro', 'Mateus'] },
    { id: 107, name: 'Filipe', verse: 'João 1:43', question: 'A quem Jesus encontrou e disse simplesmente: "Segue-me"?', options: ['Filipe', 'Bartolomeu', 'Judas'] },
    { id: 108, name: 'Bartolomeu', verse: 'João 1:47', question: 'Também chamado de Natanael, de quem Jesus disse "eis um verdadeiro israelita".', options: ['Bartolomeu', 'Simão', 'Tiago Menor'] },
    { id: 109, name: 'Judas Iscariotes', verse: 'Mateus 26:14', question: 'Qual discípulo traiu Jesus por trinta moedas de prata?', options: ['Judas Iscariotes', 'Simão Pedro', 'Tomé'] }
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

// ITENS DA LOJA (PARA CONSTRUIR NO JARDIM)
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

// ITENS DO MERCADO (COMPRA/VENDA)
const MARKET_ITEMS = [
  { id: 'fruit', name: 'Frutas', emoji: '🍎', buy: 10, sell: 5 },
  { id: 'wood', name: 'Lenha', emoji: '🪵', buy: 20, sell: 10 },
  { id: 'meat', name: 'Carne', emoji: '🥩', buy: 50, sell: 25 },
  { id: 'horse', name: 'Cavalo', emoji: '🐎', buy: 150, sell: 75 }, 
  { id: 'camel', name: 'Camelo', emoji: '🐪', buy: 200, sell: 100 }, 
  { id: 'gold', name: 'Ouro', emoji: '🪙', buy: 400, sell: 200 },
];

// ETAPAS DA JORNADA GEOGRÁFICA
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
  // ==========================================
  // ESTADOS DO JOGO
  // ==========================================
  const [userPlan, setUserPlan] = useState(() => getStorage('ab_plan', 'Grátis'));
  
  const [avatar, setAvatar] = useState(() => {
    const saved = getStorage('ab_avatar', null);
    if (saved && saved.id) {
      return AVATARS.find(a => a.id === saved.id) || null;
    }
    return null;
  });

  const [coins, setCoins] = useState(() => getStorage('ab_coins', 100)); 
  const [totalStars, setTotalStars] = useState(() => getStorage('ab_stars', 0));
  
  const [levels, setLevels] = useState(() => {
    const saved = getStorage('ab_levels', INITIAL_LEVELS);
    return INITIAL_LEVELS.map(initLevel => {
      const savedLevel = saved.find(l => l.id === initLevel.id);
      if (savedLevel) {
        return { 
          ...initLevel, 
          unlocked: savedLevel.unlocked, 
          completed: savedLevel.completed, 
          stars: savedLevel.stars 
        };
      }
      return initLevel;
    });
  });

  const [versesRead, setVersesRead] = useState(() => getStorage('ab_verses', 0));
  
  const [gardenGrid, setGardenGrid] = useState(() => getStorage('ab_garden', Array(30).fill(null)));
  const [activeTool, setActiveTool] = useState(null); 
  
  const defaultInv = { fruit: 0, wood: 0, meat: 0, gold: 0, horse: 0, camel: 0 };
  const savedInv = getStorage('ab_inventory', defaultInv);
  const [inventory, setInventory] = useState({ ...defaultInv, ...savedInv });

  const [journeyStep, setJourneyStep] = useState(() => getStorage('ab_journey', 0));

  const [screen, setScreen] = useState(avatar ? 'map' : 'avatar'); 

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
  
  useEffect(() => {
    const interval = setInterval(() => {
      setGardenGrid(currentGrid => {
        const servantsCount = currentGrid.filter(item => item === '🧑‍🌾').length;
        if (servantsCount > 0) {
          setInventory(prev => ({ ...prev, wood: prev.wood + servantsCount }));
        }
        return currentGrid;
      });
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

  // ==========================================
  // SISTEMA DE ÁUDIO
  // ==========================================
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

  // ==========================================
  // LÓGICA DO PAYWALL E AVATAR
  // ==========================================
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

  const simulatePurchase = (planName) => {
    playSound('cash');
    setUserPlan(planName);
    alert(`🎉 Subscrição "${planName}" ativada com sucesso! O teu filho agora tem acesso Premium.`);
    setScreen('avatar');
  };

  // ==========================================
  // LÓGICA DO JOGO DE MEMÓRIA E RESTO
  // ==========================================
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
      setTimeout(() => {
        playSound('win');
        setScreen('victory');
      }, 800);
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
      alert('Correto! O Espírito Santo revelou-te o par!');
    } else {
      playSound('error');
      alert('Ops! Lê a passagem bíblica com atenção e tenta novamente.');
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
      if (newLevels[currentIndex].stars < earnedStars) {
        newLevels[currentIndex].stars = earnedStars;
      }
      if (currentIndex + 1 < newLevels.length) {
        newLevels[currentIndex + 1].unlocked = true;
      }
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
          if (costWood > 0) {
            setInventory(prev => ({ ...prev, wood: prev.wood - costWood }));
          }
          const newGrid = [...gardenGrid];
          newGrid[index] = activeTool.emoji;
          setGardenGrid(newGrid);
        } else {
          playSound('error');
          let msg = "Recursos insuficientes!";
          if (costWood > 0 && inventory.wood < costWood) msg = `Falta Lenha (🪵)! Precisas de ${costWood}.`;
          else if (coins < costCoins) msg = "Faltam Moedas! Joga as fases de memória.";
          alert(msg);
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
      } else {
        playSound('error');
        alert("Não tens moedas suficientes para comprar isto!");
      }
    } else if (type === 'sell') {
      if (inventory[item.id] > 0) {
        setInventory(prev => ({ ...prev, [item.id]: prev[item.id] - 1 }));
        setCoins(prev => prev + item.sell);
        playSound('win');
      } else {
        playSound('error');
        alert(`Não tens ${item.name} para vender.`);
      }
    }
  };

  const handleMigrate = () => {
    const nextStage = JOURNEY_STAGES[journeyStep + 1];
    if (!nextStage) return;

    const cost = nextStage.cost;
    let canAfford = true;
    let missingMsg = "Faltam-te recursos para a viagem:\n";

    if (cost.coins && coins < cost.coins) { canAfford = false; missingMsg += `- Moedas (${cost.coins})\n`; }
    if (cost.fruit && inventory.fruit < cost.fruit) { canAfford = false; missingMsg += `- Frutas (${cost.fruit})\n`; }
    if (cost.wood && inventory.wood < cost.wood) { canAfford = false; missingMsg += `- Lenha (${cost.wood})\n`; }
    if (cost.meat && inventory.meat < cost.meat) { canAfford = false; missingMsg += `- Carne (${cost.meat})\n`; }
    if (cost.camel && inventory.camel < cost.camel) { canAfford = false; missingMsg += `- Camelo (${cost.camel})\n`; }
    if (cost.horse && inventory.horse < cost.horse) { canAfford = false; missingMsg += `- Cavalo (${cost.horse})\n`; }
    if (cost.gold && inventory.gold < cost.gold) { canAfford = false; missingMsg += `- Ouro (${cost.gold})\n`; }

    if (canAfford) {
      playSound('win');
      if (cost.coins) setCoins(prev => prev - cost.coins);
      
      setInventory(prev => ({
        ...prev,
        fruit: prev.fruit - (cost.fruit || 0),
        wood: prev.wood - (cost.wood || 0),
        meat: prev.meat - (cost.meat || 0),
        camel: prev.camel - (cost.camel || 0),
        horse: prev.horse - (cost.horse || 0),
        gold: prev.gold - (cost.gold || 0),
      }));
      
      setJourneyStep(prev => prev + 1);
      alert(`Viagem concluída com sucesso! Chegaste a ${nextStage.name}!`);
    } else {
      playSound('error');
      alert(missingMsg + "\nDica: Vai à tua Aldeia e ao Mercado para obteres o que precisas.");
    }
  };

  // ==========================================
  // ECRÃS DA INTERFACE
  // ==========================================

  const renderPaywall = () => (
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center py-10 px-4 animate-in slide-in-from-bottom-8">
      <div className="w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden border-4 border-indigo-200">
        
        <div className="bg-indigo-600 p-8 text-center relative">
          <button onClick={() => { playSound('flip'); setScreen('avatar'); }} className="absolute top-6 right-6 bg-indigo-500 hover:bg-indigo-400 p-2 rounded-full text-white transition-colors">
            <X size={24} />
          </button>
          <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
            <Crown size={40} className="text-yellow-700" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">Desbloqueia a Aventura Completa!</h1>
          <p className="text-indigo-200 text-lg font-medium max-w-xl mx-auto">Apoia o desenvolvimento cristão do teu filho num ambiente 100% seguro e sem anúncios.</p>
        </div>

        <div className="p-6 bg-indigo-50/50 flex flex-wrap justify-center gap-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-indigo-900 font-bold bg-white px-4 py-2 rounded-full shadow-sm">
            <ShieldCheck size={20} className="text-green-500" /> Ambiente 100% Seguro
          </div>
          <div className="flex items-center gap-2 text-indigo-900 font-bold bg-white px-4 py-2 rounded-full shadow-sm">
            <Play size={20} className="text-red-500" /> Zero Anúncios
          </div>
          <div className="flex items-center gap-2 text-indigo-900 font-bold bg-white px-4 py-2 rounded-full shadow-sm">
            <Star size={20} className="text-yellow-500" /> Acesso aos Heróis VIP
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="border-4 border-slate-200 rounded-3xl p-6 flex flex-col hover:border-sky-400 transition-colors">
            <h3 className="text-xl font-black text-slate-700 mb-1">O Peregrino</h3>
            <p className="text-sm text-slate-500 font-medium mb-6">Plano Mensal</p>
            <div className="text-4xl font-black text-sky-600 mb-6">R$ 19,90<span className="text-lg text-slate-400">/mês</span></div>
            <ul className="text-sm text-slate-600 font-medium space-y-3 mb-8 flex-1">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Avatares PRO desbloqueados</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Acesso à Jornada completa</li>
            </ul>
            <button onClick={() => simulatePurchase('PRO')} className="w-full py-3 rounded-xl font-bold bg-sky-100 text-sky-700 hover:bg-sky-200 transition-colors">
              Simular Assinatura
            </button>
          </div>

          <div className="border-4 border-yellow-400 rounded-3xl p-6 flex flex-col relative transform md:-translate-y-4 shadow-xl bg-gradient-to-b from-white to-yellow-50">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 font-black text-xs px-4 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Mais Popular
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-1">Herói da Fé</h3>
            <p className="text-sm text-slate-500 font-medium mb-6">Plano Anual</p>
            <div className="text-4xl font-black text-yellow-600 mb-6">R$ 97,00<span className="text-lg text-slate-400">/ano</span></div>
            <ul className="text-sm text-slate-700 font-bold space-y-3 mb-8 flex-1">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-yellow-500"/> Tudo do plano Mensal</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-yellow-500"/> Avatares VIP desbloqueados</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-yellow-500"/> Poupa 60% ao ano</li>
            </ul>
            <button onClick={() => simulatePurchase('VIP')} className="w-full py-4 rounded-xl font-black bg-yellow-400 text-yellow-900 hover:bg-yellow-500 shadow-md transition-all active:scale-95">
              Assinar Agora
            </button>
          </div>

          <div className="border-4 border-slate-200 rounded-3xl p-6 flex flex-col hover:border-purple-400 transition-colors">
            <h3 className="text-xl font-black text-slate-700 mb-1">Herança Eterna</h3>
            <p className="text-sm text-slate-500 font-medium mb-6">Acesso Vitalício</p>
            <div className="text-4xl font-black text-purple-600 mb-6">R$ 249,00<span className="text-lg text-slate-400">/único</span></div>
            <ul className="text-sm text-slate-600 font-medium space-y-3 mb-8 flex-1">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Pagamento único</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Todas as futuras atualizações</li>
            </ul>
            <button onClick={() => simulatePurchase('VIP')} className="w-full py-3 rounded-xl font-bold bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors">
              Simular Assinatura
            </button>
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
          <span className={`text-sm font-black ${userPlan === 'VIP' ? 'text-yellow-600' : userPlan === 'PRO' ? 'text-orange-600' : 'text-slate-700'}`}>
            {userPlan}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-sky-800 mb-2 mt-6">Escolhe o teu Avatar!</h1>
        <p className="text-sky-600 mb-8 text-lg font-medium">Começa a tua aventura bíblica.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
          {['Grátis', 'PRO', 'VIP'].map(plan => (
            <div key={plan} className={`rounded-3xl p-5 border-2 flex flex-col items-center ${plan === 'Grátis' ? 'bg-slate-50 border-slate-200' : plan === 'PRO' ? 'bg-orange-50 border-orange-200' : 'bg-yellow-50 border-yellow-300'}`}>
              <h3 className="font-bold text-slate-500 mb-4 uppercase tracking-widest text-sm">{plan}</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
                {AVATARS.filter(a => a.plan === plan).map(a => {
                  const hasAccess = a.plan === 'Grátis' || userPlan === 'VIP' || (userPlan === 'PRO' && a.plan !== 'VIP');
                  
                  return (
                    <button 
                      key={a.id} 
                      onClick={() => handleSelectAvatar(a)} 
                      className={`flex flex-col items-center p-3 rounded-2xl transition-all relative overflow-hidden h-48 md:h-56
                        ${avatar?.id === a.id ? 'bg-sky-100 border-4 border-sky-400 scale-105 shadow-xl' : 'bg-white border-2 border-slate-100 hover:border-slate-300 shadow-sm'}
                      `}
                    >
                      <div className="w-full h-28 md:h-36 rounded-xl overflow-hidden mb-2 bg-slate-50">
                         {/* TRUQUE DA IMAGEM: Tenta carregar a imagem local, se falhar, mostra um Avatar divertido gerado na hora! */}
                         <img 
                           src={a.img} 
                           alt={a.name} 
                           className="w-full h-full object-contain" 
                           onError={(e) => { 
                             e.target.onerror = null; 
                             e.target.src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${a.id}&backgroundColor=e0f2fe`; 
                           }} 
                         />
                      </div>
                      
                      <span className="font-bold text-slate-700 text-center text-xs md:text-sm leading-tight flex-1">{a.name}</span>
                      
                      {!hasAccess && (
                        <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center">
                           <div className="bg-slate-800 p-2 rounded-full shadow-lg">
                             <Lock size={20} className="text-white" />
                           </div>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

            </div>
          ))}
        </div>

        <button 
          onClick={() => {
            if(avatar) { playSound('match'); setScreen('map'); } 
            else alert('Por favor, escolhe um avatar primeiro!');
          }}
          className={`mt-10 mx-auto py-4 px-12 rounded-full shadow-lg border-b-4 transition-all flex items-center gap-3 font-black text-xl text-white z-10 relative
            ${avatar ? 'bg-green-500 hover:bg-green-600 active:scale-95 border-green-700' : 'bg-slate-300 border-slate-400 cursor-not-allowed'}
          `}
        >
          Entrar no Mundo <ArrowRight size={24} />
        </button>
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="min-h-screen bg-sky-300 relative overflow-hidden select-none pb-32 pt-24 animate-in fade-in">
      <header className="fixed top-0 left-0 right-0 z-30 flex justify-between items-center p-4 bg-white/40 backdrop-blur-md border-b-4 border-white/50">
        <div className="flex items-center gap-3">
          
          <div className="relative flex flex-col items-center group">
            <div className={`w-14 h-14 bg-white border-4 border-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden`} onClick={() => { playSound('flip'); setScreen('avatar'); }}>
               <img 
                 src={avatar.img} 
                 alt={avatar.name} 
                 className="w-full h-full object-cover bg-sky-50" 
                 style={{ objectPosition: 'top' }} 
                 onError={(e) => { 
                   e.target.onerror = null; 
                   e.target.src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${avatar.id}&backgroundColor=e0f2fe`; 
                 }}
               />
            </div>
            <button onClick={() => { playSound('flip'); setScreen('avatar'); }} className="absolute -bottom-3 text-[10px] uppercase tracking-wider bg-sky-600 text-white font-black px-3 py-1 rounded-full shadow-md hover:bg-sky-500 transition-colors z-10 border border-sky-700">
              Trocar
            </button>
          </div>

          <div>
            <h1 className="text-2xl font-black text-white drop-shadow-md leading-none ml-2">{avatar.name.split(' ')[0]}</h1>
            <p className="text-blue-900 font-bold bg-white/60 px-2 rounded-md inline-block text-xs mt-1 shadow-sm ml-2">Modo Aventura</p>
          </div>
        </div>
        <div className="flex gap-2 md:gap-3 items-center">
          <div className="hidden md:flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-full px-4 py-2 font-black text-white shadow-md">
            <Star className="fill-white" size={20} /> <span>{totalStars}</span>
          </div>
          
          <button onClick={() => { playSound('flip'); setScreen('rules'); }} className="w-12 h-12 bg-sky-500 border-b-4 border-sky-700 rounded-full flex items-center justify-center text-white shadow-md hover:bg-sky-400 active:scale-95 transition-all" title="Como Jogar">
            <HelpCircle size={24} />
          </button>

          <button onClick={() => { playSound('flip'); setScreen('parent_gate'); }} className="w-12 h-12 bg-slate-700 border-b-4 border-slate-900 rounded-full flex items-center justify-center text-white shadow-md hover:bg-slate-600 active:scale-95 transition-all" title="Painel dos Pais">
            <Settings size={24} />
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <div className="absolute top-10 bottom-10 w-4 bg-orange-200/50 rounded-full z-0 border-x-2 border-dashed border-orange-400/50"></div>
        <div className="flex flex-col-reverse gap-20 w-full relative z-10">
          {levels.map((level, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div key={level.id} className={`relative flex flex-col items-center ${isLeft ? 'self-start ml-12 md:ml-20' : 'self-end mr-12 md:mr-20'}`}>
                <div className="bg-white px-4 py-1 rounded-full border-2 border-slate-200 shadow-sm mb-3 text-center absolute -top-10 z-20">
                  <span className="font-bold text-slate-700 text-sm">{level.id}. {level.title}</span>
                </div>
                <button 
                  onClick={() => { if(level.unlocked) { playSound('flip'); setSelectedMapLevel(level); } }}
                  className={`
                    relative w-24 h-24 rounded-full flex items-center justify-center z-10 transition-transform
                    ${level.unlocked ? 'cursor-pointer hover:scale-110 active:scale-95 shadow-lg' : 'cursor-not-allowed grayscale opacity-70'}
                    ${level.color} border-4 border-white ${level.shadow} border-b-8 active:border-b-4
                  `}
                >
                  {level.unlocked ? (level.completed ? <CheckCircle2 size={44} className="text-white drop-shadow-md" /> : <level.icon size={44} className="text-white drop-shadow-md" />) : <Lock size={36} className="text-slate-200" />}
                </button>
              </div>
            );
          })}
        </div>
      </main>

      <div className="fixed bottom-6 left-6 z-30 hidden md:block">
        <button 
          onClick={() => { playSound('flip'); setScreen('journey'); }}
          className="bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-black px-6 py-4 rounded-full shadow-2xl border-b-[6px] border-amber-800 flex items-center gap-3 transition-transform"
        >
          <Compass size={28} />
          <span>Jornada</span>
        </button>
      </div>
      
      <div className="fixed bottom-24 right-6 z-30 md:hidden">
        <button 
          onClick={() => { playSound('flip'); setScreen('journey'); }}
          className="bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-black p-4 rounded-full shadow-2xl border-b-[6px] border-amber-800 flex items-center justify-center transition-transform"
        >
          <Compass size={28} />
        </button>
      </div>

      <div className="fixed bottom-6 right-6 z-30">
        <button 
          onClick={() => { playSound('flip'); setScreen('garden'); }}
          className="bg-green-500 hover:bg-green-600 active:scale-95 text-white font-black px-6 py-4 rounded-full shadow-2xl border-b-[6px] border-green-700 flex items-center gap-3 transition-transform"
        >
          <Sprout size={28} />
          <span className="hidden md:inline">A Minha Aldeia</span>
        </button>
      </div>

      {selectedMapLevel && (
        <div className="fixed inset-0 bg-sky-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in zoom-in-95">
          <div className="bg-white rounded-[32px] w-full max-w-sm overflow-hidden border-8 border-white shadow-2xl">
            <div className={`${selectedMapLevel.color} p-8 relative flex flex-col items-center text-center`}>
              <button onClick={() => { playSound('flip'); setSelectedMapLevel(null); }} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 rounded-full p-2"><X size={24} className="text-white" /></button>
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-inner mb-4">
                <selectedMapLevel.icon size={40} className={`text-${selectedMapLevel.color.split('-')[1]}-500`} />
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-wide drop-shadow-sm">{selectedMapLevel.title}</h2>
            </div>
            <div className="p-6 bg-slate-50 flex flex-col items-center text-center">
              <p className="text-slate-600 font-medium text-lg mb-6 leading-relaxed">"{selectedMapLevel.description}"</p>
              <button onClick={() => startLevel(selectedMapLevel)} className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-black text-xl uppercase text-white transition-all ${selectedMapLevel.color} border-b-[6px] ${selectedMapLevel.shadow} active:border-b-0 active:translate-y-[6px]`}>
                <Play className="fill-white" size={28} /> Jogar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderGarden = () => (
    <div className="min-h-screen bg-green-200 flex flex-col animate-in fade-in pb-32">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/60 backdrop-blur-md border-b-4 border-white/70 shadow-sm">
        <button onClick={() => { playSound('flip'); setScreen('map'); }} className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 border-b-4 border-slate-900 active:border-b-0 active:translate-y-1">
          <MapIcon size={20} /> Mapa
        </button>
        <div className="text-center flex-1">
          <h1 className="text-2xl font-black text-green-800 drop-shadow-sm hidden md:block">A Minha Aldeia</h1>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-amber-700 border-b-4 border-amber-900 rounded-xl px-3 py-2 font-black text-white shadow-md">
            <span>🪵</span> <span>{inventory.wood}</span>
          </div>

          <button onClick={() => { playSound('flip'); setScreen('market'); }} className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-3 md:px-4 rounded-xl flex items-center gap-2 border-b-4 border-orange-700 active:border-b-0 active:translate-y-1">
            <Store size={20} /> <span className="hidden md:inline">Mercado</span>
          </button>
          <div className="flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-3 py-2 font-black text-white shadow-md">
            <Coins size={20} /> <span>{coins}</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-green-400 p-2 md:p-4 rounded-3xl shadow-xl border-8 border-green-500">
          <div className="grid grid-cols-5 md:grid-cols-6 gap-1 md:gap-2">
            {gardenGrid.map((item, index) => (
              <div 
                key={index}
                onClick={() => handleGridClick(index)}
                className={`
                  aspect-square rounded-xl md:rounded-2xl border-b-4 flex items-center justify-center text-4xl md:text-5xl cursor-pointer transition-all
                  ${item ? 'bg-green-300 border-green-500' : 'bg-green-300/50 border-green-400/50 hover:bg-green-300'}
                  ${activeTool && !item && activeTool.id !== 'harvest' ? 'hover:bg-yellow-200' : ''}
                  ${activeTool && activeTool.id === 'harvest' && item ? 'hover:bg-red-300' : ''}
                `}
              >
                <span className="drop-shadow-md transition-transform hover:scale-110">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-slate-200 p-4 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-30 overflow-x-auto">
        <div className="max-w-4xl mx-auto flex items-center gap-3 md:gap-4 pb-2">
          <div className="flex flex-col items-center justify-center mr-2 text-center min-w-[60px]">
            <Sprout size={32} className="text-green-500 mb-1" />
            <span className="font-bold text-slate-500 text-[10px] uppercase tracking-wider">Loja</span>
          </div>
          
          {SHOP_ITEMS.map(item => {
            const isSelected = activeTool?.id === item.id;
            const canAfford = (coins >= (item.price || 0) && inventory.wood >= (item.costWood || 0)) || item.id === 'harvest';
            
            return (
              <button 
                key={item.id}
                onClick={() => { playSound('flip'); setActiveTool(isSelected ? null : item); }}
                className={`
                  flex-shrink-0 flex flex-col items-center justify-center p-3 rounded-2xl border-4 transition-all min-w-[80px]
                  ${isSelected ? 'bg-sky-100 border-sky-400 scale-105 shadow-md -translate-y-2' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}
                  ${!canAfford && !isSelected ? 'opacity-50 grayscale cursor-not-allowed' : ''}
                `}
              >
                <span className="text-3xl drop-shadow-sm mb-1">{item.emoji}</span>
                <span className="font-bold text-slate-700 text-[10px] mb-1 leading-tight">{item.name}</span>
                <div className="flex flex-col gap-1 items-center">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${item.price === 0 ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'}`}>
                    {item.price === 0 ? 'AÇÃO' : `${item.price}C`}
                  </span>
                  {item.costWood && (
                     <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                       🪵 {item.costWood}
                     </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  );

  const renderMarket = () => (
    <div className="min-h-screen bg-orange-100 flex flex-col animate-in slide-in-from-right">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 backdrop-blur-md border-b-4 border-orange-200 shadow-sm">
        <button onClick={() => { playSound('flip'); setScreen('garden'); }} className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 border-b-4 border-slate-900 active:border-b-0 active:translate-y-1">
          <X size={20} /> Voltar
        </button>
        <div className="text-center flex-1">
          <h1 className="text-2xl font-black text-orange-800 drop-shadow-sm">Mercado</h1>
        </div>
        <div className="flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-4 py-2 font-black text-white shadow-md">
          <Coins size={20} /> <span>{coins}</span>
        </div>
      </header>

      <div className="flex-1 p-4 md:p-8 max-w-4xl mx-auto w-full">
        <div className="bg-orange-50 rounded-3xl p-6 border-4 border-orange-200 shadow-lg mb-6">
          <p className="text-orange-800 font-medium text-center mb-6 text-lg">
            "Troquem as vossas colheitas por moedas, ou comprem animais e ouro para a Jornada!"
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MARKET_ITEMS.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border-2 border-slate-200 flex items-center justify-between shadow-sm">
                
                <div className="flex items-center gap-4">
                  <div className="text-4xl bg-slate-50 p-3 rounded-xl border-2 border-slate-100">
                    {item.emoji}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-700 text-xl">{item.name}</h3>
                    <p className="text-sm font-bold text-slate-400">Tens: <span className="text-sky-600">{inventory[item.id]}</span></p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => handleMarketTransaction(item, 'sell')}
                    className="bg-green-100 hover:bg-green-200 text-green-700 font-bold py-2 px-4 rounded-lg border-b-4 border-green-300 active:border-b-0 active:translate-y-1 transition-all text-sm flex justify-between gap-4"
                  >
                    <span>Vender</span> <span>+{item.sell}c</span>
                  </button>
                  <button 
                    onClick={() => handleMarketTransaction(item, 'buy')}
                    className="bg-sky-100 hover:bg-sky-200 text-sky-700 font-bold py-2 px-4 rounded-lg border-b-4 border-sky-300 active:border-b-0 active:translate-y-1 transition-all text-sm flex justify-between gap-4"
                  >
                    <span>Comprar</span> <span>-{item.buy}c</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderJourney = () => (
    <div className="min-h-screen bg-amber-100 flex flex-col animate-in fade-in pb-12" style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 backdrop-blur-md border-b-4 border-amber-200 shadow-sm">
        <button onClick={() => { playSound('flip'); setScreen('map'); }} className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 border-b-4 border-slate-900 active:border-b-0 active:translate-y-1">
          <MapIcon size={20} /> Mapa Principal
        </button>
        <div className="text-center flex-1">
          <h1 className="text-2xl font-black text-amber-800 drop-shadow-sm hidden md:block">A Jornada</h1>
        </div>
        <div className="flex gap-2">
           <button onClick={() => { playSound('flip'); setScreen('market'); }} className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-3 md:px-4 rounded-xl flex items-center gap-2 border-b-4 border-orange-700 active:border-b-0 active:translate-y-1">
            <Store size={20} /> <span className="hidden md:inline">Mercado</span>
          </button>
          <div className="hidden md:flex items-center gap-2 bg-yellow-400 border-b-4 border-yellow-600 rounded-xl px-4 py-2 font-black text-white shadow-md">
            <Coins size={20} /> <span>{coins}</span>
          </div>
        </div>
      </header>

      <div className="flex-1 w-full max-w-4xl mx-auto mt-8 p-4">
        <div className="bg-white p-4 rounded-3xl shadow-md border-4 border-amber-200 mb-8 flex flex-wrap justify-center gap-4">
           <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg font-bold text-slate-700">🍎 {inventory.fruit}</div>
           <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg font-bold text-slate-700">🪵 {inventory.wood}</div>
           <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg font-bold text-slate-700">🥩 {inventory.meat}</div>
           <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg font-bold text-slate-700">🐎 {inventory.horse}</div>
           <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg font-bold text-slate-700">🐪 {inventory.camel}</div>
           <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg font-bold text-slate-700">🪙 {inventory.gold}</div>
        </div>

        <div className="relative flex flex-col gap-12 pl-8 md:pl-20 border-l-8 border-dashed border-amber-300 ml-4 md:ml-10 py-10">
          {JOURNEY_STAGES.map((stage, index) => {
            const isCompleted = index <= journeyStep;
            const isCurrent = index === journeyStep;
            const isNext = index === journeyStep + 1;
            
            return (
              <div key={stage.id} className={`relative flex flex-col md:flex-row gap-6 items-start md:items-center ${isCompleted ? 'opacity-100' : 'opacity-60 grayscale'}`}>
                <div className={`absolute -left-[54px] md:-left-[66px] w-16 h-16 md:w-20 md:h-20 rounded-full border-8 border-amber-100 flex items-center justify-center text-3xl z-10 shadow-lg ${isCurrent ? 'bg-amber-400 animate-pulse' : isCompleted ? 'bg-green-500' : 'bg-slate-300'}`}>
                  {isCurrent ? '📍' : isCompleted ? '✔️' : '🔒'}
                </div>

                <div className={`bg-white p-6 rounded-3xl shadow-md border-4 flex-1 w-full ${isCurrent ? 'border-amber-400' : isCompleted ? 'border-green-400' : 'border-slate-300'}`}>
                  <h3 className="text-2xl font-black text-slate-800">{stage.name}</h3>
                  <p className="text-slate-600 font-medium mb-4">{stage.desc}</p>
                  
                  {isNext && stage.cost && (
                    <div className="bg-amber-50 p-4 rounded-xl border-2 border-amber-200">
                      <p className="text-amber-800 font-bold mb-2 text-sm uppercase">Custo da Viagem:</p>
                      <div className="flex flex-wrap gap-3 mb-4">
                        {stage.cost.coins && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🪙 {stage.cost.coins}c</span>}
                        {stage.cost.fruit && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🍎 x{stage.cost.fruit}</span>}
                        {stage.cost.wood && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🪵 x{stage.cost.wood}</span>}
                        {stage.cost.meat && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🥩 x{stage.cost.meat}</span>}
                        {stage.cost.horse && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🐎 x{stage.cost.horse}</span>}
                        {stage.cost.camel && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🐪 x{stage.cost.camel}</span>}
                        {stage.cost.gold && <span className="bg-white px-3 py-1 rounded shadow-sm text-sm font-bold text-slate-700">🪙 Ouro x{stage.cost.gold}</span>}
                      </div>
                      <button 
                        onClick={handleMigrate}
                        className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 w-full md:w-auto"
                      >
                        Migrar para {stage.name}
                      </button>
                    </div>
                  )}
                  {isCompleted && !isCurrent && (
                     <div className="text-green-600 font-bold bg-green-50 inline-block px-3 py-1 rounded-lg">Viagem Concluída</div>
                  )}
                  {isCurrent && index === JOURNEY_STAGES.length - 1 && (
                    <div className="text-yellow-600 font-black bg-yellow-100 p-4 rounded-xl border-2 border-yellow-300 text-center text-xl mt-4 animate-bounce">
                      🏆 Parabéns! Alcançaste a Terra Prometida! 🏆
                    </div>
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
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white border-4 border-white shadow-md ${avatar.color}`}><avatar.icon size={20} /></div>
          <div><h2 className="font-black text-slate-700 text-xl">{activeLevelDetails.title}</h2></div>
        </div>
        <button onClick={useHint} disabled={hintsAvailable <= 0} className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-transform active:scale-95 border-b-4 ${hintsAvailable > 0 ? 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900 shadow-md border-yellow-600' : 'bg-slate-200 text-slate-400 border-slate-300'}`}>
          <Lightbulb size={20} /> Pista Bíblica ({hintsAvailable})
        </button>
      </div>

      <div className="flex-1 w-full max-w-3xl flex items-center justify-center z-10">
        <div className={`grid gap-3 w-full ${cards.length <= 6 ? 'grid-cols-3' : cards.length <= 8 ? 'grid-cols-4' : 'grid-cols-4 md:grid-cols-6'}`}>
          {cards.map((card, index) => (
            <div key={card.uniqueId} onClick={() => handleCardClick(index)} className="aspect-[3/4] relative cursor-pointer" style={{perspective: '1000px'}}>
              <div className={`w-full h-full transition-transform duration-500 relative rounded-2xl ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`} style={{transformStyle: 'preserve-3d', transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)'}}>
                <div className="absolute inset-0 bg-sky-500 rounded-2xl border-[6px] border-sky-300 flex items-center justify-center shadow-inner" style={{backfaceVisibility: 'hidden'}}>
                  <Star size={40} className="text-sky-300 opacity-60 fill-sky-200" />
                </div>
                <div className={`absolute inset-0 rounded-2xl border-[6px] flex flex-col items-center justify-center text-center p-2 bg-white ${card.isMatched ? 'border-green-400 bg-green-50' : 'border-slate-200'}`} style={{backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
                  <span className={`font-black text-lg break-words ${card.isMatched ? 'text-green-700' : 'text-slate-700'}`}>{card.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showHintModal && activeHint && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg p-8 shadow-2xl border-8 border-yellow-400 text-center animate-in zoom-in-95">
            <BookOpen size={48} className="text-yellow-600 mx-auto mb-4" />
            <h2 className="text-3xl font-black text-slate-800 mb-2">Segredo Bíblico!</h2>
            <div className="bg-yellow-50 rounded-2xl p-6 border-4 border-yellow-200 mb-6 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 bg-yellow-300"></div>
               <p className="text-slate-500 font-bold mb-2 uppercase tracking-wider text-sm">Desafio de Leitura:</p>
               <p className="text-xl font-medium text-slate-700 mb-4 leading-relaxed">
                 Abre a tua Bíblia em <strong className="text-sky-700 bg-sky-100 px-3 py-1 rounded-lg border border-sky-200 mx-1">{activeHint.verse}</strong> para encontrares a resposta!
               </p>
               <div className="bg-white p-4 rounded-xl border-2 border-slate-100">
                  <p className="text-lg font-black text-slate-600 italic">"{activeHint.question}"</p>
               </div>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {activeHint.options.map(opt => (
                <button key={opt} onClick={() => handleHintAnswer(opt)} className="bg-white border-4 border-slate-100 hover:border-sky-400 hover:bg-sky-50 text-slate-700 font-bold py-3 rounded-xl transition-all text-xl active:scale-95">{opt}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderVictory = () => (
    <div className="min-h-screen bg-green-400 flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in duration-300">
      <div className="bg-white rounded-[40px] p-10 shadow-2xl text-center border-8 border-white max-w-md w-full">
        <Trophy size={60} className="text-yellow-500 fill-yellow-400 mx-auto mb-6 drop-shadow-md" />
        <h1 className="text-5xl font-black text-green-500 mb-2 uppercase tracking-widest">Vitória!</h1>
        <p className="text-xl text-slate-600 font-medium mb-8">Fase concluída com sucesso!</p>
        <button onClick={completeVictory} className="w-full bg-green-500 hover:bg-green-600 text-white font-black text-2xl py-5 rounded-3xl shadow-lg border-b-[6px] border-green-700 transition-all active:translate-y-[6px] active:border-b-0">
          Voltar ao Mapa
        </button>
      </div>
    </div>
  );

  const renderParentGate = () => {
    const checkAnswer = () => {
      if (parentGateAnswer === '24') {
        playSound('match');
        setParentGateError(false);
        setParentGateAnswer('');
        setScreen('dashboard');
      } else {
        playSound('error');
        setParentGateError(true);
        setParentGateAnswer('');
      }
    };

    return (
      <div className="min-h-screen bg-slate-800 flex flex-col items-center justify-center p-4 animate-in fade-in">
        <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-in zoom-in-95">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-slate-200">
            <Lock size={36} className="text-slate-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Acesso aos Pais</h2>
          <p className="text-slate-500 mb-6 font-medium">Para entrar, resolva o cálculo abaixo:</p>
          
          <div className="bg-slate-100 rounded-xl p-4 mb-6 text-3xl font-black text-slate-700 tracking-widest border-2 border-slate-200">
            8 x 3 = ?
          </div>

          <input 
            type="number" 
            value={parentGateAnswer}
            onChange={(e) => setParentGateAnswer(e.target.value)}
            placeholder="Resposta"
            className={`w-full text-center text-2xl font-bold p-4 rounded-xl border-4 outline-none mb-4 transition-colors ${parentGateError ? 'border-red-400 bg-red-50 text-red-700' : 'border-slate-200 focus:border-sky-400'}`}
          />
          {parentGateError && <p className="text-red-500 font-bold mb-4 -mt-2">Resposta incorreta!</p>}

          <div className="flex gap-3">
            <button onClick={() => { playSound('flip'); setScreen('map'); }} className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-4 rounded-xl transition-all">
              Voltar
            </button>
            <button onClick={checkAnswer} className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-xl transition-all border-b-4 border-sky-700 active:translate-y-1 active:border-b-0">
              Entrar
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => {
    const resetProgress = () => {
      if(window.confirm("Tem a certeza que deseja apagar todo o progresso da criança? Isto reverterá a conta para o Plano Grátis.")) {
        playSound('error');
        setUserPlan('Grátis');
        setAvatar(null);
        setCoins(100);
        setTotalStars(0);
        setVersesRead(0);
        setLevels(INITIAL_LEVELS);
        setGardenGrid(Array(30).fill(null));
        setInventory({ fruit: 0, wood: 0, meat: 0, gold: 0, horse: 0, camel: 0 });
        setJourneyStep(0);
        localStorage.clear();
        setScreen('avatar');
      }
    };

    const completedLevels = levels.filter(l => l.completed).length;

    return (
      <div className="min-h-screen bg-slate-100 p-4 md:p-8 animate-in fade-in">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm mb-6 border-2 border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600">
                <LineChart size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-800">Painel dos Pais</h1>
                <p className="text-slate-500 font-medium">O Plano Atual da Criança é: <strong className="text-sky-600">{userPlan}</strong></p>
              </div>
            </div>
            <button onClick={() => { playSound('flip'); setScreen('map'); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-700 transition-colors">
              Voltar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-200 flex items-center gap-6">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
                <Star size={40} className="text-yellow-500 fill-yellow-400" />
              </div>
              <div>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Estrelas Ganhas</p>
                <p className="text-5xl font-black text-slate-800">{totalStars}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-200 flex items-center gap-6">
              <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center">
                <BookOpen size={40} className="text-sky-500" />
              </div>
              <div>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Versículos Lidos</p>
                <p className="text-5xl font-black text-slate-800">{versesRead}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-200 flex items-center gap-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <div>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Fases Concluídas</p>
                <p className="text-5xl font-black text-slate-800">{completedLevels} <span className="text-2xl text-slate-400">/ 6</span></p>
              </div>
            </div>
            
             <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-200 flex items-center gap-6">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-4xl">
                🏡
              </div>
              <div>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Itens no Jardim</p>
                <p className="text-5xl font-black text-slate-800">{gardenGrid.filter(i => i !== null).length}</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-3xl border-2 border-red-200 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-red-800 text-xl mb-1">Zerar Progresso da Criança</h3>
              <p className="text-red-600 font-medium">Isto irá apagar as estrelas, moedas, fazenda e a subscrição.</p>
            </div>
            <button onClick={resetProgress} className="bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-sm">
              <Trash2 size={20} /> Apagar Tudo
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderRules = () => (
    <div className="min-h-screen bg-sky-100 flex flex-col animate-in fade-in">
      <header className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/80 backdrop-blur-md border-b-4 border-sky-200 shadow-sm">
        <button onClick={() => { playSound('flip'); setScreen('map'); }} className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 border-b-4 border-slate-900 active:border-b-0 active:translate-y-1">
          <MapIcon size={20} /> Voltar ao Mapa
        </button>
        <div className="text-center flex-1">
          <h1 className="text-2xl font-black text-sky-800 drop-shadow-sm">Como Jogar</h1>
        </div>
        <div className="w-20"></div>
      </header>

      <div className="flex-1 p-4 md:p-8 max-w-3xl mx-auto w-full pb-12">
        <div className="grid gap-6">
          
          <div className="bg-white p-6 rounded-3xl border-4 border-sky-200 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-sky-300">
              🎮
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">Aventuras Bíblicas</h2>
              <p className="text-slate-600 font-medium">Clica nos círculos do Mapa para jogar o Jogo de Memória. Quantos mais pares acertares, mais <strong>Moedas (C)</strong> ganhas!</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-4 border-yellow-200 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-yellow-300">
              💡
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">Pistas Divinas</h2>
              <p className="text-slate-600 font-medium">Não encontras o par? Clica no botão de Pista! Vai abrir um Desafio de Leitura. <strong>Abre a tua Bíblia no versículo indicado</strong>. Se escolheres a resposta certa, o par revela-se automaticamente!</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-4 border-green-300 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-green-400">
              🏡
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">A Minha Aldeia</h2>
              <p className="text-slate-600 font-medium">Vai até à tua Aldeia e usa as Moedas que ganhaste para <strong>comprar sementes (🌾), árvores (🌳) e animais (🐑)</strong> na Loja.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-4 border-orange-200 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-orange-300">
              🧺
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">Colheita</h2>
              <p className="text-slate-600 font-medium">Seleciona a <strong>Cesta de Colheita (🧺)</strong> na loja da Aldeia (custa 0c) e clica nas tuas plantas maduras ou animais para recolheres Frutas, Carne ou Lenha.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-4 border-amber-200 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-amber-300">
              🧑‍🌾
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">Servos & Construção</h2>
              <p className="text-slate-600 font-medium">Compra Servos na loja e coloca-os na Aldeia. <strong>Eles trabalham sozinhos e geram Lenha (🪵) a cada 5 segundos!</strong> Vais precisar de muita Lenha e Moedas para construíres as Casas (🏠).</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-4 border-indigo-200 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-indigo-300">
              ⚖️
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">Mercado</h2>
              <p className="text-slate-600 font-medium">Vai ao Mercado para <strong>Venderes as colheitas</strong> do teu inventário em troca de mais Moedas. O teu grande objetivo? Ficar rico o suficiente para comprar o precioso <strong>Ouro (🪙) e Animais de Viagem</strong>!</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-4 border-rose-200 shadow-md flex gap-4 items-start">
            <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 border-2 border-rose-300">
              🧭
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 mb-1">A Jornada (Mapa Geográfico)</h2>
              <p className="text-slate-600 font-medium">Usa a bússola no Mapa Principal para acederes à Jornada! Assim como Abraão, precisarás de comida, cavalos (🐎), camelos (🐪) e riquezas para viajar entre as cidades da Terra Prometida.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans">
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