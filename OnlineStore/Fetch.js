let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let productosAPI = []; 

mostrarCarrito();

fetch('https://fakestoreapi.com/products')
  .then(response => {
    if (!response.ok) throw new Error('Error en la solicitud');
    return response.json();
  })
  .then(data => {
    productosAPI = data; 
    mostrarProductos(productosAPI);
    document.getElementById("loader").style.display = "none";
  })
  .catch(error => {
    console.error(error);
    document.getElementById("loader").innerHTML =
        "⚠ No se pudieron cargar los productos.";
  });

function mostrarProductos(productos) {

    const contenedor = document.getElementById("productos");

    contenedor.innerHTML = "";

    productos.forEach(producto => {

        const div = document.createElement("div");

        div.className = "producto";

        div.innerHTML = `
            <img src="${producto.image}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p>${producto.description}</p>
            <p><strong>Precio:</strong> $${producto.price}</p>
            <p><strong>Categoría:</strong> ${producto.category}</p>
            <button class="btn-compra" onclick="agregarAlCarrito(${producto.id})">
                Añadir al carrito
            </button>
        `;

        contenedor.appendChild(div);

    });

}  

function agregarAlCarrito(id) {
    const productoEncontrado = productosAPI.find(p => p.id === id);
    
    if (!productoEncontrado) return;

  const productoEnCarrito = carrito.find(p => p.id === id);

    if (productoEnCarrito) {

            productoEnCarrito.cantidad++;

    } else {

            carrito.push({
            id: productoEncontrado.id,
            titulo: productoEncontrado.title,
            precio: productoEncontrado.price,
            imagen: productoEncontrado.image,
            cantidad: 1
        });

    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(`¡"${productoEncontrado.title}" añadido al carrito!`);

    mostrarCarrito();
}

function mostrarCarrito() {
    const contadorSuperior = document.getElementById('cuenta-carrito');
    if (contadorSuperior) {
        let cantidadArticulos = 0;
        carrito.forEach(prod => {
            cantidadArticulos += prod.cantidad || 1;
        });

        contadorSuperior.innerText = cantidadArticulos;
    }

    const contenedorCarrito = document.getElementById('lista-carrito');

    if (!contenedorCarrito) return;

    contenedorCarrito.innerHTML = '';

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML =
            '<p class="carrito-vacio">El carrito está vacío.</p>';
        return;
    }

    let totalCompra = 0;

    carrito.forEach((prod, indice) => {
        const cantidad = prod.cantidad || 1;
        const subtotal = Number(prod.precio) * cantidad;
        totalCompra += subtotal;

        const elementoLI = document.createElement('li');

        elementoLI.className = 'item-carrito';

        elementoLI.innerHTML = `
        <img src="${prod.imagen}" class="imagen-carrito" alt="${prod.titulo}">
        <div class="info-producto">
        <span class="producto-titulo">${prod.titulo}</span><br>
        <div class="cantidad-producto">
            <button onclick="disminuirCantidad(${prod.id})">−</button>
            <strong>${cantidad}</strong>
            <button onclick="aumentarCantidad(${prod.id})">+</button>
        </div>
        <small>Precio: $${Number(prod.precio).toFixed(2)}</small><br>
        <strong>Subtotal: $${subtotal.toFixed(2)}</strong>
        </div>
        <div class="precio-eliminar">
        <button class="btn-eliminar"
            onclick="eliminarDelCarrito(${indice})">
            ❌
        </button>
        </div>
        `;

        contenedorCarrito.appendChild(elementoLI);
    });

    const divTotal = document.createElement('div');

    divTotal.className = 'total-carrito';

    divTotal.innerHTML = `
        <strong>Total a pagar:</strong>
        <span class="monto-total">
            $${totalCompra.toFixed(2)}
        </span>
    `;
    contenedorCarrito.appendChild(divTotal);
}

function aumentarCantidad(id) {

    const producto = carrito.find(p => p.id === id);
    if (!producto) return;
    producto.cantidad++;
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function disminuirCantidad(id) {

    const producto = carrito.find(p => p.id === id);
    if (!producto) return;
    if (producto.cantidad > 1) {
        producto.cantidad--;
    } else {
        carrito = carrito.filter(p => p.id !== id);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}

function vaciarCarrito() {
    if (!confirm("¿Desea vaciar el carrito?")) {
        return;
    }
    carrito = [];
    localStorage.removeItem("carrito");
    mostrarCarrito();
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
}

const buscador = document.getElementById("buscador");

if (buscador) {

    buscador.addEventListener("input", function () {
        const texto = this.value.toLowerCase();
        const filtrados = productosAPI.filter(producto =>
            producto.title.toLowerCase().includes(texto)
        );

        mostrarProductos(filtrados);

    });

}