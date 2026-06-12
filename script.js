/* =============================================
   AGRO FORTE – FUTURO SUSTENTÁVEL
   script.js
   ============================================= */

/* ---- MENU MOBILE ---- */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

/* ---- ANIMAÇÃO DAS BARRAS DO INFOGRÁFICO ---- */
function animarBarras() {
  const barras = document.querySelectorAll('.infog-bar');
  barras.forEach(function(barra) {
    const larguraFinal = barra.style.width;
    barra.style.width = '0%';
    setTimeout(function() {
      barra.style.width = larguraFinal;
    }, 200);
  });
}

// Observer para animar ao entrar na tela
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      animarBarras();
      observer.disconnect();
    }
  });
}, { threshold: 0.2 });

const infografico = document.querySelector('.infografico');
if (infografico) observer.observe(infografico);

/* ---- DADOS POR CULTURA ---- */
const DADOS_CULTURA = {
  soja:       { producao_ha: 3000,  preco: 1.90 },
  milho:      { producao_ha: 6000,  preco: 0.85 },
  trigo:      { producao_ha: 2800,  preco: 1.30 },
  feijao:     { producao_ha: 1200,  preco: 4.50 },
  hortalicas: { producao_ha: 15000, preco: 2.20 },
  cafe:       { producao_ha: 2000,  preco: 8.00 }
};

/* ---- CALCULADORA ---- */
function calcular() {
  // Captura dos valores
  const cultura    = document.getElementById('cultura').value;
  const area       = parseFloat(document.getElementById('area').value) || 0;
  const sistema    = document.getElementById('sistema').value;
  const sementes   = parseFloat(document.getElementById('sementes').value) || 0;
  const fertiliz   = parseFloat(document.getElementById('fertilizante').value) || 0;
  const defensivos = parseFloat(document.getElementById('defensivos').value) || 0;
  const maoDeObra  = parseFloat(document.getElementById('maoDeObra').value) || 0;
  const energia    = parseFloat(document.getElementById('energia').value) || 0;
  const transporte = parseFloat(document.getElementById('transporte').value) || 0;
  const producao   = parseFloat(document.getElementById('producao').value) || 0;
  const preco      = parseFloat(document.getElementById('preco').value) || 0;
  const agua       = parseFloat(document.getElementById('agua').value) || 0;

  // Checkboxes de sustentabilidade
  const rotacao    = document.getElementById('rotacao').checked;
  const aduboOrg   = document.getElementById('aduboOrg').checked;
  const energiaRen = document.getElementById('energiaRen').checked;
  const compost    = document.getElementById('compostagem').checked;
  const areaPres   = document.getElementById('areaPreserv').checked;

  if (area <= 0) {
    alert('Por favor, informe a área total (em hectares).');
    return;
  }

  // Cálculos financeiros
  const custoInsumos = sementes + fertiliz + defensivos;
  const custoOpera   = maoDeObra + energia + transporte;
  const custoTotal   = custoInsumos + custoOpera;

  // Estimativa de produção se não preenchida
  const dados = DADOS_CULTURA[cultura];
  const producaoFinal = producao > 0 ? producao : dados.producao_ha * area;
  const precoFinal    = preco > 0 ? preco : dados.preco;

  const receitaBruta = producaoFinal * precoFinal;
  const lucroLiquido = receitaBruta - custoTotal;

  // Custo por hectare
  const custoHa  = area > 0 ? custoTotal / area : 0;
  const lucroHa  = area > 0 ? lucroLiquido / area : 0;

  // Margem
  const margem = receitaBruta > 0 ? (lucroLiquido / receitaBruta * 100) : 0;

  // Índice de Sustentabilidade (0 a 100)
  let pontos = 0;
  if (rotacao)            pontos += 20;
  if (aduboOrg)           pontos += 20;
  if (energiaRen)         pontos += 20;
  if (compost)            pontos += 20;
  if (areaPres)           pontos += 20;

  // Bônus por sistema sustentável
  if (sistema === 'sustentavel') pontos = Math.min(100, pontos + 10);

  // Penalidade por alto consumo de água
  if (agua > 1500) pontos = Math.max(0, pontos - 10);

  let nivelSustent = '';
  let corSustent   = '';
  let corBarra     = '';

  if (pontos >= 70) {
    nivelSustent = '🌿 Sustentabilidade Alta';
    corSustent   = 'nivel-alto';
    corBarra     = '#2e7d32';
  } else if (pontos >= 40) {
    nivelSustent = '🌾 Sustentabilidade Média';
    corSustent   = 'nivel-medio';
    corBarra     = '#e65100';
  } else {
    nivelSustent = '⚠️ Sustentabilidade Baixa';
    corSustent   = 'nivel-baixo';
    corBarra     = '#c62828';
  }

  // Gráfico de barras: escala visual proporcional
  const maxVal  = Math.max(receitaBruta, custoTotal, Math.abs(lucroLiquido), 1);
  const maxPx   = 120; // px máximo da barra
  const hReceita = Math.round((receitaBruta / maxVal) * maxPx);
  const hCusto   = Math.round((custoTotal   / maxVal) * maxPx);
  const hLucro   = Math.round((Math.abs(lucroLiquido) / maxVal) * maxPx);
  const lucroClass = lucroLiquido >= 0 ? 'lucro' : 'custo';

  // Formata valores em R$
  function fmt(n) {
    return 'R$ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function fmtKg(n) {
    return n.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' kg';
  }

  // Renderização dos resultados
  const resultados = document.getElementById('resultados');
  resultados.innerHTML = `
    <div class="results-box">
      <h3>📊 Resultados — ${cultura.charAt(0).toUpperCase() + cultura.slice(1)}</h3>

      <div class="result-row">
        <span class="result-label">Área total</span>
        <span class="result-value neutro">${area.toFixed(1)} ha</span>
      </div>
      <div class="result-row">
        <span class="result-label">Produção estimada</span>
        <span class="result-value info">${fmtKg(producaoFinal)}</span>
      </div>
      <div class="result-row">
        <span class="result-label">Custo de Insumos</span>
        <span class="result-value negativo">${fmt(custoInsumos)}</span>
      </div>
      <div class="result-row">
        <span class="result-label">Custo Operacional</span>
        <span class="result-value negativo">${fmt(custoOpera)}</span>
      </div>
      <div class="result-row">
        <span class="result-label">Custo Total</span>
        <span class="result-value negativo">${fmt(custoTotal)}</span>
      </div>
      <div class="result-row">
        <span class="result-label">Custo por hectare</span>
        <span class="result-value negativo">${fmt(custoHa)}/ha</span>
      </div>
      <div class="result-row">
        <span class="result-label">Receita Bruta</span>
        <span class="result-value positivo">${fmt(receitaBruta)}</span>
      </div>
      <div class="result-row">
        <span class="result-label">Margem de lucro</span>
        <span class="result-value ${margem >= 0 ? 'positivo' : 'negativo'}">${margem.toFixed(1)}%</span>
      </div>

      <div class="result-highlight">
        <span class="big">${fmt(lucroLiquido)}</span>
        <span class="label">Lucro Líquido Estimado</span>
      </div>
      <div class="result-highlight" style="background: #e3f2fd; margin-top: 8px;">
        <span class="big" style="color: #1565c0; font-size: 1.4rem;">${fmt(lucroHa)}/ha</span>
        <span class="label" style="color: #1565c0;">Lucro por Hectare</span>
      </div>

      <!-- Sustentabilidade -->
      <div class="sustent-bar-wrap">
        <p>Índice de Sustentabilidade</p>
        <div class="sustent-bar">
          <div class="sustent-fill" style="width: ${pontos}%; background: ${corBarra};">
            ${pontos > 15 ? pontos + '%' : ''}
          </div>
        </div>
        <div class="sustent-nivel ${corSustent}">${nivelSustent} (${pontos}/100)</div>
      </div>

      <!-- Gráfico de barras -->
      <div class="graficos-wrap">
        <p style="font-size:0.85rem; color: #757575; margin-bottom: 8px;">Comparativo Financeiro</p>
        <div class="grafico-barras">
          <div class="bar-item">
            <div class="bar-fill receita" style="height: ${hReceita}px;"></div>
            <div class="bar-label">Receita</div>
          </div>
          <div class="bar-item">
            <div class="bar-fill custo" style="height: ${hCusto}px;"></div>
            <div class="bar-label">Custos</div>
          </div>
          <div class="bar-item">
            <div class="bar-fill ${lucroClass}" style="height: ${hLucro}px;"></div>
            <div class="bar-label">Lucro</div>
          </div>
        </div>
        <div class="grafico-legenda">
          <div class="legenda-item">
            <div class="legenda-cor" style="background: #66bb6a;"></div> Receita
          </div>
          <div class="legenda-item">
            <div class="legenda-cor" style="background: #ef5350;"></div> Custos
          </div>
          <div class="legenda-item">
            <div class="legenda-cor" style="background: #42a5f5;"></div> Lucro
          </div>
        </div>
      </div>

      ${custoTotal === 0 && producao === 0 ? '<p style="font-size:0.8rem;color:#757575;margin-top:12px;">⚠️ Preencha os custos para resultados mais precisos. Valores de produção e preço foram estimados pela cultura.</p>' : ''}
    </div>
  `;
}

