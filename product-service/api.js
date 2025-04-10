const API_URL = 'http://localhost:3001/api';

// Function to fetch all products
async function getProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

// Function to fetch products by category
async function getProductsByCategory(category) {
    try {
        const response = await fetch(`${API_URL}/products/${category}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

// Function to create an order
async function createOrder(orderData) {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
}

// Function to get order by ID
async function getOrder(orderId) {
    try {
        const response = await fetch(`${API_URL}/orders/${orderId}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching order:', error);
        throw error;
    }
}

async function handleCheckout() {
    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const result = await response.json();
        
        if (result.success) {
            // Redirect to order summary page
            window.location.href = result.redirectUrl;
        } else {
            alert('Checkout failed: ' + result.message);
        }
    } catch (error) {
        console.error('Checkout error:', error);
        alert('Error during checkout');
    }
}
