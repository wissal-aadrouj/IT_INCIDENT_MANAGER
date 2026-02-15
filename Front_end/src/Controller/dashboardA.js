const total=document.getElementById('totalCount');
const enCours=document.getElementById('pendingCount');
const resolus=document.getElementById('solvedCount');
const btnrefresh=document.getElementById('refreshIcon');
const incidentList=document.getElementById('incidentTableBody');
const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
const logoutBtn=document.getElementById('logoutBtn');
const welcomeMsg = document.getElementById('userNameDisplay');
const filterPriority=document.getElementById('filterPriority');
const filterCategory=document.getElementById('filterCategory');
const filterStatus=document.getElementById('filterStatus');
if(!currentUser || currentUser.role !== 'admin'){
    alert("Accès refusé. Veuillez vous connecter en tant qu'administrateur.");
    window.location.href="../View/login.html";
}
logoutBtn.addEventListener('click',()=>{
    sessionStorage.removeItem("currentUser");
    window.location.href="../View/login.html";
});
welcomeMsg.textContent = `${currentUser.nom}`;
userRoleBadge.textContent = currentUser.role.toUpperCase();
const stats=[];
async function fetchIncidentStats(){
const response=await fetch('http://localhost:3000/incidents/all',{
    method:'GET',
    headers:{
        'Content-Type':'application/json'
    }
});
incidentList.innerHTML='';
const data=await response.json();
data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
const appliedFilters = data.filter(incident => {
    const matchPriority = filterPriority.value === "all" || incident.priorite === filterPriority.value;
    const matchCategory = filterCategory.value === "all" || incident.categorie === filterCategory.value;
    const matchStatus = filterStatus.value === "all" || incident.status === filterStatus.value;
    
    return matchPriority && matchCategory && matchStatus;
});

incidentList.innerHTML = '';
stats.length = 0;
  if(appliedFilters.length === 0){
        const noDataRow = document.createElement('tr');
        noDataRow.innerHTML = `<td colspan="9" style="text-align: center; color: gray;">Aucun incident ne correspond aux filtres sélectionnés</td>`;
        incidentList.appendChild(noDataRow);
  }else{ 
     appliedFilters.forEach(element => {
    const row=document.createElement('tr');
    const statusClass=element.status==='en cours'?'status-encours' : 'status-traite';
    let priorityClass='';   
    if (element.priorite === 'critique') priorityClass = 'priority-critique';
    else if (element.priorite === 'basse') priorityClass = 'priority-basse';
    else priorityClass = 'priority-moyenne';
    row.innerHTML=`
    <td>${element.id}</td>
    <td>${element.titre}</td>
    <td>${element.createdBy}</td>
    <td>${element.categorie}</td>
    <td><span class="status-badge ${priorityClass}">${element.priorite}</span></td>
    <td>${element.description}</td>
    <td><span class="status-badge ${statusClass}">${element.status}</span></td> 
    <td>${element.assignedTo || 'Non assigné'}</td>
    <td>${new Date(element.createdAt).toLocaleString()}</td>
    `;
    incidentList.appendChild(row);
});
  }

total.textContent=data.length;
const pendingIncidents=data.filter(inc=>inc.status==='en cours');
enCours.textContent=pendingIncidents.length;
const solvedIncidents=data.filter(inc=>inc.status==='résolu');
resolus.textContent=solvedIncidents.length;

stats.push(data.filter(inc=>inc.categorie==='Réseau').length);
stats.push(data.filter(inc=>inc.categorie==='Matériel').length);
stats.push(data.filter(inc=>inc.categorie==='Logiciel').length);
stats.push(data.filter(inc=>inc.categorie==='Sécurité').length);
stats.push(data.filter(inc=>inc.categorie==='Autre').length);

renderChart(stats);

}

fetchIncidentStats();
btnrefresh.addEventListener('click', async () => {
    // Ajouter une animation de rotation à l'icône
    btnrefresh.classList.add('fa-spin');

    // Rafraîchir les données
    fetchIncidentStats();
    renderChart(stats);
    // Retirer l'animation après 1 seconde
    setTimeout(() => {
        btnrefresh.classList.remove('fa-spin');
    }, 1000);
});

function renderChart(stats) {
    const ctx = document.getElementById('incidentChart').getContext('2d');
    
    // On détruit l'ancien graphique s'il existe pour éviter les superpositions au refresh
    if (window.myAdminChart) {
        window.myAdminChart.destroy();
    }

    window.myAdminChart = new Chart(ctx, {
        type: 'bar', // CHANGEMENT ICI : 'line' devient 'bar'
        data: {
            labels: ['Réseau', 'Matériel', 'Logiciel','Sécurité','Autre'],
            datasets: [{
                label: 'Volume d\'incidents',
                data: stats,
                // On peut mettre une couleur différente par barre si on veut
                backgroundColor: [
                    'rgba(0, 255, 255, 0.6)', // Cyan pour Réseau
                    'rgba(255, 165, 0, 0.6)', // Orange pour Matériel
                    'rgba(0, 255, 0, 0.6)',   // Vert pour Logiciel
                    'rgba(231, 76, 60, 0.6)',  // Rouge pour Sécurité
                    'rgba(255, 0, 255, 0.6)'   // Magenta pour Autre

                ],
                borderColor: [
                    '#00ffff',
                    '#ffa500',
                    '#00ff00',
                    '#e74c3c',
                    '#ff00ff'
                ],
                borderWidth: 2,
                borderRadius: 5, // Ajoute des coins arrondis aux barres pour un look moderne
            }]
        },
        options: {
            responsive: true,
            plugins: { 
                legend: { display: false } // On cache la légende car les couleurs parlent d'elles-mêmes
            },
            scales: {
                y: { 
                    beginAtZero: true,
                    ticks: { color: '#fff' }, 
                    grid: { color: 'rgba(255,255,255,0.1)' } 
                },
                x: { 
                    ticks: { color: '#fff' }, 
                    grid: { display: false } 
                }
            }
        }
    });
}
















































