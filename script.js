/*
 * App Disciplinas - script.js
 * Construcao de Paginas Web I - IFRS Campus Porto Alegre
 *
 * Um arquivo so para as 5 paginas. Cada parte comeca com um if que
 * procura o elemento dela, entao nas paginas onde ele nao existe a
 * parte simplesmente nao roda.
 */

/*
 * Dados da matriz curricular (Resolucao 69/2025).
 * O prereq guarda o codigo das disciplinas exigidas, o mesmo codigo
 * que esta no value de cada caixa do planejador.html.
 * Ex: WEB2 tem prereq ["LLP", "WEB1"] -> precisa de Logica e de Web I.
 */
const disciplinas = [
    // 1o semestre
    { codigo: "WEB1", nome: "Construção de Páginas Web I", prereq: [] },
    { codigo: "FC",   nome: "Fundamentos da Computação", prereq: [] },
    { codigo: "ING",  nome: "Inglês Técnico", prereq: [] },
    { codigo: "IHC",  nome: "Interação Humano-Computador", prereq: [] },
    { codigo: "LLP",  nome: "Lógica e Linguagem de Programação", prereq: [] },
    // 2o semestre
    { codigo: "BD1",  nome: "Banco de Dados I", prereq: ["LLP"] },
    { codigo: "WEB2", nome: "Construção de Páginas Web II", prereq: ["LLP", "WEB1"] },
    { codigo: "ES1",  nome: "Engenharia de Software I", prereq: ["LLP"] },
    { codigo: "ED1",  nome: "Estrutura de Dados I", prereq: ["LLP"] },
    { codigo: "POO",  nome: "Linguagem de Programação Orientada a Objetos", prereq: ["LLP"] },
    { codigo: "WD",   nome: "Web Design", prereq: ["IHC", "WEB1"] },
    // 3o semestre
    { codigo: "BD2",  nome: "Banco de Dados II", prereq: ["BD1"] },
    { codigo: "ES2",  nome: "Engenharia de Software II", prereq: ["ES1", "POO"] },
    { codigo: "ED2",  nome: "Estrutura de Dados II", prereq: ["ED1"] },
    { codigo: "EXT",  nome: "Introdução a Extensão", prereq: [] },
    { codigo: "PW1",  nome: "Programação para Web I", prereq: ["POO"] },
    // 4o semestre
    { codigo: "CPE",  nome: "Computação e Práticas Extensionistas", prereq: ["LLP"] },
    { codigo: "PW2",  nome: "Programação para Web II", prereq: ["PW1"] },
    { codigo: "RED",  nome: "Redes de Computadores", prereq: [] },
    { codigo: "SO",   nome: "Sistemas Operacionais", prereq: [] },
    // 5o semestre
    { codigo: "OPT1", nome: "Componente Curricular Optativo I", prereq: [] },
    { codigo: "DP",   nome: "Desenvolvimento de Projetos", prereq: ["PW1", "ES2"] },
    { codigo: "GP",   nome: "Gestão de Projetos", prereq: ["ES2"] },
    { codigo: "LPT",  nome: "Leitura e Produção Textual", prereq: [] },
    { codigo: "MP",   nome: "Metodologia da Pesquisa", prereq: [] },
    { codigo: "PDM",  nome: "Programação para Dispositivos Móveis", prereq: ["PW2"] },
    { codigo: "TCC1", nome: "Trabalho de Conclusão de Curso I", prereq: ["ES2", "PW2"] },
    // 6o semestre
    { codigo: "OPT2", nome: "Componente Curricular Optativo II", prereq: [] },
    { codigo: "EMP",  nome: "Empreendedorismo", prereq: [] },
    { codigo: "GTI",  nome: "Governança de Tecnologia da Informação", prereq: [] },
    { codigo: "IS",   nome: "Informática e Sociedade", prereq: [] },
    { codigo: "PE",   nome: "Probabilidade e Estatística", prereq: [] },
    { codigo: "SAS",  nome: "Segurança e Auditoria de Sistemas", prereq: [] },
    { codigo: "TCC2", nome: "Trabalho de Conclusão de Curso II", prereq: ["TCC1", "MP"] },
    { codigo: "VVS",  nome: "Validação e Verificação de Sistemas", prereq: ["PW1"] }
];

