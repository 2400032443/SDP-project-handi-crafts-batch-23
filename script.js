// Product Management System
let products = JSON.parse(localStorage.getItem('products')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// Sample orders data
const sampleOrders = [
    {
        id: 1,
        orderNumber: '001',
        product: 'Handwoven Bamboo Basket',
        customer: 'John Doe',
        status: 'pending',
        price: 850,
        date: '2024-11-01'
    },
    {
        id: 2,
        orderNumber: '002',
        product: 'Traditional Clay Pottery',
        customer: 'Jane Smith',
        status: 'completed',
        price: 1200,
        date: '2024-10-28'
    },
    {
        id: 3,
        orderNumber: '003',
        product: 'Tribal Silver Necklace',
        customer: 'Mike Wilson',
        status: 'pending',
        price: 2500,
        date: '2024-11-02'
    }
];

// Sample products data - matching your photos
const sampleProducts = [
    {
        id: 1,
        name: "Multi-Strand Beaded Bracelet",
        price: 850,
        category: "jewelry",
        image: "images/beaded-bracelet.jpg",
        description: "Vibrant multi-strand beaded bracelet featuring colorful wooden beads, seed beads, and metallic accents. Intricate woven pattern with geometric diamond motifs in bright yellow, blue, purple, and red against a dark background."
    },
    {
        id: 2,
        name: "Carved Tribal Wooden Mask",
        price: 2200,
        category: "woodwork",
        image: "images/wooden-mask.jpg",
        description: "Richly detailed carved wooden mask with vibrant painted accents. Features a multi-layered headdress with geometric patterns, stylized facial features, carved teeth, and ornate earrings with tassels. A traditional ceremonial piece representing cultural heritage."
    },
    {
        id: 3,
        name: "Ornate Copper Cooking Pot",
        price: 1500,
        category: "pottery",
        image: "images/copper-pot.jpg",
        description: "Large round copper pot with ornate embossed lid featuring sunburst patterns. Polished copper with warm reddish-brown hue and traditional riveted handles. Perfect for traditional cooking methods."
    },
    {
        id: 4,
        name: "Terracotta Vase with Carved Patterns",
        price: 1200,
        category: "pottery",
        image: "images/clay-vase.jpg",
        description: "Beautiful terracotta vase with earthy reddish-brown finish. Features horizontal incised lines and a prominent band with stylized carved motifs resembling palm fronds and starbursts. Handcrafted with traditional techniques."
    },
    {
        id: 5,
        name: "Intricately Carved Wooden Bowl",
        price: 950,
        category: "woodwork",
        image: "images/wooden-bowl.jpg",
        description: "Elegant hand-carved wooden bowl with rich brown wood grain. Intricate dark carvings encircle the exterior featuring stylized floral and star motifs in geometric patterns. Smooth interior, perfect for serving or decoration."
    },
    {
        id: 6,
        name: "Handwoven Bamboo Basket with Lid",
        price: 850,
        category: "textiles",
        image: "images/bamboo-basket.jpg",
        description: "Beautifully crafted handwoven bamboo basket with matching lid. Open rectangular weave pattern allowing light to filter through, with reinforced rim and cylindrical bamboo handle. Golden-brown hue with natural texture."
    },
    {
        id: 7,
        name: "Geometric Patterned Handwoven Rug",
        price: 1800,
        category: "textiles",
        image: "images/handwoven-rug.jpg",
        description: "Traditional handwoven rug with intricate geometric patterns in earthy tones. Features interlocking shapes in beige, cream, and brown with muted blue and red accents. Finished with decorative borders and fringe edges."
    },
    {
        id: 8,
        name: "Decorative Terracotta Pot",
        price: 1100,
        category: "pottery",
        image: "images/terracotta-pot.jpg",
        description: "Unglazed terracotta pot with wide rounded body and flared rim. Intricate dark brown decorative patterns carved into surface including wave-like scrolls and interconnected geometric swirls. Earthy reddish-brown clay finish."
    },
    {
        id: 9,
        name: "Ornate Silver Tribal Necklace",
        price: 2500,
        category: "jewelry",
        image: "images/silver-necklace.jpg",
        description: "Broad collar-style silver necklace with intricate geometric patterns. Features concentric bands of interlocking zig-zags, raised dots, and complex tribal motifs. Scalloped bottom edge with stylized symbols. Aged silver with oxidized details."
    },
    {
        id: 10,
        name: "Patterned Tribal Woven Shawl",
        price: 1800,
        category: "textiles",
        image: "images/tribal-shawl.jpg",
        description: "Richly patterned multi-colored shawl with complex geometric and tribal-inspired designs. Warm color palette of deep reds, burnt oranges, browns, and dark green with gold, cream, and black accents. Traditional woven textile with handcrafted feel."
    }
];

// Initialize products if empty or update image paths
function initializeProducts() {
    if (products.length === 0) {
        products = [...sampleProducts];
        localStorage.setItem('products', JSON.stringify(products));
    } else {
        // Update existing products with new image paths from sampleProducts
        const updatedProducts = products.map(product => {
            const matchingSample = sampleProducts.find(sample => sample.id === product.id);
            if (matchingSample) {
                // Update image path and description to match new photos
                return {
                    ...product,
                    image: matchingSample.image,
                    name: matchingSample.name,
                    description: matchingSample.description
                };
            }
            return product;
        });
        products = updatedProducts;
        localStorage.setItem('products', JSON.stringify(products));
    }
    displayProducts();
}

// Initialize orders
function initializeOrders() {
    if (orders.length === 0) {
        orders = [...sampleOrders];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    displayOrders();
}

// Display orders in artisan dashboard
function displayOrders() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p style="text-align: center; padding: 1rem; color: var(--text-light);">No orders yet.</p>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-item">
            <h4>Order #${order.orderNumber}</h4>
            <p><strong>Product:</strong> ${order.product}</p>
            <p><strong>Customer:</strong> ${order.customer}</p>
            <p><strong>Price:</strong> ₹${order.price}</p>
            <p><strong>Date:</strong> ${order.date}</p>
            <p>Status: <span class="status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></p>
            <button class="btn btn-small" onclick="updateOrderStatus(${order.id})">Update Status</button>
        </div>
    `).join('');
}

// Update order status
function updateOrderStatus(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const currentStatus = order.status;
    let newStatus;
    
    if (currentStatus === 'pending') {
        newStatus = 'completed';
    } else if (currentStatus === 'completed') {
        newStatus = 'pending';
    } else {
        newStatus = 'pending';
    }
    
    order.status = newStatus;
    localStorage.setItem('orders', JSON.stringify(orders));
    displayOrders();
    
    alert(`Order #${order.orderNumber} status updated to ${newStatus}!`);
}

// Display products in the shop
function displayProducts(filteredProducts = null) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    const productsToShow = filteredProducts || products;
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-light);">No products found.</p>';
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.image ? 
                    `<img src="./${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.onerror=null; this.parentElement.innerHTML='<i class=\\'fas fa-gem\\'></i>';" loading="lazy">` :
                    `<i class="fas fa-gem"></i>`
                }
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <p class="product-description">${product.description}</p>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Add product from form
document.addEventListener('DOMContentLoaded', function() {
    // Clear old product data on first load to ensure fresh images
    const lastUpdate = localStorage.getItem('lastImageUpdate');
    const currentVersion = '2.0'; // Increment this if images change
    if (!lastUpdate || lastUpdate !== currentVersion) {
        localStorage.removeItem('products');
        localStorage.setItem('lastImageUpdate', currentVersion);
    }
    
    initializeProducts();
    initializeOrders();
    updateCartDisplay();
    
    // Product form submission
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('productName').value;
            const price = parseFloat(document.getElementById('productPrice').value);
            const image = document.getElementById('productImage').value;
            const description = document.getElementById('productDescription').value;
            const category = document.getElementById('productCategory')?.value || 'textiles';
            
            const newProduct = {
                id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
                name: name,
                price: price,
                category: category,
                image: image,
                description: description
            };
            
            products.push(newProduct);
            localStorage.setItem('products', JSON.stringify(products));
            
            // Clear form
            productForm.reset();
            
            // Show success message
            alert('Product added successfully!');
            
            // Update display if on shop page
            if (window.location.hash === '#shop' || document.getElementById('productsGrid')) {
                displayProducts();
            }
        });
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchProducts');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterProducts();
        });
    }
    
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            filterProducts();
        });
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Thank you for your purchase! Your order has been placed.');
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
        });
    }
    
    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (navMenu) navMenu.classList.remove('active');
            }
        });
    });
});

