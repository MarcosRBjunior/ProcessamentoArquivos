# Contador de Palavras Duplicadas

Um aplicativo Node.js que processa arquivos de texto e identifica palavras duplicadas em cada parágrafo.

## 📋 Descrição

Este projeto desenvolvido em Node.js tem como objetivo:

- **Processar arquivos de texto** fornecidos pelo usuário
- **Contar ocorrências de palavras** em cada parágrafo
- **Identificar palavras duplicadas** (que aparecem mais de uma vez)
- **Gerar relatório** com os resultados em um arquivo de saída
- **Tratamento de erros** robusto para diferentes tipos de falhas

## 🚀 Instalação

1. Clone ou baixe o projeto
2. Acesse o diretório do projeto:
   ```bash
   cd nodeJS
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

## 💻 Como Usar

Execute o programa através da linha de comando com os seguintes parâmetros:

```bash
node src/cli.js -t <caminho-arquivo-entrada> -d <caminho-diretório-saída>
```

### Exemplos:

```bash
# Processar arquivo de texto
node src/cli.js -t ./arquivos/texto.txt -d ./resultados

# Com caminhos absolutos
node src/cli.js -t /home/user/arquivo.txt -d /home/user/resultados
```

### Parâmetros:

- `-t, --texto <string>` - **Obrigatório**. Caminho do arquivo de texto a ser processado
- `-d, --destino <string>` - **Obrigatório**. Caminho do diretório onde o resultado será salvo

## 📁 Estrutura do Projeto

```
nodeJS/
├── package.json              # Configuração do projeto e dependências
├── README.md                 # Este arquivo
├── arquivos/                 # Arquivos de texto para processar
│   ├── texto-aprendizado.txt
│   ├── texto-kanban.txt
│   └── texto-web.txt
├── resultados/               # Arquivos de saída gerados
│   └── resultado.txt
└── src/
    ├── cli.js                # Interface de linha de comando
    ├── index.js              # Lógica principal de contagem de palavras
    ├── helpers.js            # Funções auxiliares
    └── erros/
        └── funcoesErro.js    # Tratamento de erros
```

## 📚 Módulos

### `cli.js`
Interface de linha de comando que:
- Processa argumentos do usuário
- Valida parâmetros obrigatórios
- Lê o arquivo de entrada
- Coordena o processamento e salvamento do resultado

### `index.js`
Núcleo da aplicação com as funções:
- `contaPalavras()` - Processa o texto e conta palavras duplicadas
- `extraiParagrafos()` - Divide o texto em parágrafos
- `verificaPalavrasDuplicadas()` - Conta ocorrências de cada palavra
- `limpaPalavras()` - Remove caracteres especiais

**Regras de contagem:**
- Apenas palavras com 3+ caracteres são contadas
- Caracteres especiais (pontuação, símbolos) são removidos
- Análise é case-insensitive (maiúsculas/minúsculas ignoradas)

### `helpers.js`
Funções auxiliares:
- `filtraOcorrencias()` - Filtra palavras que aparecem mais de uma vez
- `montaSaidaArquivos()` - Formata o resultado para o arquivo de saída

### `erros/funcoesErro.js`
Tratamento de erros:
- Identifica erros comuns (arquivo não encontrado, etc.)
- Retorna mensagens apropriadas

## 📦 Dependências

- **chalk** (^5.6.2) - Biblioteca para colorir output no terminal
- **commander** (^14.0.3) - Framework para criação de CLI

## 📄 Formato de Saída

O arquivo de resultado (`resultado.txt`) contém um relatório como:

```
palavras duplicadas no paragrafo 1: palavra1, palavra2
palavras duplicadas no paragrafo 3: palavra3, palavra4
```

## ✅ Exemplo de Uso Completo

```bash
# Processar arquivo de exemplo
node src/cli.js -t ./arquivos/texto-web.txt -d ./resultados

# Visualizar resultado
cat ./resultados/resultado.txt
```

## 🛠️ Desenvolvimento

Para contribuir ou modificar o código:

1. Os testes podem ser configurados em `package.json`
2. Use ES6 modules (import/export) conforme configurado
3. Mantenha a compatibilidade com Node.js moderno

## 📝 Versão

Versão: 1.0.0

## 📄 Licença

ISC
