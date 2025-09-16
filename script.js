// Heuristics data
    tailwind.config = {
      theme: {
        extend: {
          animation: {
            'gradient': 'gradient 15s ease infinite',
            'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          },
          keyframes: {
            gradient: {
              '0%, 100%': { 'background-position': '0% 50%' },
              '50%': { 'background-position': '100% 50%' },
            }
          }
        }
      }
    }
const heuristicsData = [
  {
    id: 1,
    name: "Visibilidade do status do sistema",
    description: "Algumas páginas demoram para carregar promoções sem feedback imediato, deixando o usuário incerto.",
    severity: 2,
    recommendation: "Adicionar indicadores de carregamento visíveis (spinners ou mensagens de \"carregando\").",
    observations: "O status de download/jogos é bem visível no cliente Steam, mas no site poderia ser melhorado."
  },
  {
    id: 2,
    name: "Correspondência entre o sistema e o mundo real",
    description: "Uso de termos técnicos em inglês em certas áreas, mesmo na versão PT-BR.",
    severity: 2,
    recommendation: "Traduzir de forma mais natural, usando termos comuns ao público gamer brasileiro.",
    observations: "O uso de ícones ajuda a compreensão, mas textos poderiam ser mais acessíveis."
  },
  {
    id: 3,
    name: "Controle e liberdade do usuário",
    description: "Filtros aplicados em pesquisas às vezes são difíceis de limpar de uma vez.",
    severity: 3,
    recommendation: "Incluir botão de \"Limpar todos os filtros\" em destaque.",
    observations: "Usuários com muitos filtros ficam confusos para redefinir."
  },
  {
    id: 4,
    name: "Consistência e padronização",
    description: "Algumas páginas usam estilos de botões diferentes (ex.: compra vs. adicionar à lista de desejos).",
    severity: 1,
    recommendation: "Padronizar o estilo visual dos botões principais.",
    observations: "Pequena inconsistência estética."
  },
  {
    id: 5,
    name: "Prevenção de erros",
    description: "Não há prevenção clara contra cliques acidentais em compras (ex.: comprar sem confirmação clara).",
    severity: 3,
    recommendation: "Inserir tela de confirmação adicional para evitar compras não intencionais.",
    observations: "No cliente Steam existe verificação, mas no site é menos destacado."
  },
  {
    id: 6,
    name: "Reconhecimento em vez de memorização",
    description: "Muitos menus ocultos em drop-down exigem que o usuário lembre onde certas funções estão.",
    severity: 2,
    recommendation: "Deixar mais opções visíveis, ou destacar atalhos frequentes.",
    observations: "O menu superior é rico, mas exige exploração."
  },
  {
    id: 7,
    name: "Eficiência e flexibilidade de uso",
    description: "Falta de atalhos ou personalização na navegação da loja (favoritos, histórico rápido).",
    severity: 2,
    recommendation: "Permitir atalhos personalizados ou acesso rápido aos últimos jogos vistos.",
    observations: "O sistema de lista de desejos ajuda, mas não resolve tudo."
  },
  {
    id: 8,
    name: "Design estético e minimalista",
    description: "Página inicial sobrecarregada com banners, promoções e múltiplos carrosséis.",
    severity: 3,
    recommendation: "Reduzir excesso de elementos visuais, priorizando ofertas principais.",
    observations: "Pode confundir usuários novos."
  },
  {
    id: 9,
    name: "Ajuda no reconhecimento, diagnóstico e recuperação de erros",
    description: "Mensagens de erro pouco descritivas (ex.: falha de conexão genérica).",
    severity: 3,
    recommendation: "Fornecer mensagens claras e instruções para resolver (ex.: verificar internet, tentar novamente).",
    observations: "Usuários podem ficar sem entender a causa."
  },
  {
    id: 10,
    name: "Ajuda e documentação",
    description: "Falta de tutorial ou guia no próprio site explicando recursos (ex.: listas, tags, filtros).",
    severity: 1,
    recommendation: "Incluir pop-ups explicativos ou link rápido de ajuda.",
    observations: "Existe ajuda no suporte da Steam, mas fora da loja."
  }
];

// Global variables
let selectedHeuristic = null;

// Utility functions
function getSeverityClass(severity) {
  switch (severity) {
    case 1:
      return 'severity-low';
    case 2:
      return 'severity-medium';
    case 3:
      return 'severity-high';
    default:
      return 'bg-gray-500';
  }
}

function getSeverityText(severity) {
  switch (severity) {
    case 1:
      return 'Baixa-1';
    case 2:
      return 'Média-2';
    case 3:
      return 'Alta-3';
    default:
      return 'N/A';
  }
}

// Matrix Rain Effect
function initMatrixRain() {
  const canvas = document.getElementById('matrixCanvas');
  const ctx = canvas.getContext('2d');
  
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;
  
  const matrix = "QWERTYUIOPASDFGHJKLZXCVBNM<>!@#$%^&*()1234567890";
  const matrixArray = matrix.split("");
  const fontSize = 12;
  const columns = canvas.width / fontSize;
  const drops = [];
  
  for (let x = 0; x < columns; x++) {
    drops[x] = 50;
  }
  
  function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0F0";
    ctx.font = fontSize + "px Times New Roman";
    
    for (let i = 0; i < drops.length; i++) {
      const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  
  setInterval(draw, 50);
  
  // Handle window resize
  window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const newColumns = canvas.width / fontSize;
    drops.length = 0;
    for (let x = 0; x < newColumns; x++) {
      drops[x] = 50;
    }
  });
}

