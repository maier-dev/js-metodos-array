//metodo reduce junta todo o array e devolve um valor só
function calcularValorTotalDeLivrosDisponiveis (livros) {
    return livros.reduce((acc, livro) => acc + livro.preco, 0).toFixed(2);
}