
const medicines = [
  {id:1,name:"Paratsetamol",desc:"500 mg • 10 dona",price:12000,emoji:"💊",cat:"Og‘riq qoldiruvchi"},
  {id:2,name:"Vitamin C",desc:"500 mg • 20 dona",price:25000,emoji:"🍊",cat:"Vitaminlar"},
  {id:3,name:"Ibuprofen",desc:"200 mg • 10 dona",price:18000,emoji:"💊",cat:"Og‘riq qoldiruvchi"},
  {id:4,name:"Vitamin D3",desc:"1000 IU",price:45000,emoji:"☀️",cat:"Vitaminlar"},
  {id:5,name:"Termometr",desc:"Elektron",price:55000,emoji:"🌡️",cat:"Boshqalar"},
  {id:6,name:"Bint",desc:"Tibbiy bint",price:8000,emoji:"🩹",cat:"Boshqalar"},
  {id:7,name:"Omega 3",desc:"Kapsulalar",price:65000,emoji:"🐟",cat:"Vitaminlar"},
  {id:8,name:"Aspirin",desc:"500 mg",price:15000,emoji:"💊",cat:"Og‘riq qoldiruvchi"}
];

let cart = [];
let category = "Barchasi";

function money(n) {
  return n.toLocaleString("uz-UZ") + " so‘m";
}

function render() {
  const q = document.getElementById("search").value.toLowerCase();

  const list = medicines.filter(m =>
    (category === "Barchasi" || m.cat === category) &&
    m.name.toLowerCase().includes(q)
  );

  document.getElementById("productsList").innerHTML =
    list.map(m => `
      <div class="card">
        <div class="pic">${m.emoji}</div>
        <h3>${m.name}</h3>
        <p>${m.desc}</p>
        <div class="price">${money(m.price)}</div>
        <button class="buy" onclick="add(${m.id})">
          + Savatchaga
        </button>
      </div>
    `).join("") || "<p>Dori topilmadi.</p>";
}

function filter(c, btn) {
  category = c;

  document.querySelectorAll(".categories button")
    .forEach(b => b.classList.remove("active"));

  btn.classList.add("active");
  render();
}

function add(id) {
  const m = medicines.find(x => x.id === id);
  const item = cart.find(x => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({...m, qty:1});
  }

  updateCart();
}

function updateCart() {
  document.getElementById("count").textContent =
    cart.reduce((s,x) => s+x.qty, 0);

  document.getElementById("cartItems").innerHTML =
    cart.map(m => `
      <div class="cart-item">
        ${m.name} × ${m.qty}
        — ${money(m.price*m.qty)}
        <button class="remove" onclick="removeItem(${m.id})">
          O‘chirish
        </button>
      </div>
    `).join("") || "Savatcha bo‘sh.";

  document.getElementById("total").textContent =
    "Jami: " + money(
      cart.reduce((s,x) => s+x.price*x.qty, 0)
    );
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}

function toggleCart() {
  const p = document.getElementById("cartPanel");

  p.style.display =
    p.style.display === "block" ? "none" : "block";
}

function order() {
  if (!cart.length) {
    alert("Savatcha bo‘sh!");
    return;
  }

  const phone = prompt("Telefon raqamingizni kiriting:");

  if (!phone) return;

  alert(
    "Buyurtma ma'lumotlari tayyorlandi!\n" +
    "Telefon: " + phone + "\n" +
    "Jami: " +
    money(cart.reduce((s,x) => s+x.price*x.qty, 0))
  );
}

render();
updateCart();
