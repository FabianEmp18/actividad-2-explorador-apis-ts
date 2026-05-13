import portalLeft from "../assets/img/5.png"
import portalRight from "../assets/img/9.png"

function Header() {

  return (
    <header>

      <div className="header-glow"></div>

      <img
        src={portalLeft}
        alt="Portal"
        className="header-image left"
      />

      <img
        src={portalRight}
        alt="Rick"
        className="header-image right"
      />

      <div className="title-container">

        <h1>
          Explorador de Personajes de Rick and Morty
        </h1>

      </div>

    </header>
  )
}

export default Header