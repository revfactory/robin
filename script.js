/* ============================================
   VALUE/5 — Interactive Equity Report
   ============================================ */

/* ====== 1. Animated Particle Background ====== */
class ParticleNetwork {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 180 };
    this.colors = ['#6ad7ff', '#c9a8ff', '#ffd56a', '#7afcb1'];
    this.resize();
    this.init();
    this.animate();
    this.bindEvents();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.particleCount = Math.floor((this.canvas.width * this.canvas.height) / 14000);
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.6 + 0.4,
        color: this.colors[Math.floor(Math.random() * this.colors.length)]
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => { this.resize(); this.init(); });
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw particles
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges
      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

      // Mouse interaction
      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }
      }

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = p.color;
      this.ctx.fill();
    });

    this.ctx.shadowBlur = 0;

    // Draw connections
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const a = this.particles[i];
        const b = this.particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const opacity = 1 - dist / 130;
          this.ctx.strokeStyle = `rgba(106, 215, 255, ${opacity * 0.18})`;
          this.ctx.lineWidth = 0.6;
          this.ctx.beginPath();
          this.ctx.moveTo(a.x, a.y);
          this.ctx.lineTo(b.x, b.y);
          this.ctx.stroke();
        }
      }
    }

    requestAnimationFrame(() => this.animate());
  }
}

new ParticleNetwork(document.getElementById('bg-canvas'));

/* ====== 2. Cursor Glow ====== */
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

/* ====== 3. Number Counter Animation ====== */
function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0');
  const suffix = el.dataset.suffix || '';
  const duration = 1500;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = value.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ====== 4. Intersection Observer (Scroll Animations) ====== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      if (entry.target.classList.contains('stat-num')) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));

/* ====== 5. Render Summary Table ====== */
const tbody = document.getElementById('summaryTableBody');
STOCKS.forEach(s => {
  const riskClass = s.riskLevel === 1 ? 'low' : s.riskLevel === 2 ? 'mid' : 'high';
  const stars = Array.from({ length: 5 }, (_, i) =>
    `<span class="${i < s.rating ? 'on' : ''}">★</span>`
  ).join('');
  const row = document.createElement('div');
  row.className = 'table-row';
  row.dataset.code = s.code;
  row.innerHTML = `
    <div class="tr-rank">#${s.rank}</div>
    <div class="tr-name"><b>${s.name}</b><small>${s.code} · ${s.sector}</small></div>
    <div class="tr-num num">${s.price.toLocaleString()}</div>
    <div class="tr-num num">${s.target.toLocaleString()}</div>
    <div class="tr-num num upside positive">+${s.upside.toFixed(1)}%</div>
    <div class="tr-num num">${s.dividend.toFixed(1)}%</div>
    <div><span class="risk-badge ${riskClass}">${s.risk}</span></div>
    <div class="stars">${stars}</div>
  `;
  row.addEventListener('click', () => openModal(s.code));
  tbody.appendChild(row);
});

/* ====== 6. Render Stock Cards ====== */
const grid = document.getElementById('stocksGrid');
STOCKS.forEach((s, idx) => {
  const card = document.createElement('div');
  card.className = 'stock-card glass';
  card.style.setProperty('--accent-color', s.color);
  card.dataset.code = s.code;

  // Bars: 4 핵심 지표
  const maxUpside = 35;
  const maxDividend = 6;
  const bars = [
    { label: '상승여력', val: s.upside, max: maxUpside, suffix: '%' },
    { label: '배당', val: s.dividend, max: maxDividend, suffix: '%' },
    { label: 'ROE', val: s.roe, max: 20, suffix: '%' },
    { label: '매력도', val: s.rating * 20, max: 100, suffix: '/100' }
  ];

  card.innerHTML = `
    <div class="sc-head">
      <div>
        <div class="sc-rank">RANK ${String(s.rank).padStart(2, '0')}</div>
      </div>
      <div class="sc-icon" style="background: ${s.color}15; border-color: ${s.color}30">${s.icon}</div>
    </div>
    <div class="sc-name">${s.name}</div>
    <div class="sc-code">${s.code}</div>
    <span class="sc-sector">${s.sector}</span>
    <div class="sc-tagline">${s.oneLine}</div>
    <div class="sc-metrics">
      <div class="sc-metric">
        <div class="sc-metric-label">현재가</div>
        <div class="sc-metric-val">${s.price.toLocaleString()}</div>
      </div>
      <div class="sc-metric">
        <div class="sc-metric-label">적정주가</div>
        <div class="sc-metric-val">${s.target.toLocaleString()}</div>
      </div>
      <div class="sc-metric">
        <div class="sc-metric-label">상승여력</div>
        <div class="sc-metric-val upside">+${s.upside.toFixed(1)}%</div>
      </div>
      <div class="sc-metric">
        <div class="sc-metric-label">시가총액</div>
        <div class="sc-metric-val" style="font-size:14px">${s.marketCap}</div>
      </div>
    </div>
    <div class="sc-bars">
      ${bars.map(b => `
        <div class="sc-bar">
          <span>${b.label}</span>
          <div class="bar-track">
            <div class="bar-fill" style="--target-width: ${(b.val/b.max*100).toFixed(0)}%; background: linear-gradient(90deg, ${s.color}, ${s.color}aa);"></div>
          </div>
          <span class="bar-val">${b.val.toFixed(1)}${b.suffix}</span>
        </div>
      `).join('')}
    </div>
    <div class="sc-cta">
      <span>상세 분석 보기</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </div>
  `;

  // Hover position tracking for radial gradient
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });

  card.addEventListener('click', () => openModal(s.code));

  grid.appendChild(card);
});

