let taches=[];
let filtreActif = 'toutes';
// chargement des taches
function chargerTaches(){
    const stockes= localStorage.getItem('taches');
    if(stockes){
       taches = JSON.parse(stockes);
    }
}
//fonction de sauvegarde des taches 
function sauvegarder(){
    localStorage.setItem('taches',JSON.stringify(taches));
}
chargerTaches();
// fontion dafficherge en fonction de  la page voulu

function afficherVue(id){
    document.querySelectorAll('.vue').forEach( function(el){

        el.style.display = 'none';
    });
    document.getElementById(id).style.display='block';
}


document.getElementById('btn-ajouter').addEventListener('click',function(){
    afficherVue('formulaire-ajout');
});
document.getElementById('btn-afficher').addEventListener('click',function(){
    afficherVue('liste-taches')
    afficherListe();
})
document.getElementById('btn-retour-accueil').addEventListener('click',function(){
    afficherVue('accueil');
});
document.getElementById('btn-retour-accueil2').addEventListener('click', function(){
    afficherVue('accueil');
});


document.getElementById('form-todo').addEventListener('submit',function(e){
    e.preventDefault();
    const input= document.getElementById('input-tache');
    const texte= input.value.trim();
    if(texte !==''){
        const nouvelleTache ={
            id: Date.now(),
            texte : texte,
            complete :false

        };
        taches.push(nouvelleTache);
        sauvegarder();
        input.value ='';
        afficherVue('liste-taches');
        afficherListe();
    }




});
function afficherListe(){
    const ul = document.getElementById('liste-ul');
    const messageVide=document.getElementById('aucune-tache');

    ul.innerHTML='';
    
    // On filtre le tableau selon le filtre actif
    let tachesFiltrees = [];
    if (filtreActif === 'toutes') {
        tachesFiltrees = taches;
    } else if (filtreActif === 'en-cours') {
        tachesFiltrees = taches.filter(t => !t.complete);
    } else if (filtreActif === 'terminees') {
        tachesFiltrees = taches.filter(t => t.complete);
    }

    if(tachesFiltrees.length===0){
        messageVide.style.display='block';
        return;
    }

    messageVide.style.display='none';

    tachesFiltrees.forEach(function(tache){
        const li= document.createElement('li');
        li.setAttribute('data-id',tache.id);
        li.className='todo-item';
        if(tache.complete){
            li.classList.add('completed');

        }
        li.innerHTML=`
        <label class="  checkbox-wrapper" >
        <input type= "checkbox" class="todo-checkbox"${tache.complete? 'checked':''}>
        <span class=  "checkmark"></span>
        </label>
        <span class="todo-texte">${tache.texte}</span>
        <div class="actions">
        <button class="btn-modifier">✏️ MODIFIER</button> 
        <button class="btn-supprimer">🗑️SUPPRIMER</button> 
        </div>`;
        
        ul.appendChild(li);
    });

}
document.querySelectorAll('.btn-filtre').forEach(btn => {
    btn.addEventListener('click', function() {
        // Mise à jour du filtre actif
        filtreActif = this.getAttribute('data-filtre');

        // On met la classe 'actif' au bouton cliqué et on la retire aux autres
        document.querySelectorAll('.btn-filtre').forEach(b => b.classList.remove('actif'));
        this.classList.add('actif');

        // Réafficher la liste avec le nouveau filtre
        afficherListe();
    });
});

document.getElementById('liste-ul').addEventListener('change',function(e){
    if(e.target.classList.contains('todo-checkbox')){
        const li = e.target.closest('li');
        const id= Number(li.getAttribute('data-id'));
        const tache = taches.find(t=>t.id=== id);
        if(tache){
            tache.complete= e.target.checked
            sauvegarder()
            if(tache.complete){
                li.classList.add('complted');

                
            }else{
                li.classList.remove('completed');
            }
        }
    }
});
document.getElementById('liste-ul').addEventListener('click',function(e){
    if(e.target.classList.contains('btn-supprimer')){
        const li =e.target.closest('li');
        const id = Number(li.getAttribute('data-id'));
         taches= taches.filter(t=>t.id!==id);
         sauvegarder();
         afficherListe();
    }
});
// modification  de la taches
document.getElementById('liste-ul').addEventListener('click',function(e){
    if(e.target.classList.contains('btn-modifier')){
        const li =e.target.closest('li');
        const spanTexte =li.querySelector('.todo-texte');
        const texteActuel = spanTexte.textContent;
        // creation du input
        const input = document.createElement('input');
        input.type='text';
        input.value= texteActuel;
        input.className= 'edit-input';
        spanTexte.replaceWith(input);
        input.focus();
        //sauvegarde de modification

        function sauvegardeModification(){
            const nouveauTexte = input.value.trim();
            if(nouveauTexte!==''){
                const id =Number(li.getAttribute('data-id'));
                const tache = taches.find(t=> t.id===id);
                if(tache){
                    tache.texte = nouveauTexte;
                    sauvegarder();
                }
            }
            afficherListe();
        }
        input.addEventListener('keypress',function(e){
            if(e.key==='Enter'){
                sauvegardeModification();
            }
        });
        input.addEventListener('blur',function(){
            sauvegardeModification();
        });

    }
});
