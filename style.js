class DigitalHub {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.products = [];
        this.init();
    }

    init() {
        this.loadProducts();
        this.bindEvents();
        this.updateCartCount();
    }

    async loadProducts() {
        try {
            const response = await fetch('http://localhost:3000/api/products');
            this.products = await response.json();
            this.renderProducts();
        } catch (error) {
            console.error('Failed to load products:', error);
            // Fallback mock data
            this.products = this.getMockProducts();
            this.renderProducts();
        }
    }

    getMockProducts() {
        return [
            {
                id: 1,
                title: "React Masterclass 2024",
                price: 49,
                image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
                description: "Complete React course with hooks, context, and Next.js. 20+ hours of content.",
                size: "2.4 GB",
                format: "Video"
            },
            {
                id: 2,
                title: "Figma UI Kit Pro",
                price: 29,
                image: "https://images.unsplash.com/photo-1615215266624-1b72e9b8093a?w=400&h=300&fit=crop",
                description: "500+ premium UI components for Figma. Fully customizable and responsive.",
                size: "45 MB",
                format: "Figma"
            },
            {
                id: 3,
                title: "Node.js API Boilerplate",
                price: 79,
                image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=300&fit=crop",
                description: "Production-ready Node.js + Express + MongoDB starter kit with authentication.",
                size: "12 MB",
                format: "ZIP"
            },
            {
                id: 4,
                title: "Tailwind CSS Templates",
                price: 39,
                image: "https://images.unsplash.com/photo-1460948975046-609d876c7a9a?w=400&h=300&fit=crop",
                description: "50+ modern Tailwind CSS landing pages and components. Fully responsive.",
                size: "8.2 MB",
                format: "HTML"
            },
            {
                id: 5,
                title: "Python Data Science Kit",
                price: 59,
                image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400&h=300&fit=crop",
                description: "Complete Jupyter notebooks and scripts for data analysis and machine learning.",
                size: "156 MB",
                format: "Jupyter"
            },
            {
                id: 6,
                title: "Notion Templates Pack",
                price: 25,
                image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
                description: "20+ productivity templates for Notion. Perfect for personal and team use.",
                size: "2.1 MB",
                format: "Notion"
            }
        ];
    }

    renderProducts() {
        const grid = document.getElementById('productGrid');
        grid.innerHTML = this.products.map(product => `
            <div class="product-card cursor-pointer overflow-hidden rounded-3xl" onclick="digitalHub.openProductModal(${product.id})">
                <div class="p-8">
                    <img src="${product.image}" alt="${product.title}" class="mb-6">
                    <h3 class="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">${product.title}</h3>
                    <div class="text-3xl font-bold text-primary mb-6">$${product.price}</div>
                    <div class="flex items-center justify-between text-gray-500">
                        <span>${product.size}</span>
                        <span class="px-3 py-1 bg-gray-700 rounded-full text-sm">${product.format}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    openProductModal(id) {
        const product = this.products.find(p => p.id === id);
        if (!product) return;

        document.getElementById('modalProductImage').src = product.image;
        document.getElementById('modalProductTitle').textContent = product.title;
        document.getElementById('modalProductPrice').innerHTML = `$${product.price}`;
        document.getElementById('modalProductDescription').textContent = product.description;
        document.getElementById('modalProductSize').textContent = product.size;
        document.getElementById('modalProductFormat').textContent = product.format;
        document.getElementById('modalPriceValue').textContent = product.price;
        
        document.getElementById('buyNowBtn').onclick = () => this.processPurchase(product);
        document.getElementById('productModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    async processPurchase(product) {
        // Mock payment processing
        document.getElementById('productModal').classList.add('hidden');
        
        try {
            const response = await fetch('http://localhost:3000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productId: product.id,
                    productTitle: product.title,
                    price: product.price,
                    buyerEmail: 'user@example.com' // In real app, get from auth
                })
            });

            const order = await response.json();
            
            // Show success modal with download link
            document.getElementById('downloadLink').href