// Animate bars when card enters viewport
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(b => {
        const target = b.style.getPropertyValue('--target-width');
        b.style.width = target;
        b.style.transform = 'translateX(0)';
      });
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stock-card').forEach(c => cardObserver.observe(c));

/* ====== 7. Upside Chart (Bar) ====== */
Chart.defaults.font.family = 'Inter, Pretendard, sans-serif';
Chart.defaults.color = '#98a0b0';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';

const upsideCtx = document.getElementById('upsideChart').getContext('2d');
const upsideGradient = upsideCtx.createLinearGradient(0, 0, 0, 360);
upsideGradient.addColorStop(0, 'rgba(106, 215, 255, 0.9)');
upsideGradient.addColorStop(1, 'rgba(201, 168, 255, 0.6)');

new Chart(upsideCtx, {
  type: 'bar',
  data: {
    labels: STOCKS.map(s => s.name),
    datasets: [{
      label: '상승여력 (%)',
      data: STOCKS.map(s => s.upside),
      backgroundColor: STOCKS.map(s => s.color + 'cc'),
      borderColor: STOCKS.map(s => s.color),
      borderWidth: 1.5,
      borderRadius: 8,
      borderSkipped: false
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(7, 8, 13, 0.95)',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        titleColor: '#e8ecf3',
        bodyColor: '#98a0b0',
        padding: 12,
        cornerRadius: 8,
        callbacks: { label: (c) => `상승여력: +${c.parsed.y.toFixed(1)}%` }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
      y: {
        beginAtZero: true,
        max: 35,
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { callback: v => v + '%' }
      }
    },
    animation: { duration: 1400, easing: 'easeOutCubic' }
  }
});

/* ====== 8. Compare Toggle + Radar Chart ====== */
const toggleList = document.getElementById('compareToggle');
const radarLabels = ['밸류에이션', '펀더멘털', '성장성', '주주환원', '안정성'];
const radarKeys = ['밸류', '펀더', '성장', '환원', '안정'];

let activeStocks = new Set(STOCKS.map(s => s.code));

STOCKS.forEach(s => {
  const item = document.createElement('div');
  item.className = 'toggle-item active';
  item.dataset.code = s.code;
  item.innerHTML = `
    <div class="toggle-dot" style="border-color: ${s.color}; background: ${s.color}30;"></div>
    <span class="toggle-name">${s.name}</span>
    <span class="toggle-code">${s.code}</span>
  `;
  item.addEventListener('click', () => {
    if (activeStocks.has(s.code)) {
      activeStocks.delete(s.code);
      item.classList.remove('active');
    } else {
      activeStocks.add(s.code);
      item.classList.add('active');
    }
    updateRadar();
  });
  toggleList.appendChild(item);
});

const radarCtx = document.getElementById('radarChart').getContext('2d');
let radarChart = new Chart(radarCtx, {
  type: 'radar',
  data: {
    labels: radarLabels,
    datasets: STOCKS.map(s => ({
      label: s.name,
      data: radarKeys.map(k => s.radar[k]),
      backgroundColor: s.color + '20',
      borderColor: s.color,
      borderWidth: 2,
      pointBackgroundColor: s.color,
      pointRadius: 3,
      pointHoverRadius: 5,
      tension: 0.1
    }))
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 16, font: { size: 11 }, boxWidth: 12, boxHeight: 12 }
      },
      tooltip: {
        backgroundColor: 'rgba(7, 8, 13, 0.95)',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 6
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 10,
        grid: { color: 'rgba(255,255,255,0.06)' },
        angleLines: { color: 'rgba(255,255,255,0.06)' },
        pointLabels: { color: '#e8ecf3', font: { size: 12, weight: '500' } },
        ticks: { display: false, stepSize: 2 }
      }
    },
    animation: { duration: 800 }
  }
});

