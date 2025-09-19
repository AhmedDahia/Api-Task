const API_URL = "https://dummyjson.com/products";

    async function fetchProducts() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const products = data.products;

        const container = document.getElementById('products-container');
        container.innerHTML = "";

        products.forEach(product => {
          const productCard = `
            <div class="col-md-4 mb-4">
              <div class="card h-100 shadow-sm">
                <img src="${product.thumbnail}" class="card-img-top" alt="${product.title}">
                <div class="card-body text-center">
                  <h5 class="card-title">${product.title}</h5>
                  <p class="card-text text-primary fw-bold">$${product.price}</p>
                </div>
              </div>
            </div>
          `;
          container.innerHTML += productCard;
        });
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchProducts();