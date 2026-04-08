const btnCurtir = document.getElementById('btnCurtir');
const contadorElemento = document.getElementById('contador');
const campoTexto = document.getElementById('campoTexto');
const previewTexto = document.getElementById('previewTexto');
const caixaCor = document.getElementById('caixaCor');
const btnReset = document.getElementById('btnReset');

let curtidas = 0;

btnCurtir.addEventListener('click', () => {
 curtidas++;
 contadorElemento.textContent = curtidas;
});

campoTexto.addEventListener('input', (event) => {
 const valor = event.target.value;
 previewTexto.textContent = valor || "Aguardando digitação...";
});

caixaCor.addEventListener('mouseenter', () => {
 caixaCor.classList.add('active');
 caixaCor.textContent = "Azul!";
});

caixaCor.addEventListener('mouseleave', () => {
 caixaCor.classList.remove('active');
 caixaCor.textContent = "Passe o mouse aqui";
});
