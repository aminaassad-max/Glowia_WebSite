
// (localStorage, add/remove, etc)
console.log("Cart page loaded");

function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.qty++; 
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart! Click on Shop Now to move to Cart ");
}
document.addEventListener("DOMContentLoaded", function() {
    const searchForm = document.querySelector('form.d-flex'); // le formulaire de recherche
    const searchInput = searchForm.querySelector('input[type="search"]');

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault(); // empêcher le rechargement de la page

        const searchValue = searchInput.value.trim();
        if(searchValue) {
            // Sauvegarder le produit recherché dans le localStorage
            localStorage.setItem("searchProduct", searchValue);
            // Rediriger vers product.html
            window.location.href = "product.html";
        }
    });

    const commentForm = document.getElementById('commentForm');

    if (commentForm) {
        commentForm.addEventListener('submit', function(event) {
            event.preventDefault(); // empêcher le rechargement de la page

            // avoir la valeur du formulaire
            const name = document.getElementById('name').value;
            const comment = document.getElementById('comment').value;

            // Container des commentaires
            const testimonialsContainer = document.querySelector('.d-flex.flex-row.flex-nowrap.overflow-auto');


            if (name && comment && testimonialsContainer) {
                
                // Création de nouvaeu élément (div) de commentaire
                const newComment = document.createElement('div');
                newComment.className = 'p-4 bg-white shadow rounded text-center';
                newComment.style.minWidth = '300px'; 
                newComment.style.flex = '0 0 auto';

                // Contenu du commentaire
                newComment.innerHTML = `
                    <img src="photos/https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3383.jpg?semt=ais_hybrid&w=740&q=80 " class="rounded-circle mb-3" alt="" style="width: 60px; height: 60px; object-fit: cover; opacity:0.5;"> 
                    <h5><b>${name}</b></h5>
                    <p class="text-muted">"${comment}"</p>
                    <div style="color: gold;">★★★★★</div> 
                `;

                testimonialsContainer.appendChild(newComment);
                
                // scroller le commenteire
                testimonialsContainer.scrollLeft = testimonialsContainer.scrollWidth;

                // vider le formulaire
                document.getElementById('name').value = '';
                document.getElementById('comment').value = '';
                
                alert("Thank you for your review! Your comment has been added locally.");
            
            }
        });
    } else {
        console.error("Erreur JS: Le formulaire #commentForm n'a pas été trouvé lors du chargement de la page.");
    }

});
const slider = document.querySelector('.product-slider');
const leftBtn = document.querySelector('.scroll-btn.left');
const rightBtn = document.querySelector('.scroll-btn.right');

leftBtn.addEventListener('click', () => {
  slider.scrollBy({ left: -300, behavior: 'smooth' });
});
rightBtn.addEventListener('click', () => {
  slider.scrollBy({ left: 300, behavior: 'smooth' });
});



