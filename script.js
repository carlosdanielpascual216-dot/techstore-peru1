
// =====================================
// TECHSTORE PERÚ - JAVASCRIPT Y JQUERY
// =====================================

// CARRITO DE COMPRAS
let carrito = [];

// INICIO DE SESIÓN
$(document).ready(function () {

    // Verificar si existe una sesión activa
    if (sessionStorage.getItem("sesionActiva") === "true") {
        $("#loginScreen").hide();
        $("#paginaPrincipal").show();
    }

    // Validar usuario y contraseña
    $("#loginForm").on("submit", function (e) {
        e.preventDefault();

        let usuario = $("#usuario").val().trim();
        let clave = $("#clave").val();

        if (usuario === "admin" && clave === "123456") {

            sessionStorage.setItem("sesionActiva", "true");

            $("#loginMensaje").css("color", "green")
                .text("¡Acceso correcto!");

            $("#loginScreen").fadeOut(500, function () {
                $("#paginaPrincipal").fadeIn(500);
                mostrarSeccion("inicio");
            });

        } else {

            $("#loginMensaje")
                .text("Usuario o contraseña incorrectos.");

            $("#clave").val("");

            $(".login-card").animate({
                marginLeft: "-8px"
            }, 80).animate({
                marginLeft: "8px"
            }, 80).animate({
                marginLeft: "0"
            }, 80);
        }
    });

    // Navegación del menú
    $(".nav-links a").on("click", function (e) {
        e.preventDefault();

        $(".nav-links a").removeClass("active");
        $(this).addClass("active");
    });

    // Efecto de aparición de las tarjetas
    $(".producto-card").each(function (index) {
        $(this).css({
            opacity: "0",
            transform: "translateY(20px)"
        });

        $(this).delay(index * 100).animate({
            opacity: 1
        }, 500, function () {
            $(this).css("transform", "translateY(0)");
        });
    });

});

// =====================================
// CAMBIO DE SECCIONES
// =====================================

function mostrarSeccion(idSeccion) {

    $(".contenido-seccion").stop(true, true).fadeOut(200);

    $("#seccion-" + idSeccion).delay(200).fadeIn(400);

    // Cerrar menú en celulares
    let menu = document.getElementById("menu");

    if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// =====================================
// CERRAR SESIÓN
// =====================================

function cerrarSesion() {

    if (confirm("¿Deseas cerrar tu sesión?")) {

        sessionStorage.removeItem("sesionActiva");

        carrito = [];

        actualizarContador();

        $("#usuario").val("");
        $("#clave").val("");
        $("#loginMensaje").text("");

        $("#paginaPrincipal").fadeOut(300, function () {
            $("#loginScreen").fadeIn(400);
        });
    }
}

// =====================================
// AGREGAR PRODUCTOS AL CARRITO
// =====================================

function agregarCarrito(nombre, precio) {

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    actualizarContador();

    mostrarNotificacion(
        "¡" + nombre + " agregado al carrito!"
    );
}

// =====================================
// ACTUALIZAR CONTADOR
// =====================================

function actualizarContador() {

    $("#contadorCarrito").text(carrito.length);
}

// =====================================
// MOSTRAR CARRITO
// =====================================

function verCarrito() {

    let contenido = "";
    let total = 0;

    if (carrito.length === 0) {

        contenido = `
            <div class="text-center p-3">
                <i class="fa-solid fa-cart-shopping fa-2x mb-3"></i>
                <p>Tu carrito está vacío.</p>
            </div>
        `;

    } else {

        carrito.forEach(function (producto, index) {

            total += producto.precio;

            contenido += `
                <div class="producto-carrito">
                    <div>
                        <strong>${producto.nombre}</strong><br>
                        <span>S/ ${producto.precio.toFixed(2)}</span>
                    </div>

                    <button class="btn-eliminar"
                        onclick="eliminarProducto(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        });
    }

    $("#listaCarrito").html(contenido);

    $("#totalCarrito").text(
        "Total: S/ " + total.toFixed(2)
    );

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalCarrito")
    ).show();
}

// =====================================
// ELIMINAR PRODUCTOS
// =====================================

function eliminarProducto(index) {

    carrito.splice(index, 1);

    actualizarContador();

    verCarrito();

    mostrarNotificacion("Producto eliminado del carrito.");
}

// =====================================
// FINALIZAR COMPRA
// =====================================

function finalizarCompra() {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío. Agrega productos primero.");

        return;
    }

    let total = carrito.reduce(function (suma, producto) {
        return suma + producto.precio;
    }, 0);

    if (confirm(
        "El total de tu compra es S/ " +
        total.toFixed(2) +
        ". ¿Deseas confirmar tu pedido?"
    )) {

        alert(
            "¡Gracias por comprar en TechStore Perú!\n" +
            "Tu pedido ha sido registrado como demostración."
        );

        carrito = [];

        actualizarContador();

        bootstrap.Modal.getInstance(
            document.getElementById("modalCarrito")
        ).hide();

        mostrarNotificacion("¡Compra realizada correctamente!");
    }
}

// =====================================
// SISTEMA DE NOTIFICACIONES
// =====================================

function mostrarNotificacion(mensaje) {

    $("#notificacion")
        .stop(true, true)
        .text(mensaje)
        .fadeIn(300)
        .delay(2200)
        .fadeOut(500);
}

// =====================================
// BOTÓN DE OFERTA
// =====================================

function mostrarOferta() {

    alert(
        "¡OFERTA ESPECIAL TECHSTORE!\n\n" +
        "Obtén un 15% de descuento pagando con Yape o Plin.\n" +
        "Código promocional: PERUTECH15"
    );
}