// Filter products by category and search
function filterProducts() {
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const searchTerm = document.getElementById('searchProducts')?.value.toLowerCase() || '';
    
    let filtered = products;
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(product => product.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filtered);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    alert(`${product.name} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 1rem;">Your cart is empty.</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} x ${item.quantity}</p>
            </div>
            <div>
                <strong>₹${item.price * item.quantity}</strong>
                <button class="btn btn-small" onclick="removeFromCart(${item.id})" style="margin-left: 10px;">Remove</button>
            </div>
        </div>
    `).join('');
    
    cartTotal.textContent = total.toLocaleString('en-IN');
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

// Admin functions
function viewAllProducts() {
    const adminProducts = document.getElementById('adminProducts');
    if (!adminProducts) return;
    
    if (products.length === 0) {
        adminProducts.innerHTML = '<p>No products available.</p>';
        return;
    }
    
    adminProducts.innerHTML = products.map(product => `
        <div style="border: 1px solid var(--light-earth); padding: 1rem; margin-bottom: 1rem; border-radius: 8px;">
            <h4>${product.name}</h4>
            <p><strong>Price:</strong> ₹${product.price}</p>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Description:</strong> ${product.description}</p>
            <button class="btn btn-small" onclick="deleteProduct(${product.id})">Delete</button>
        </div>
    `).join('');
}

function addSampleProducts() {
    // Force update with new image paths
    products = [...sampleProducts];
    localStorage.setItem('products', JSON.stringify(products));
    alert('Products updated with new images!');
    
    // Update display
    if (document.getElementById('productsGrid')) {
        displayProducts();
    }
    if (document.getElementById('adminProducts')) {
        viewAllProducts();
    }
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        
        // Remove from cart if present
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update displays
        if (document.getElementById('productsGrid')) {
            displayProducts();
        }
        if (document.getElementById('adminProducts')) {
            viewAllProducts();
        }
        updateCartDisplay();
    }
}

