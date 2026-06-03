//fonction mère pour gerer l'affiche  et le non afficha de la carte prendre rendez vous
import { afficherCarte, validationForm, envoiDuFormulaire ,champsSelect} from "./carteRdv.js"

let prendreRendezVous = function(){
   afficherCarte()
    validationForm()
    envoiDuFormulaire() 
    champsSelect()
    
}
prendreRendezVous()


//fonction permettant d'effecter un haut de page grâce à un btn
import { scroll } from "./upBar.js"

scroll()


// fonction pour faire un retour en arrière dans la carte rendez-vous
import { backward } from "./backwardRdv.js"


backward()

//fonction pour afficher la carte se connecter

import { afficherCarteLogin} from "./login.js"

afficherCarteLogin()

import { recupererChamps } from "./login.js"

recupererChamps()