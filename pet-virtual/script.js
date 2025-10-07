const status = document.getElementById('status');

function alimentar() {
    status.textContent = 'Você alimentou o pet! Ele está feliz!';
}

function brincar() {
    status.textContent = 'Você brincou com o pet! Ele adorou!';
}

function dormir() {
    status.textContent = 'O pet está dormindo... Zzz';
}

