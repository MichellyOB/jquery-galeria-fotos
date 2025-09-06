//evento após click no botão do header (abrir formulário)
$(document).ready(function(){
    $('header button').click(function(){
        $('form').slideDown();
    })
    
    //evento após click no botão cancelar (fechar formulário)
    $('#botao-cancelar').click(function(){
        $('form').slideUp();
    })

    //Remover comportamento padrão de recarregar a página de formulario após o evento submit
    $('form').on('submit', function(e){
        e.preventDefault();
        const endereçoNovaImagem = $('#imagem-nova').val();
        const novoItem = $('<li style="display: none"></li>');
        $(`<img src ="${endereçoNovaImagem}" />`).appendTo(novoItem);

        $(`
            <div class="imagem-link">
            <a href="${endereçoNovaImagem}" target="_blank" title="Ver imagem em tamanho real">
            Ver imagem em tamanho real
            </a>
            </div>
            `).appendTo(novoItem);
            $(novoItem).appendTo('ul');
            $(novoItem).fadeIn(1000);
            $('#imagem-nova').val('')
    })

})