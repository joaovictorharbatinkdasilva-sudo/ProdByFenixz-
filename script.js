// Função para dar Play/Pause nas músicas do portfólio
function togglePlay(audioId, btn) {
    const audio = document.getElementById(audioId);
    const allAudios = document.querySelectorAll('audio');
    const allButtons = document.querySelectorAll('.play-btn');

    // Se a música clicada já estiver tocando, ela pausa
    if (!audio.paused) {
        audio.pause();
        btn.innerHTML = '<i class="fa-solid fa-play"></i>';
    } else {
        // Pausa todas as outras músicas que possam estar tocando
        allAudios.forEach((track) => track.pause());
        allButtons.forEach((b) => b.innerHTML = '<i class="fa-solid fa-play"></i>');

        // Dá play na música selecionada
        audio.play();
        btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }

    // Reseta o ícone quando a música acabar sozinha
    audio.onended = function() {
        btn.innerHTML = '<i class="fa-solid fa-play"></i>';
    };
}