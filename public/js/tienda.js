
var productos = [
    {
        nombre: "Cuaderno",
        precio: 20.00,
        categoria: "Utiles"
    },
    {
        nombre: "Lapiz",
        precio: 15.50,
        categoria: "Utiles"
    },
    {
        nombre: "Mochila",
        precio: 15.00,
        categoria: "Accesorios"
    }
];

var total = 0;

var tabla_body = document.querySelector('table tbody');
var txt_resultado = document.getElementById('txt_resultado');
var btn_cargar = document.getElementById('btn_cargar');

function mostrarProductos() {
    tabla_body.innerHTML = "";

    productos.forEach(function (producto) {

        var fila = document.createElement('tr');

        var col_nombre = document.createElement('td');
        col_nombre.textContent = producto.nombre;

        var col_precio = document.createElement('td');
        col_precio.textContent = producto.precio.toFixed(2);

        var col_categoria = document.createElement('td');
        col_categoria.textContent = producto.categoria;

        fila.appendChild(col_nombre);
        fila.appendChild(col_precio);
        fila.appendChild(col_categoria);

        tabla_body.appendChild(fila);

        total += producto.precio;
    });
}

function calcularTotal() {
    // var total = 0;

    // productos.forEach(function (producto) {
    //     total += producto.precio;
    // });

    txt_resultado.textContent = total.toFixed(2);
}

btn_cargar.addEventListener('click', function () {
    calcularTotal();
});

mostrarProductos();
calcularTotal();
