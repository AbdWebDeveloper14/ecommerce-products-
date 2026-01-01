// =====================
// INITIAL / DEFAULT DATA
// =====================
const defaultData = [
    {
        id: Math.ceil(Math.random() * 1000),
        name: "Svmsung Galaxy A32",
        price: "$750",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1PRJuEguVhAocmkjqct480DprxXgxGacJmw&s"
    },
    {
        id: Math.ceil(Math.random() * 1000),
        name: "Laptop",
        price: "$1000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgeOyXSopdVQAZCKYGxgqs9e2079VaMLXQrg&s"
    },
    {
        id: Math.ceil(Math.random() * 1000),
        name: "iPad Pro",
        price: "$570",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVUYq8nKZUP9SzCrJ35iWnVNvCcE_vH3SyrQ&s"
    }
];

// =====================
// GET / SET LOCAL STORAGE
// =====================
let data = JSON.parse(localStorage.getItem("productsData")) || defaultData;
localStorage.setItem("productsData", JSON.stringify(data));

// =====================
// DOM ELEMENTS
// =====================
const container = document.getElementById("product-cards-container");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");

const addMoreBtn = document.getElementById("addmoreCards");
const closeModalBtn = document.getElementById("closemodal");
const saveProductBtn = document.getElementById("addproduct");

// header search & button
const searchInput = document.getElementById("searchInput");
const headerAddBtn = document.getElementById("headerAddBtn");

// =====================
// RENDER PRODUCTS
// =====================
function renderProducts(list = data) {
    container.innerHTML = "";

    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price}</p>
        `;
        container.appendChild(card);
    });
}

renderProducts();

// =====================
// OPEN MODAL (OLD + HEADER)
// =====================
addMoreBtn?.addEventListener("click", openModal);
headerAddBtn?.addEventListener("click", openModal);

function openModal(){
    overlay.style.display = "flex";
    modal.style.display = "flex";
}

// =====================
// CLOSE MODAL
// =====================
closeModalBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    modal.style.display = "none";
});

// =====================
// ADD PRODUCT
// =====================
saveProductBtn.addEventListener("click", () => {
    const name = document.getElementById("newProductName").value.trim();
    const price = document.getElementById("newProductPrice").value.trim();
    const image = document.getElementById("newProductImage").value.trim();

    if (!name || !price || !image) {
        alert("Please fill all fields");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name,
        price,
        image
    };

    data.push(newProduct);

    // update localStorage
    localStorage.setItem("productsData", JSON.stringify(data));

    // re-render
    renderProducts();

    // clear inputs
    document.getElementById("newProductName").value = "";
    document.getElementById("newProductPrice").value = "";
    document.getElementById("newProductImage").value = "";

    // close modal
    overlay.style.display = "none";
    modal.style.display = "none";
});

// =====================
// SEARCH PRODUCTS (NEW)
// =====================
searchInput?.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filteredData = data.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    renderProducts(filteredData);
});
