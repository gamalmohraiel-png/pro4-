let products = [
    {
        id: 1,
        name: "Satin Hair Tie",
        price: 400,
        category: "tie",
        img: "images/tie1.jpg"
    },
    {
        id: 2,
        name: "Clips",
        price: 150,
        category: "clips",
        img: "images/tie3.jpg"
    },
    {
        id: 3,
        name: "Long Ribbon",
        price: 200,
        category: "ribbon",
        img: "images/tie7.jpg"
    }
    ,{
        id: 4,
        name: "Silver Hairpiece",
        price: 200,
        category: "Hairpiece",
        img: "images/tie4.jpg"
    }

    ,{
        id: 5,
        name: "Dryerbrush",
        price: 200,
        category: "dryer",
        img: "images/tie5.jpg"
    }

    ,{
        id: 6,
        name: "Wooden Brush",
        price: 200,
        category: "Brush",
        img: "images/tie6.jpg"
    }
];

// نخزن السلة في localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list) {
    let container = document.getElementById("productsContainer");
    container.innerHTML = "";

    list.forEach(product => {

        let inCart = cart.some(item => item.id === product.id);

        container.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card shadow-sm">
                    <img src="${product.img}" class="card-img-top">
                    <div class="card-body text-center">
                        <h5 class="card-title">${product.name}</h5>
                        <p>Price: $${product.price}</p>
                        <p>Category: ${product.category}</p>

                        <button 
                            class="btn ${inCart ? 'btn-danger' : 'btn-primary'}"
                            onclick="toggleCart(${product.id})">
                             ${inCart ? 'Remove from Cart' : 'Add to Cart'}
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}

function toggleCart(id) {

    let productIndex = cart.findIndex(item => item.id === id);

    if (productIndex !== -1) {
        // لو موجود في السلة → نشيله
        cart.splice(productIndex, 1);
    } else {
        // لو مش موجود → نضيفه
        let product = products.find(p => p.id === id);
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayProducts(products);
}

function searchProduct() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(input)
    );

    displayProducts(filtered);
}

displayProducts(products);