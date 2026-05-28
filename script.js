const TemaSalvo = localStorage.getItem('TemaSalvo')
let tema = 'Escuro'
if(TemaSalvo) {
    tema = String(TemaSalvo)}
const fundo = document.getElementById('fundo')
fundo.style.backgroundColor = 'rgb(10, 10, 10)'
const nome = document.getElementById('nome')
const button = document.getElementById('BotaoTrocaFundo')
const containers = document.getElementsByClassName('container')
const MainText = document.getElementsByTagName('h2')
const CardText = document.getElementsByTagName('h3')
const SubText = document.getElementsByTagName('p')
const sobremim = document.getElementsByClassName('sobremim')
const contact = document.getElementsByClassName('contact')
function TrocaTema() {
    if(tema === 'Claro') {
    fundo.style.backgroundColor = 'white'
    button.style.backgroundColor = 'rgba(0, 0, 0, 0.9)'
    button.style.color = 'white'
    button.style.boxShadow = '0px 0px 20px rgba(0, 0, 0, 0.88)'
    nome.style.color = 'black'
    for (const c of sobremim) {
        c.style.backgroundImage = "none";
    }
    for (const c of containers) {
        c.style.backgroundImage = "url('Container White Background.png')";
        c.style.border = '1px solid rgba(0, 0, 0, 0.1)'
    }
    for (const c of MainText) {
        c.style.color = 'black'
    }
    for (const c of CardText) {
        c.style.color = 'black'
    }
    for (const c of SubText) {
        c.style.color = 'rgba(0, 0, 0, 0.5)'
    }
    for (const c of contact) {
        c.style.backgroundColor = 'rgb(255, 255, 255)'
        c.style.color = 'black'
    }
    } else if(tema === 'Escuro') {
    fundo.style.backgroundColor = 'rgb(10, 10, 10)'
    button.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
    button.style.color = 'black'
    button.style.boxShadow = '0px 0px 20px rgba(255, 255, 255, 0.5)'
    nome.style.color = 'white'
    for (const c of sobremim) {
        c.style.backgroundImage = "none";
    }
    for (const c of containers) {
        c.style.backgroundImage = "url('Container BackGround.png')";
        c.style.border = '1px solid rgba(0, 0, 0, 0.1)'
    }
        for (const c of MainText) {
        c.style.color = 'white'
    }
    for (const c of CardText) {
        c.style.color = 'white'
    }
    for (const c of SubText) {
        c.style.color = 'rgba(125, 125, 125, 0.5)'
    }
    for (const c of contact) {
        c.style.backgroundColor = 'rgb(0, 0, 0)'
        c.style.color = 'white'
    }
}}
TrocaTema()
button.addEventListener('click', function() {
   if(tema === 'Claro') {
    localStorage.setItem('TemaSalvo', 'Escuro')
    tema = String('Escuro')
    TrocaTema(tema = 'Escuro')
   } else {
    localStorage.setItem('TemaSalvo', 'Claro')
    tema = String('Claro')
    TrocaTema(tema = 'Claro')
   }
})