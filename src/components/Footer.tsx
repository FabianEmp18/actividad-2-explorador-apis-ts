import leftImg from "../assets/img/7.png"
import rightImg from "../assets/img/6.png"

function Footer() {
  const fechaActual = new Date()

  const anio = fechaActual.getFullYear()
  const fechaFormateada = fechaActual.toLocaleDateString("es-AR")

  return (
    <footer>
      <div className="footer-glow"></div>

      <img
        src={leftImg}
        alt="Portal"
        className="footer-image left"
      />

      <img
        src={rightImg}
        alt="Rick and Morty"
        className="footer-image right"
      />

      <div className="footer-content">
        <p>© {anio} - Héctor Fabián Rodríguez</p>

        <p>Fecha actual: {fechaFormateada}</p>

        <p>Todos los derechos reservados</p>
      </div>
    </footer>
  )
}

export default Footer