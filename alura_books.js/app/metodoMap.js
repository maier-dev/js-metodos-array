//Metodo map() é uma funcao que pega uma array e retorna uma nova array de acordo com a funcao fornecida sem modificar a original.

function aplicarDesconto(livros) {
    const desconto = 0.3;
    livrosComDesconto = livros.map (livro => {
        return {...livro, preco: livro.preco - (livro.preco * desconto)}; //os 3 pontos significa que estou fazendo uma copia do array de livro
    });
    return livrosComDesconto;
};

