const {
    criarUsuario,
    encontrarUsuarioPorID,
    encontrarUsuarioPorEmail,
    atualizarUsuario,
    removerUsuario,
    listarTodosUsuarios,
} = require('./usuario');

const {
    exibirMenuPrincipal,
    obterDadosNovoUsuario,
    exibirListaDeUsuarios,
    solicitarID,
    confirmarRemocao,
    exibirMenuAtualizacao,
    exibirMenuTelefones,
    readline,
} = require('./terminal');

function gerenciarCadastro() {
    const { nome, email, telefones } = obterDadosNovoUsuario();

    if(encontrarUsuarioPorEmail(email)) {
        console.log('Erro: Este email já está cadastrado. Por favor, use um email diferente.');
        return
    }
criarUsuario(nome, email, telefones);
console.log('Usuário cadastrado com sucesso!');
}
function gerenciarAtualizacao() {
    const id = solicitarID('atualizar');
    const usuario = encontrarUsuarioPorID(id);

    if(!usuario) {
        console.log('Erro: Usuário não encontrado com o ID fornecido.');
        return; 
    }
console.log(`Usuário selecionado: ${usuario.nome} (ID: ${usuario.id})`);
const opcao = exibirMenuAtualizacao();

switch (opcao) {
    case '1':
        const novoNome = readline.question(`Novo nome (atual: ${usuario.nome}): `);
        atualizarUsuario(usuario, { nome: novoNome });
        console.log('Nome atualizado com sucesso!');
        break;
    case '2':
        const novoEmail = readline.question(`Novo email (atual: ${usuario.email}): `);
        const emailEmUso = encontrarUsuarioPorEmail(novoEmail);
        if(emailEmUso && emailEmUso.id !== usuario.id) {
            console.log('Erro: Este email já está em uso por outro usuário.');
        } else {
            atualizarUsuario(usuario, { email: novoEmail});
            console.log('Email atualizado com sucesso!');
        }
        break;
    case '3':
        gerenciarTelefones(usuario);
        break;
    default:
        console.log('Opção inválida.');
 }
}
function gerenciarTelefones(usuario) {
    const opcaoTelefone = exibirMenuTelefones(usuario);

    switch(opcaoTelefone) {
        case '1':
            const novoTelefone = readline.question('Digite o novo telefone a ser adicionado: ');
            usuario.telefoness.push(novoTelefone);
            console.log('Telefone adicionado com sucesso!');
            break;
        case '2':
            if(usuario.telefones.length === 0) {
                console.log('Este usuário não possuí telefones para remover.');
                return;
            }
            console.log('Telefones disponíveis para remoção:');
            usuario.telefones.forEach((tel, index) => console.log(`${index+1}. ${tel}`));
            const indiceParaRemover = readline.questionInt('Digite o número de telefone que deseja remover.');

            if(indiceParaRemover > 0 && indiceParaRemover <= usuario.telefones.length) {
                usuario.telefones.splice(indiceParaRemover - 1, 1);
                console.log('Telefone removido com sucesso!');
            } else {
                console.log('Indice inválido.');
            }
            break;
        default:
            console.log('Opção inválida.');
    }
}
function gerenciarRemocao() {
    const id = solicitarID('remover');
    const usuario = encontrarUsuarioPorID(id);

    if(!usuario) {
        console.log('Erro: Usuário não encontrado com o ID fornecido.');
        return;
    }
if(confirmarRemocao(usuario)) {
    removerUsuario(id);
    console.log('Usuário removido com sucesso!');
} else {
    console.log('Remoção cancelada.');
 }
}
function main() {
    let rodando = true;
    while(rodando) {
        const opcao = exibirMenuPrincipal();

        switch(opcao) {
            case '1':
                gerenciarCadastro();
                break;
            case '2':
                exibirListaDeUsuarios(listarTodosUsuarios());
                break;
            case '3':
                gerenciarAtualizacao();
                break;
            case '4':
                gerenciarRemocao();
                break;
            case '5':
                rodando = false;
                console.log('Saindo do sistema. Até mais!!!');
                break;
            default:
                console.log('Opção inválida. Tente Novamente.')
        }
    }
}

main();