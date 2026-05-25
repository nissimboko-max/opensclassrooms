//fonction pour gerer le bouton haut de la page
  export let scroll =function(){
    let btnHautDePage =document.getElementById("retour-Haut")
   
      window.onscroll = function() {
            // Si on descend de plus de 300px, on montre le bouton
            if (window.scrollY > 100) {
                btnHautDePage.classList.remove("hide");
                btnHautDePage.classList.add('visible')
                
            } else {
                btnHautDePage.classList.remove("visible");
                btnHautDePage.classList.add('hide')
            }
        };
  }

     

