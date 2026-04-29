function filtraOcorrencias(paragrafo) {
    return Object.keys(paragrafo).filter(chave => paragrafo[chave] > 1);

}

function montaSaidaArquivos (listapalavras) {
    let textoFinal = '';
    listapalavras.forEach((paragrafo, indice) => {
        const duplicadas = filtraOcorrencias(paragrafo).join(', ');
        if (duplicadas) {  // Se duplicadas NÃO estiver vazio
            textoFinal += `palavras duplicadas no paragrafo ${indice + 1}: ${duplicadas}\n`;
        
        }
    });

    return textoFinal;
}

export { montaSaidaArquivos};