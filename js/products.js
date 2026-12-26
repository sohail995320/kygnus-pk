// Product Filter Function
function filterProducts(category) {
    const products = document.querySelectorAll('.product-item');
    const buttons = document.querySelectorAll('.category-btn');
    
    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter products
    products.forEach(product => {
        if (category === 'all') {
            product.style.display = 'flex';
        } else {
            if (product.dataset.category === category) {
                product.style.display = 'flex';
            } else {
                product.style.display = 'none';
            }
        }
    });
}