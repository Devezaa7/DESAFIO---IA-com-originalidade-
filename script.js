var frases = [
  'Cada dia de estudo é um passo a mais rumo ao seu objetivo.',
  'O conhecimento é a única coisa que ninguém pode te tirar.',
  'Consistência é mais importante do que perfeição.',
  'Pequenos progressos todos os dias levam a grandes resultados.',
  'Não existe atalho para o aprendizado de verdade.',
  'Estudar hoje é investir no seu amanhã.',
  'A dificuldade de hoje é a habilidade de amanhã.'
];

var fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
document.getElementById('frase').textContent = '"' + fraseAleatoria + '"';

var form = document.getElementById('meu-form');
var inputTopico = document.getElementById('topico');
var inputDescricao = document.getElementById('descricao');
var container = document.getElementById('cards-container');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  var topico = inputTopico.value;
  var descricao = inputDescricao.value;

  if (topico === '' || descricao === '') {
    alert('preencha os dois campos!');
    return;
  }

  var card = document.createElement('div');
  card.classList.add('card');

  card.innerHTML =
    '<h2>' + topico + '</h2>' +
    '<p>' + descricao + '</p>' +
    '<button>remover</button>';

  var btnRemover = card.querySelector('button');
  btnRemover.addEventListener('click', function() {
    card.remove();
  });

  container.appendChild(card);

  inputTopico.value = '';
  inputDescricao.value = '';
});