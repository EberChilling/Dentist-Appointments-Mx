import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import profilePic from './assets/eoht.jpg'

import './App.css'

function App() {


  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={profilePic} className="profile_pic"alt="profile picture of dentist"/>

        </div>
        <div>
          <h1>Dentist Appointments</h1>
          <h3>Work still in progress , but shortly working a 100%</h3>
        </div>

      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>New Appointment</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Politica de Privacidad</h2>
          <p>
            <ol>
              <li>Responsable:Eber Omar Hernandez Torres, ubicado en medio virtual, protege tus datos.</li>
              <li>Datos: Recabamos nombre, contacto y motivo de consulta nombre y numero de telefono mediante Inteligencia Artificial.</li>
              <li>Finalidad: Agendar tu cita dental, enviarte recordatorios y canalizar tu caso.</li>
              <li>IA y Terceros: El sistema automatizado procesa tus datos de forma segura; no se comparten ni se usan comercialmente.</li>
              <li>Derechos ARCO: Escríbenos a eber.ht32@gmail.com para acceder, rectificar o cancelar tus datos.</li>

            </ol>


          </p>
          
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