// Create heuristic modules
function createHeuristicModules() {
  const grid = document.getElementById('heuristicsGrid');
  
  heuristicsData.forEach(heuristic => {
    const module = document.createElement('div');
    module.className = `heuristic-module bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-white/15 transition-all duration-300`;
    module.dataset.id = heuristic.id;
    
    module.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <span class="${getSeverityClass(heuristic.severity)} px-3 py-1 rounded-full text-white font-bold text-sm">
          ${getSeverityText(heuristic.severity)}
        </span>
        <span class="text-sm text-white/70">#${heuristic.id}</span>
      </div>
      <h3 class="text-white font-semibold text-sm leading-tight">
        ${heuristic.name}
      </h3>
    `;
    
    module.addEventListener('click', () => openModal(heuristic));
    grid.appendChild(module);
  });
}

// Modal functions
function openModal(heuristic) {
  selectedHeuristic = heuristic;
  
  // Update modal content
  document.getElementById('modalTitle').textContent = heuristic.name;
  document.getElementById('modalHeuristicNumber').textContent = `Heurística #${heuristic.id}`;
  document.getElementById('modalDescription').textContent = heuristic.description;
  document.getElementById('modalRecommendation').textContent = heuristic.recommendation;
  document.getElementById('modalObservations').textContent = heuristic.observations;
  
  // Update severity badge
  const severityBadge = document.getElementById('modalSeverityBadge');
  severityBadge.className = `px-3 py-1 rounded-full text-white font-bold text-sm ${getSeverityClass(heuristic.severity)}`;
  severityBadge.textContent = `Gravidade: ${getSeverityText(heuristic.severity)}`;
  
  // Show modal with animation
  const modal = document.getElementById('heuristicModal');
  modal.classList.remove('hidden');
  modal.classList.add('modal-enter');
  
  // Update selected state
  updateSelectedModule(heuristic.id);
  
  // Prevent body scroll
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('heuristicModal');
  modal.classList.add('modal-exit');
  
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('modal-enter', 'modal-exit');
    document.body.style.overflow = 'auto';
  }, 300);
  
  // Clear selected state
  updateSelectedModule(null);
  selectedHeuristic = null;
}

function updateSelectedModule(selectedId) {
  const modules = document.querySelectorAll('.heuristic-module');
  modules.forEach(module => {
    if (parseInt(module.dataset.id) === selectedId) {
      module.classList.add('selected');
    } else {
      module.classList.remove('selected');
    }
  });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  // Initialize matrix rain
  initMatrixRain();
  
  // Create heuristic modules
  createHeuristicModules();
  
  // Modal event listeners
  document.getElementById('closeModal').addEventListener('click', closeModal);
  
  // Close modal when clicking outside
  document.getElementById('heuristicModal').addEventListener('click', function(e) {
    if (e.target === this) {
      closeModal();
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && selectedHeuristic) {
      closeModal();
    }
  });
});

// Handle page visibility change to optimize matrix animation
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    // Pause matrix animation when tab is not visible
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  } else {
    // Resume matrix animation when tab becomes visible
    initMatrixRain();
  }
});