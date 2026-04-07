//Manupulação de DOM
//Capturar Elementos

// //Captura elementos por ID
// let section = document.querySelector("#identificador")
// let body = document.querySelector("body")

// //Captura elementos por Classe
// // let section1 = document.querySelector(".identificador")

// //Captura elementos por Tags
// // let section3 = document.querySelector("section")

// //Adicionando classes
// section.classList.add("oiSom")
// body.classList.add("Testando")

// //Removendo classes
// section.classList.remove("oiSom")
// body.classList.remove("Testando")


// //Escrevendo dentro das tags
// let h1 = document.querySelector("#titulo")
// h1.innerText = "Aprenda a sonegar imposto com: 85 992386801"

// //Criando TAGS
// section.innerHTML +=  `
// <h2>Alguma Coisa</h2>
// `

//Criando Tags

// let div = document.createElement("div")

// //Capturar uma tag
// let body = document.querySelector("body")

// //Escreve um h2 dentro da nossa div
// div.innerHTML = `<h2>Alguma coisa</h2>`

// //Insere a div pra dentro do body
// body.appendChild(div)

// //Remover o button de dentro do body
// body.removeChild(button)

// function alterarTexto(){
//     let p = document.querySelector("#texto")
    
//     if(p.textContent === "Texto original") {
//     p.innerText = "Texto alterado"
//     return
// }
// p.innerText = "Texto original"
// }

// function alterarClasse (){
//     let div = document.querySelector(".box")
//     div.classList.toggle("ativo")
// }

function ListaDeAfazeres(){
    let input = document.querySelector(".input-produto")
    let ul = document.querySelector(".lista-produtos")
    ul.innerHTML += `<li>${input.value}</li>`
    input.value = ""
}