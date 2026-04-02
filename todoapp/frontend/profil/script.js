/* Navbar avec effet de curseur */
const tabs = document.querySelectorAll(".slide-tabs li");
const cursor = document.getElementById("cursor");
const container = document.getElementById("tabs");

tabs.forEach((tab) => {
  tab.addEventListener("mouseenter", () => {
    const rect = tab.getBoundingClientRect();
    cursor.style.left = tab.offsetLeft + "px";
    cursor.style.width = rect.width + "px";
    cursor.style.opacity = "1";
  });
});

container.addEventListener("mouseleave", () => {
  cursor.style.opacity = "0";
});


/* Chargement des données utilisateur */
async function loadData() {
  const id = document.getElementById("idDisplay").value;
  try {
    const res = await fetch(`http://localhost:5500/user/${id}`, { 
      method: "GET",
      credentials: "include",
      headers: { "Content-Type": "application/json" }
    });

    if (!res.ok) {
      throw new Error(`Erreur HTTP: ${res.status}`);
    }

    const user = await res.json();
    console.log(user)
    // Mise à jour du DOM avec les données utilisateur
    document.getElementById("idemail").textContent = `Email : ${user[0].email }`|| 'err';
    document.getElementById("idnom").textContent = `Nom : ${user[0].name}`|| 'err';
    document.getElementById("idprenom").textContent = `Prénom : ${user[0].firstname}` || 'err';
    document.getElementById("id").textContent = `Id : ${user[0].id}` || 'err';
    document.getElementById("idcreated").textContent = `Crée : ${user[0].created_at}` || 'err';
    
    // Mise à jour du message de bienvenue
    const welcomeTitle = document.querySelector(".profil h2");
    if (welcomeTitle) {
      welcomeTitle.textContent = `${user[0].firstname || ''} ${user[0].name || ''}`.trim();
    }
    
    console.log("Données utilisateur chargées avec succès");
    
  } catch (error) {
    console.error("Erreur lors du chargement des données:", error);
    
    // Affichage d'un message d'erreur à l'utilisateur
    document.getElementById("idemail").textContent = "Erreur : Impossible de charger les données";
    document.getElementById("idnom").textContent = "Veuillez vous connecter et créer un utilisateur";
    document.getElementById("idprenom").textContent = "";
    
    // Message dans le titre
    const welcomeTitle = document.querySelector(".profil h2");
    if (welcomeTitle) {
      welcomeTitle.textContent = "Erreur de chargement";
    }
  }
}



/* Appel de loadData au chargement de la page */
window.addEventListener("DOMContentLoaded", () => {
  loadData();
});

// Fonction helper pour raccourcir document.getElementById
function $(id) {
  return document.getElementById(id);
}

$("editForm").onsubmit = async e => {
  e.preventDefault();

  $("editModal").classList.add("hidden");
  loadData();
};

// Delete button
$("deleteBtn").onclick = () => $("idModal").classList.remove("hidden");
$("idCancel").onclick = () => $("idModal").classList.add("hidden");



window.addEventListener("DOMContentLoaded", () => {
  if ($("editBtn"))
    $("editBtn").onclick = () => $("editModal").classList.remove("hidden");

  if ($("displayBtn"))
    $("displayBtn").onclick = () => $("displayModal").classList.remove("hidden");

  if (document.querySelector(".closeEdit"))
    document.querySelector(".closeEdit").onclick = () => $("editModal").classList.add("hidden");

  if ($("deleteBtn"))
    $("deleteBtn").onclick = () => $("idModal").classList.remove("hidden");

  if ($("idCancel"))
    $("idCancel").onclick = () => $("idModal").classList.add("hidden");
const initialId = document.getElementById("idDisplay").value; 
  loadData(initialId)
});