const btnAjoutUser=document.getElementById('openModalBtn');
const userTableBody=document.getElementById('userTableBody');
const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
const refreshIcon=document.getElementById('refreshIcon');
const logoutBtn=document.getElementById('logoutBtn');
if(!currentUser){
    alert("Session expirée, veuillez vous reconnecter.");
    window.location.href="../View/login.html";
}
btnAjoutUser.addEventListener('click',()=>{
    window.location.href="../View/ajoutUser.html";
});

async function fetchUsers(){
    const response=await fetch('http://localhost:3000/users/all',{
        method:'GET',
        headers:{
            'Content-Type':'application/json'
        }
    });
    const data=await response.json();
    userTableBody.innerHTML='';
    data.forEach(user=>{
        const row=document.createElement('tr');
        row.innerHTML=`
            <td>${user.id}</td>
            <td>${user.nom}</td>
            <td>${user.prenom}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${user.statusTechnicien}</td>
        `;
        userTableBody.appendChild(row);
    });

}

fetchUsers();

refreshIcon.addEventListener('click',async()=>{
    refreshIcon.classList.add('fa-spin');
    await fetchUsers();
    setTimeout(() => {
        refreshIcon.classList.remove('fa-spin');
    }, 500);
});

logoutBtn.addEventListener('click',()=>{
    sessionStorage.removeItem("currentUser");
    window.location.href="../View/login.html";
});