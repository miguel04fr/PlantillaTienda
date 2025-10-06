import { createClient } from "https://esm.sh/@supabase/supabase-js"

// 🔗 Conexión a tu base de datos Supabase
const supabaseUrl = "https://upygxpxorautyhhkduci.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVweWd4cHhvcmF1dHloaGtkdWNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0MjEyNTAsImV4cCI6MjA3NDk5NzI1MH0.y2zQc4eEZJWQJP_3faFD91o3Lv6j8JFiXeYa_KBaIsM"
const supabase = createClient(supabaseUrl, supabaseKey)

// 🧭 Cargar productos desde la base de datos
async function cargarProductos() {
  const { data: productos, error } = await supabase
    .from("productos")
    .select("id, nombre, descripcion, precio, imagen_url, stock")

  if (error) {
    console.error("Error al obtener productos:", error)
    return
  }

  const lista = document.getElementById("lista-productos")
  lista.innerHTML = ""

  productos.forEach(p => {
    const card = document.createElement("div")
    card.className = "col-12 col-sm-6 col-md-4 col-lg-3"

    card.innerHTML = `
      <div class="card h-100">
        <img src="${p.imagen_url}" class="card-img-top" alt="${p.nombre}">
        <div class="card-body text-center">
          <h5 class="card-title">${p.nombre}</h5>
          <p class="card-text text-muted">${p.descripcion}</p>
          <p class="fw-bold text-primary">$${p.precio.toFixed(2)}</p>
          <p class="text-secondary small">Stock: ${p.stock}</p>
          <button class="btn btn-outline-dark w-100" ${p.stock <= 0 ? 'disabled' : ''}>
            ${p.stock > 0 ? 'Agregar al carrito' : 'Sin stock'}
          </button>
        </div>
      </div>
    `
    lista.appendChild(card)
  })
}

// 🚀 Ejecutar al cargar la página
cargarProductos()

// ========== REGISTRO ==========
document.querySelector('#modalRegistrarse .btn.btn-primary').addEventListener('click', async () => {
    const nombre = document.getElementById('nombreRegistrarse').value.trim()
    const email = document.getElementById('emailRegistrarse').value.trim()
    const password = document.getElementById('contraseñaRegistrarse').value.trim()
    const confirmar = document.getElementById('confirmar_contraseñaRegistrarse').value.trim()
  
    if (!email || !password) {
      alert('Por favor completa todos los campos.')
      return
    }
  
    if (password !== confirmar) {
      alert('Las contraseñas no coinciden.')
      return
    }
  
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nombre }
      }
    })
  
    if (error) {
      alert('Error al registrarse: ' + error.message)
      console.error(error)
    } else {
      alert('Registro exitoso. Revisa tu correo para confirmar la cuenta.')
      // cerrar modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalRegistrarse'))
      modal.hide()
    }
  })
  
  //========== Cerrar Sesion ==========
  document.getElementById('btnIniciarSesion').addEventListener('click', async () => {
    if (document.getElementById('btnIniciarSesion').name === 'btnCerrarSesion') {
        await iniciarSesion(false)
    } else {
    }
  })
  async function cerrarSesion() {
    await supabase.auth.signOut()
    alert('Sesión cerrada.')
    iniciarSesion(false)
  }
    
  function iniciarSesion(logeado) {
    const button = document.getElementById('btnIniciarSesion').innerHTML
     if (logeado) {
        button.textContent = "Cerrar sesión"
        button.id = "btnCerrarSesion"
        button.name = "btnCerrarSesion"
      button.innerHTML = ' Cerrar sesión'
     } else {
      button.textContent = "Iniciar sesión"
      button.id = "btnIniciarSesion"
      button.name = "btnIniciarSesion"
      button.innerHTML = ' Iniciar sesión'
     }
    }
  // ========== INICIO DE SESIÓN ==========
  document.querySelector('#modalIniciarSesion .btn.btn-primary:last-of-type').addEventListener('click', async () => {
    const email = document.getElementById('emailInicioSesion').value.trim()
    const password = document.getElementById('contraseñaInicioSesion').value.trim()
  
    if (!email || !password) {
      alert('Por favor ingresa tu correo y contraseña.')
      return
    }
  
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
  
    if (error) {
      alert('Error al iniciar sesión: ' + error.message)
      console.error(error)
    } else {
      alert('Inicio de sesión exitoso ✅')
      console.log('Usuario:', data.user)
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalIniciarSesion'))
      iniciarSesion(true)
      modal.close()
    }
  })
  
  
  // ========== INICIO CON GOOGLE ==========
  document.querySelector('#modalIniciarSesion .btn.btn-primary i.bi-google').parentElement.addEventListener('click', async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google'
    })
    if (error) console.error(error)
  })
  
var modalId = document.getElementById('modalIniciarSesion');

modalId.addEventListener('show.bs.modal', function (event) {
      // Button that triggered the modal
      let button = event.relatedTarget;
      // Extract info from data-bs-* attributes
      let recipient = button.getAttribute('data-bs-whatever');

    // Use above variables to manipulate the DOM
});

var modalId = document.getElementById('modalRegistrarse');

modalId.addEventListener('show.bs.modal', function (event) {
      // Button that triggered the modal
      let button = event.relatedTarget;
      // Extract info from data-bs-* attributes
      let recipient = button.getAttribute('data-bs-whatever');

    // Use above variables to manipulate the DOM
});
