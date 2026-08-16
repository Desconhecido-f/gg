const cards = document.querySelectorAll('.card-dica');

cards.forEach(card => {
    const paragrafo = card.querySelector('.blocoParagrafo');

    card.addEventListener('mouseenter', () => {
        paragrafo.classList.add('ativo');
    });

    card.addEventListener('mouseleave', () => {
        paragrafo.classList.remove('ativo');
    });
});

const videos = document.querySelectorAll('.video-item');
let videoAtual = 0;
const tempoDeEspera = 8000; 
let temporizadorAutoplay = setInterval(avancarVideo, tempoDeEspera);

function atualizarExibicaoVideo(proximoIndex) {
    videos[videoAtual].classList.remove('ativo');
    const videoElementoAtual = videos[videoAtual].querySelector('video');
    if (videoElementoAtual) videoElementoAtual.pause();

    videoAtual = proximoIndex;

    videos[videoAtual].classList.add('ativo');
    const proximoVideoElemento = videos[videoAtual].querySelector('video');
    if (proximoVideoElemento) {
        proximoVideoElemento.currentTime = 0; 
        proximoVideoElemento.play();
    }
}

function avancarVideo() {
    let proximoIndex = (videoAtual + 1) % videos.length;
    atualizarExibicaoVideo(proximoIndex);
}

function mudarVideoManual(direcao) {
    clearInterval(temporizadorAutoplay);

    let proximoIndex = videoAtual + direcao;

    if (proximoIndex < 0) {
        proximoIndex = videos.length - 1;
    } 
    else if (proximoIndex >= videos.length) {
        proximoIndex = 0;
    }

    atualizarExibicaoVideo(proximoIndex);

    temporizadorAutoplay = setInterval(avancarVideo, tempoDeEspera);
}
