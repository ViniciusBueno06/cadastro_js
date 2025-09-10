let array_filmes = []
let cards_filmes = []


function ocultar_divs() {
    document.getElementById("container-cadastro").style.display = "none"
    document.getElementById("container-listar").style.display = "none"
    document.getElementById("container-remover").style.display = "none"
    document.getElementById("img_inicio").style.display = "none"
    document.getElementById("container-editar").style.display="none"
    
}
function mostrar_div(id_div) {
    let remover_div = document.getElementById(id_div)
    remover_div.style="display:flex"
}

//__________________________________________ADICIONAR___________________________________________________________//
function adicionar() {
    
    let titulo = document.getElementById("titulo").value
    let descricao = document.getElementById("descricao").value
    let imagem = document.getElementById("img_src").value
    let exibir = [titulo, descricao, imagem]
    

    // ocultando e mostrando telas
    ocultar_divs()
    let listar = document.getElementById("container-listar")
    
    document.getElementById("container-listar").style.display = "flex"
     
    let filme = [titulo, descricao , imagem]
    array_filmes.push(filme)
    let valor = 0
    for (let index = 0; index < array_filmes.length; index++) {
        valor = index
    }
    
    //___________construindo html a serem inseridos nos cards______________//
     let texto = `<div class="card" id="card-${valor}">
      <h2>${titulo}</h2>`
     texto += `<img class="imagem-card" src="${imagem}" alt="Erro Imagem">`
     texto += `<p>${descricao}</p></div>`
    
    //___________adiciona o html do card e exibe na tela___________________//
     listar.innerHTML += texto
     cards_filmes.push(valor)
     //limpando os inputs da tela
     document.getElementById("titulo").value = ""
     document.getElementById("img_src").value = ""
     document.getElementById("descricao").value = ""
}

//_____________________________________________LISTAR__________________________________________________________//
function listar(){
    ocultar_divs()
    mostrar_div("container-listar")
}

//____________________________________________CADASTRO________________________________________________________//
function cadastro() {
    ocultar_divs()
    mostrar_div("container-cadastro")
}

//_____________________________________________REMOVER_________________________________________________________//
function remover_filme(){

    let btn_remove = ""

    ocultar_divs() 
    mostrar_div("container-remover")
    
    remover_div = document.getElementById("container-remover")
    remover_div.innerHTML = "<h1>Apagar Filme</h1>"
    for (let index=0; index < array_filmes.length; index++){
        btn_remove+= `<button onclick="apagarFilme(${index})" id="btn-${index}" class="style-btn-remover">${array_filmes[index][0]}</button>`
        numero_card=index
    }
    
    remover_div.innerHTML += btn_remove
}

//_____________________________________________EDITAR___________________________________________________________//
function btn_editar(){
    let btn_remove = ""

    ocultar_divs() 
    mostrar_div("container-editar")
    
    remover_div = document.getElementById("container-editar")
    remover_div.innerHTML = "<h1>Editar Filme</h1>"
    for (let index=0; index < array_filmes.length; index++){
        btn_remove+= `<button onclick="apagarFilme(${index})" id="btn-${index}" class="amarelo">${array_filmes[index][0]}</button>`
        numero_card=index
    }
    
    remover_div.innerHTML += btn_remove
}

//___________________________________________FUNÇÃO APAGAR_____________________________________________________________//
function apagarFilme(filme_apagar){
    
    array_filmes.splice(filme_apagar, 1)
    document.getElementById("btn-"+filme_apagar).remove()
    document.getElementById("card-"+ cards_filmes[filme_apagar]).remove()
    cards_filmes.splice(filme_apagar, 1)
}
//___________________________________________________________________________________________________________//










































// function listar(){
//     let div_listagem = document.getElementById("div-exibir")
//     div_listagem.style = "display:flex"

//     let div = document.getElementById("container-cadastro")
//     div.style = "display: none"

//     let div_inicio = document.getElementById("img_inicio")
//     div_inicio.style = "display: none"
    
// }