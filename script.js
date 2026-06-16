// SAUDAÇÃO

function atualizarSaudacao(){

    let hora = new Date().getHours();
    let texto = "";

    if(hora < 12){
        texto = "Bom dia! Seja bem-vindo à minha fanpage.";
    }
    else if(hora < 18){
        texto = "Boa tarde! Obrigado por visitar minha página.";
    }
    else{
        texto = "Boa noite! Aproveite para conhecer mais sobre mim.";
    }

    document.getElementById("saudacao").innerHTML = texto;
}

atualizarSaudacao();


// RELÓGIO

setInterval(() => {

    const agora = new Date();

    document.getElementById("relogio").innerHTML =
    agora.toLocaleTimeString();

},1000);


// CURTIDAS

let curtidas =
Number(localStorage.getItem("curtidas")) || 0;

document.getElementById("likes").innerHTML =
curtidas + " curtidas";

function curtir(){

    curtidas++;

    localStorage.setItem("curtidas",curtidas);

    document.getElementById("likes").innerHTML =
    curtidas + " curtidas";
}


// QUIZ

function acertou(){

    document.getElementById("quiz").innerHTML =
    "✅ Acertou!";
}

function errou(){

    document.getElementById("quiz").innerHTML =
    "❌ Resposta incorreta!";
}


// CURIOSIDADES

function curiosidade(){

    const lista = [

        "🎮 Meu jogo favorito é Honkai Star Rail.",
        "⭐ Também adoro jogar Brawl Stars.",
        "🍬 Candy Crush é um clássico para mim.",
        "🍕 Amo pizza com borda de chocolate.",
        "🍔 Hambúrguer está entre minhas comidas favoritas.",
        "📺 Sou fã de animes.",
        "🌎 Quero morar em outro país."
    ];

    const sorteio =
    Math.floor(Math.random() * lista.length);

    document.getElementById("curiosidade").innerHTML =
    lista[sorteio];
}


// TEMA ESCURO

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click",() => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("tema","dark");
    }
    else{
        localStorage.setItem("tema","light");
    }
});

window.onload = () => {

    const temaSalvo =
    localStorage.getItem("tema");

    if(temaSalvo === "dark"){
        document.body.classList.add("dark");
    }
}