function updateRadar() {
  radarChart.data.datasets = STOCKS
    .filter(s => activeStocks.has(s.code))
    .map(s => ({
      label: s.name,
      data: radarKeys.map(k => s.radar[k]),
      backgroundColor: s.color + '20',
      borderColor: s.color,
      borderWidth: 2,
      pointBackgroundColor: s.color,
      pointRadius: 3,
      pointHoverRadius: 5,
      tension: 0.1
    }));
  radarChart.update();
}

/* ====== 9. Metric Bars (PER, PBR, ROE 등) ====== */
const metricConfig = {
  per: { label: 'PER (배)', key: 'per', max: 15, unit: '배', color: '#6ad7ff', invert: true },
  pbr: { label: 'PBR (배)', key: 'pbr', max: 1.5, unit: '배', color: '#c9a8ff', invert: true },
  roe: { label: 'ROE (%)', key: 'roe', max: 20, unit: '%', color: '#7afcb1' },
  dividend: { label: '배당수익률 (%)', key: 'dividend', max: 6, unit: '%', color: '#ffd56a' },
  upside: { label: '상승여력 (%)', key: 'upside', max: 35, unit: '%', color: '#ff7e6a' }
};

const metricBars = document.getElementById('metricBars');

function renderMetric(metricKey) {
  const cfg = metricConfig[metricKey];
  metricBars.innerHTML = '';
  const sorted = [...STOCKS].sort((a, b) => {
    const av = a[cfg.key] ?? 0;
    const bv = b[cfg.key] ?? 0;
    return cfg.invert ? av - bv : bv - av;
  });
  sorted.forEach(s => {
    const val = s[cfg.key];
    if (val === null || val === undefined) {
      const row = document.createElement('div');
      row.className = 'metric-row';
      row.innerHTML = `
        <span class="name">${s.name}</span>
        <div class="track"><div class="fill" style="width: 0%; background: ${cfg.color}"></div></div>
        <span class="val" style="color: var(--text-3)">N/A</span>
      `;
      metricBars.appendChild(row);
      return;
    }
    const pct = Math.min(100, (val / cfg.max) * 100);
    const row = document.createElement('div');
    row.className = 'metric-row';
    row.innerHTML = `
      <span class="name">${s.name}</span>
      <div class="track"><div class="fill" style="width: 0%; background: linear-gradient(90deg, ${cfg.color}, ${cfg.color}aa)"></div></div>
      <span class="val">${val.toFixed(cfg.key === 'pbr' ? 2 : 1)}${cfg.unit}</span>
    `;
    metricBars.appendChild(row);
    requestAnimationFrame(() => {
      row.querySelector('.fill').style.width = pct + '%';
    });
  });
}

document.querySelectorAll('.metric-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.metric-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMetric(tab.dataset.metric);
  });
});

renderMetric('per');

/* ====== 10. Portfolio Pies ====== */
function renderPie(canvasId, portfolio) {
  const ctx = document.getElementById(canvasId).getContext('2d');
  const data = portfolio.map(p => p.weight);
  const labels = portfolio.map(p => STOCKS.find(s => s.code === p.code).name);
  const colors = portfolio.map(p => STOCKS.find(s => s.code === p.code).color);

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors.map(c => c + 'dd'),
        borderColor: '#0d1018',
        borderWidth: 3,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 10, font: { size: 11 }, boxWidth: 10, boxHeight: 10 }
        },
        tooltip: {
          backgroundColor: 'rgba(7, 8, 13, 0.95)',
          padding: 10,
          cornerRadius: 6,
          callbacks: { label: (c) => `${c.label}: ${c.parsed}%` }
        }
      },
      animation: { animateRotate: true, duration: 1200, easing: 'easeOutCubic' }
    }
  });
}

renderPie('pie-income', PORTFOLIOS.income);
renderPie('pie-balanced', PORTFOLIOS.balanced);
renderPie('pie-momentum', PORTFOLIOS.momentum);

