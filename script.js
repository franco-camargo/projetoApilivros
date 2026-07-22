let pageFlip;

document.addEventListener("DOMContentLoaded", function() {
    const htmlElement = document.getElementById("flipbook");
    
    pageFlip = new St.PageFlip(htmlElement, {
        width: 450,          // Largura de cada página
        height: 550,         // Altura de cada página
        size: "fixed",       // Mantém o tamanho fixo ideal para leitura
        minWidth: 310,
        minHeight: 400,
        drawShadow: true,
        showCover: true,     // DIZ À BIBLIOTECA QUE A PRIMEIRA PÁGINA É UMA CAPA CENTRADA
        usePortrait: window.innerWidth < 1024 // Usa página única se a tela for menor que 1024px
    });

    pageFlip.loadFromHTML(document.querySelectorAll(".page"));
});

function goToPage(pageIndex) {
    if (pageFlip) {
        pageFlip.turnToPage(pageIndex);
    }
}