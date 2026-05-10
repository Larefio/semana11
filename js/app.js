const cuentas = [
  {
    nombre: "Mali",
    saldo: 200,
    password: "1234",
    dni: "44788834",
  },
  {
    nombre: "Gera",
    saldo: 150,
    password: "5678",
    dni: "10247439",
  },
  {
    nombre: "Sabi",
    saldo: 60,
    password: "9102",
    dni: "98005362",
  },
];

let cuentaActiva = null;
let movimientos = [];
const inputPass = document.getElementById("inputPass");

function mostrarPantalla(id) {
  document
    .querySelectorAll(".pantalla")
    .forEach((p) => p.classList.remove("activa"));

  document.getElementById(id).classList.add("activa");
}

function cargarPantalla(id) {
  const carga = document.getElementById("pantallaCarga");

  carga.style.display = "flex";

  setTimeout(() => {
    carga.style.display = "none";

    mostrarPantalla(id);
  }, 700);
}

function presionar(num) {
  if (inputPass.value.length < 4) {
    inputPass.value += num;
  }
}

function borrar() {
  inputPass.value = "";

  document.getElementById("errorLogin").style.display = "none";
}
function seleccionarMonto(inputId, monto) {
  document.getElementById(inputId).value = monto;
}

function login() {
  const dni = document.getElementById("selectCuenta").value;

  const pass = inputPass.value;

  const usuario = cuentas.find((c) => c.dni === dni);

  if (usuario && usuario.password === pass) {
    cuentaActiva = usuario;

    borrar();

    cargarPantalla("menu");
  } else {
    document.getElementById("errorLogin").style.display = "block";

    borrar();
  }
}

function logout() {
  cuentaActiva = null;

  document.getElementById("selectCuenta").value = "";

  borrar();

  cargarPantalla("inicio");
}
function mostrarSaldo() {
  document.getElementById("saldoTexto").innerText =
    `Saldo Total: S/ ${cuentaActiva.saldo.toFixed(2)}`;

  const historial = document.getElementById("historialMovimientos");

  historial.innerHTML = "";

  movimientos.forEach((m) => {
    historial.innerHTML += `
        
        <div class="movimiento">

            <span>${m.tipo}</span>

            <span class="${m.clase}">
                ${m.signo} S/ ${m.monto}
            </span>

        </div>
        
        `;
  });

  cargarPantalla("saldo");
}
function abrirDeposito() {
  cargarPantalla("deposito");
}

function abrirRetiro() {
  cargarPantalla("retiro");
}

function depositar() {
  const monto = parseFloat(document.getElementById("montoDeposito").value);

  if (monto > 0) {
    cuentaActiva.saldo += monto;

    movimientos.unshift({
      tipo: "Depósito",
      monto: monto.toFixed(2),
      signo: "+",
      clase: "ingreso",
    });

    document.getElementById("montoDeposito").value = "";

    alert("Depósito exitoso");

    volverMenu();
  }
}

function retirar() {
  const monto = parseFloat(document.getElementById("montoRetiro").value);

  const error = document.getElementById("errorRetiro");

  if (monto > 0 && cuentaActiva.saldo >= monto) {
    cuentaActiva.saldo -= monto;

    movimientos.unshift({
      tipo: "Retiro",
      monto: monto.toFixed(2),
      signo: "-",
      clase: "retiro",
    });
    
    error.style.display = "none";

    document.getElementById("montoRetiro").value = "";

    alert("Retiro exitoso");

    volverMenu();
  } else {
    error.style.display = "block";
  }
}

function volverMenu() {
  cargarPantalla("menu");
}
