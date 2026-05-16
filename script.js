// Obtenir la liste des étudiants depuis le localStorage
function getEtudiants() {
    const data = localStorage.getItem("etudiants");
    return data ? JSON.parse(data) : [];
}

// Sauvegarder la liste dans le localStorage
function setEtudiants(liste) {
    localStorage.setItem("etudiants", JSON.stringify(liste));
}

// Page saisie.html : affichage instantané + enregistrement
if (document.getElementById("formNotes")) {
    const form = document.getElementById("formNotes");
    const resultatDiv = document.getElementById("resultatInstantane");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = document.getElementById("nom").value;
        const note1 = parseFloat(document.getElementById("note1").value);
        const note2 = parseFloat(document.getElementById("note2").value);

        const moyenne = (note1 + note2) / 2;
        const decision = moyenne >= 10 ? "Admis" : "Ajourné";
        const mention = moyenne >= 16 ? "Très Bien"
                    : moyenne >= 14 ? "Bien"
                    : moyenne >= 12 ? "Assez Bien"
                    : moyenne >= 10 ? "Passable"
                    : "-";

        // Affichage immédiat
        resultatDiv.innerHTML = `
            <p><strong>Étudiant : ${nom}</strong></p>
            <p>Note 1 : ${note1}, Note 2 : ${note2}</p>
            <p><strong>Moyenne : ${moyenne.toFixed(1)}</strong></p>
            <p><strong>Décision : ${decision}</strong></p>
            <p>Mention : ${mention}</p>
        `;

        // Ajouter dans la liste
        const liste = getEtudiants();
        liste.push({ nom, note1, note2, moyenne, decision, mention });
        setEtudiants(liste);
    });
}

// Page resultats.html : affichage + suppression
if (document.getElementById("tableResultats")) {
    const tbody = document.querySelector("#tableResultats tbody");
    const btnSupprimerTout = document.getElementById("btnSupprimerTout");

    function afficherEtudiants() {
        const liste = getEtudiants();  
        tbody.innerHTML = "";

        liste.forEach((etud, index) => {
            const tr = document.createElement("tr");
            tr.className = etud.decision === "Admis" ? "admis" : "ajourne";

            tr.innerHTML = `
                <td>${etud.nom}</td>
                <td>${etud.note1}</td>
                <td>${etud.note2}</td>
                <td>${etud.moyenne.toFixed(1)}</td>
                <td>${etud.decision}</td>
                <td>
                    <button type="button" onclick="supprimerEtudiant(${index})">Supprimer</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    window.supprimerEtudiant = function(index) {
        const liste = getEtudiants();
        liste.splice(index, 1);
        setEtudiants(liste);
        afficherEtudiants();
    };

    btnSupprimerTout.addEventListener("click", function() {
        if (confirm("Supprimer tous les étudiants ?")) {
            setEtudiants([]);
            afficherEtudiants();
        }
    });

    // Chargement au chargement de la page
    afficherEtudiants();
}