export default function ManualTecnico() {
  return (
    <section className="section">
      <h2 className="heading-secondary">Manual Técnico</h2>
      <p className="text-body">Documentación técnica para desarrolladores y contribuidores de la aplicación móvil.</p>

      <h3 className="heading-tertiary">Repositorio de la App</h3>
      <div className="step">
        <p className="text-body">La aplicación móvil está desarrollada en Flutter. Puedes encontrar el código fuente en:</p>
        <pre className="code-block"><code>https://github.com/Okarun21/habitos_y_rutinas.git</code></pre>
        <p className="text-body">Para clonar el repositorio:</p>
        <pre className="code-block"><code>git clone https://github.com/Okarun21/habitos_y_rutinas.git</code></pre>
      </div>

      <h3 className="heading-tertiary">Stack Tecnológico</h3>
      <div className="grid">
        <div className="card">
          <h4 className="heading-quaternary">Framework</h4>
          <ul className="list-styled">
            <li className="list-item"><strong>Framework:</strong> Flutter</li>
            <li className="list-item"><strong>Lenguaje:</strong> Dart</li>
            <li className="list-item"><strong>Plataformas:</strong> Android / iOS</li>
          </ul>
        </div>
        <div className="card">
          <h4 className="heading-quaternary">Herramientas</h4>
          <ul className="list-styled">
            <li className="list-item"><strong>IDE:</strong> Android Studio / VS Code</li>
            <li className="list-item"><strong>Package Manager:</strong> pub</li>
            <li className="list-item"><strong>Testing:</strong> flutter_test</li>
          </ul>
        </div>
        <div className="card">
          <h4 className="heading-quaternary">Arquitectura</h4>
          <ul className="list-styled">
            <li className="list-item">Widget tree</li>
            <li className="list-item">Stateful/Stateless Widgets</li>
            <li className="list-item">Packages y plugins</li>
          </ul>
        </div>
      </div>

      <h3 className="heading-tertiary">Comandos de Desarrollo (Flutter)</h3>
      <div className="step">
        <h4 className="heading-quaternary">Instalación y Ejecución</h4>
        <pre className="code-block"><code>{`# Obtener dependencias
flutter pub get

# Ejecutar en modo desarrollo
flutter run

# Build para Android
flutter build apk

# Build para iOS
flutter build ios

# Build para web
flutter build web`}</code></pre>
      </div>

      <div className="step">
        <h4 className="heading-quaternary">Análisis y Testing</h4>
        <pre className="code-block"><code>{`# Análisis de código
flutter analyze

# Ejecutar tests
flutter test

# Ver dispositivos conectados
flutter devices`}</code></pre>
      </div>

    </section>
  )
}
