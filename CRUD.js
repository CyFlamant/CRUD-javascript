const espaceEnregistrerEdition = document.getElementById("espaceEnregistrerEdition");
const btnReset = document.getElementById("btnReset");
const btnDashboard = document.getElementById("btnDashboard");
const champNom = document.getElementById("Name");
const champAge = document.getElementById("Age");
const champEmail = document.getElementById("Email");
const champIdentifiant = document.getElementById("Identifiant");
const divInscrits = document.getElementById("nbInscrits");
const btnAjouterInscription = document.getElementById("btnAjouterInscription");
const formulaire = document.getElementById("formulaire");
const btnListeInscrits = document.getElementById("btnListeInscrits");
const espaceTableau = document.getElementById("espaceTableau");
const tableauInscrits = [];
let nbInscrits = 0;

function enregistrer() {
    let nouveauNom = champNom.value;
    let nouveauAge = champAge.value;
    let nouveauEmail =  champEmail.value;
    let nouveauIdentifiant = champIdentifiant.value;

    const personne = {nom : nouveauNom, age : nouveauAge, email : nouveauEmail, identifiant : nouveauIdentifiant};
    tableauInscrits.push(personne);
    reset();
    formulaire.style.display = "none";
    afficherInscrits();
    afficherInscriptions();
}

function reset() {
    champNom.value = "";
    champAge.value = "";
    champEmail.value = "";
    champIdentifiant.value = "";
}

function afficherInscrits() {
    divInscrits.innerHTML = tableauInscrits.length;
}

function afficherFormulaire() {
    espaceEnregistrerEdition.innerHTML = `<button id="btnEnregistrer">Enregistrer</button>`
    reset();
    formulaire.style.display = "block";
    const btnEnregistrer = document.getElementById("btnEnregistrer");
    btnEnregistrer.addEventListener("click", enregistrer);

}

function afficherInscriptions() {
    espaceTableau.style.display = "block";
    espaceTableau.innerHTML = `<table>
    <thead>
    <tr>
    <th>Nom</th>
    <th>Age</th>
    <th>E-mail</th>
    <th>Identifiant</th>
    <th>Action</th>
    </tr>
    </thead>
    <tbody id = "nouvelleLigne">
    </tbody>
    </table>`;
    const nouvelleLigne = document.getElementById("nouvelleLigne");
    nouvelleLigne.innerHTML = "";

    for (let i = 0; i<tableauInscrits.length; i++) {
        nouvelleLigne.innerHTML += 
        `<tr>
        <td>${tableauInscrits[i].nom}</td>
        <td>${tableauInscrits[i].age}</td>
        <td>${tableauInscrits[i].email}</td>
        <td>${tableauInscrits[i].identifiant}</td>
        <td><button class = "btnSupprimer" data-index = "${i}">Supprimer</button></td>
        <td><button class = "btnEditer" data-index = "${i}">Editer</button></td>
        </tr>`;
    }
    const btnSupprimer = document.querySelectorAll(".btnSupprimer");
    btnSupprimer.forEach(bouton => {
    const index = bouton.getAttribute("data-index");
    bouton.addEventListener("click", () => supprimerLigne(index));
    });

    const btnEditer = document.querySelectorAll(".btnEditer");
    btnEditer.forEach(bouton => {
    const index = bouton.getAttribute("data-index");
    bouton.addEventListener("click", () => editerLigne(index));
    });
}

function supprimerLigne(index) {
    tableauInscrits.splice(index, 1);
    espaceTableau.style.display = "none";
    afficherInscrits();
}

function editerLigne(index) {
    formulaire.style.display = "block";
    champNom.value = tableauInscrits[index].nom;
    champAge.value = tableauInscrits[index].age;
    champEmail.value = tableauInscrits[index].email;
    champIdentifiant.value = tableauInscrits[index].identifiant;   
    espaceEnregistrerEdition.innerHTML = `<button id = "btnEdition">Enregistrer modification</button>`;
    btnEdition.addEventListener("click", () => enregistrerModification());

    function enregistrerModification() {
        tableauInscrits[index].nom = champNom.value;
        tableauInscrits[index].age = champAge.value;
        tableauInscrits[index].email = champEmail.value;
        tableauInscrits[index].identifiant = champIdentifiant.value;
        espaceEnregistrerEdition.innerHTML = `<button id = "btnEnregistrer">Enregistrer</button>`;
        formulaire.style.display = "none";
        espaceTableau.style.display = "none";
    }    
}



btnReset.addEventListener("click", reset);
btnDashboard.addEventListener("click", afficherInscrits);
btnAjouterInscription.addEventListener("click", afficherFormulaire);
btnListeInscrits.addEventListener("click", afficherInscriptions);



