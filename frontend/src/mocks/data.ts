import type { Survey } from '../types/survey';

const surveys: Survey[] = [ 
  {
    id: '1',
    title: 'Satisfacción del cliente',
    date: '2025-07-01',
    questions: [
      { id: 'q1', text: '¿Cómo califica la atención recibida?', type: 'rating' },
      { id: 'q2', text: '¿Recomendaría nuestro servicio?', type: 'boolean' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '2',
    title: 'Opinión sobre producto nuevo',
    date: '2025-07-02',
    questions: [
      { id: 'q1', text: '¿Qué te parece el nuevo producto?', type: 'open' },
      { id: 'q2', text: '¿Qué características valoras más?', type: 'multiple-choice', options: ['Precio', 'Calidad', 'Innovación', 'Diseño'] },
      { id: 'q3', text: '¿Lo comprarías?', type: 'boolean' }
    ]
  },
  {
    id: '3',
    title: 'Evaluación de servicio técnico',
    date: '2025-07-03',
    questions: [
      { id: 'q1', text: '¿El técnico resolvió tu problema?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la rapidez?', type: 'rating' },
      { id: 'q3', text: '¿Qué aspectos mejorarías?', type: 'open' }
    ]
  },
  {
    id: '4',
    title: 'Preferencias de compra online',
    date: '2025-07-04',
    questions: [
      { id: 'q1', text: '¿Qué método de pago prefieres?', type: 'multiple-choice', options: ['Tarjeta', 'PayPal', 'Transferencia', 'Contra entrega'] },
      { id: 'q2', text: '¿Compras frecuentemente online?', type: 'boolean' },
      { id: 'q3', text: '¿Qué mejorarías en la experiencia?', type: 'open' }
    ]
  },
  {
    id: '5',
    title: 'Encuesta de clima laboral',
    date: '2025-07-05',
    questions: [
      { id: 'q1', text: '¿Te sientes motivado en tu trabajo?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías el ambiente laboral?', type: 'rating' },
      { id: 'q3', text: '¿Qué sugerencias tienes?', type: 'open' }
    ]
  },
  {
    id: '6',
    title: 'Satisfacción con la atención telefónica',
    date: '2025-07-06',
    questions: [
      { id: 'q1', text: '¿Fue resuelta tu consulta?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la amabilidad?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '7',
    title: 'Valoración de la app móvil',
    date: '2025-07-07',
    questions: [
      { id: 'q1', text: '¿La app es fácil de usar?', type: 'boolean' },
      { id: 'q2', text: '¿Qué funcionalidad te gusta más?', type: 'multiple-choice', options: ['Notificaciones', 'Pagos', 'Soporte', 'Personalización'] },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '8',
    title: 'Opinión sobre la web corporativa',
    date: '2025-07-08',
    questions: [
      { id: 'q1', text: '¿La información es clara?', type: 'boolean' },
      { id: 'q2', text: '¿Qué sección visitas más?', type: 'multiple-choice', options: ['Noticias', 'Productos', 'Contacto', 'Blog'] },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '9',
    title: 'Encuesta de fidelidad',
    date: '2025-07-09',
    questions: [
      { id: 'q1', text: '¿Eres cliente frecuente?', type: 'boolean' },
      { id: 'q2', text: '¿Qué te motiva a volver?', type: 'open' },
      { id: 'q3', text: '¿Recomendarías la marca?', type: 'boolean' }
    ]
  },
  {
    id: '10',
    title: 'Preferencias de métodos de pago',
    date: '2025-07-10',
    questions: [
      { id: 'q1', text: '¿Qué método usas más?', type: 'multiple-choice', options: ['Tarjeta', 'Efectivo', 'Transferencia', 'Crédito'] },
      { id: 'q2', text: '¿Te gustaría más opciones?', type: 'boolean' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '11',
    title: 'Satisfacción con el envío',
    date: '2025-07-11',
    questions: [
      { id: 'q1', text: '¿El pedido llegó a tiempo?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías el embalaje?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '12',
    title: 'Valoración de promociones',
    date: '2025-07-12',
    questions: [
      { id: 'q1', text: '¿Aprovechas las promociones?', type: 'boolean' },
      { id: 'q2', text: '¿Qué tipo prefieres?', type: 'multiple-choice', options: ['Descuento', '2x1', 'Regalo', 'Envío gratis'] },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '13',
    title: 'Encuesta de soporte técnico',
    date: '2025-07-13',
    questions: [
      { id: 'q1', text: '¿Resolvieron tu problema?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la atención?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '14',
    title: 'Opinión sobre la calidad del producto',
    date: '2025-07-14',
    questions: [
      { id: 'q1', text: '¿El producto cumplió tus expectativas?', type: 'boolean' },
      { id: 'q2', text: '¿Qué aspecto valoras más?', type: 'multiple-choice', options: ['Durabilidad', 'Diseño', 'Precio', 'Funcionalidad'] },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '15',
    title: 'Preferencias de comunicación',
    date: '2025-07-15',
    questions: [
      { id: 'q1', text: '¿Prefieres email o teléfono?', type: 'multiple-choice', options: ['Email', 'Teléfono', 'WhatsApp', 'Chat'] },
      { id: 'q2', text: '¿Te gustaría recibir notificaciones?', type: 'boolean' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '16',
    title: 'Encuesta de experiencia de usuario',
    date: '2025-07-16',
    questions: [
      { id: 'q1', text: '¿La navegación es intuitiva?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías el diseño?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '17',
    title: 'Valoración de la tienda física',
    date: '2025-07-17',
    questions: [
      { id: 'q1', text: '¿La tienda está bien ubicada?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la limpieza?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '18',
    title: 'Opinión sobre la atención en sucursal',
    date: '2025-07-18',
    questions: [
      { id: 'q1', text: '¿Te atendieron rápido?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la amabilidad?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '19',
    title: 'Encuesta de satisfacción postventa',
    date: '2025-07-19',
    questions: [
      { id: 'q1', text: '¿Recibiste soporte postventa?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la solución?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  {
    id: '20',
    title: 'Valoración de la experiencia general',
    date: '2025-07-20',
    questions: [
      { id: 'q1', text: '¿Recomendarías la empresa?', type: 'boolean' },
      { id: 'q2', text: '¿Cómo calificarías la experiencia?', type: 'rating' },
      { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
    ]
  },
  { id: '21', title: 'Preferencia de horario de atención', date: '2025-07-21', questions: [
    { id: 'q1', text: '¿Qué horario prefieres para atención?', type: 'single-choice', options: ['Mañana', 'Tarde', 'Noche'] },
    { id: 'q2', text: '¿Te gustaría atención los fines de semana?', type: 'boolean' },
    { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
  ] },
  { id: '22', title: 'Encuesta de canal de contacto', date: '2025-07-22', questions: [
    { id: 'q1', text: '¿Por qué canal prefieres contactarnos?', type: 'single-choice', options: ['Email', 'Teléfono', 'Chat', 'WhatsApp'] },
    { id: 'q2', text: '¿Has usado nuestro chat online?', type: 'boolean' },
    { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
  ] },
  { id: '23', title: 'Encuesta de preferencia de idioma', date: '2025-07-23', questions: [
    { id: 'q1', text: '¿En qué idioma prefieres la atención?', type: 'single-choice', options: ['Español', 'Inglés', 'Portugués', 'Francés'] },
    { id: 'q2', text: '¿Te gustaría recibir información en otro idioma?', type: 'boolean' },
    { id: 'q3', text: '¿Qué mejorarías?', type: 'open' }
  ] },
  { id: '24', title: 'Registro de eventos y disponibilidad', date: '2025-07-24', questions: [
    { id: 'q1', text: '¿Cuál es tu fecha de nacimiento?', type: 'date', required: true },
    { id: 'q2', text: '¿A partir de qué fecha estarías disponible para participar?', type: 'date', required: true },
    { id: 'q3', text: '¿Tienes alguna restricción de fechas que debamos considerar?', type: 'open' }
  ] },
  { id: '25', title: 'Prueba de nuevos tipos de pregunta', date: '2025-07-25', questions: [
    { id: 'q1', text: '¿Qué nivel de estrés sientes en el trabajo? (1 = bajo, 10 = alto)', type: 'slider', min: 1, max: 10 },
    { id: 'q2', text: '¿Qué tan probable es que recomiendes esta empresa? (0 = nada, 10 = seguro)', type: 'linear-scale', min: 0, max: 10 },
    { id: 'q3', text: '¿Cuál es tu área de trabajo?', type: 'dropdown', options: ['Tecnología', 'Marketing', 'Ventas', 'Recursos Humanos', 'Finanzas', 'Operaciones'] },
    { id: 'q4', text: '¿Qué mejorarías en tu entorno laboral?', type: 'open' }
  ] },
  { id: '26', title: 'Prueba: number, time, ranking y matrix', date: '2025-07-26', questions: [
    { id: 'q1', text: 'Ingresa tu edad', type: 'number', min: 1, max: 120, required: true },
    { id: 'q2', text: '¿A qué hora prefieres ser contactado?', type: 'time', required: true },
    { id: 'q3', text: 'Ordena estos factores por importancia (1 = más importante)', type: 'ranking', options: ['Precio', 'Calidad', 'Velocidad', 'Soporte'] },
    { id: 'q4', text: 'Valora nuestros departamentos', type: 'matrix',
      rows: ['Atención al cliente', 'Plataforma web', 'Precios'],
      cols: ['Muy malo', 'Malo', 'Regular', 'Bueno', 'Excelente'] }
  ] }
];

export default surveys