const emailInput = document.getElementById('userEmail');
const messageInput = document.getElementById('description');
const typeOfProblem = document.getElementById('issueType');
const Btn = document.getElementById('submitBtn');
Btn.addEventListener('click', handleContactAdmin);

async function handleContactAdmin(e) {
    e.preventDefault();
    const email = emailInput.value;
    const message = messageInput.value;
    const issueType = typeOfProblem.value;
    if (!email.trim() || !message.trim() || !issueType) {
        alert("Tous les champs sont obligatoires !");
        return;
    }  
    emailInput.textContent = '';
    messageInput.textContent = '';
    const problemData = {
        email: email,
        description: message
    };
    Btn.textContent = "Envoi en cours...";
    emailInput.value = '';
    messageInput.value = '';
    if(issueType === 'MDPO'){
        try{
        const response = await fetch('http://localhost:3000/support/sendPasswordIssue', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(problemData)
        });
        const data = await response.json();
        console.log(data);
        if (data.success) {
            alert(data.message);
            window.location.href = "../View/login.html";
        } else {
            alert(data.message);
        }
        }catch (error) {
        console.error("Erreur réseau:", error);
         alert("Erreur lors de l'envoi du message à l'administrateur.");
        }
    }else{
    
    try {
        const response = await fetch('http://localhost:3000/support/sendProblem', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(problemData)
        });
        if (response.ok) {
            alert("Votre message a été envoyé à l'administrateur avec succès.");
        } else {
            alert("Erreur lors de l'envoi du message à l'administrateur.");
        }
    } catch (error) {
        console.error("Erreur réseau:", error);
        alert("Erreur réseau lors de l'envoi du message à l'administrateur.");
    }
    Btn.innerHTML = "<span>Envoyer la demande</span><i class='fas fa-paper-plane'></i>";
}       

}