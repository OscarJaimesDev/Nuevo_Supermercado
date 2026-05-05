const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const scrollProductsBtn = document.getElementById("scrollProductsBtn");
const track = document.getElementById("carouselTrack");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");
const slides = Array.from(document.querySelectorAll(".carousel-slide"));
const productCards = Array.from(document.querySelectorAll(".product-card"));
const addButtons = Array.from(document.querySelectorAll(".product-card__button"));

const cart = [];
let currentSlide = 0;
let autoplay;

function formatPrice(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);
}

function renderCart() {
  cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="cart-empty">Todavia no has agregado productos. Usa el boton "Agregar" en cualquier tarjeta.</div>';
    return;
  }

  cartItemsContainer.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item__emoji">${item.emoji}</div>
      <div>
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)} x ${item.quantity}</p>
      </div>
      <button type="button" data-remove="${item.id}">Quitar</button>
    </div>
  `).join("");
}

function addToCart(button) {
  const id = button.dataset.id;
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id,
      name: button.dataset.name,
      price: Number(button.dataset.price),
      emoji: button.dataset.emoji,
      quantity: 1
    });
  }

  renderCart();
  openCart();
}

function removeFromCart(id) {
  const index = cart.findIndex((item) => item.id === id);
  if (index === -1) return;

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }

  renderCart();
}

function filterProducts(query) {
  let visibleCount = 0;
  const normalized = query.trim().toLowerCase();

  productCards.forEach((card) => {
    const matches = card.dataset.name.toLowerCase().includes(normalized) || card.textContent.toLowerCase().includes(normalized);
    card.style.display = matches ? "flex" : "none";
    if (matches) visibleCount += 1;
  });

  emptyState.style.display = visibleCount === 0 ? "block" : "none";
}

function updateCarousel() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  updateCarousel();
}

function startAutoplay() {
  autoplay = setInterval(() => goToSlide(currentSlide + 1), 4500);
}

function resetAutoplay() {
  clearInterval(autoplay);
  startAutoplay();
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("visible");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("visible");
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts(searchInput.value);
});

searchInput.addEventListener("input", () => filterProducts(searchInput.value));

addButtons.forEach((button) => {
  button.addEventListener("click", () => addToCart(button));
});

cartItemsContainer.addEventListener("click", (event) => {
  const id = event.target.dataset.remove;
  if (id) removeFromCart(id);
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

prevSlide.addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  resetAutoplay();
});

nextSlide.addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  resetAutoplay();
});

scrollProductsBtn.addEventListener("click", () => {
  document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
});

renderCart();
updateCarousel();
startAutoplay();
