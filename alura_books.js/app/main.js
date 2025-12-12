let livros = [];
const endpointDaAPI = 'https://guilhermeonrails.github.io/casadocodigo/livros.json';
getBuscarLivroDaAPI();
//uma array é um grupo de elementos de um mesmo tipo

async function getBuscarLivroDaAPI() {
    const res = await fetch(endpointDaAPI); 
    livros = await res.json();
    let livrosComDesconto = aplicarDesconto(livros)
    exibirOsLivrosNaTela(livrosComDesconto)
};

