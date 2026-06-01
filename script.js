// ==========================
// INICIALIZAÇÃO
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    iniciarOverlay();
    iniciarBarraProgresso();
    iniciarNotificacoes();
    iniciarRoda();
    iniciarModal();
    iniciarAnimacoesScroll();
    iniciarBotaoHero();
    iniciarContador();
    iniciarTerminal();

});

// ==========================
// OVERLAY
// ==========================

function iniciarOverlay() {

    const overlay = document.getElementById("intro-overlay");
    const startBtn = document.getElementById("startBtn");

    if (!overlay || !startBtn) return;

    startBtn.addEventListener("click", () => {

        overlay.style.transition = "0.5s";
        overlay.style.opacity = "0";

        setTimeout(() => {
            overlay.style.display = "none";
        }, 500);

    });

}

// ==========================
// BARRA DE PROGRESSO
// ==========================

function iniciarBarraProgresso() {

    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    if (!progressBar || !progressText) return;

    let valor = 0;

    const intervalo = setInterval(() => {

        valor++;

        progressBar.style.width = valor + "%";

        progressText.textContent =
            `Participação simulada: ${valor}%`;

        if (valor >= 94) {
            clearInterval(intervalo);
        }

    }, 80);

}

// ==========================
// NOTIFICAÇÕES
// ==========================

function iniciarNotificacoes() {

    const area = document.getElementById("notificationArea");

    if (!area) return;

    const mensagens = [

        "Exemplo educativo de engenharia social.",
        "Mensagem simulada de urgência detectada.",
        "Oferta exagerada identificada.",
        "Alerta falso de vírus encontrado.",
        "Tentativa de manipulação psicológica simulada.",
        "Página educativa carregada.",
        "Exemplo de golpe analisado.",
        "Notificação fictícia exibida."

    ];

    function criarNotificacao() {

        const div = document.createElement("div");

        div.className = "notification";

        const indice =
            Math.floor(Math.random() * mensagens.length);

        div.textContent = mensagens[indice];

        area.prepend(div);

        while (area.children.length > 6) {
            area.removeChild(area.lastElementChild);
        }

    }

    criarNotificacao();

    setInterval(criarNotificacao, 3000);

}

// ==========================
// RODA EDUCATIVA
// ==========================

function iniciarRoda() {

    const wheel =
        document.getElementById("wheel");

    const button =
        document.getElementById("spinButton");

    const result =
        document.getElementById("wheelResult");

    if (!wheel || !button || !result) return;

    let girando = false;

    button.addEventListener("click", () => {

        if (girando) return;

        girando = true;

        result.innerHTML = "";

        const graus =
            3600 + Math.floor(Math.random() * 720);

        wheel.style.transform =
            `rotate(${graus}deg)`;

        setTimeout(() => {

            result.innerHTML = `
                <strong>Resultado da demonstração:</strong>
                <br><br>
                Muitas páginas fraudulentas exibem
                resultados favoráveis para incentivar
                cliques impulsivos.
            `;

            const modal =
                document.getElementById("virusModal");

            if (modal) {

                setTimeout(() => {
                    modal.style.display = "flex";
                }, 1200);

            }

            girando = false;

        }, 5000);

    });

}

// ==========================
// MODAL
// ==========================

function iniciarModal() {

    const modal =
        document.getElementById("virusModal");

    const close =
        document.getElementById("closeModal");

    if (!modal || !close) return;

    close.addEventListener("click", () => {

        modal.style.display = "none";

    });

    window.addEventListener("click", (e) => {

        if (e.target === modal) {

            modal.style.display = "none";

        }

    });

}

// ==========================
// ANIMAÇÃO DE SCROLL
// ==========================

function iniciarAnimacoesScroll() {

    if (!("IntersectionObserver" in window)) return;

    const observer =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0px)";

                }

            });

        }, {
            threshold: 0.15
        });

    const elementos =
        document.querySelectorAll(
            "section, .card"
        );

    elementos.forEach(el => {

        el.style.opacity = "0";
        el.style.transform =
            "translateY(40px)";
        el.style.transition =
            "all .8s ease";

        observer.observe(el);

    });

}

// ==========================
// BOTÃO HERO
// ==========================

function iniciarBotaoHero() {

    const botao =
        document.querySelector(".primary-btn");

    const destino =
        document.querySelector(".wheel-section");

    if (!botao || !destino) return;

    botao.addEventListener("click", () => {

        destino.scrollIntoView({
            behavior: "smooth"
        });

    });

}

// ==========================
// CONTADOR EDUCATIVO
// ==========================

function iniciarContador() {

    const box =
        document.createElement("div");

    box.id = "contadorEducativo";

    box.style.position = "fixed";
    box.style.bottom = "20px";
    box.style.right = "20px";
    box.style.background = "#111827";
    box.style.color = "#ffffff";
    box.style.padding = "12px 16px";
    box.style.borderRadius = "12px";
    box.style.fontSize = "14px";
    box.style.boxShadow =
        "0 0 15px rgba(0,0,0,.3)";
    box.style.zIndex = "9999";

    document.body.appendChild(box);

    let visitantes = 150;

    box.textContent =
        `👥 Visitantes da demonstração: ${visitantes}`;

    setInterval(() => {

        visitantes +=
            Math.floor(Math.random() * 4);

        box.textContent =
            `👥 Visitantes da demonstração: ${visitantes}`;

    }, 3000);

}
function iniciarTerminal(){

    const terminal =
    document.getElementById("terminal");

    const typing =
    document.getElementById("typing");

    terminal.style.display = "block";

    const texto = `

> Conectando ao sistema...

> Verificando arquivos...

> Analisando processos...

> Acesso autorizado.

> Carregando módulos...

> Escaneando dispositivo...

> Nenhuma ameaça real encontrada.

> Esta é apenas uma demonstração educativa.

`;

    let i = 0;

    function digitar(){

        if(i < texto.length){

            typing.textContent += texto.charAt(i);

            i++;

            setTimeout(
                digitar,
                40 + Math.random() * 30
            );

        }

    }

    digitar();

}
function iniciarTerminal() {

    const terminal =
    document.getElementById("terminal");

    if (!terminal) {
        console.log("Terminal não encontrado");
        return;
    }

    terminal.style.display = "block";

    const texto =
`> Conectando...

> Verificando sistema...

> Carregando módulos...

> Demonstração educativa carregada.
`;

    let i = 0;

    function digitar() {

        if (i < texto.length) {

            terminal.textContent += texto[i];

            i++;

            setTimeout(digitar, 50);

        }

    }

    digitar();

}