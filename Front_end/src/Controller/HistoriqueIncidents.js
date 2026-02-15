const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
const incidentTableBody=document.getElementById('incidentTableBody');
const refreshIcon=document.getElementById('refreshIcon');
const filterPriority=document.getElementById('filterPriority');
const filterCategory=document.getElementById('filterCategory');
const logoutBtn=document.getElementById('logoutBtn');
if(!currentUser || currentUser.role !== 'Technicien'){
    alert("Accès refusé. Veuillez vous connecter");
    window.location.href="../View/login.html";
}
logoutBtn.addEventListener('click',()=>{
    sessionStorage.removeItem("currentUser");
    window.location.href="../View/login.html";
});

fetchAllIncidents();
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
            const isActive = incident.status === 'résolu';
            const createdByCurrentUser = incident.createdBy !== currentUser.id;
            return matchPriority && matchCategory && isActive && createdByCurrentUser;
        });
        incidentTableBody.innerHTML = '';
  if(appliedFilters.length === 0){
        const noDataRow = document.createElement('tr');
        noDataRow.innerHTML = `<td colspan="9" style="text-align: center; color: gray;">Aucun incident clôturé </td>`;
        incidentTableBody.appendChild(noDataRow);
  }else{ 
    
        appliedFilters.forEach(element => {
        const row = document.createElement('tr');
        // Détermination de la classe de priorité
      let priorityClass = '';   
      if (element.priorite === 'critique') priorityClass = 'priority-critique';
      else if (element.priorite === 'basse') priorityClass = 'priority-basse';
      else priorityClass = 'priority-moyenne';


    row.innerHTML = `
        <td>${element.id}</td>
        <td>${element.titre}</td>
        <td>${element.createdBy}</td>
        <td><span class="status-badge ${priorityClass}">${element.priorite}</span></td>
        <td>${element.categorie}</td>
        <td>${element.description}</td>
        <td>${new Date(element.createdAt).toLocaleString()}</td>
    `;
    incidentTableBody.appendChild(row);
    });
}

}catch(error){
    console.error("Erreur lors de la récupération des incidents:", error);
    alert("Erreur réseau lors de la récupération des incidents");
}
}


refreshIcon.addEventListener('click', async () => {
    refreshIcon.classList.add('fa-spin'); 
    await fetchAllIncidents();
    setTimeout(() => {
        refreshIcon.classList.remove('fa-spin');
    }, 500);
    
});
