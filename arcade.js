/* ==========================================
   LISTA DOS JOGOS
   ========================================== */

const games = [

    {
        titulo: "antes do fim",
        autor: "Estudante / Grupo 1",
        imagem: "capas/jogo1.jpg",
        url: "jogos/jogo1/"
    },

    {
        titulo: "ultimos segundos",
        autor: "Estudante / Grupo 2",
        imagem: "capas/jogo2.jpg",
        url: "jogos/jogo2/"
    },

    {
        titulo: "congele o tempo",
        autor: "Estudante / Grupo 3",
        imagem: "capas/jogo3.jpg",
        url: "jogos/jogo3/"
    },

    {
        titulo: "ecos do tempo",
        autor: "Estudante / Grupo 4",
        imagem: "capas/jogo4.jpg",
        url: "jogos/jogo4/"
    },

    {
        titulo: "candy friendship",
        autor: "Estudante / Grupo 5",
        imagem: "capas/jogo5.jpg",
        url: "jogos/jogo5/"
    }

];


/* ==========================================
   CONFIGURAÇÃO DO GAMEPAD
   ========================================== */

/*
Alterar estes valores depois de testar
o controle usando jstest.
*/

const BOTAO_JOGAR = 0;

const BOTAO_START = 10;

const BOTAO_MENU = 11;


/*
Normalmente:

Axis 0
→ esquerda / direita

Axis 1
→ cima / baixo
*/

const AXIS_HORIZONTAL = 0;

const AXIS_VERTICAL = 1;


const LIMITE_AXIS = 0.6;


/* ==========================================
   ELEMENTOS
   ========================================== */

const lista =
    document.getElementById("lista-jogos");

const menu =
    document.getElementById("menu");

const telaJogo =
    document.getElementById("jogo");

const gameFrame =
    document.getElementById("game-frame");

const statusControle =
    document.getElementById("controle-status");


/* ==========================================
   ESTADO
   ========================================== */

let selecionado = 0;

let jogoAberto = false;

let controleAnterior = [];

let eixoTravado = false;


/* ==========================================
   CRIAR CARDS
   ========================================== */

function criarMenu() {

    lista.innerHTML = "";

    games.forEach(
        (game, index) => {

            const card =
                document.createElement("article");

            card.className = "card";

            card.innerHTML = `

                <img
                    src="${game.imagem}"
                    alt=""
                >

                <h2>
                    ${game.titulo}
                </h2>

                <p>
                    ${game.autor}
                </p>

            `;

            lista.appendChild(card);

        }
    );

    atualizarSelecao();

}


/* ==========================================
   SELEÇÃO
   ========================================== */

function atualizarSelecao() {

    const cards =
        document.querySelectorAll(".card");

    cards.forEach(
        (card, index) => {

            card.classList.toggle(
                "selecionado",
                index === selecionado
            );

        }
    );

}


function moverSelecao(valor) {

    selecionado += valor;

    if (selecionado < 0) {

        selecionado =
            games.length - 1;

    }

    if (selecionado >= games.length) {

        selecionado = 0;

    }

    atualizarSelecao();

}


/* ==========================================
   ABRIR JOGO
   ========================================== */

function abrirJogo() {

    const game =
        games[selecionado];

    jogoAberto = true;

    gameFrame.src =
        game.url;

    telaJogo.classList.add(
        "ativo"
    );

    menu.style.display =
        "none";

}


/* ==========================================
   FECHAR JOGO
   ========================================== */

function fecharJogo() {

    jogoAberto = false;

    /*
    about:blank descarrega o Unity
    e libera memória do Raspberry.
    */

    gameFrame.src =
        "about:blank";

    telaJogo.classList.remove(
        "ativo"
    );

    menu.style.display =
        "flex";

}


/* ==========================================
   BOTÃO PRESSIONADO
   ========================================== */

function botaoPressionado(
    gamepad,
    numero
) {

    if (
        !gamepad.buttons[numero]
    ) {
        return false;
    }

    const agora =
        gamepad.buttons[numero].pressed;

    const antes =
        controleAnterior[numero]
        || false;

    return agora && !antes;

}


/* ==========================================
   GAMEPAD
   ========================================== */

function atualizarGamepad() {

    const gamepads =
        navigator.getGamepads();

    let gamepad = null;

    for (
        const controle
        of gamepads
    ) {

        if (controle) {

            gamepad = controle;

            break;

        }

    }


    if (!gamepad) {

        statusControle.textContent =
            "PRESSIONE UM BOTÃO DO CONTROLE";

        requestAnimationFrame(
            atualizarGamepad
        );

        return;

    }


    statusControle.textContent =
        "CONTROLE CONECTADO";


    /* ----------------------------------
       BOTÃO MENU
       ---------------------------------- */

    if (
        jogoAberto &&
        botaoPressionado(
            gamepad,
            BOTAO_MENU
        )
    ) {

        fecharJogo();

    }


    /* ----------------------------------
       CONTROLES DO MENU
       ---------------------------------- */

    if (!jogoAberto) {

        const horizontal =
            gamepad.axes[
                AXIS_HORIZONTAL
            ] || 0;

        const vertical =
            gamepad.axes[
                AXIS_VERTICAL
            ] || 0;


        /*
        Também verifica D-Pad padrão:

        12 = cima
        13 = baixo
        14 = esquerda
        15 = direita
        */

        const esquerda =
            horizontal < -LIMITE_AXIS
            ||
            gamepad.buttons[14]?.pressed;

        const direita =
            horizontal > LIMITE_AXIS
            ||
            gamepad.buttons[15]?.pressed;

        const cima =
            vertical < -LIMITE_AXIS
            ||
            gamepad.buttons[12]?.pressed;

        const baixo =
            vertical > LIMITE_AXIS
            ||
            gamepad.buttons[13]?.pressed;


        if (!eixoTravado) {

            if (esquerda) {

                moverSelecao(-1);

                eixoTravado = true;

            }

            else if (direita) {

                moverSelecao(1);

                eixoTravado = true;

            }

            else if (cima) {

                moverSelecao(-3);

                eixoTravado = true;

            }

            else if (baixo) {

                moverSelecao(3);

                eixoTravado = true;

            }

        }


        if (
            !esquerda &&
            !direita &&
            !cima &&
            !baixo
        ) {

            eixoTravado = false;

        }


        if (
            botaoPressionado(
                gamepad,
                BOTAO_JOGAR
            )
            ||
            botaoPressionado(
                gamepad,
                BOTAO_START
            )
        ) {

            abrirJogo();

        }

    }


    /* ----------------------------------
       GRAVA ESTADO DOS BOTÕES
       ---------------------------------- */

    controleAnterior =
        gamepad.buttons.map(
            button =>
                button.pressed
        );


    requestAnimationFrame(
        atualizarGamepad
    );

}


/* ==========================================
   INICIALIZAÇÃO
   ========================================== */

criarMenu();

requestAnimationFrame(
    atualizarGamepad
);
