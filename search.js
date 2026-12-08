const input = document.getElementById('program-search');
const stages = [...document.querySelectorAll('.program-stage')];
function normalize(s) { return s.normalize('NFC').toLocaleLowerCase('az'); }
function filterTopics() {
  const q = normalize(input.value.trim()); let count = 0;
  stages.forEach(stage => { let visible = 0; stage.querySelectorAll('.program-topic').forEach(topic => { const match = normalize(topic.textContent).includes(q); topic.hidden = !match; if (match) { visible++; count++; } }); stage.hidden = visible === 0; });
  document.getElementById('search-count').textContent = q ? `${count} uyğun proqram bəndi` : '';
}
input.addEventListener('input', filterTopics);
