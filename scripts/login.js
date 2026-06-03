//fonction pour afficher la carte login 
export let afficherCarteLogin= function () {
        let bodyElement= document.querySelectorAll('body > *')
        
        let afficherPopup = document.querySelector('.login')
   
        let btnLogin = document.querySelector('#btn-login')
        

        btnLogin.addEventListener('click',()=>{

            let inputCartelogin = document.getElementById('se-connecter')
            inputCartelogin.classList.add('add-log')

            bodyElement.forEach(element =>{
                if(!element.classList.contains("add-log") ){
                    element.classList.add('hide')
                    let body = document.querySelector('body')
                    body.classList.add('corpscache')
                     
                
                }
                else{
                    element.classList.remove('add-log')
                    element.classList.add('login')
                    element.classList.add('styleSais')
                }
            })
        })
    }

    //fonction recuperer le contenu des champs 

 export   let recupererChamps = function (){


        let input =document.querySelectorAll(".add-log input")

        let inputNom = input[0]
       

        let inputSubmit = input[3]
       

        let inputPassword = input[2]
        

        let inputEmail = input[1]
        

        inputSubmit.addEventListener('click',(e)=>{
                e.preventDefault()

        

        

    //fermeture de la carte prendre rendez vous  
    let bodyElement= document.querySelectorAll('body > *')
    let afficherPopup = document.querySelector('.add-log')
    bodyElement.forEach(element =>{ 

        if(element.classList.contains("add-log") ){
                element.classList.remove('add-log')
                element.classList.add('hide')
        }else{
                element.classList.remove('hide')
                }
        let body = document.querySelector('body')
        body.classList.remove('corpscache')
})

 let valueName = document.getElementById('nom-login')
    valueName = valueName.value

let btnLogin = document.querySelector('#btn-login') 

btnLogin.textContent=valueName



        })


    



 }
