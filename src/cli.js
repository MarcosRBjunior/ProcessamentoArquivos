import fs from 'fs';
import path from 'path';
import trataErros from './erros/funcoesErro.js';
import { contaPalavras } from './index.js';
import { montaSaidaArquivos } from './helpers.js';
import { Command } from 'commander';
import chalk from 'chalk';


const program = new Command();

program.version('1.0.0').option( '-t, --texto <string>', 'Caminho do texto a ser processado').option('-d, --destino <string>', 'Caminho do diretório onde o resultado será salvo').action((options) => {
    const { texto, destino } = options;

    if (!texto || !destino) {
        console.error('Erro: Caminho do texto e destino são obrigatórios.');
        program.help();
        return;
    }

    const caminhoTexto = path.resolve(texto);
    const caminhoDestino = path.resolve(destino);

    try {
        processaArquivo(caminhoTexto, caminhoDestino);
        console.log('Processamento iniciado...');
    } catch (err) {
        console.log('Erro ao processar o arquivo:', err);
    }
});

program.parse();

function processaArquivo(texto, destino) {
    
    fs.readFile(texto, 'utf-8', (err, text) => {
        
        try {
            if (err) throw err; 
            const resultado = contaPalavras(text);
            criaESalvaArquivo(resultado, destino);
        } catch (err) {
            trataErros(err);
        }
        
    });

}

async function criaESalvaArquivo(listaPalavras, endereco) {
    const arquvioNovo = `${endereco}/resultado.txt`;
    const textoPalavras = montaSaidaArquivos(listaPalavras);

    try {
        await fs.promises.writeFile(arquvioNovo, textoPalavras);
        console.log('Arquivo criado com sucesso!');
    } catch (err) {
        throw err;
    
    }
}

// function criaESalvaArquivo(listaPalavras, endereco) {
//     const arquvioNovo = `${endereco}/resultado.txt`;
//     const textoPalavras = JSON.stringify(listaPalavras);

//     fs.promises.writeFile(arquvioNovo, textoPalavras).then(() => {
//         console.log('Arquivo criado com sucesso!');
//     }).catch((err) => {
//         throw err;
//     }).finally(() => console.log('Processo de criação do arquivo finalizado.'));

// } 