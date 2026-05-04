export default function ManualInstalacion() {
  return (
    <section className="section">
      <h2 className="heading-secondary">Manual de Instalación</h2>
      <p className="text-body">Instrucciones detalladas para instalar la aplicación en diferentes plataformas.</p>

      <h3 className="heading-tertiary">Requisitos Mínimos del Sistema</h3>
      <div className="grid">
        <div className="card">
          <h4 className="heading-quaternary">Android</h4>
          <ul className="list-styled">
            <li className="list-item">Android 5.0 (Lollipop) o superior</li>
            <li className="list-item">2 GB de RAM mínimo</li>
            <li className="list-item">100 MB de espacio libre</li>
          </ul>
        </div>
      </div>

      <h3 className="heading-tertiary">Instalación en Android</h3>
      <div className="step">
        <h4 className="heading-quaternary">Método 1: APK Directo</h4>
        <ol className="list-styled">
          <li className="list-item">Descarga el archivo <a href="/Habitos_y_Rutinas.apk" className="link">Habitos_y_Rutinas.apk</a></li>
          <li className="list-item">En tu dispositivo, ve a Configuración → Seguridad</li>
          <li className="list-item">Activa "Fuentes desconocidas" o "Instalar apps desconocidas"</li>
          <li className="list-item">Abre el archivo APK descargado</li>
          <li className="list-item">Sigue las instrucciones en pantalla para completar la instalación</li>
        </ol>
      </div>

      <div className="step">
        <h4 className="heading-quaternary">Permisos Requeridos</h4>
        <ul className="list-styled">
          <li className="list-item"><strong>Notificaciones:</strong> Para recordatorios de hábitos</li>
          <li className="list-item"><strong>Almacenamiento:</strong> Para respaldos locales (opcional)</li>
          <li className="list-item"><strong>Ejecución en segundo plano:</strong> Para temporizadores</li>
        </ul>
      </div>

      <h3 className="heading-tertiary">Verificación de Instalación</h3>
      <div className="step">
        <p className="text-body">Después de instalar, abre la aplicación y verifica:</p>
        <ul className="list-styled">
          <li className="list-item">La pantalla de bienvenida se muestra correctamente</li>
          <li className="list-item">Puedes crear un hábito de prueba</li>
          <li className="list-item">Las notificaciones se configuran sin errores</li>
        </ul>
        <p className="text-body"><span className="badge badge-success">¡Listo!</span> Ya puedes comenzar a usar la app.</p>
      </div>
    </section>
  )
}
