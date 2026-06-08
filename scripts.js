
document.addEventListener("DOMContentLoaded", function () {
    
 
    const form = document.querySelector("form");
    
    if (form) {
        form.addEventListener("submit", function (event) {
           
            event.preventDefault(); 
            
    
            const nome = form.querySelector('input[type="text"]').value.trim();
            const email = form.querySelector('input[type="email"]').value.trim();
            const mensagem = form.querySelector('textarea').value.trim();

       
            if (nome === "" || email === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos corretamente.");
                return;
            }

            alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`);
  
            form.reset();
        });
    }


    const galeriaImagens = document.querySelectorAll("#galeria img");
    
    galeriaImagens.forEach(img => {
        img.style.transition = "transform 0.3s ease, filter 0.3s ease";
        
        img.addEventListener("mouseenter", () => {
            img.style.transform = "scale(1.05)";
            img.style.filter = "brightness(90%)";
        });
        
        img.addEventListener("mouseleave", () => {
            img.style.transform = "scale(1)";
            img.style.filter = "brightness(100%)";
        });
    });
});