// recebe um codigo (ex: "LLP") e devolve o nome, pra mensagem de bloqueio
// mostrar o nome inteiro e nao so a sigla
function nomeDaDisciplina(codigo) {
    for (const d of disciplinas) {
        if (d.codigo === codigo) {
            return d.nome;
        }
    }
    return codigo; // nao achou: devolve o proprio codigo pra nao ficar vazio
}

/*
 * Monta as duas colunas do resultado (liberadas e bloqueadas).
 * Roda de novo a cada caixa marcada, por isso sempre limpa as listas
 * antes. Disciplina ja concluida nao aparece em nenhuma das duas.
 */
function atualizarResultado() {
    const marcadas = document.querySelectorAll("#formPlanejador input:checked");
    const concluidas = [];
    for (const caixa of marcadas) {
        concluidas.push(caixa.value);
    }

    const listaLiberadas = document.getElementById("listaLiberadas");
    const listaBloqueadas = document.getElementById("listaBloqueadas");
    listaLiberadas.innerHTML = ""; // senao repete tudo a cada clique
    listaBloqueadas.innerHTML = "";

    for (const d of disciplinas) {
        if (concluidas.includes(d.codigo)) {
            continue;
        }

        // e um E logico: precisa de todos os pre-requisitos, falta um = bloqueada
        const faltando = [];
        for (const p of d.prereq) {
            if (!concluidas.includes(p)) {
                faltando.push(nomeDaDisciplina(p));
            }
        }

        const item = document.createElement("li");
        item.textContent = d.nome;

        if (faltando.length === 0) {
            listaLiberadas.appendChild(item);
        } else {
            // a cor vermelha do motivo vem do CSS (.lista-resultado small)
            const motivo = document.createElement("small");
            motivo.textContent = "Falta: " + faltando.join(", ");
            item.appendChild(motivo);
            listaBloqueadas.appendChild(item);
        }
    }

    const qtdLiberadas = listaLiberadas.children.length;
    const qtdBloqueadas = listaBloqueadas.children.length;
    document.getElementById("qtdLiberadas").textContent = qtdLiberadas;
    document.getElementById("qtdBloqueadas").textContent = qtdBloqueadas;

    const mensagem = document.getElementById("mensagem");
    // as duas listas vazias so acontece quando o aluno marcou todas
    if (qtdLiberadas + qtdBloqueadas === 0) {
        mensagem.textContent = "Parabéns! Você concluiu todas as disciplinas da lista.";
    } else {
        mensagem.textContent = "Você concluiu " + concluidas.length + " de " + disciplinas.length + " disciplinas.";
    }
}

const formPlanejador = document.getElementById("formPlanejador");
if (formPlanejador) {
    formPlanejador.addEventListener("change", atualizarResultado);
    atualizarResultado(); // ja mostra o resultado quando a pagina abre
}

/*
 * Busca da pagina Disciplinas: esconde os cartoes cujo titulo nao tem
 * o texto digitado. Passo os dois pra minusculo pra "Banco" e "banco"
 * darem o mesmo resultado.
 */
const campoBusca = document.getElementById("busca");
if (campoBusca) {
    campoBusca.addEventListener("input", function () {
        const texto = campoBusca.value.toLowerCase();
        const cartoes = document.querySelectorAll(".disciplina");
        let encontradas = 0; // let porque vai mudando dentro do for

        for (const cartao of cartoes) {
            const titulo = cartao.querySelector("h3").textContent.toLowerCase();
            if (titulo.includes(texto)) {
                cartao.style.display = "";
                encontradas = encontradas + 1;
            } else {
                cartao.style.display = "none"; // some da tela, mas continua no HTML
            }
        }

        const aviso = document.getElementById("semResultado");
        if (encontradas === 0) {
            aviso.textContent = "Nenhuma disciplina encontrada.";
        } else {
            aviso.textContent = "";
        }
    });
}

/*
 * Formulario de contato. Campo vazio e e-mail errado o proprio HTML
 * barra (required e type="email"), entao aqui so chega envio valido.
 */
const formContato = document.getElementById("formContato");
if (formContato) {
    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault(); // nao temos servidor: sem isso a pagina so recarregaria
        const nome = document.getElementById("nome").value;
        document.getElementById("avisoContato").textContent =
            "Obrigado, " + nome + "! Sua mensagem foi registrada.";
        formContato.reset();
    });
}
