export function contaPalavras(text) {
    const paragrafos = extraiParagrafos(text);
    const contagem = paragrafos.flatMap((paragrafo) => {    // O flatMap é usado para transformar cada parágrafo em um array de palavras, e depois "achatar" o resultado em um único array.
        if (!paragrafo) return [];
        return verificaPalavrasDuplicadas(paragrafo);
    })
    return contagem; 
}

function extraiParagrafos(text) {
    return text.toLowerCase().split('\n');
}


function limpaPalavras(palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_~()]/g, '');
}

function verificaPalavrasDuplicadas(text) {
    const listaPalavras = text.split(' ');
    const resultado = {};
    // objetos [propriedade] = valor;
    listaPalavras.forEach(palavra  => {
        if (palavra.length >= 3) {
            const palavraLimpa = limpaPalavras(palavra);
            resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1;
        }
    });
    return resultado;
}   