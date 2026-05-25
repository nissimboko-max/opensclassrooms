//fonction pour afficher la carte prendre un rendez vous 
export let afficherCarte= function () {
        let bodyElement= document.querySelectorAll('body > *')

        let afficherPopup = document.querySelector('.rendez-vous')

        let btnRendezVous = document.querySelector('#apputamento')

        btnRendezVous.addEventListener('click',()=>{

                let elementRdv = document.querySelectorAll('.add-rdv')
                
                
                elementRdv.forEach(element =>{
                    element.classList.remove('hide')
                    element.classList.add('rendez-vous')
                })
            bodyElement.forEach(element =>{
                
                
            
                if(!element.classList.contains("rendez-vous") ){
                    element.classList.add('hide')
                    let body = document.querySelector('body')
                    body.classList.add('corpscache')
                }else if (element.classList.contains('hide')){
                    element.classList.remove('hide')
                    element.classList.add('styleSais')
                }
                else{
                    
                    element.classList.add('styleSais')
                    
                    }
            })
        })
    }





//fonction pour gerer l'evenement de la validation du formulaire et l'envoi des informations
 export   let validationForm =function(){
        let form = document.querySelector('.rendez-vous form')

        form.addEventListener('submit',(event)=>{
            event.preventDefault()
        })
    }


// fonction pour gerer si les information ont été envoyé
 export  let envoiDuFormulaire= function(){
        let envoiForm= document.querySelector('.rendez-vous input[type="submit"]')

        envoiForm.addEventListener('click',()=>{

    //fermeture de la carte prendre rendez vous  
    let bodyElement= document.querySelectorAll('body > *')
    let afficherPopup = document.querySelector('.rendez-vous')
    bodyElement.forEach(element =>{ 

        if(element.classList.contains("rendez-vous") ){
                element.classList.remove('styleSais')
                element.classList.add('hide')
        }else{
                element.classList.remove('hide')
                }
        let body = document.querySelector('body')
        body.classList.remove('corpscache')
})

//recuperation du contenu des champs  
    let nameInput = document.querySelector('#Nom')
    let valueName=nameInput.value
    console.log(valueName)

    let prenomInput =document.querySelector('#Prenom')
    let valuePrenom= prenomInput.value
    console.log(valuePrenom)

    let dateInput = document.querySelector('#date')
    let valueDate =dateInput.value
    console.log(valueDate)

    
            

            
    

//envoie du message de confirmation
       
        if(valueName==="" || valuePrenom ==="")
            alert('veuillez remplir tout les champs s\'il vous plait ')

        else{
            alert('felicitations '+ valuePrenom +' '+ valueName+' vous venez de prendre un rendez-vous  le '+ valueDate)
        }

})      
}
   
  
 export let champsSelect = function (){
    let select =document.querySelector('select')

   

                select.addEventListener('change',(event)=>{
                   let currentValue = event.target.value
                
                 
                
           
                
                  console.log(currentValue)
            }) 
            
}
    