/* ---- FORMULÁRIO DE CONTATO ---- */
function enviarContato(event) {
  event.preventDefault();
  const nome     = document.getElementById('nomeContato').value.trim();
  const email    = document.getElementById('emailContato').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const feedback = document.getElementById('feedbackContato');

  if (!nome || !email || !mensagem) {
    feedback.style.color = '#c62828';
    feedback.textContent = '⚠️ Por favor, preencha todos os campos.';
    return;
  }

  // Simulação de envio
  feedback.style.color = '#2e7d32';
  feedback.textContent = '✅ Mensagem enviada com sucesso! Obrigado, ' + nome + '.';

  // Limpa o formulário após 2 segundos
  setTimeout(function() {
    document.getElementById('nomeContato').value = '';
    document.getElementById('emailContato').value = '';
    document.getElementById('mensagem').value = '';
    feedback.textContent = '';
  }, 3000);
}

/* ---- DESTAQUE DO LINK ATIVO NA NAVBAR ---- */
window.addEventListener('scroll', function() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');
  const scrollPos = window.scrollY + 100;

  sections.forEach(function(section) {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(function(link) {
        link.style.color = '';
        link.style.background = '';
        if (link.getAttribute('href') === '#' + id) {
          link.style.color = '#2e7d32';
          link.style.background = '#e8f5e9';
        }
      });
    }
  });
});
