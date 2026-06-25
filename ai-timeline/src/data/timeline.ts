export interface TimelineEvent {
  date: string
  title: string
  description: string
  type: 'event' | 'prediction-wrong' | 'prediction-partial' | 'reality'
  person?: string
  role?: string
  company?: string
  quote?: string
}

export const timelineData: TimelineEvent[] = [
  {
    date: '30 de noviembre de 2022',
    title: 'ChatGPT es lanzado al público',
    description:
      'OpenAI lanza ChatGPT y alcanza 100 millones de usuarios en 2 meses, la aplicación de consumo más rápida en lograrlo. El mundo tech entra en euforia.',
    type: 'event',
  },
  {
    date: 'Enero 2023',
    title: 'Sam Altman: "La programación tal como la conocemos desaparecerá"',
    description:
      'El CEO de OpenAI asegura que la IA generará código mejor que los humanos en pocos años, y que ser programador será "más como un gestor de prompts".',
    type: 'prediction-wrong',
    person: 'Sam Altman',
    role: 'CEO',
    company: 'OpenAI',
    quote: 'El conocimiento de programación va a bajar de valor drásticamente.',
  },
  {
    date: 'Marzo 2023',
    title: 'GPT-4 es lanzado',
    description:
      'OpenAI presenta GPT-4, capaz de aprobar exámenes de la barra de abogados y el SAT. La narrativa de "los programadores desaparecen" gana fuerza en los medios.',
    type: 'event',
  },
  {
    date: 'Marzo 2023',
    title: 'Elon Musk predice el fin de los programadores',
    description:
      'Musk declara que la IA avanzará tanto que "prácticamente cualquier software podrá ser escrito por IA" y que la demanda de programadores caerá drásticamente.',
    type: 'prediction-wrong',
    person: 'Elon Musk',
    role: 'CEO',
    company: 'Tesla / xAI',
    quote: 'La IA escribirá mejor código que la mayoría de los programadores.',
  },
  {
    date: 'Junio 2023',
    title: 'GitHub Copilot se masifica',
    description:
      'GitHub reporta que Copilot genera el 46% del código en las sesiones de los usuarios. Los titulares proclaman que "el programador humano está obsoleto".',
    type: 'event',
  },
  {
    date: 'Agosto 2023',
    title: 'Dario Amodei: "La IA hará todo el trabajo cognitivo"',
    description:
      'El CEO de Anthropic sugiere que en 2-3 años la IA podrá realizar tareas cognitivas complejas incluyendo programación, haciendo redundantes a muchos desarrolladores.',
    type: 'prediction-wrong',
    person: 'Dario Amodei',
    role: 'CEO',
    company: 'Anthropic',
    quote: 'Los modelos de IA estarán escribiendo la mayoría del código en unos pocos años.',
  },
  {
    date: 'Septiembre 2023',
    title: 'Satya Nadella: "Cada desarrollador necesitará un copiloto"',
    description:
      'El CEO de Microsoft asegura que la programación manual将成为 pasado, y que GitHub Copilot reemplazará la escritura de código tradicional.',
    type: 'prediction-partial',
    person: 'Satya Nadella',
    role: 'CEO',
    company: 'Microsoft',
    quote: 'Los desarrolladores del futuro serán supervisores de IA, no escritores de código.',
  },
  {
    date: 'Diciembre 2023',
    title: 'El informe de Stack Overflow: más trabajo para programadores',
    description:
      'Stack Overflow reporta que las empresas contratprogramadores necesitan programadores con más experiencia, no menos. Los salarios suben un 15%.',
    type: 'reality',
  },
  {
    date: 'Febrero 2024',
    title: 'Marc Benioff: "No necesitaremos tantos programadores"',
    description:
      'El CEO de Salesforce declara que la IA reducirá significativamente la necesidad de programadores en su empresa y en la industria.',
    type: 'prediction-wrong',
    person: 'Marc Benioff',
    role: 'CEO',
    company: 'Salesforce',
    quote: 'Con la IA, podremos hacer más con menos ingenieros.',
  },
  {
    date: 'Abril 2024',
    title: 'El reality check: Empresas contratan MÁS programadores',
    description:
      'Contrario a las predicciones, empresas como Google, Microsoft y Amazon aumentan sus equipos de ingeniería. La demanda de programadores senior crece un 20%.',
    type: 'reality',
  },
  {
    date: 'Junio 2024',
    title: 'El error de los CEOs: confundir asistente con reemplazo',
    description:
      'Los expertos señalan que los CEOs confundieron "asistir" con "reemplazar". Copilot acelera tareas rutinarias pero no reemplaza el pensamiento arquitectónico, el diseño de sistemas ni la resolución de problemas complejos.',
    type: 'reality',
  },
  {
    date: 'Agosto 2024',
    title: 'Repliegue de empresas: Los layoffs de IA no se materializan',
    description:
      'Empresas que despidieron programadores para "reemplazarlos con IA" contratan nuevamente. Resulta que la IA genera código con bugs, alucinaciones y problemas de seguridad que solo humanos pueden detectar.',
    type: 'reality',
  },
  {
    date: 'Octubre 2024',
    title: 'OpenAI y Anthropic contratan más ingenieros que nunca',
    description:
      'Las propias empresas de IA, que prometían reemplazar programadores, están contratando masivamente ingenieros de software para mejorar sus modelos.',
    type: 'reality',
  },
  {
    date: 'Enero 2025',
    title: 'El mercado laboral de programadores se recupera',
    description:
      'Según datos de LinkedIn y Indeed, la demanda de desarrolladores de software supera los niveles pre-ChatGPT. Los programadores que dominan IA como herramienta son los más codiciados.',
    type: 'reality',
  },
  {
    date: 'Marzo 2025',
    title: 'Los CEOs reconocen parcialmente el error',
    description:
      'Sam Altman matiza sus predicciones: "La IA amplifica la productividad, no reemplaza a los ingenieros". Satya Nadella admite que Copilot es una herramienta, no un sustituto.',
    type: 'prediction-partial',
    person: 'Sam Altman / Satya Nadella',
    role: 'CEO',
    company: 'OpenAI / Microsoft',
    quote: 'Subestimamos la complejidad del software real.',
  },
  {
    date: 'Junio 2025',
    title: 'La realidad actual: Símbiosis humano-IA',
    description:
      'Los programadores usan IA como herramienta poderosa para ser más productivos, pero el mercado sigue necesitando decenas de millones de desarrolladores. La IA es un multiplicador, no un reemplazo.',
    type: 'reality',
  },
  {
    date: 'Hoy',
    title: 'La lección: No crean a los vendedores de humo',
    description:
      'Los CEOs usaron la narrativa del "fin de los programadores" para inflar valoraciones bursátiles y crear urgencia en sus productos de IA. La programación evolucionó, pero los programadores siguen siendo esenciales.',
    type: 'reality',
  },
]
