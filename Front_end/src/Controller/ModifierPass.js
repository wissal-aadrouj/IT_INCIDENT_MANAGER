const currentPasswordInput = document.getElementById('oldPass');
const newPassInput = document.getElementById('newPass');
const confirmPassInput = document.getElementById('confirmPass');
const btn = document.getElementById('submitBtn');
const userRoleBadge = document.getElementById('userRoleBadge');
const menuList = document.querySelector('.menu-list');
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));


if(!currentUser){
    alert("Session expirée, veuillez vous reconnecter.");
    window.location.href="../View/login.html";
}
checkPassword();
function checkPassword(){
if (currentUser.mustChangePassword) {
    alert("Vous devez changer votre mot de passe avant de continuer.");
    menuList.innerHTML = ''; 
    return;

}

newPassInput.addEventListener('input', () => {
    if (newPassInput.value.length < 6) {
        btn.disabled = true;
        btn.style.opacity = "0.5";
    } else {
        btn.disabled = false;
        btn.style.opacity = "1";
    }
});
userRoleBadge.textContent = currentUser.role.toUpperCase();
if (currentUser.role === 'admin') {
    menuList.innerHTML = `<li><a href="dashboardA.html"><i class="fas fa-chart-line"></i> Vue d'ensemble d'incidents</a></li>
                <li><a href="GestionUsers.html"><i class="fas fa-users-cog"></i> Utilisateurs</a></li>
                 <li><a href="AjoutIncident.html"><i class="fas fa-plus-circle"></i> Ajouter Incident</a></li>
                <li><a href="AlerteConnec.html"><i class="fas fa-exclamation-triangle"></i> Alertes Connexion</a></li>
                <li class="active"><a href="#"><i class="fas fa-key"></i> Mot de passe</a></li>`;
    userRoleBadge.style="background-color: #e74c3c; color: #fff;";
}else if (currentUser.role === 'Technicien') {
    menuList.innerHTML = `<li ><a href="dashboardT.html"><i class="fas fa-tasks"></i>Liste des incidents </a></li>
                <li><a href="AjoutIncident.html"><i class="fas fa-plus-circle"></i> Déclarer Incident</a></li>
                <li><a href="HistoriqueIncidents.html"><i class="fas fa-history"></i> Historique des incidents clôturés</a></li>
                <li><a href="incidentsDeclares.html"><i class="fas fa-list"></i> Liste incidents déclarés</a></li>
                <li class="active" ><a href="#"><i class="fas fa-key"></i> Mot de passe</a></li>`;
    userRoleBadge.style="background-color: #ffa500; color: #000;";
    
}else if(currentUser.role === 'Client'){
    menuList.innerHTML = `<li><a href="dashboardC.html"><i class="fas fa-home"></i> <span>Accueil</span></a></li>
                <li><a href="AjoutIncident.html"><i class="fas fa-plus-circle"></i> <span>Ajouter Incident</span></a></li>
                <li class="active"><a href="ModifierPass.html"><i class="fas fa-key"></i> <span>Mot de passe</span></a></li>`;
}
}
btn.addEventListener('click', handleChangePassword);
async function handleChangePassword(e) {
    e.preventDefault();
    const currentPassword=currentPasswordInput.value.trim();
    const newPass=newPassInput.value.trim();
    const confirmPass=confirmPassInput.value.trim();
    currentPasswordInput.value='';
    newPassInput.value='';
    confirmPassInput.value='';
    if (!currentPassword || !newPass || !confirmPass) {
        alert("Tous les champs sont obligatoires !");
        return;
    }
    if (newPass!== confirmPass) {
        alert("Le nouveau mot de passe et la confirmation ne correspondent pas !");
        return;
    }
    btn.textContent = "Mise à jour ...";
    const passwordData = {
        id: currentUser.id,
        oldPassword: currentPassword,
        newPassword: newPass
    };
    try {
        const response = await fetch('http://localhost:3000/auth/changePassword', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(passwordData)
        });
        const data = await response.json();
        if (data.success) {
            alert("Mot de passe mis à jour avec succès.");
            currentUser.mustChangePassword = false;
            sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
            window.location.href = "../View/login.html";
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error("Erreur réseau:", error);
        alert("Erreur réseau lors de la mise à jour du mot de passe");
    }  
    btn.textContent = "Mettre à jour"; 
}