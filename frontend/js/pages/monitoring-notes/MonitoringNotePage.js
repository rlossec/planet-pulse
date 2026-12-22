// j'importe ma classe de base pour les pages
import PageComponent from "../../base/PageComponent.js";

export default class MonitoringNotePage extends PageComponent {
  // Formulaire avec novalidate pour gérer la validation en JS et zones d'erreur vides 
  // (#erreur-title, #erreur-date, #erreur-content)
  // il faut mettre les commentaires dans la zone js, sinon ils s'affichent dans les DevTools!!!
  content() {
    return /*html*/`

    <div class="conteneur-principal">
      
      <div class="bloc-entete">
        <h1><strong>Create monitoring note</strong></h1>
      </div>

      <form class="bloc-form" id="noteForm" novalidate>
        
        <div class="ligne-form">
          <label for="title">Title</label>
          <input type="text" class="champ-texte" id="title" placeholder="Enter the title of the monitoring note">

          <span class="erreur" id="erreur-title"></span>
        </div>

        <div class="ligne-form">
          <label for="date">Date</label>
          <input type="text" class="champ-texte" id="date" placeholder="YYYY/MM/DD">

          <span class="erreur" id="erreur-date"></span>
        </div>

        <div class="ligne-form">
          <label for="content">Content</label>
          <textarea class="champ-texte zone-texte" id="content" rows="6" placeholder="Enter note details...."></textarea>
          
          <span class="erreur" id="erreur-content"></span>
        </div>

        <div class="conteneur-boutons">
          <button type="submit" class="bouton-save">Save</button>
          <button type="button" class="bouton-cancel">Cancel</button>
        </div>

      </form>
    </div>
      
    `;
  }

  // je lance la validation quand le composant est affiché sur la page
  connectedCallback() {
    if (super.connectedCallback) {
      super.connectedCallback();
    }

    // je rcupère le formulaire et les champs
    const form = this.querySelector("#noteForm");
    const titreInput = this.querySelector("#title");
    const dateInput = this.querySelector("#date");
    const contentInput = this.querySelector("#content");
    const cancelBtn = this.querySelector(".bouton-cancel");

    // je récpère les 3 zones des messages erreur
    const erreurTitre = this.querySelector("#erreur-title");
    const erreurDate = this.querySelector("#erreur-date");
    const erreurContent = this.querySelector("#erreur-content");

    // si le formulaire n'est pas encore là, ça s'arrete
    if (!form) {
      return;
    }

    // quand je clique sur save
    form.addEventListener("submit", function (event) {
      // ça empêche le rechargement de la page tant que rien n'est vérifié
      event.preventDefault();

      // je recupère ce que le user tape sans les espaces inutiles
      const titre = titreInput.value.trim();
      const date = dateInput.value.trim();
      const content = contentInput.value.trim();

      // je pars du principe que tout est bon au debut
      let toutEstBon = true;

      // jefface les anciennes erreurs avant de vérifier encore
      erreurTitre.textContent = "";
      erreurDate.textContent = "";
      erreurContent.textContent = "";
      titreInput.classList.remove("champ-erreur");
      dateInput.classList.remove("champ-erreur");
      contentInput.classList.remove("champ-erreur");

      // je vérifie le titre
      if (titre === "") {
        erreurTitre.textContent = "Title field is required!";
        titreInput.classList.add("champ-erreur");
        toutEstBon = false;
      }

      // je coupe la date sur les slashs pour vérification du le format YYYY/MM/DD (pour esquiver le fichu regex compliqué pour rien ^^)
      const partiesDate = date.split("/");
      let dateValide = true;

      if (partiesDate.length !== 3) {
        dateValide = false;
      } else {
        const annee = partiesDate[0];
        const mois = partiesDate[1];
        const jour = partiesDate[2];

        if (annee.length !== 4 || mois.length !== 2 || jour.length !== 2) {
          dateValide = false;
        } else if (isNaN(annee) || isNaN(mois) || isNaN(jour)) {
          dateValide = false;
        }
      }

      // e vérifie la date et son format
      if (date === "") {
        erreurDate.textContent = "Date field is required!";
        dateInput.classList.add("champ-erreur");
        toutEstBon = false;
      } else if (!dateValide) {
        erreurDate.textContent = "Please use the YYYY/MM/DD format!";
        dateInput.classList.add("champ-erreur");
        toutEstBon = false;
      }

      // je vrifie le contenu
      if (content === "") {
        erreurContent.textContent = "Content field is required!";
        contentInput.classList.add("champ-erreur");
        toutEstBon = false;
      }

      // si les 3 champs sont bien : confirmmation
      if (toutEstBon) {
        alert("Note successfully saved!");
      }
    });

    // je vide les champs et les erreurs quand le user clique sur cancel
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        form.reset();
        erreurTitre.textContent = "";
        erreurDate.textContent = "";
        erreurContent.textContent = "";
        titreInput.classList.remove("champ-erreur");
        dateInput.classList.remove("champ-erreur");
        contentInput.classList.remove("champ-erreur");
      });
    }
  }
}

customElements.define("monitoring-note-page", MonitoringNotePage);