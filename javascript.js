
const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    form.reset();

    const formData = new FormData(form);
    formData.append("access_key", "31bfdf41-f2d9-4a59-a47c-36810c288182");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });
        

        const data = await response.json();

        if (response.ok) {
            alert("Votre message est envoyé avec succès.");
            form.reset('form');
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
    
});



