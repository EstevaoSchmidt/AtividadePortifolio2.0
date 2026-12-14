const claro = document.querySelector("#claro");
const escuro = document.querySelector("#escuro");
const tema = document.documentElement;

claro.addEventListener('click', ()=> { 

    tema.setAttribute('data-bs-theme', 'light'); //muda o tema do html para claro
    localStorage.setItem('tema', 'light'); //salva no navegador o tema


});

escuro.addEventListener('click', ()=> {

    tema.setAttribute('data-bs-theme', 'dark'); //muda o tema do htm para escuro
    localStorage.setItem('tema', 'dark'); //salva no navegador o tema


});