/* ===================== ESTADO ===================== */
let carrito = [];
let eventosAsignados = false;

/* ===================== INICIO ===================== */
document.addEventListener("DOMContentLoaded", () => {

  const btnCatalogo = document.getElementById("btnCatalogo");
  const contenido = document.getElementById("contenido");

  if (btnCatalogo && contenido) {
    btnCatalogo.addEventListener("click", () => {
      contenido.style.display = "block";
      contenido.scrollIntoView({ behavior: "smooth" });

      // ⏱️ asignamos eventos SOLO UNA VEZ
      if (!eventosAsignados) {
        asignarEventosProductos();
        eventosAsignados = true;
      }
    });
  }
});

/* ===================== PRODUCTOS ===================== */
function asignarEventosProductos() {
  document.querySelectorAll(".product-card").forEach(card => {

    // click en card → modal
    card.addEventListener("click", () => {
      abrirModal(card);
    });

    // click en botón → carrito
    const btn = card.querySelector(".btn-carrito");
    if (btn) {
      btn.addEventListener("click", e => {
        e.stopPropagation(); // 🔥 FUNDAMENTAL
      });
    }
  });
}

/* ===================== CARRITO ===================== */
function agregarAlCarrito(nombre, precio) {
  const prod = carrito.find(p => p.nombre === nombre);
  prod ? prod.cantidad++ : carrito.push({ nombre, precio, cantidad: 1 });

  actualizarCarrito();

  const btn = document.getElementById("carrito-btn");
  btn.classList.add("bounce");
  setTimeout(() => btn.classList.remove("bounce"), 400);
}

function actualizarCarrito() {
  const cont = document.getElementById("carrito-items");
  const totalEl = document.getElementById("carrito-total");
  const countEl = document.getElementById("carrito-count");

  cont.innerHTML = "";
  let total = 0;
  let count = 0;

  carrito.forEach((item, i) => {
    total += item.precio * item.cantidad;
    count += item.cantidad;

    cont.innerHTML += `
      <div class="carrito-item">
        <strong>${item.nombre}</strong>
        <div class="cantidad-control">
          <button onclick="cambiarCantidad(${i}, -1)">−</button>
          <span>${item.cantidad}</span>
          <button onclick="cambiarCantidad(${i}, 1)">+</button>
        </div>
      </div>
    `;
  });

  totalEl.textContent = total;
  countEl.textContent = count;
}

function cambiarCantidad(i, cambio) {
  carrito[i].cantidad += cambio;
  if (carrito[i].cantidad <= 0) carrito.splice(i, 1);
  actualizarCarrito();
}

function toggleCarrito() {
  document.getElementById("carrito-panel").classList.toggle("activo");
}

/* ===================== FILTROS ===================== */
function toggleFiltros() {
  document.getElementById("panelFiltros").classList.toggle("activo");
}

function filtrar(cat) {
  document.querySelectorAll(".product-card").forEach(card => {
    card.style.display =
      cat === "todos" || card.dataset.category === cat ? "block" : "none";
  });
}

/* ===================== MODAL ===================== */
function abrirModal(card) {
  const img = card.querySelector("img").src;
  const title = card.querySelector("h3").innerText;
  const desc = card.querySelector(".desc").innerText;
  const precioTexto = card.querySelector(".precio").innerText;
  const precio = parseInt(precioTexto.replace(/\D/g, ""));

  document.getElementById("modal-img").src = img;
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("modal-precio").innerText = precioTexto;

  document.getElementById("modal-btn").onclick = () => {
    agregarAlCarrito(title, precio);
  };

  document.getElementById("modal-producto").classList.add("activo");
}

function cerrarModal() {
  document.getElementById("modal-producto").classList.remove("activo");
}

/* ===================== WHATSAPP ===================== */
function enviarWhatsApp() {
  if (!carrito.length) return;

  let msg = "Hola! Quiero pedir:%0A";
  let total = 0;

  carrito.forEach(p => {
    msg += `- ${p.nombre} x${p.cantidad} = $${p.precio * p.cantidad}%0A`;
    total += p.precio * p.cantidad;
  });

  msg += `%0ATotal: $${total}`;
  window.open(`https://wa.me/5492612423824?text=${msg}`, "_blank");
}
document.getElementById("modal-producto").addEventListener("click", e => {
  if (e.target.id === "modal-producto") cerrarModal();
});



function pagarMercadoPago() {
  if (!carrito.length) return;

  const total = carrito.reduce(
    (acc, p) => acc + p.precio * p.cantidad,
    0
  );

  if (!confirm(`Vas a pagar $${total} en Mercado Pago. ¿Continuar?`)) return;

  window.open("https://link.mercadopago.com.ar/dokuweb", "_blank");
}