document.querySelectorAll('.portfolio-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.portfolio-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});

/* ====== 11. Modal ====== */
const modal = document.getElementById('stockModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openModal(code) {
  const s = STOCKS.find(x => x.code === code);
  if (!s) return;

  modalBody.innerHTML = `
    <div class="mb-head">
      <div class="mb-icon">${s.icon}</div>
      <div class="mb-title">
        <h2>${s.name}</h2>
        <div class="mb-meta">
          <span>${s.code}</span>
          <span class="sep">·</span>
          <span>${s.sector}</span>
          <span class="sep">·</span>
          <span>RANK ${s.rank}</span>
        </div>
        <div class="mb-tagline">"${s.oneLine}"</div>
      </div>
      <div class="mb-price">
        <div class="mb-price-label">CURRENT / TARGET</div>
        <div class="mb-price-val">${s.price.toLocaleString()} → ${s.target.toLocaleString()}</div>
        <div class="mb-upside">+${s.upside.toFixed(1)}% UPSIDE</div>
      </div>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">OVERVIEW · 사업 개요</div>
      <p class="mb-overview">${s.overview}</p>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">INVESTMENT POINTS · 투자 포인트</div>
      <ul class="mb-points">
        ${s.points.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">VALUATION · 밸류에이션</div>
      <div class="mb-grid">
        <div class="mb-block">
          <h4><span class="icon-emoji">📐</span> 적용 모델 & 시나리오</h4>
          <table class="mb-val-table">
            <tr><td>적용 모델</td><td>${s.valuation.models.join(' + ')}</td></tr>
            <tr><td>비관 시나리오</td><td>${s.valuation.bear.toLocaleString()}원</td></tr>
            <tr><td>베이스 (적정)</td><td style="color: var(--green)">${s.valuation.base.toLocaleString()}원</td></tr>
            <tr><td>낙관 시나리오</td><td>${s.valuation.bull.toLocaleString()}원</td></tr>
            <tr><td>신뢰도</td><td>${s.valuation.confidence}</td></tr>
          </table>
        </div>
        <div class="mb-block">
          <h4><span class="icon-emoji">📊</span> 핵심 멀티플</h4>
          <table class="mb-val-table">
            ${s.per !== null ? `<tr><td>PER</td><td>${s.per.toFixed(1)}배</td></tr>` : ''}
            <tr><td>PBR</td><td>${s.pbr.toFixed(2)}배</td></tr>
            ${s.evEbitda !== null ? `<tr><td>EV/EBITDA</td><td>${s.evEbitda.toFixed(1)}배</td></tr>` : ''}
            <tr><td>ROE</td><td>${s.roe.toFixed(1)}%</td></tr>
            <tr><td>배당수익률</td><td>${s.dividend.toFixed(1)}%</td></tr>
            <tr><td>시가총액</td><td>${s.marketCap}</td></tr>
          </table>
          <p style="margin-top:12px; font-size:12px; color: var(--text-3); line-height:1.5">${s.valuation.note}</p>
        </div>
      </div>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">FUNDAMENTAL · 펀더멘털 (등급 ${s.fundamental.grade})</div>
      <div class="mb-grid">
        <div class="mb-block">
          <h4><span class="icon-emoji">✅</span> 강점</h4>
          <ul>${s.fundamental.strengths.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="mb-block">
          <h4><span class="icon-emoji">⚠️</span> 우려</h4>
          <ul>${s.fundamental.concerns.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">RISK · 리스크 (종합 ${s.risk}, 권고비중 ≤ ${s.weightLimit})</div>
      <div class="mb-risks">
        ${s.risks.map(r => `
          <div class="mb-risk-item">
            <span>${r.name}</span>
            <span class="mb-risk-cat">${r.category}</span>
            <span class="mb-risk-level lv-${r.level}">${r.level}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">CATALYSTS · 카탈리스트</div>
      <div class="mb-cat-grid">
        <div class="mb-cat-block">
          <div class="mb-cat-label">SHORT-TERM (≤ 6M)</div>
          <div class="mb-cat-val">${s.catalysts.short}</div>
        </div>
        <div class="mb-cat-block">
          <div class="mb-cat-label">MID-TERM (1~3Y)</div>
          <div class="mb-cat-val">${s.catalysts.mid}</div>
        </div>
      </div>
    </div>

    <div class="mb-section">
      <div class="mb-section-title">MONITORING · 모니터링 포인트</div>
      <p style="font-size:14px; color: var(--text-2); padding: 16px 20px; background: var(--surface); border-radius: 12px; border-left: 3px solid ${s.color};">${s.monitor}</p>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

/* ====== 12. Smooth Scroll for Nav ====== */
document.querySelectorAll('.nav-links a, .hero-cta a').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

/* ====== 13. Console Easter Egg ====== */
console.log('%c VALUE/5 ', 'background: linear-gradient(135deg, #6ad7ff, #c9a8ff); color: #07080d; font-size: 24px; font-weight: 900; padding: 8px 16px; border-radius: 8px;');
console.log('%c 2026 Korean Equity Value Report · Multi-Agent Analysis ', 'color: #98a0b0; font-size: 12px; padding: 4px 0;');
console.log('%c Powered by Claude Code Harness ', 'color: #6ad7ff; font-size: 11px; font-style: italic;');
