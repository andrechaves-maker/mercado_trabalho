// Diagnóstico interativo
  function selectDiagnostic(el, type) {
    const allCards = document.querySelectorAll('.diagnostic-card');
    allCards.forEach(c => {
      c.classList.remove('ring-2', 'ring-primary-container', 'bg-[#162032]', 'border-primary');
      c.classList.add('bg-[#131d33]', 'border-[#283548]');
      const icon = c.querySelector('.check-icon');
      if (icon) {
        icon.textContent = 'radio_button_unchecked';
        icon.classList.remove('text-primary-container');
        icon.classList.add('text-[#475569]');
      }
    });

    el.classList.remove('bg-[#131d33]', 'border-[#283548]');
    el.classList.add('ring-2', 'ring-primary-container', 'bg-[#162032]', 'border-primary');
    const checked = el.querySelector('.check-icon');
    if (checked) {
      checked.textContent = 'check_circle';
      checked.classList.add('text-primary-container');
      checked.classList.remove('text-[#475569]');
    }

    const feedback = document.getElementById('diagnostic-feedback');
    const feedbackText = document.getElementById('diagnostic-text');
    feedback.classList.remove('hidden');
    feedback.classList.add('flex');

    if (type === 'rapido') {
      feedbackText.innerHTML = 'Foque no <strong class="text-white">Passo 01 e 02</strong> da Trilha de Carreira abaixo. O segredo é disparar o currículo otimizado para o formato Jovem Aprendiz ainda hoje!';
    } else if (type === 'orientacao') {
      feedbackText.innerHTML = 'Explore nossos <strong class="text-white">Cursos Livres de Entrada</strong> na seção inferior para experimentar áreas como Tecnologia e Comunicação sem gastar nada.';
    } else {
      feedbackText.innerHTML = 'Vá direto para a nossa <strong class="text-white">Calculadora do Salário</strong> e adote a <strong class="text-white">Regra 50/30/20</strong> para ver seu dinheiro render até o dia 30.';
    }
  }

  // Calculadora Dinâmica de Salário
  const fmtMoney = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function updateSalarySplit(val) {
    const gross = parseFloat(val) || 0;
    const inss = Math.round(gross * 0.075 * 100) / 100;
    const vt = Math.min(Math.round(gross * 0.06 * 100) / 100, 150);
    const net = Math.max(gross - inss - vt, 0);

    const fixed = Math.round(net * 0.50);
    const lifestyle = Math.round(net * 0.30);
    const future = Math.round(net * 0.20);

    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

    setText('amount-inss', '- ' + fmtMoney(inss));
    setText('amount-vt', '- ' + fmtMoney(vt));
    setText('amount-net', fmtMoney(net));
    setText('base-net-label', fmtMoney(net));
    setText('amount-fixed', 'R$ ' + fixed.toLocaleString('pt-BR'));
    setText('amount-lifestyle', 'R$ ' + lifestyle.toLocaleString('pt-BR'));
    setText('amount-future', 'R$ ' + future.toLocaleString('pt-BR'));
  }

  function setPresetSalary(amount) {
    const input = document.getElementById('salary-input');
    input.value = amount;
    updateSalarySplit(amount);
  }

  // Inicializa com o valor padrão do input
  document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('salary-input');
    if (input) updateSalarySplit(input.value);
  });

  // Filtros de Vagas e Oportunidades
  function filterCards(category, btn) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(b => {
      b.classList.remove('bg-primary-container', 'text-white', 'font-bold');
      b.classList.add('bg-[#131d33]', 'border', 'border-[#283548]', 'text-[#cbd5e1]');
    });

    btn.classList.add('bg-primary-container', 'text-white', 'font-bold');
    btn.classList.remove('bg-[#131d33]', 'border', 'border-[#283548]', 'text-[#cbd5e1]');

    const cards = document.querySelectorAll('.opp-card');
    cards.forEach(card => {
      if (category === 'todos' || card.getAttribute('data-category') === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }
