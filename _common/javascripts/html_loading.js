// Esconde o overflow do body para evitar scroll
document.addEventListener("DOMContentLoaded", function(event) {
  document.getElementsByTagName('body')[0].style.overflow = 'hidden';
  document.getElementsByTagName('body')[0].style.opacity = '0';
  console.log('esconde overflow');
  configuraLoading();
});

  function elementoQueCobre(){
    let pai = document.createElement('div');
    pai.id = 'loadScreen';

    let logoBrinquedoteca = document.createElement('div');
    logoBrinquedoteca.id = 'loadLogoBrinquedoteca';

    let logoUnivesp = document.createElement('div');
    logoUnivesp.id = 'loadLogoUnivesp';

    let barrinhaCaixa = document.createElement('div');
    barrinhaCaixa.id = 'loadBar';

    let barrinha = document.createElement('div');
    barrinha.id = 'loadBarCarregada';

    barrinhaCaixa.appendChild(barrinha);

    pai.appendChild(logoBrinquedoteca);
    pai.appendChild(barrinhaCaixa);
    pai.appendChild(logoUnivesp);

    return(pai);
  }

  document.getElementsByTagName('html')[0].prepend(elementoQueCobre());

  function configuraLoading(){
    var imgs = document.images,
    len = imgs.length,
    counter = 0;

    // console.log('imgs', imgs);

    [].forEach.call( imgs, function( img ) {
      if(img.complete){
        // console.log(img.src)
        incrementCounter();
      }
      else
      img.addEventListener( 'load', incrementCounter, false );
    } );

    let carregado = false;

    function incrementCounter() {
      counter++;
      if ( counter === len ) {
        document.getElementById('loadBarCarregada').style.width = '100%';
        document.getElementById('loadScreen').style.display = 'none';
        document.getElementsByTagName('body')[0].style.opacity = '1';
        document.getElementsByTagName('body')[0].style.overflow = 'auto';
        // document.getElementsByTagName('body')[0].classList.remove("loading");
        let background = document.querySelectorAll('.loadBackgroundImgs img');
        for (var i = 0; i < background.length; i++) {
          background[i].style.display = 'none';
        }
        // Se houver função de início definida, executar
        if (typeof loadCompleto == 'function') {
          loadCompleto();
        }
      }
      else{
        document.getElementById('loadBarCarregada').style.width = (counter/len)*100 + '%';
        console.log(counter/len);
      }
    }
  }
