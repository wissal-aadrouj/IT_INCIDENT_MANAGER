const title=document.getElementById('title');
const category=document.getElementById('category');
const description=document.getElementById('description');
const priority=document.getElementById('priority');
const btn=document.getElementById('submitBtn');
const role=document.getElementById('userRoleBadge');
const menulist=document.querySelector('.menu-list');
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
const logoutBtn=document.getElementById('logoutBtn');
const charCounter=document.getElementById('charCounter');
title.addEventListener('input',()=>{
    charCounter.textContent=`${title.value.length}/25`;
});
role.textContent = currentUser.role.toUpperCase();
if(!currentUser){
    alert("Session expirée, veuillez vous reconnecter.");
    window.location.href="../View/login.html";
}
if(currentUser.role ==='Technicien'){
    menulist.innerHTML = `<li><a href="dashboardT.html"><i class="fas fa-tasks"></i>Liste des incidents </a></li>
                <li class="active"><a href="#"><i class="fas fa-plus-circle"></i> Déclarer Incident</a></li>
                <li><a href="HistoriqueIncidents.html"><i class="fas fa-history"></i> Historique des incidents clôturés</a></li>
                <li><a href="incidentsDeclares.html"><i class="fas fa-list"></i> Liste incidents déclarés</a></li>
                <li><a href="ModifierPass.html"><i class="fas fa-key"></i> Mot de passe</a></li>`;
    role.textContent = "TECHNICIEN";
    role.style.backgroundColor = "#ffa500";
    role.style.color ="#000";
}else if(currentUser.role ==='Client'){
    menulist.innerHTML = `<li><a href="dashboardC.html"><i class="fas fa-home"></i> Accueil</a></li>
                <li class="active"><a href="#"><i class="fas fa-plus-circle"></i> Ajouter Incident</a></li>
                <li><a href="ModifierPass.html"><i class="fas fa-key"></i> Mot de passe</a></li>`;
    role.textContent = "CLIENT"; 
}else if(currentUser.role ==='admin'){
    menulist.innerHTML = `<li ><a href="dashboardA.html"><i class="fas fa-chart-line"></i> Vue d'ensemble d'incidents</a></li>
                <li ><a href="GestionUsers.html"><i class="fas fa-users-cog"></i> Utilisateurs</a></li>
                 <li class="active"><a href="#"><i class="fas fa-plus-circle"></i> Ajouter Incident</a></li>
                <li><a href="AlerteConnec.html"><i class="fas fa-exclamation-triangle"></i> Alertes Connexion</a></li>
                <li><a href="ModifierPass.html"><i class="fas fa-key"></i> Mot de passe</a></li>`;
    role.textContent = "ADMIN";
    role.style.backgroundColor = "#e74c3c";
    role.style.color ="#fff";
}
btn.addEventListener('click',handleSubmit);
async function handleSubmit(e){
    e.preventDefault();
    if (!currentUser) {
        alert("Session expirée, veuillez vous reconnecter.");
        return;
    }

    const titleValue=title.value.trim();
    const descriptionValue=description.value.trim();
    const categoryValue=category.value;
    const priorityValue=priority.value;
    title.value='';
    description.value='';

    
    if (!titleValue || !descriptionValue) {
        alert("Le titre et la description ne peuvent pas être vides !");
        return; // On arrête la fonction ici
    }

    const incidentData={
        titre:titleValue,
        categorie:categoryValue,
        description:descriptionValue,
        priorite:priorityValue,
        createdBy:currentUser.id
    };
    try{
    const response=await fetch('http://localhost:3000/incidents/add',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(incidentData)
    });
    if(response.ok){
        alert("Incident créé avec succès");
        if(currentUser.role === 'admin'){
            window.location.href="../View/dashboardA.html";
        }else if(currentUser.role === 'Technicien'){
            window.location.href="../View/dashboardT.html";
        }else{      
            window.location.href="../View/dashboardC.html";
        }
    }else{
        alert("Erreur lors de la création de l'incident");
    }
}catch(error){
    console.error("Erreur réseau:",error);
    alert("Erreur réseau lors de la création de l'incident");
}}

logoutBtn.addEventListener('click',()=>{
    sessionStorage.removeItem("currentUser");
    window.location.href="../View/login.html";
});