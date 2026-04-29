export default function trataErros(err) {
    if (err.code === 'ENOENT') {
        return 'Arquivo não encontrado';
    } else {
        return 'Erro na aplicação.';
    }
}


