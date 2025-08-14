const usuarios = [];
let proximoID = 1;

function criarUsuario(nome, email, telefones) {
    const novoUsuario = {
        id: proximoID++,
        nome: nome,
        email: email,
        telefones: telefones,
    };
    usuarios.push(novoUsuario);
    return novoUsuario
}
function encontrarUsuarioPorID(id) {
    return usuarios.find(u => u.id === id);
}
function encontrarUsuarioPorEmail(email) {
    return usuarios.find(u => u.email === email);
}
function atualizarUsuario(usuario, novosDados) {
    Object.assign(usuario, novosDados);
}
function removerUsuario(id) {
    const indice = usuarios.findIndex(u => u.id === id);
    if (indice !== -1) {
        usuarios.splice(indice, 1);
        return true 
    }
return false;
}
function listarTodosUsuarios() {
    return usuarios;
}
module.exports = {
    criarUsuario,
    encontrarUsuarioPorEmail,
    encontrarUsuarioPorID,
    atualizarUsuario,
    removerUsuario,
    listarTodosUsuarios,
};