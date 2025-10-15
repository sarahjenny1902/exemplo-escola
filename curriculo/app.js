const personagens = [
    { nome: "Kokoro", imagem: "assets/img/kokoro.png" },
    { nome: "Ayano Aishi", imagem: "assets/img/Yandere_dere_chan.png" }
];
let personagemAtualIndex = 0;
let energia = 80;
let nivel = 10;

const nomePersonagem = document.querySelector('#nome-personagem');
const imagemPersonagem = document.querySelector('#imagem-personagem');
const corpo = document.querySelector('body');
const botaoMudarPersonagem = document.querySelector('#mudar-personagem');
const botaoMudarTema = document.querySelector('#mudar-tema');
const botoesAcao = document.querySelectorAll('.acao');
const feedbackAcao = document.querySelector('#feedback-acao');
const barraEnergia = document.querySelector('#barra-energia');
const barraNivel = document.querySelector('#barra-nivel');

function atualizarStatus() {
    barraEnergia.textContent = `(${energia}%)`;
    barraNivel.textContent = `(${nivel}%)`;
}

nomePersonagem.textContent = personagens[personagemAtualIndex].nome;
imagemPersonagem.setAttribute('src', personagens[personagemAtualIndex].imagem);
atualizarStatus();

if (botaoMudarPersonagem) {
    botaoMudarPersonagem.addEventListener('click', () => {
        personagemAtualIndex = (personagemAtualIndex + 1) % personagens.length;
        const novoPersonagem = personagens[personagemAtualIndex];

        imagemPersonagem.setAttribute('src', novoPersonagem.imagem);
        nomePersonagem.textContent = novoPersonagem.nome;
    });
}

if (botaoMudarTema && corpo) {
    botaoMudarTema.addEventListener('click', () => {
        corpo.classList.toggle('escuro');
    });
}

botoesAcao.forEach(botao => {
    botao.addEventListener('click', () => {
        const tipoAcao = botao.getAttribute('data-tipo');

        if (tipoAcao === 'treinar') {
            if (energia >= 10) { 
                nivel += 5;
                energia -= 10;
                
                if (energia < 0) energia = 0;
                
                feedbackAcao.textContent = `Você treinou! Nível: ${nivel}%`;
            } else {
                feedbackAcao.textContent = 'Energia muito baixa (mínimo de 10% para treinar).';
            }
        } else if (tipoAcao === 'descansar') {
            if (energia < 100) {
                energia += 10;
                if (energia > 100) energia = 100;
                feedbackAcao.textContent = `Energia restaurada em 10%. (${energia}%)`;
            } else {
                feedbackAcao.textContent = 'Energia já está no máximo (100%).';
            }
        }
        
        atualizarStatus();
    });
});

if (imagemPersonagem) {
    imagemPersonagem.addEventListener('mouseover', () => {
        imagemPersonagem.classList.add('destaque');
    });

    imagemPersonagem.addEventListener('mouseout', () => {
        imagemPersonagem.classList.remove('destaque');
    });
}