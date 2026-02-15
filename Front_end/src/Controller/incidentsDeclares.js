const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
const incidentTableBody=document.getElementById('incidentTableBody');
const refreshIcon=document.getElementById('refreshIcon');
const filterStatus=document.getElementById('filterStatus');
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
    const response=await fetch('http://localhost:3000/incidents/filterByid',{
    method:'GET',
    headers:{
        'Content-Type':'application/json',
        'userId':currentUser.id
    }
});
incidentTableBody.innerHTML='';
const data=await response.json();
data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
const appliedFilters = data.filter(incident => {
    return filterStatus.value==="all" || incident.status === filterStatus.value;
});
    incidentTableBody.innerHTML = '';
  if(appliedFilters.length === 0){
        const noDataRow = document.createElement('tr');
        noDataRow.innerHTML = `<td colspan="9" style="text-align: center; color: gray;">Aucun incident déclarés pour le moment</td>`;
        incidentTableBody.appendChild(noDataRow);
  }else{ 
    appliedFilters.forEach(element => {
    const row=document.createElement('tr');
    const statusClass=element.status==='en cours'?'status-encours' : 'status-traite';
    if (element.priorite === 'critique') priorityClass = 'priority-critique';
    else if (element.priorite === 'basse') priorityClass = 'priority-basse';
    else priorityClass = 'priority-moyenne';
    row.innerHTML=`
    <td>${element.id}</td>
    <td>${element.titre}</td>
    <td>${element.categorie}</td>
    <td><span class="status-badge ${priorityClass}">${element.priorite}</span></td>
    <td>${element.description}</td>
    <td><span class="status-badge ${statusClass}">${element.status}</span></td>
    <td>${element.assignedTo || 'Non assigné'}</td>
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
