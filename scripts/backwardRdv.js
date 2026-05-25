// fonction pour faire un retour en arrière dans la carte rendez-vous
 export let backward = function(){
    let btnBackward =document.getElementById('backward')
    let bodyElement =document.querySelectorAll('body > *')
   
    btnBackward.addEventListener('click',()=>{
        bodyElement.forEach(element=>{
            if(element.classList.contains('rendez-vous')){
                element.classList.remove('rendez-vous')
                element.classList.add('hide')

            }
            else{
                element.classList.remove('hide')
               
                //location.reload()
            }
             let body = document.querySelector('body')
             body.classList.remove('corpscache')
        })

    })

    


}

