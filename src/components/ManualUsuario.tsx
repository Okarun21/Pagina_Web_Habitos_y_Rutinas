type PantallaProps = {
  numero: number
  nombre: string
  descripcion: string
  imagen: string
}

function Pantalla({ numero, nombre, descripcion, imagen }: PantallaProps) {
  return (
    <div className="step">
      <h4 className="heading-quaternary">{numero}. {nombre}</h4>
      <p className="text-body"><strong>Nombre de pantalla:</strong> {nombre}</p>
      <p className="text-body">{descripcion}</p>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <img
          src={`/images_app/${imagen}`}
          alt={nombre}
          style={{
            maxWidth: '100%',
            height: 'auto',
            borderRadius: '8px',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)',
            border: '1px solid rgba(0, 255, 255, 0.15)'
          }}
        />
      </div>
    </div>
  )
}

export default function ManualUsuario() {
  const pantallas = [
    {
      numero: 1,
      nombre: 'Registro de Usuario / Bienvenida',
      descripcion: 'Pantalla inicial de onboarding: Logo de huella digital, Selección de avatar, Campo para nombre ("Okarun"), Objetivo personal (opcional), Botón COMENZAR.',
      imagen: '14_registro_usuario.png'
    },
    {
      numero: 2,
      nombre: 'Mi Perfil',
      descripcion: 'Pantalla de perfil del usuario: Avatar (cohete), Nombre: Okarun, Objetivo: "Ser mejor persona", Estadísticas (días usando la app), Opción peligrosa: "Borrar todos los datos" (rojo).',
      imagen: '12_mi_perfil.png'
    },
    {
      numero: 3,
      nombre: 'Inicio (Home con hábito completado)',
      descripcion: 'Pantalla principal del dashboard personal: Progreso Hoy (50%), Racha Actual (1 día), Gráfico de "Productividad por hora" con pico a las 7:00 AM, Hábitos de hoy (Biceps completado con borde verde, Correr pendiente).',
      imagen: '08_home_completado.png'
    },
    {
      numero: 4,
      nombre: 'Mis Hábitos (Vacía)',
      descripcion: 'Pantalla principal de hábitos. En la parte superior hay filtros: Todos (activo), Diarios, Activos y Pausados. Al no haber hábitos, se muestra un icono de check grande con el mensaje "No hay hábitos aún". Botón flotante + en la esquina inferior derecha.',
      imagen: '02_mis_habitos_vacia.png'
    },
    {
      numero: 5,
      nombre: 'Crear Hábito (Paso 1)',
      descripcion: 'Primera parte del formulario: Nombre del hábito ("Biceps"), Descripción, Frecuencia (Diario, Semanal, etc.), Hora y duración, Fecha de inicio, Notificaciones.',
      imagen: '16_crear_habito_1.png'
    },
    {
      numero: 6,
      nombre: 'Crear Hábito (Paso 2)',
      descripcion: 'Formulario de creación de hábito (segunda parte): Frecuencia (Diario seleccionado), Hora y duración (7:27 AM - 45 min), Fecha de inicio (04/05/2026), Notificaciones activadas, Etiqueta asignada ("Ejercicio"), Botón grande CREAR HÁBITO (cyan).',
      imagen: '06_crear_habito_2.png'
    },
    {
      numero: 7,
      nombre: 'Mis Hábitos (Con hábito creado)',
      descripcion: 'Muestra la lista de hábitos activos. En este caso aparece el hábito "Biceps" con la descripción "Hacer rutina de brazo y hombro". Incluye: Tiempo transcurrido (07:27), Botón Pausar (naranja), Botón Marcar como hecho (cyan).',
      imagen: '03_mis_habitos_creado.png'
    },
    {
      numero: 8,
      nombre: 'Mis Hábitos (Completando)',
      descripcion: 'Vista con hábito en proceso de completarse. El hábito Biceps aparece con borde verde brillante y botón ¡Completado!, mientras que Correr sigue pendiente.',
      imagen: '17_completar_habito.png'
    },
    {
      numero: 9,
      nombre: 'Lista de Etiquetas (Vacía)',
      descripcion: 'Muestra la sección de etiquetas. En la parte superior hay un campo de búsqueda "Buscar etiquetas...". Como aún no hay etiquetas creadas, se muestra un icono de etiqueta tachada y el mensaje "No hay etiquetas aún". En la esquina inferior derecha se encuentra el botón flotante + (cyan) para crear una nueva etiqueta.',
      imagen: '01_lista_etiquetas_vacia.png'
    },
    {
      numero: 10,
      nombre: 'Nueva Etiqueta (Paso 1)',
      descripcion: 'Pantalla para crear una etiqueta: Icono grande con preview (en este caso una mancuerna), Campo Nombre ("Ejercicio"), Selector de Color, Categorías de iconos ("Todos", "Salud", "Estudio", etc.), Grid de iconos para elegir.',
      imagen: '07_nueva_etiqueta_1.png'
    },
    {
      numero: 11,
      nombre: 'Nueva Etiqueta (Paso 2)',
      descripcion: 'Continuación de la creación de etiqueta: Grid amplio de iconos (muchas categorías), Control deslizante de Prioridad / Orden (50), Botón CREAR ETIQUETA.',
      imagen: '09_nueva_etiqueta_2.png'
    },
    {
      numero: 12,
      nombre: 'Lista de Etiquetas (Con etiqueta creada)',
      descripcion: 'Muestra la etiqueta recién creada "Ejercicio" con su icono y color. Ya no aparece el mensaje de vacío.',
      imagen: '11_lista_etiquetas_creada.png'
    },
    {
      numero: 13,
      nombre: 'Tablero - Hoy',
      descripcion: 'Dashboard diario con estadísticas clave: 1 de 2 completados hoy, Tasa de finalización 50%, Mejor racha: 1 día, Pausados: 0, Círculo de progreso del día (50%), Lista de hábitos del día (Biceps completado, Correr pendiente).',
      imagen: '04_tablero_hoy.png'
    },
    {
      numero: 14,
      nombre: 'Tablero - Tendencias',
      descripcion: 'Muestra la evolución a lo largo de 4 semanas con un gráfico de línea ascendente. Incluye: Mejor racha: 1 día, Total completados: 1, Mensaje motivacional: "¡Vas mejor que la semana pasada! Sigue así."',
      imagen: '05_tablero_tendencias.png'
    },
    {
      numero: 15,
      nombre: 'Tablero - Semana',
      descripcion: 'Estadísticas semanales: Eficiencia semanal (7%), Completados (1), Actividad por día (gráfico de barras), Desglose por hábito.',
      imagen: '15_tablero_semana.png'
    },
    {
      numero: 16,
      nombre: 'Tablero - Análisis Profundo',
      descripcion: 'Vista detallada con: Racha promedio, mejor racha, Total completados y tasa de hoy, Consistencia semanal, Distribución por etiqueta (donut chart 100% "Ejercicio").',
      imagen: '10_tablero_analisis.png'
    },
    {
      numero: 17,
      nombre: 'Detalle de Hábito',
      descripcion: 'Vista detallada de un hábito específico: Información general (nombre y descripción), Programación (frecuencia, hora, duración, días de la semana), Notificaciones.',
      imagen: '13_detalle_habito.png'
    }
  ]

  return (
    <section className="section">
      <h2 className="heading-secondary">Manual de Usuario</h2>
      <p className="text-body">Guía completa de las pantallas de la aplicación Hábits & Routines.</p>

      <div className="step">
        <h4 className="heading-quaternary">Descarga de la App</h4>
        <p className="text-body">También puedes descargar la versión APK para Android:</p>
        <a href="/Habitos_y_Rutinas.apk" className="link" download>
          Descargar Habitos_y_Rutinas.apk
        </a>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <img
            src="/Habitos_y_Rutinas.png"
            alt="QR App"
            style={{
              maxWidth: '300px',
              height: 'auto',
              borderRadius: '8px',
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)',
              border: '1px solid rgba(0, 255, 255, 0.15)'
            }}
          />
        </div>
      </div>

      {pantallas.map((p) => (
        <Pantalla
          key={p.numero}
          numero={p.numero}
          nombre={p.nombre}
          descripcion={p.descripcion}
          imagen={p.imagen}
        />
      ))}
    </section>
  )
}
