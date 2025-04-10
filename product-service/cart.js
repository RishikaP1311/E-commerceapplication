// Cart array to store items
let cart = [];

// Load cart from localStorage when page loads
document.addEventListener('DOMContentLoaded', function() {
    try {
        loadCart();
        displayCart();
    } catch (error) {
        console.error('Error loading cart:', error);
    }
});

// Function to add item to cart
function addToCart(name, price, image) {
    try {
        loadCart();
        const item = {
            name: name,
            price: parseInt(price),
            image: image,
            quantity: 1
        };

        const existingItem = cart.find(i => i.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push(item);
        }

        saveCart();
        syncCartWithDatabase();
        displayCart();
        alert('Item added to cart!');
    } catch (error) {
        console.error('Error adding item to cart:', error);
        alert('Could not add item to cart. Please try again.');
    }
}

// Function to save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart:', error);
    }
}

// Function to load cart from localStorage
function loadCart() {
    try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            cart = []; // Initialize empty cart if nothing in localStorage
        }
    } catch (error) {
        console.error('Error loading cart from storage:', error);
        cart = [];
    }
}

// Function to display cart
function displayCart() {
    try {
        loadCart(); // Load latest cart state before displaying
        const cartDiv = document.querySelector('.cart');
        const cartItems = document.getElementById('cart-items');

        // For cart page
        if (cartItems) {
            let html = '';
            let total = 0;

            if (!cart || cart.length === 0) {
                html = '<div class="alert alert-info">Your cart is empty</div>';
            } else {
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    total += itemTotal;
                    html += `
                        <div class="cart-item" style="margin-bottom: 20px; padding: 10px; border: 1px solid #ddd;">
                            <div class="row">
                                <div class="col-sm-3">
                                    <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 100px;">
                                </div>
                                <div class="col-sm-9">
                                    <h4>${item.name}</h4>
                                    <p>Price: ₹${item.price}</p>
                                    <p>Quantity: ${item.quantity}</p>
                                    <p>Total: ₹${itemTotal}</p>
                                    <button class="btn btn-danger btn-sm" onclick="removeFromCart('${item.name}')">Remove</button>
                                </div>
                            </div>
                        </div>
                    `;
                });
            }

            cartItems.innerHTML = html;
            const totalElement = document.getElementById('cart-total');
            if (totalElement) {
                totalElement.textContent = total;
            }
        }

        // For main page
        if (cartDiv) {
            loadCart(); // Reload cart state to ensure it's current
            let html = '';
            if (!cart || cart.length === 0) {
                html = `
                    <div>
                        <h4>Cart is empty</h4>
                        <a href="cart-page.html" class="btn btn-primary">View Cart</a>
                    </div>
                `;
            } else {
                let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
                html = `
                    <div>
                        <h4>Items in cart: ${totalItems}</h4>
                        <a href="cart-page.html" class="btn btn-primary">View Cart</a>
                    </div>
                `;
            }
            cartDiv.innerHTML = html;
        }
    } catch (error) {
        console.error('Error displaying cart:', error);
    }
}

// Function to remove item from cart
function removeFromCart(name) {
    try {
        loadCart();
        cart = cart.filter(item => item.name !== name);
        saveCart();
        syncCartWithDatabase();
        displayCart();
    } catch (error) {
        console.error('Error removing item from cart:', error);
        alert('Could not remove item. Please try again.');
    }
}

// Function to sync cart with database
async function syncCartWithDatabase() {
    try {
        if (!cart || cart.length === 0) {
            // If cart is empty, delete the cart
            const response = await fetch('http://localhost:3000/api/cart', {
                method: 'DELETE'
            });
            if (!response.ok) {
                throw new Error('Failed to delete cart from database');
            }
            return;
        }

        const response = await fetch('http://localhost:3000/api/cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ items: cart })
        });

        if (!response.ok) {
            throw new Error('Failed to sync cart with database');
        }
    } catch (error) {
        console.error('Error syncing cart:', error);
    }
}

// Function to clear cart
async function clearCart() {
    try {
        cart = [];
        localStorage.removeItem('cart');
        
        // Delete cart from database
        const response = await fetch('http://localhost:3000/api/cart', {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to clear cart in database');
        }
        
        displayCart();
        
        // Redirect to index if on cart page
        if (document.getElementById('cart-items')) {
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error clearing cart:', error);
        alert('Could not clear cart. Please try again.');
    }
}

// Function to checkout
async function checkout() {
    try {
        loadCart();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Create order in order service
        const orderData = {
            userId: 'guest',
            items: cart.map(item => ({
                productId: item.productId || 'unknown',
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            })),
            totalAmount: cart.reduce((total, item) => total + (item.price * item.quantity), 0)
        };

        console.log('Sending order data:', orderData);

        // Send order to order service
        const orderResponse = await fetch('http://localhost:3003/api/orders/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });

        const orderResult = await orderResponse.json();
        console.log('Order result:', orderResult);

        if (orderResult.success) {
            // Clear cart
            await clearCart();
            
            // Redirect to order summary
            window.location.href = `http://localhost:3003/orderSummary.html?orderId=${orderResult.orderId}`;
        } else {
            alert('Checkout failed: ' + (orderResult.error || orderResult.message || 'Unknown error'));
        }
    } catch (error) {
        console.error('Checkout error:', error);
        alert('Error during checkout. Please try again.');
    }
}
