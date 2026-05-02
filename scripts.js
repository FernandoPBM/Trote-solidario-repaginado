function calcular(){
    let qtdeArroz = Number(document.getElementById("qtdeArroz").value)
    let qtdeFeijao = Number(document.getElementById("qtdeFeijao").value)
    let qtdeOleo = Number(document.getElementById("qtdeOleo").value)
    let qtdeMacarrao = Number(document.getElementById("qtdeMacarrao").value)
    let pontos = (qtdeArroz * 10) + (qtdeFeijao * 8) + (qtdeOleo * 4) + (qtdeMacarrao * 2)

    let cor = document.getElementById("cor").value
    let metaKit

    if (cor == "amarela"){
        metaKit = 54
    }
    else if (cor == "cinza"){
        metaKit = 51
    }
    else if (cor == "laranja"){
        metaKit = 21
    }
    else if (cor == "marrom"){
        metaKit = 88
    }
    else if (cor == "preta"){
        metaKit = 60
    }
    else if (cor == "rosa"){
        metaKit = 44
    }
    else if (cor == "roxa"){
        metaKit = 42
    }
    else if (cor == "verde"){
        metaKit = 61
    }
    else if (cor == "vermelha"){
        metaKit = 32
    }

    let metaSuplemento
    let metaLeite = metaKit
    if (metaKit % 2 == 0){
        metaSuplemento = metaKit / 2
    }
    else {
        metaSuplemento = (metaKit + 1) / 2
    }

    let metaSangue = metaSuplemento

    // pontuação do kit de alimentação
    let kitAlimentacao = Number(document.getElementById("kitAlimentacao").value)
    if (kitAlimentacao >= metaKit){
        pontos = pontos + 5000
        if (kitAlimentacao > metaKit){
            pontos = pontos + (kitAlimentacao - metaKit) * (5000 / metaKit)
        }
    }
    else {
        pontos = pontos + kitAlimentacao * (5000 / metaKit)
    }

    // pontuação do suplemento
    let qtdeLatas = Number(document.getElementById("qtdeLatas").value)
    if (qtdeLatas >= metaSuplemento){
        pontos = pontos + 5000
        if (qtdeLatas > metaSuplemento){
            pontos = pontos + (qtdeLatas - metaSuplemento) * (5000 / metaSuplemento)
        }
    }
    else {
        pontos = pontos + (qtdeLatas * (5000 / metaSuplemento))
    }

    // pontuação do leite
    let qtdeLeite = Number(document.getElementById("qtdeLeite").value)
    if (qtdeLeite >= metaLeite){
        pontos = pontos + 5000
        if (qtdeLeite > metaLeite){
            pontos = pontos + (qtdeLeite - metaLeite) * (5000 / metaLeite)
        }
    }
    else {
        pontos = pontos + (qtdeLeite * (5000 / metaLeite))
    }

    // pontuação do sangue
    let qtdeDoacao = Number(document.getElementById("qtdeDoacao").value)
    if (qtdeDoacao >= metaSangue){
        pontos = pontos + 5000
        if (qtdeDoacao > metaSangue){
            pontos = pontos + (qtdeDoacao - metaSangue) * (5000 / metaSangue)
        }
    }
    else {
        pontos = pontos + (qtdeDoacao * (5000 / metaSangue))
    }

    document.getElementById("resultado").innerText = "Pontuação total: " + pontos.toFixed(2) + " pontos"
}