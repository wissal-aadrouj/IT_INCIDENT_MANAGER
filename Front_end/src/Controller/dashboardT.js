const userName=document.getElementById('userNameDisplay');
const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
const incidentTableBody=document.getElementById('incidentTableBody');
const refreshIcon=document.getElementById('refreshIcon');
const total=document.getElementById('Atraiter');
const assignedCount=document.getElementById('Assignations');
const resolus=document.getElementById('solvedCount');
const filterPriority=document.getElementById('filterPriority');
const filterCategory=document.getElementById('filterCategory');
const logoutBtn=document.getElementById('logoutBtn');
if(!currentUser || currentUser.role !== 'Technicien'){
    alert("Accès refusé. Veuillez vous connecter");
    window.location.href="../View/login.html";
}
userName.textContent=`${currentUser.nom}`;
logoutBtn.addEventListener('click',()=>{
    sessionStorage.removeItem("currentUser");
    window.location.href="../View/login.html";
});


async function fetchAllIncidents(){
    try {
    const response=await fetch('http://localhost:3000/incidents/filterByAssignedTo',{
        method:'GET',
        headers:{
            'Content-Type':'application/json',
            'idUser':currentUser.id
        }
    });

    const data=await response.json();
    data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const appliedFilters = data.filter(incident => {
            const matchPriority = filterPriority.value === "all" || incident.priorite === filterPriority.value;
            const matchCategory = filterCategory.value === "all" || incident.categorie === filterCategory.value;
            const isActive = incident.status === 'en cours' || incident.status === 'assigné';
            const createdByCurrentUser = incident.createdBy !== currentUser.id;
            return matchPriority && matchCategory && isActive && createdByCurrentUser;
        });
        incidentTableBody.innerHTML = '';
  if(appliedFilters.length === 0){
        const noDataRow = document.createElement('tr');
        noDataRow.innerHTML = `<td colspan="9" style="text-align: center; color: gray;">Aucun incident en cours ou assigné</td>`;
        incidentTableBody.appendChild(noDataRow);
  }else{ 
    
        appliedFilters.forEach(element => {
        const row = document.createElement('tr');
        // Détermination de la classe de priorité
      let priorityClass = '';   
      if (element.priorite === 'critique') priorityClass = 'priority-critique';
      else if (element.priorite === 'basse') priorityClass = 'priority-basse';
      else priorityClass = 'priority-moyenne';

    // LOGIQUE DU BOUTON DYNAMIQUE
    let actionButton = '';
    
    // Si l'incident n'est pas encore assigné (assignedTo est vide)
    if (!element.assignedTo) {
        actionButton = `<button class="btn-primary" onclick="assignIncident('${element.id}')">M'assigner</button>`;
    } 
    // Si l'incident est assigné à l'utilisateur actuel et n'est pas résolu
    else if (element.assignedTo === currentUser.id && element.status !== 'résolu') {
        actionButton = `<button class="btn-resolve" onclick="resolveIncident('${element.id}')">Résolu</button>`;
    } 

    row.innerHTML = `
        <td>${element.id}</td>
        <td>${element.titre}</td>
        <td>${element.createdBy}</td>
        <td><span class="status-badge ${priorityClass}">${element.priorite}</span></td>
        <td>${element.categorie}</td>
        <td>${element.description}</td>
        <td>${new Date(element.createdAt).toLocaleString()}</td>
        <td>${actionButton}</td>
    `;
    incidentTableBody.appendChild(row);
    });
}

const pendingIncidents=data.filter(inc=>inc.status==='en cours' && inc.createdBy !== currentUser.id);
total.textContent=pendingIncidents.length;
const assignedIncidents=data.filter(inc=>inc.status==='assigné' && inc.assignedTo === currentUser.id);
assignedCount.textContent=assignedIncidents.length;
const solvedIncidents=data.filter(inc=>inc.status==='résolu' && inc.assignedTo === currentUser.id);
resolus.textContent=solvedIncidents.length;
}catch(error){
    console.error("Erreur lors de la récupération des incidents:", error);
    alert("Erreur réseau lors de la récupération des incidents");
}
}




async function assignIncident(incidentId){
try {
    const response=await fetch('http://localhost:3000/incidents/assign',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            incidentId:incidentId,
            technicianId:currentUser.id
        })
    });
    const data=await response.json();
    alert(data.message);
    fetchAllIncidents();
}catch(error){
    console.error("Erreur lors de l'assignation de l'incident:", error);
    alert("Erreur réseau lors de l'assignation de l'incident");
}}

async function resolveIncident(incidentId){
    try {
        const response=await fetch('http://localhost:3000/incidents/resolve',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({
                incidentId:incidentId
            })
        });
        const data=await response.json();
        alert(data.message);
        fetchAllIncidents();
    }catch(error){
        console.error("Erreur lors de la résolution de l'incident:", error);
        alert("Erreur réseau lors de la résolution de l'incident");
    }
}


fetchAllIncidents();
refreshIcon.addEventListener('click', async () => {
    refreshIcon.classList.add('fa-spin'); 
    await fetchAllIncidents();
    setTimeout(() => {
        refreshIcon.classList.remove('fa-spin');
    }, 500);
    
});

