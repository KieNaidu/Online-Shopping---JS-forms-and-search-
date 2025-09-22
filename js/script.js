const products = [
  { name: "Red T-Shirt", price: 25 },
  { name: "Blue Jeans", price: 50 },
  { name: "Black Sneakers", price: 80 },
  { name: "Green Hat", price: 20 },
  { name: "Yellow Jacket", price: 120 },
  { name: "White Socks", price: 5 }
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");

// Function to render products
function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Price: R${product.price}</p>
    `;
    productList.appendChild(div);
  });
}

// Initial render
renderProducts(products);

// Search functionality
searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
  const sorted = sortProducts(filtered);
  renderProducts(sorted);
});

// Sort functionality
sortSelect.addEventListener("change", () => {
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchInput.value.toLowerCase()));
  const sorted = sortProducts(filtered);
  renderProducts(sorted);
});

// Sort helper function
function sortProducts(list) {
  const sortValue = sortSelect.value;
  if (sortValue === "asc") {
    return list.sort((a, b) => a.price - b.price);
  } else if (sortValue === "desc") {
    return list.sort((a, b) => b.price - a.price);
  }
  return list;
}
