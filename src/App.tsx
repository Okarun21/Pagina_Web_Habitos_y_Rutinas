import { useState } from 'react'
import ManualUsuario from './components/ManualUsuario'
import ManualInstalacion from './components/ManualInstalacion'
import ManualTecnico from './components/ManualTecnico'
import './App.css'

type TabType = 'usuario' | 'instalacion' | 'tecnico'

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('usuario')

  return (
    <div className="app-container">
      <nav className="nav">
        <div className="nav-content">
          <div className="logo">
            <img src="/Habitos_y_Rutinas.png" alt="Logo" />
            <span>Hábitos y Rutinas</span>
          </div>
          <ul>
            <li>
              <button
                className={activeTab === 'usuario' ? 'active' : ''}
                onClick={() => setActiveTab('usuario')}
              >
                Manual de Usuario
              </button>
            </li>
            <li>
              <button
                className={activeTab === 'instalacion' ? 'active' : ''}
                onClick={() => setActiveTab('instalacion')}
              >
                Manual de Instalación
              </button>
            </li>
            <li>
              <button
                className={activeTab === 'tecnico' ? 'active' : ''}
                onClick={() => setActiveTab('tecnico')}
              >
                Manual Técnico
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main">
        {activeTab === 'usuario' && <ManualUsuario />}
        {activeTab === 'instalacion' && <ManualInstalacion />}
        {activeTab === 'tecnico' && <ManualTecnico />}
      </main>

      <footer className="footer">
        <p>© 2026 Hábitos y Rutinas - Desarrollado con React + Vite</p>
      </footer>
    </div>
  )
}

export default App
