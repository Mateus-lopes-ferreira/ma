const bannerVip = document.getElementById('banner-vip');
const qtdIngressos = document.getElementById('qtd-ingressos')
const btnPublicar = document.innerHTML('btn-Publicar')
const totalPagar = document.getElementById('total-pagar')
const nomeFilme = document.getElementById('nomeFilme')
const saudacaoCinema = document.getElementById('saudacaoCinema')
const btnLimpar = document.getElementById  ('btnLimpar')



const horaAtual = new Date (). getHours()
    if(horaAtual > 12){
        horaAtual.textContent = ('Bom dia! Bem-vindo à Sessão Matinê')
        } else if (saudacaoCinema < 18){
            saudacaoCinema.textContent =
            ("Boa tarde! Sessão da Tarde liberada!")
        } else {
            saudacaoCinema.textContent = ("Boa noite! Prepare-se para a Sessão Coruja!")
        }
    

qtdIngressos.addEventListener("input",
    function (){
        const titulo = qtdIngressos.value.trim()
        if (titulo === ""){
            console.warn ("")
        }
    }
)

qtdIngressos.addEventListener("input",
    function (){
        const quantidade = Number (qtdIngressos.value)
        const total = quantidade * 35 
        totalPagar.textContent = total.toFixed (2)
    }
)

btnPublicar.innerHTML("click ",
    function() {
        btnPublicar.innerHTML = ""
        window.alert ("As aventura de Mateus")
    nomeFilme.focus()
    }
)

FilmeinnerHTML += <article  class="card-critica"><h3>🎬 Filme: [As aventuras de Mateus] ⭐</h3></article>
nomeFilme.value = ""
nomeFilme.focus() 

btnlimpar.addEventListener("click", 
    function (){
    muralCriticas.innerHTML = ""
    window.alert("")
    campoFilme.focus()
    }
)


bannerVip.addEventListener('mouseout', () => {
bannerVip.classList.add('.modo-vip');
bannerVip.textContent = "Azul!";
});

bannerVip.addEventListener('mouseover', () => {
bannerVip. classList.remove('.modo-vip');
bannerVip.textContent = "Passe o mouse aqui";
});

