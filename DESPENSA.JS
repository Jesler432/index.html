 
        const cartButton = document.getElementById('cart-button');
        const cartModal = document.getElementById('cart-modal');
        const closeCartBtn = document.getElementById('close-cart-btn');
        const cartCounter = document.getElementById('cart-counter');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalSpan = document.getElementById('cart-total');
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
        const searchInput = document.getElementById('search-input');
        const productList = document.getElementById('product-list');

        let cart = [];

        // Función para mostrar/ocultar el modal
        cartButton.addEventListener('click', () => {
            cartModal.style.display = 'flex';
        });

        closeCartBtn.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });

        window.addEventListener('click', (event) => {
            if (event.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });

        // Función para actualizar el carrito en el DOM
        const updateCart = () => {
            cartItemsContainer.innerHTML = '';
            let total = 0;
            cartCounter.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

            cart.forEach(item => {
                total += item.price * item.quantity;
                const itemElement = document.createElement('div');
                itemElement.className = 'flex justify-between items-center py-2 border-b last:border-b-0';
                itemElement.innerHTML = `
                    <div>
                        <span class="font-semibold">${item.name}</span>
                        <span class="text-gray-500">(L${item.price.toFixed(2)})</span>
                        <span class="text-orange-500"> x${item.quantity}</span>
                    </div>
                    <button class="remove-from-cart-btn text-red-500 hover:text-red-700 text-xl font-bold leading-none" data-name="${item.name}">&times;</button>
                `;
                cartItemsContainer.appendChild(itemElement);
            });

            cartTotalSpan.textContent = `L ${total.toFixed(2)}`;
        };

        // Función para añadir productos al carrito
        addToCartBtns.forEach(button => {
            button.addEventListener('click', (event) => {
                const productCard = event.target.closest('.product-card');
                const productName = productCard.dataset.name;
                const productPrice = parseFloat(productCard.dataset.price);

                const existingItem = cart.find(item => item.name === productName);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ name: productName, price: productPrice, quantity: 1 });
                }
                updateCart();
            });
        });

        // Función para eliminar productos del carrito
        cartItemsContainer.addEventListener('click', (event) => {
            if (event.target.classList.contains('remove-from-cart-btn')) {
                const productName = event.target.dataset.name;
                const itemIndex = cart.findIndex(item => item.name === productName);

                if (itemIndex > -1) {
                    if (cart[itemIndex].quantity > 1) {
                        cart[itemIndex].quantity -= 1;
                    } else {
                        cart.splice(itemIndex, 1);
                    }
                    updateCart();
                }
            }
        });

        // Función para la barra de búsqueda
        searchInput.addEventListener('keyup', (event) => {
            const searchTerm = event.target.value.toLowerCase();
            const productCards = productList.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                const productName = card.dataset.name.toLowerCase();
                const productTags = card.dataset.tags.toLowerCase();
                const isMatch = productName.includes(searchTerm) || productTags.includes(searchTerm);
                
                if (isMatch) {
                    card.style.display = 'flex';
                    card.style.border = '2px solid #F97316'; /* Resalta con un borde */
                } else {
                    card.style.display = 'none';
                    card.style.border = 'none';
                }
            });
        });

        // Función para convertir URL de YouTube a un formato embed
        const youtubeUrlInput = document.getElementById('youtube-url');
        const youtubeIframe = document.getElementById('youtube-iframe');

        youtubeUrlInput.addEventListener('change', (event) => {
            const url = event.target.value;
            let videoId = '';
            
            // Expresión regular para obtener el ID del video
            const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
            const match = url.match(regExp);

            if (match && match[2].length === 11) {
                videoId = match[2];
                youtubeIframe.src = `https://www.youtube.com/embed/${videoId}`;
            } else {
                // Manejar URL no válida o video no encontrado
                console.error("URL de YouTube inválida");
                youtubeIframe.src = '';
            }
        });

        // Inicializar el carrito en la carga de la página
        document.addEventListener('DOMContentLoaded', updateCart);
