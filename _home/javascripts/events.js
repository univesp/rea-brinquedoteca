// $(document).ready(function(){
//
//
//
// });

function loadCompleto(){
  console.log('load completo');
}

////////////////////////////////////////////////////////////////////////////////
// DRAG TO SCROLL
// https://htmldom.dev/drag-to-scroll
document.addEventListener('DOMContentLoaded', function() {

  const ele = document.getElementById('tela-principal');
  const cenario = document.getElementById('cenario-wrapper');
  const piano = document.getElementById('piano');
  ele.style.cursor = 'grab';


  // Dispensa tela inicial
  $('.btn-fechar-info').click(function(){
    $(".brinq-info").addClass('dispensada');
    $(".btn-scroll").addClass('visivel');
    // ele.scrollLeft = ele.offsetWidth/2;
  })

  // Chama tela inicial de volta
  $('.abre-info').click(function(){
    $(".brinq-info").removeClass('dispensada');
    $(".btn-scroll").removeClass('visivel');
    // ele.scrollLeft = ele.offsetWidth/2;
  })

    // Centraliza tela ao iniciar
    ele.scrollLeft = (cenario.offsetWidth - ele.offsetWidth + piano.offsetWidth/2)/2;
    console.log("offsetWidth = " + cenario.offsetWidth);
    console.log("scrollLeft = " + ele.scrollLeft);
    console.log("piano = " + piano.offsetWidth)

    let pos = { top: 0, left: 0, x: 0, y: 0 };

    const mouseDownHandler = function(e) {
        ele.style.cursor = 'grabbing';
        ele.style.userSelect = 'none';

        // Marcador para detectar clique
        inicio = 0;

        pos = {
            left: ele.scrollLeft,
            // top: ele.scrollTop,
            // Get the current mouse position
            x: e.clientX,
            // y: e.clientY,
        };

        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);
    };

    const mouseMoveHandler = function(e) {
        // How far the mouse has been moved
        const dx = e.clientX - pos.x;
        // const dy = e.clientY - pos.y;

        // Scroll the element
        // ele.scrollTop = pos.top - dy;
        ele.scrollLeft = pos.left - dx;

        // Atualiza marcador para detectar clique
        // console.log(inicio);
        inicio++;
    };

    const mouseUpHandler = function(e) {
        ele.style.cursor = 'grab';
        ele.style.removeProperty('user-select');

        document.removeEventListener('mousemove', mouseMoveHandler);
        document.removeEventListener('mouseup', mouseUpHandler);

    };

    // Attach the handler
    ele.addEventListener('mousedown', mouseDownHandler);
    //
    //

    ////////////////////////////////////////////////////////////////////////////
    // SELECIONA CATEGORIA

    // Detecta o clique nos objetos
    $(".clicaveis").on("mouseup", ".click-on", function(){
      var objeto = $(this);
      if(inicio < 5){
        if (objeto.hasClass('selecionado')){
          expandeSecao  (objeto);
        } else {
          selecionaCategoria(objeto);
        }
      }
    })
    // $(".click-on").mouseup(function(){
    //   var objeto = $(this);
    //   if(inicio < 5){
    //     if (objeto.hasClass('selecionado')){
    //       expandeCategoria(objeto);
    //     } else {
    //       selecionaCategoria(objeto);
    //     }
    //   }
    // })

    // Seleciona uma categoria
    function selecionaCategoria(objeto){
      // Interrompe navegação por drag
      ele.removeEventListener('mousedown', mouseDownHandler);
      // Destaca o objeto selecionado
      objeto.addClass('selecionado');
      //Joga o header pro fundo
      $('.header').addClass('objeto-selecionado');
      // Esconde botÕes de navegação
      $('.btn-scroll').removeClass('visivel');
      //Mostra botão de voltar
      $('.btn-voltar').addClass('visivel');
      // Aciona o overlay e desliga a interação nos objetos do topo
      $('.topo:not(".selecionado")').addClass('click-off').removeClass('click-on');
      // Aciona o overlay
      $('.overlay-selecao').addClass('selecionado');
      // Bloqueia scroll da tela
      $('#tela-principal').css('overflow', 'hidden');
      centralizaObjeto(objeto);
    }

    function centralizaObjeto(objeto){
      // var centroObj = objeto.position().left + objeto.width()/2;
      var novaPos = objeto.position().left - $("#tela-principal").width()/2 + objeto.width()/2;
      var scrollAtual = $("#tela-principal").scrollLeft(); // get current scroll position
      var larguraDiv = $(".cenario-wrapper").width(); //get div width
      // posObj2 = (posObj + widthObj/2) - (larguraDiv / 2); // for center position if you want adjust then change this
      // console.log('largura objeto =' + widthObj);
      // console.log('posicao objeto =' + posObj);
      // console.log('scroll = '+ scrollAtual);
      // console.log('div = ' + larguraDiv);
      // console.log('nova posicao =' + posObj2);
      // $("#tela-principal").scrollLeft = posObj;

      $("#tela-principal").animate({
        scrollLeft: novaPos
      });
    }

    // Desseleciona categoria
    $('.overlay-selecao').click(function(){
      if($(this).hasClass('selecionado')){
        liberaCategoria();
      }
    })
    $(".clicaveis").on("click", ".click-off", function(){
      liberaCategoria();
    })

    function liberaCategoria(){
      $('.selecionado').removeClass('selecionado');
      $('.topo').addClass('click-on').removeClass('click-off');
      ele.addEventListener('mousedown', mouseDownHandler);
      // Libera scroll da tela
      $('#tela-principal').css('overflow', 'auto');
      //Joga o header pro frente
      $('.header').removeClass('objeto-selecionado');
      // Mostra botões de navegação
      $('.btn-scroll').addClass('visivel');
      // Esconde botões de voltar e ok
      $('.btn-voltar').removeClass('visivel');
      $('.btn-ok').removeClass('visivel');
    }

    ////////////////////////////////////////////////////////////////////////////
    // SELECIONA SEÇÃO

    // Entra na seção
    var secao;
    function expandeSecao(objeto){
      secao = objeto.attr("data-categoria");
      $('.secao').addClass('expandido ' + secao );
      $('.secao-itens.' + secao).addClass('expandido');
    }

    // Sai da seção
    function fechaSecao(){
      $('.secao').removeClass('expandido ' + secao );
      $('.secao-itens').removeClass('expandido');
    }

    $('.secao').click(function(){
      fechaSecao();
      liberaCategoria();
    })


    //NAVEGAÇÃO
    // Botões de navegação
    // Não funciona mobile ainda
    const botaoScrollEsq = document.getElementById("scroll-esq")
    const botaoScrollDir = document.getElementById("scroll-dir")
    let intervalId;

    botaoScrollEsq.addEventListener('mousedown', cliqueScrollEsq);
    botaoScrollDir.addEventListener('mousedown', cliqueScrollDir);

    function cliqueScrollEsq(){
      intervalId = setInterval(vaiPraDireita, 10);
      document.addEventListener('mouseup', descliqueScroll);
    }
    function cliqueScrollDir(){
      intervalId = setInterval(vaiPraEsquerda, 10);
      document.addEventListener('mouseup', descliqueScroll);
    }
    function descliqueScroll(){
      clearInterval(intervalId);
      document.removeEventListener('mouseup', descliqueScroll);
    }
    function vaiPraDireita() {
      ele.scrollBy(-12,0);
    }
    function vaiPraEsquerda() {
      ele.scrollBy(12,0);
    }

    // Botão voltar
    $(".btn-voltar").click(function(){
      fechaSecao();
      liberaCategoria();
    })











    // $( ".clicavel.selecionado").click(function() {
    //   console.log('expande');
    // });

});
