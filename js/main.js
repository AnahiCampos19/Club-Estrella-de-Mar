//insertar Header
document.getElementById("header").innerHTML=`
<header class="header">
<a href="#" class="logo">
    <img src="img/estrellaLogo.png" alt="logo de la empresa" class="logo-img">
</a>
<nav>
    <a href="index.html" class="nav-link">Inicio</a>
    <a href="elClub.html" class="nav-link">El Club Estrella de Mar</a> 
    <a href="inscripciones.html" class="nav-link">Inscripciones</a>
    <a href="restaurante.html" class="nav-link">Restaurante</a>
    <a href="transporte.html" class="nav-link">Reserva de Transporte</a>
</nav>
<a href="login.html" class="btn"> <button>Inicio de Sesion </button></a>
</header>
`;
//insertar footer
document.getElementById("footer").innerHTML`
<footer class="footer">
    <div class="encabezado">
    <div class="logofooter">
        <img src="img/estrellaLogo.png" alt="logo de la empresa" class="logo-img">
                <p> Estrella de Mar</p>
    </div>
        <div class="Redes">
            <span class="social"><i class="fa-brands fa-x-twitter"></i></span>
            <span class="social"><i class="fa-brands fa-facebook"></i></span>
            <span class="social"><i class="fa-brands fa-instagram"></i></span>
            <span class="social"><i class="fa-brands fa-whatsapp"></i></span>
            <span class="social"><i class="fa-brands fa-linkedin"></i></span>
            <span class="social"><i class="fa-regular fa-envelope"></i></span>
        </div>
        </div>
        <hr>
        <div class="section">
            <div class="cuerpof">
                <a href="index.html">Inicio</a>
                <a href="#">Acerca de nosotros</a>
                <a href="#">Direccion</a>
            </div>
            <div class="suscribete">
                <h2>Suscribete</h2>
                <form class="suscribete">
                    <input type="email"placeholder= "Email">
                    <button type="submit">Suscribete</button>
                </form>

            </div>
        </div>
        <div class="derechos">
            <p class="text"> Copyright@2024 Ana Campos Todos los derechos reservados</p>
            <p>Politica de Privacidad Tecdrminos y condiciones</p>
        </div>
    </footer> 
`;
