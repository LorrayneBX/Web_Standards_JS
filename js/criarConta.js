//pegar o formulario passar um listener para o submit
//cancelar o submir(envio) - vamos passar o submit como parametro para dentro da função
document.querySelector('#criarConta').addEventListener('submit', function(e) {
    e.preventDefault();

    //pegando o tbody ele sera o elemento receberá os dados do forms
    const tbody = document.querySelector('dadosConta');

    const campos = [
     document.querySelector('#usuario'),
     document.querySelector('#senha'),
     document.querySelector('#email'),
     document.querySelector('#dataCadastro'),
     document.querySelector('#tipoConta')
    ]

    //criar uma tr
    const tr = document.createElement('tr');

    //percorrer o Array para criar uma td para campo
    campos.forEach(campo => {
        const td = document.createElement('td');
        td.textContent = campo.value;

        //colocar a td a tr
        tr.appendChild(td);

        //inserir a tr no tbody
        tbody.appendChild(tr);

        //limpar o formulario
        this.reset();
    })
})