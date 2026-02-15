const nomInput=document.getElementById('nom');
const prenomInput=document.getElementById('prenom');
const emailInput=document.getElementById('email');
const roleInput=document.getElementById('role');
const btn=document.getElementById('btn');
const logoutBtn=document.getElementById('logoutBtn');
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
if (!currentUser) {
    alert("Session expirée, veuillez vous reconnecter.");
    window.location.href="../View/login.html";
}
if(currentUser.role !=='admin'){
    alert("Accès refusé. Vous n'êtes pas administrateur.");
    window.location.href="../View/login.html";
}

btn.addEventListener('click',handleSubmit);

async function handleSubmit(e){
    e.preventDefault();

    const nom=nomInput.value.trim();
    const prenom=prenomInput.value.trim();
    const email=emailInput.value.trim();
    const role=roleInput.value;
    nomInput.value='';
    prenomInput.value='';
    emailInput.value='';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     if (!nom || !prenom || !email || !role) {
        alert("Tous les champs sont obligatoires !");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Veuillez entrer une adresse email valide (ex: nom@entreprise.com)");
        emailInput.style.border = "2px solid red"; // Feedback visuel
        return;
    }


    btn.textContent="Création ...";
    let userData={};
    if(role!=='Technicien'){
    userData={
        nom:nom,
        prenom:prenom,
        email:email,
        role:role
    };
   }else{
    userData={
        nom:nom,
        prenom:prenom,
        email:email,
        role:role,
        statusTechnicien:'libre'
    };
}
   try {
    const response=await fetch('http://localhost:3000/users/add',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(userData)
    });
    const data=await response.json();
    btn.textContent="Confirmer la création";
    if(data.success){
        alert(data.message);
        window.location.href="../View/GestionUsers.html";
    }else{
        alert(data.message);

    }
   }catch(error){
    console.error("Erreur lors de la création de l'utilisateur:", error);
    alert("Erreur lors de la création de l'utilisateur");
    }
    btn.textContent="Confirmer la création";
}  

logoutBtn.addEventListener('click',()=>{
    sessionStorage.removeItem("currentUser");
    window.location.href="../View/login.html";
});