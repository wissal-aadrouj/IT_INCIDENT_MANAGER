const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
const welcomeMsg = document.getElementById('userNameDisplay');
const userRoleBadge = document.getElementById('userRoleBadge');
const total=document.getElementById('totalCount');
const enCours=document.getElementById('pendingCount');
const resolus=document.getElementById('solvedCount');
const btnrefresh=document.getElementById('refreshIcon');
const incidentList=document.getElementById('incidentTableBody');

welcomeMsg.textContent = `${currentUser.nom}`;
userRoleBadge.textContent = currentUser.role.toUpperCase();
fetchIncidentStats();
async function fetchIncidentStats(){
try{
const response=await fetch('http://localhost:3000/incidents/filterByid',{
    method:'GET',
    headers:{
        'Content-Type':'application/json',
        'userId':currentUser.id
    }
});
incidentList.innerHTML='';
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
    incidentList.appendChild(row);

});
total.textContent=data.length;
const pendingIncidents=data.filter(inc=>inc.status==='en cours');
enCours.textContent=pendingIncidents.length;
const solvedIncidents=data.filter(inc=>inc.status==='traité');
resolus.textContent=solvedIncidents.length;
}
}catch(error){
    console.error("Erreur lors de la récupération des incidents:", error);
    alert("Erreur réseau lors de la récupération des incidents");
}
}


btnrefresh.addEventListener('click', async () => {
    // Ajouter une animation de rotation à l'icône
    btnrefresh.classList.add('fa-spin'); 
    
    await fetchIncidentStats(); // Recharge les données
    
    // Arrête l'animation après 500ms
    setTimeout(() => {
        btnrefresh.classList.remove('fa-spin');
    }, 500);
});

