(() => {
  const query = document.querySelector('#game-query');
  if (!query) return;

  const cards = [...document.querySelectorAll('[data-game]')];
  const count = document.querySelector('#game-count');
  const empty = document.querySelector('#game-empty');
  const normalize = (value) => value.normalize('NFD').replace(/\p{Mark}/gu, '').toLocaleLowerCase('pt-BR');
  const entries = cards.map((card) => [card, normalize(card.textContent)]);

  function filter() {
    const needle = normalize(query.value.trim());
    let matches = 0;
    for (const [card, name] of entries) {
      card.hidden = !name.includes(needle);
      if (!card.hidden) matches += 1;
    }
    empty.hidden = matches !== 0;
    count.textContent = matches === 1 ? '1 jogo encontrado' : matches + ' jogos encontrados';
  }

  query.addEventListener('input', filter);
  document.querySelector('#game-search').hidden = false;
  filter();
})();
