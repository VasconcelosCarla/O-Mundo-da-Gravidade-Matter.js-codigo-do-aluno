// Pegando as ferramentas principais do Matter.js
var Engine = Matter.Engine;
var Render = Matter.Render;
var Runner = Matter.Runner;
var Bodies = Matter.Bodies;
var Composite = Matter.Composite;

// 1. Criando o cérebro do mundo
var engine = Engine.create();

// 2. Pegando o mundo onde os objetos vão existir
var world = engine.world;

// 3. Criando a tela onde vamos enxergar o mundo
var render = Render.create({
  element: document.body,
  engine: engine,
  options: {
    width: 800,
    height: 500,
    wireframes: false,
    background: "#f0f0f0"
  }
});

// 4. Criando o chão fixo
var chao = Bodies.rectangle(400, 480, 800, 40, {
  isStatic: true,
  render: {
    fillStyle: "purple"
  }
});

// 5. Criando uma caixa que cai
var caixa = Bodies.rectangle(400, 100, 80, 80, {
  restitution: 0.2,
  render: {
    fillStyle: "orange"
  }
});

// 6. Criando uma bola que quica
var bola = Bodies.circle(300, 50, 40, {
  restitution: 0.9,
  render: {
    fillStyle: "blue"
  }
});

// 7. Criando mais objetos para testar
var caixaVerde = Bodies.rectangle(200, 80, 60, 60, {
  restitution: 0.4,
  render: {
    fillStyle: "green"
  }
});

var bolaVermelha = Bodies.circle(550, 60, 30, {
  restitution: 1,
  render: {
    fillStyle: "red"
  }
});

// 8. Colocando todos os objetos dentro do mundo
Composite.add(world, [
  chao,
  caixa,
  bola,
  caixaVerde,
  bolaVermelha
]);

// 9. Rodando a tela
Render.run(render);

// 10. Rodando o motor da física
var runner = Runner.create();
Runner.run(runner, engine);