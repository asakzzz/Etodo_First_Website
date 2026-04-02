
const $ = id => document.getElementById(id);

function toInputDT(dt) {
  return dt ? dt.replace(" ", "T").slice(0, 16) : "";
}

function fromInputDT(dt) {
  return dt ? dt.replace("T", " ") + ":00" : null;
}
// load data func c'est ce qui display les to do list
async function loadData() {
  try {
    const res = await fetch("http://localhost:5500/todos", { 
      method: "GET",
      credentials: "include",
      headers: { "Content-Type": "application/json" }
    });

    if (!res.ok) {
      throw new Error(`Erreur HTTP: ${res.status}`);
    }

    const todos = await res.json();
    const list = $("card-list");
    
    // Vider la liste
    list.innerHTML = "";

    // Vérifier s'il y a des todos
    if (todos.length === 0) {
      list.innerHTML = '<p class="no-data">Aucune tâche pour le moment</p>';
      return;
    }

    // Créer une card pour chaque todo
    todos.forEach(t => {
      const card = document.createElement("article");
      card.className = "card";
      
      // Formater la date si elle existe
      const dueDate = t.due_time ? new Date(t.due_time).toLocaleDateString('fr-FR') : 'Non définie';
      
      // Déterminer la classe CSS selon le status
      const statusClass = t.status.replace(' ', '-');
      
      card.innerHTML = `
        <header class="card-header">
          <h2>${t.title}</h2>
          <span class="status-badge ${statusClass}">${t.status}</span>
        </header>
        <div class="card-body">
          <p class="description">${t.description}</p>
          <p class="due-date">📅 Échéance : ${dueDate}</p>
          <p class="todo-id">ID: ${t.id}</p>
        </div>
      `;
      
      list.appendChild(card);
    });

  } catch (error) {
    console.error("Erreur lors du chargement des todos:", error);
    const list = $("card-list");
    list.innerHTML = '<p class="error">Erreur de chargement des données</p>';
  }
}

// Charger au démarrage
loadData();


// bouton ajouter une to do list 
$("addBtn").onclick = () => $("addModal").classList.remove("hidden");
document.querySelector(".closeAdd").onclick = () => $("addModal").classList.add("hidden");

$("addForm").onsubmit = async e => {
  e.preventDefault();

  const payload = {
    title: $("add_title").value,
    description: $("add_description").value,
    due_time: fromInputDT($("add_due").value),
    status: $("add_status").value,
    user_id: 1
  };

  $("addModal").classList.add("hidden");//could be useful in script index
  loadData();
};

// bouton edit une todo
$("editBtn").onclick = () => $("editModal").classList.remove("hidden");
document.querySelector(".closeEdit").onclick = () => $("editModal").classList.add("hidden");

$("editForm").onsubmit = async e => {
  e.preventDefault();

  const id = $("edit_id").value;

  const payload = {
    title: $("edit_title").value,
    description: $("edit_description").value,
    due_time: fromInputDT($("edit_due").value),
    status: $("edit_status").value,
    user_id: 1
  };

  $("editModal").classList.add("hidden");
  loadData();
};

//delete button, apparait dans tout les modals
$("deleteBtn").onclick = () => $("idModal").classList.remove("hidden");
$("idCancel").onclick = () => $("idModal").classList.add("hidden");

$("deleteForm").onsubmit = async (e) => {
  e.preventDefault();
  const id = $("idInput").value;

  await fetch("http://localhost:5500/todos", {
    method: "DELETE",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: id })
  });

  $("idModal").classList.add("hidden");
  loadData();
};
/* navbar */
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