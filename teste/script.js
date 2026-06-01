let iniciado = false;

function iniciarCaos(){

    if(iniciado) return;

    iniciado = true;

    document.body.classList.add("glitch");

    criarPopups();

    beep();

    falarSistemaComprometido();

}

function criarPopups(){

    setInterval(()=>{

        const popup =
        document.createElement("div");

        popup.className = "popup";

        popup.style.left =
        Math.random() * (window.innerWidth - 260) + "px";

        popup.style.top =
        Math.random() * (window.innerHeight - 180) + "px";

        popup.innerHTML = `
            <h3>⚠ ALERTA ⚠</h3>
            <p>
                Ameaça detectada!
            </p>
        `;

        document
        .getElementById("popup-container")
        .appendChild(popup);

        if(document.querySelectorAll(".popup").length > 20){

            document
            .querySelector(".popup")
            .remove();

        }

    },500);

}
function falarSistemaComprometido() {

    const mensagem =
    new SpeechSynthesisUtterance(
        "Atenção. Sistema comprometido. Múltiplas ameaças detectadas."
    );

    mensagem.lang = "pt-BR";

    mensagem.rate = 0.9;

    mensagem.pitch = 0.8;

    speechSynthesis.speak(mensagem);

}
function beep(){

    const audioContext =
    new (window.AudioContext ||
         window.webkitAudioContext)();

    const oscillator =
    audioContext.createOscillator();

    const gain =
    audioContext.createGain();

    oscillator.type = "square";

    oscillator.frequency.value = 700;

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start();

    gain.gain.setValueAtTime(
        0.1,
        audioContext.currentTime
    );

    oscillator.stop(
        audioContext.currentTime + 0.15
    );

}