// planejador
// dados da matriz curricular do curso (Resolução 69/2025)
const disciplinas = [
    // 1º sem
    { codigo: "WEB1", nome: "Construção de Páginas Web I", prereq: [] },
    { codigo: "FC",   nome: "Fundamentos da Computação", prereq: [] },
    { codigo: "ING",  nome: "Inglês Técnico", prereq: [] },
    { codigo: "IHC",  nome: "Interação Humano-Computador", prereq: [] },
    { codigo: "LLP",  nome: "Lógica e Linguagem de Programação", prereq: [] },
    // 2º sem
    { codigo: "BD1",  nome: "Banco de Dados I", prereq: ["LLP"] },
    { codigo: "WEB2", nome: "Construção de Páginas Web II", prereq: ["LLP", "WEB1"] },
    { codigo: "ES1",  nome: "Engenharia de Software I", prereq: ["LLP"] },
    { codigo: "ED1",  nome: "Estrutura de Dados I", prereq: ["LLP"] },
    { codigo: "POO",  nome: "Linguagem de Programação Orientada a Objetos", prereq: ["LLP"] },
    { codigo: "WD",   nome: "Web Design", prereq: ["IHC", "WEB1"] },
    // 3º sem
    { codigo: "BD2",  nome: "Banco de Dados II", prereq: ["BD1"] },
    { codigo: "ES2",  nome: "Engenharia de Software II", prereq: ["ES1", "POO"] },
    { codigo: "ED2",  nome: "Estrutura de Dados II", prereq: ["ED1"] },
    { codigo: "EXT",  nome: "Introdução a Extensão", prereq: [] },
    { codigo: "PW1",  nome: "Programação para Web I", prereq: ["POO"] },
    // 4º sem
    { codigo: "CPE",  nome: "Computação e Práticas Extensionistas", prereq: ["LLP"] },
    { codigo: "PW2",  nome: "Programação para Web II", prereq: ["PW1"] },
    { codigo: "RED",  nome: "Redes de Computadores", prereq: [] },
    { codigo: "SO",   nome: "Sistemas Operacionais", prereq: [] },
    // 5º sem
    { codigo: "OPT1", nome: "Componente Curricular Optativo I", prereq: [] },
    { codigo: "DP",   nome: "Desenvolvimento de Projetos", prereq: ["PW1", "ES2"] },
    { codigo: "GP",   nome: "Gestão de Projetos", prereq: ["ES2"] },
    { codigo: "LPT",  nome: "Leitura e Produção Textual", prereq: [] },
    { codigo: "MP",   nome: "Metodologia da Pesquisa", prereq: [] },
    { codigo: "PDM",  nome: "Programação para Dispositivos Móveis", prereq: ["PW2"] },
    { codigo: "TCC1", nome: "Trabalho de Conclusão de Curso I", prereq: ["ES2", "PW2"] },
    // 6º sem
    { codigo: "OPT2", nome: "Componente Curricular Optativo II", prereq: [] },
    { codigo: "EMP",  nome: "Empreendedorismo", prereq: [] },
    { codigo: "GTI",  nome: "Governança de Tecnologia da Informação", prereq: [] },
    { codigo: "IS",   nome: "Informática e Sociedade", prereq: [] },
    { codigo: "PE",   nome: "Probabilidade e Estatística", prereq: [] },
    { codigo: "SAS",  nome: "Segurança e Auditoria de Sistemas", prereq: [] },
    { codigo: "TCC2", nome: "Trabalho de Conclusão de Curso II", prereq: ["TCC1", "MP"] },
    { codigo: "VVS",  nome: "Validação e Verificação de Sistemas", prereq: ["PW1"] }
];

function nomeDaDisciplina(codigo) {
    for (const d of disciplinas) {
        if (d.codigo === codigo) {
            return d.nome;
        }
    }
    return codigo;
}

function atualizarResultado() {
    const marcadas = document.querySelectorAll("#formPlanejador input:checked");
    const concluidas = [];
    for (const caixa of marcadas) {
        concluidas.push(caixa.value);
    }

    const listaLiberadas = document.getElementById("listaLiberadas");
    const listaBloqueadas = document.getElementById("listaBloqueadas");
    listaLiberadas.innerHTML = "";
    listaBloqueadas.innerHTML = "";

    for (const d of disciplinas) {
        if (concluidas.includes(d.codigo)) {
            continue;
        }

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
    if (qtdLiberadas + qtdBloqueadas === 0) {
        mensagem.textContent = "Parabéns! Você concluiu todas as disciplinas da lista.";
    } else {
        mensagem.textContent = "Você concluiu " + concluidas.length + " de " + disciplinas.length + " disciplinas.";
    }
}

const formPlanejador = document.getElementById("formPlanejador");
if (formPlanejador) {
    formPlanejador.addEventListener("change", atualizarResultado);
    atualizarResultado();
}

// busca na página de disciplinas
const campoBusca = document.getElementById("busca");
if (campoBusca) {
    campoBusca.addEventListener("input", function () {
        const texto = campoBusca.value.toLowerCase();
        const cartoes = document.querySelectorAll(".disciplina");
        let encontradas = 0;

        for (const cartao of cartoes) {
            const titulo = cartao.querySelector("h3").textContent.toLowerCase();
            if (titulo.includes(texto)) {
                cartao.style.display = "";
                encontradas = encontradas + 1;
            } else {
                cartao.style.display = "none";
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

// formulário de contato
const formContato = document.getElementById("formContato");
if (formContato) {
    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault(); // sem servidor, então não envia de verdade
        const nome = document.getElementById("nome").value;
        document.getElementById("avisoContato").textContent =
            "Obrigado, " + nome + "! Sua mensagem foi registrada.";
        formContato.reset();
    });
}
