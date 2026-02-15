const alertsTableBody = document.getElementById("alertsTableBody");
const refreshIcon = document.getElementById('refreshAlerts');
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));

if (!currentUser) {
    alert("Session expirée, veuillez vous reconnecter.");
    window.location.href = "../View/login.html";
}
if (currentUser.role !== 'admin') {
    alert("Accès refusé. Vous n'êtes pas administrateur.");
    window.location.href = "../View/login.html";
}


async function fetchConnectionAlerts() {
    const response = await fetch('http://localhost:3000/support/connectionAlerts', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const filteredData = data.filter(alert => alert.statut !== 'résolu');
    alertsTableBody.innerHTML = '';
    filteredData.forEach(alert => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${alert.id}</td>
            <td>${alert.email}</td>
            <td>${alert.description}</td>
            <td><span class="status-badge">${alert.statut}</span></td>
            <td>${new Date(alert.createdAt).toLocaleString()}</td>
            <td><button class="btn-primary" onclick="resolveAlert('${alert.id}', '${alert.email}')">Résoudre</button></td>
        `;
        alertsTableBody.appendChild(row);
    });

    if(alertsTableBody.textContent.trim() === ''){
    const noDataRow = document.createElement('tr');
    noDataRow.innerHTML = `<td colspan="6" style="text-align: center; color: gray;">Aucune alerte de connexion en cours</td>`;
    alertsTableBody.appendChild(noDataRow);
}
}

fetchConnectionAlerts();

refreshIcon.addEventListener('click', async () => {
    refreshIcon.classList.add('fa-spin');
    await fetchConnectionAlerts();
    setTimeout(() => {
        refreshIcon.classList.remove('fa-spin');
    }, 500);
});

async function resolveAlert(alertId, alertemail) {
     const Alertdata={
        idalert: alertId,
        email: alertemail
     };
    const response = await fetch(`http://localhost:3000/support/resolveAlert`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(Alertdata)
    });
    if (response.ok) {
        alert("Alerte marquée comme résolue.");
        fetchConnectionAlerts();
    } else {
        alert("Erreur lors de la résolution de l'alerte.");
    }
}