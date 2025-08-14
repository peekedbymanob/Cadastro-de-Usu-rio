const readline = require('readline-sync');


function exibirMenuPrincipal() {
    console.log('\n--- Menu de Opcções ---');
    console.log('1. Cadastrar novo Usuário');
    console.log('2. Listar Todos os Usuários');
    console.log('3. Atualizar Todos os Usuários');
    console.log('4. Remover Usuário');
    console.log('5. SAIR');
    return readline.question('Escolha uma opção: ');
}
function obterDadosNovoUsuario() {
    console.log('\n--- Cadastro de Novo Usuário ---');
    const nome = readline.question('Nome do usuário: ');
    const email = readline.question('Email do usuário: ');

    const telefones = [];
    let adicionarTelefone = 's';
    while (adicionarTelefone.toLocaleLowerCase() === 's') {
        const telefone = readline.question('Telefone (Ex: 554211119999): ');
        telefones.push(telefone);
        adicionarTelefone = readline.question('Deseja adicionar outro Telefone? (s/n): ');
    }
    return (nome, email, telefones );
}
function exibirListaDeUsuarios(usuarios) {
    console.log('\n--- Lista de Usuários ---');
    if (usuarios.length === 0) {
        console.log('Nenhum Usuário Cadastrado: ');
        return;
    }
usuarios.forEach(usuario => {
    console.log(`\nID: ${usuario.id}`);
    console.log(`Nome: ${usuario.nome}`);
    console.log(`Email: ${usuario.email}`);
    console.log('Telefones:');
    if(usuario.telefones.length > 0) {
        usuario.telefones.forEach(telefone => {
            console.log(` - ${telefone}`);
        });
    } else {
        console.log('Nenhum telefone associado.');
    }
});
}
function solicitarID(acao) {
    return readline.question(`Digite o ID do usuário que deseja ${acao}: `);
}
function confirmarRemocao(usuario) {
    console.log(`Você está prestes a remover o usuário: ${usuario.nome} (ID: ${usuario.id})`);
    const confirmacao1 = readline.question('Confirme a remoção digitando o email do usuário: ');
    if(confirmacao1 === usuario.email) {
        const confirmacao2 = readline.question('Esta é uma ação irreversivel. Confirme novamente digitando "SIM": ');
        return confirmacao2.toUpperCase() === 'SIM;'
    }
    return false;
}
function exibirMenuAtualizacao() {
    console.log('\nQual informações você quer atualizar?');
    console.log('1. Nome');
    console.log('2. Email');
    console.log('3. Telefone');
    return readline.question('Escolha uma opção: ');
}
function exibirMenuTelefones(usuario) {
    console.log('\n--- Gerenciar Telefones ---');
    console.log(`Telefones atuais de ${usuario.nome}: ${usuario.telefones.join(', ')}`);
    console.log('1. Adicionar um novo telefone');
    console.log('2. Remover um telefone existente');
    return readline.question('Escolha uma opção: ');
}
module.exports = {
    exibirMenuPrincipal,
    obterDadosNovoUsuario,
    exibirListaDeUsuarios,
    solicitarID,
    confirmarRemocao,
    exibirMenuAtualizacao,
    exibirMenuTelefones,
    readline,
};


