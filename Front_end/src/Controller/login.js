const id=document.getElementById('identifiant');
const mdp=document.getElementById('password');
const btn=document.getElementById('btn');
const msg=document.getElementById('msg');

btn.addEventListener('click',handleClick);
async function handleClick(e){
    e.preventDefault();
    const identifiant=id.value;
    const password=mdp.value;
    id.value='';
    mdp.value='';
    if(!identifiant.trim() || !password.trim()){
        alert("Veuiller remplir vos informations !");
        return;
    }
    

    const response=await fetch('http://localhost:3000/auth/login',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            id:identifiant,
            password:password
        })
    });
    const data=await response.json();
     if(data.success){
        msg.style.color="#2efd6d";
        msg.textContent=data.message;
        sessionStorage.setItem("currentUser",JSON.stringify(data.user));
        await new Promise(resolve => setTimeout(resolve, 1000));
        if(data.user.role==='admin'){
            window.location.href="../View/dashboardA.html";
        }else{
            if(!data.user.mustChangePassword){
                data.user.role === 'Client' ? window.location.href="../View/dashboardC.html" : window.location.href="../View/dashboardT.html";
            }else{
                window.location.href="../View/ModifierPass.html";
            }
        }
        
    } else{
        
        msg.textContent = data.message;
        msg.style.color='red';

    }}