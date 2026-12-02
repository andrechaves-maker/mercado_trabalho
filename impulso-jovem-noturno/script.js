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
  function updateSalarySplit(val) {
    const salary = parseFloat(val) || 0;
    const fixed = Math.round(salary * 0.50);
    const lifestyle = Math.round(salary * 0.30);
    const future = Math.round(salary * 0.20);

    document.getElementById('amount-fixed').textContent = 'R$ ' + fixed.toLocaleString('pt-BR');
    document.getElementById('amount-lifestyle').textContent = 'R$ ' + lifestyle.toLocaleString('pt-BR');
    document.getElementById('amount-future').textContent = 'R$ ' + future.toLocaleString('pt-BR');
  }

  function setPresetSalary(amount) {
    const input = document.getElementById('salary-input');
    input.value = amount;
    updateSalarySplit(amount);
  }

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
