
const formulario = document.querySelector('.form');
const nombreInput = document.querySelector('.inputNombre');
const listaColores = document.querySelector('#color');
const loginPage = document.querySelector('.login');
const userPage = document.querySelector('.userPage');
const imgEquipo = document.querySelector('.imgEquipo');
const textoSaludo = document.querySelector('.text-saludo .nombreUsuario');
const textoEquipo = document.querySelector('.equipo');

const enviarData = (e) => {
  e.preventDefault();

  const equipoSeleccionado = document.querySelector('input[name="equipo"]:checked');
  if (!equipoSeleccionado) {
    alert("Por favor selecciona un equipo.");
    return;
  }

  const userInfo = {
    nombre: nombreInput.value.trim(),
    color: listaColores.value,
    equipo: equipoSeleccionado.value
  };


  document.body.style.backgroundColor = userInfo.color;

  
  loginPage.style.display = 'none';
  userPage.style.display = 'block';

 
  textoSaludo.textContent = userInfo.nombre;
  textoEquipo.textContent = userInfo.equipo;

  switch (userInfo.equipo) {
    case 'gatos':
      imgEquipo.src = 'EQUIPO GATO.jpg';
      break;
    case 'leones':
      imgEquipo.src = 'EQUIPO LEONA.jpg';
      break;
    case 'ratones':
      imgEquipo.src = 'EQUIPO RATON.jpg';
      break;
  }
};


formulario.addEventListener('submit', enviarData);

