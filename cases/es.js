/* ONE en casos reales · textos en es. */
window.PC = {
 "ui": {
  "nav": "Casos reales",
  "title": "Lo que ONE sabe hacer, visto en acción",
  "sub": "Ejemplos de ONE en acción, entre casos reales con clientes y demos creadas por el equipo. Cada ficha incluye el contexto, un vídeo y, cuando lo hay, el prompt para reutilizar en tus demos.",
  "live": "Disponible",
  "lCase": "El caso",
  "lHow": "Cómo funciona",
  "lWhy": "Por qué funciona",
  "lAsked": "Qué pedía el cliente",
  "lWow": "Efecto wow",
  "lWho": "Para quién funciona",
  "lResult": "El resultado",
  "lPain": "El problema",
  "lDoes": "Qué hace",
  "lCredits": "Créditos",
  "copy": "Copiar el prompt",
  "copied": "Copiado",
  "soon": "Vídeo próximamente",
  "soonSub": "La grabación de este caso se añadirá aquí.",
  "previewCap": "La vista creada por ONE, con datos de ejemplo y en alemán, como en el caso original. Pasa el ratón por las barras para ver el nombre del turno y la sede.",
  "one": "1 caso",
  "many": "{n} casos",
  "watch": "Ver el vídeo",
  "opensIn": "Se abre en {src}, con tu cuenta de Factorial.",
  "fromMin": "Desde el minuto {t}."
 },
 "areas": {
  "it": "TI",
  "mgr": "Managers",
  "everyone": "Para todos",
  "finance": "Finanzas",
  "exec": "Dirección",
  "hr": "RR. HH.",
  "hrit": "RR. HH. + TI",
  "ops": "Operaciones"
 },
 "items": {
  "cash-flow": {
   "title": "Previsión de tesorería que se actualiza sola",
   "context": "Dar a finanzas una vista a futuro de la caja, construida con los pagos y cobros que la empresa ya gestiona en Factorial.",
   "steps": [
    "Conecta las cuentas bancarias con open banking en Treasury y programa los pagos habituales: facturas de proveedores, reembolsos de gastos, anticipos de nómina y nóminas.",
    "Pide a ONE una previsión de tesorería para las próximas semanas.",
    "Muéstrala como tabla de previsión con salidas, entradas y saldo final por fecha, siempre actualizada."
   ],
   "wow": "La hoja de caja que se mantenía a mano se convierte en una previsión que sale directamente del sistema que la empresa ya usa.",
   "who": "CFO, responsables de finanzas y controllers. Ventas lideradas por finanzas en las que hay que mostrar valor en todo el ámbito financiero, no módulo por módulo. Empresas que gestionan los pagos en Factorial pero prevén la tesorería en Excel.",
   "promptLabel": "Prompt completo (en inglés)",
   "promptMeta": "El prompt original está en inglés. ONE responde en el idioma del cliente.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Dashboard ejecutivo para CEO y CFO",
   "context": "Un cuadro de mando para el comité de dirección o el consejo de administración. Cubre selección, rotación, absentismo, plan de plantilla y atribución de costes, y señala los puntos que la dirección debe debatir.",
   "why": [
    "Abre con los objetivos de ROI, no con las funciones.",
    "Separa los beneficios esperados de los resultados medidos.",
    "Muestra la proyección salarial de 2027 con las contrataciones prorrateadas por mes de incorporación.",
    "Señala los datos que faltan en lugar de ocultarlos, y así genera confianza con las personas de finanzas."
   ],
   "wow": "Un cuadro de mando para la reunión de dirección, creado con una sola petición y honesto sobre los datos que faltan.",
   "who": "Demos con CEO y CFO, sobre todo cuando hay que hablar de ROI y presupuesto.",
   "promptLabel": "Prompt completo en español",
   "promptMeta": "Sustituye [Client], los objetivos de ROI, el porcentaje de aumento y los intervalos de fechas según el cliente. El prompt está en el idioma elegido en esta página.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Crea un cuadro de mando ejecutivo para [Client], con todos los títulos y explicaciones en español. Sitúa primero los objetivos de ROI: integración de adquisiciones, requisitos de cualificación para clientes, optimización de costes y autonomía de los responsables. Distingue los beneficios esperados de los resultados medidos.\n\nIncluye proyecciones salariales para 2027 utilizando tanto la base salarial individual como la base del resumen del plan, mostrando por separado cualquier discrepancia. Aplica un aumento del 3% a los salarios existentes desde el 1 de enero de 2027 y prorratea las contrataciones previstas según su mes de incorporación, sin aplicar otro aumento a los nuevos salarios.\n\nMuestra tarjetas de indicadores, barras apiladas de componentes del coste, costes por puesto, gasto mensual previsto, calendario de contrataciones y tabla de síntesis ejecutiva. Añade plantilla, equivalentes a tiempo completo, incorporaciones, salidas y rotación mensual de enero a octubre de 2026, además de los datos disponibles de absentismo y horas registradas frente a previstas.\n\nSeñala aprobaciones pendientes, datos ausentes, diferencias de población, posible doble contabilización de sustituciones y cotizaciones empresariales, primas, presupuestos, ahorros y perímetro del grupo no verificados. Nunca interpretes valores desconocidos como cero ni asistencia como productividad.\n\nMuestra la evolución mes a mes del absentismo y la rotación de enero a octubre de 2026, con gráficos de líneas separados y una tabla de detalle mensual.\n\nRotación: salidas ÷ media de la plantilla inicial y final × 100. Muestra incorporaciones, salidas, el denominador y las variaciones mensuales en puntos porcentuales.\n\nAbsentismo: horas de absentismo aprobadas ÷ horas previstas para los mismos días-empleado × 100. Distingue el absentismo del total de ausencias, explicando de forma explícita las categorías de permisos excluidas.\n\nMuestra para cada mes los recuentos/horas subyacentes, la cobertura de población y los datos ausentes. Representa los meses no disponibles como huecos, no como cero, y no unas las líneas a través de los meses sin datos.\n\nCompara las tasas calculadas de forma independiente con las tasas reportadas y señala las discrepancias. No promedies los porcentajes mensuales para obtener una tasa del periodo.\n\nMantén la asistencia separada de la productividad, conserva ambas proyecciones salariales y las advertencias existentes, y mantén todos los títulos y explicaciones en español."
  },
  "assenze-malattia": {
   "title": "Seguimiento de las bajas por enfermedad",
   "context": "Automatizar el control de las bajas por enfermedad, los umbrales y los informes recurrentes.",
   "steps": [
    "Configura los tipos de baja por enfermedad, los umbrales y los destinatarios.",
    "Pide a ONE que resuma las bajas por enfermedad aprobadas y agrupe a las personas por duración.",
    "Time Off recupera las ausencias aprobadas y calcula días y episodios.",
    "Analytics y Routines muestran el resultado como tabla o dashboard que se actualiza automáticamente."
   ],
   "wow": "El seguimiento manual en un bloc de notas se convierte en una vista de ausencias siempre actualizada.",
   "who": "Administradores de RR. HH. y People Ops en fase avanzada de evaluación. Responde a la objeción «llevamos a mano reglas complejas de bajas por enfermedad». Sectores con plantillas complejas.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Ajustes de los contadores directamente desde la nómina",
   "context": "Antes los ajustes de los contadores de ausencias se hacían a mano o con una plantilla de Excel. Ahora ONE los obtiene de la última nómina de cada empleado.",
   "steps": [
    "Sube las nóminas a la sección de Documentos dedicada.",
    "Pide a ONE que lea la última nómina de cada empleado y haga los ajustes.",
    "ONE tiene en cuenta las particularidades del caso: el periodo del ciclo, la conversión entre horas y días y otros detalles.",
    "Los contadores de Factorial muestran los mismos valores que la última nómina."
   ],
   "wow": "En pocos pasos los contadores coinciden con la última nómina, sin plantillas ni ajustes a mano.",
   "who": "Equipos de RR. HH. y nómina que alinean los saldos de vacaciones y permisos con la nómina, sobre todo en una migración a Factorial o tras un cierre mensual.",
   "promptLabel": "Prompt",
   "promptMeta": "Formulación breve. Adapta el periodo y el grupo de empleados al cliente.",
   "mods": [
    "ONE",
    "Ausencias",
    "Documentos"
   ],
   "prompt": "Lee la última nómina de cada empleado y haz los ajustes de los contadores de ausencias, de modo que los saldos de Factorial coincidan con los de la nómina."
  },
  "documenti-disciplinari": {
   "title": "Documentos disciplinarios en segundos",
   "context": "Crear en un momento cualquier documento de sanción, listo para la firma del empleado.",
   "steps": [
    "Pide a ONE que emita una amonestación escrita al empleado indicado por no presentarse al trabajo a la hora prevista.",
    "El documento queda listo para enviarlo al empleado a firmar."
   ],
   "wow": "No hacen falta documentos distintos para cada empleado ni firmas en papel, y se ahorra todo el tiempo que eso requiere.",
   "who": "Responsables de RR. HH. y People Ops que gestionan amonestaciones y sanciones con plantillas y firmas en papel.",
   "mods": [
    "ONE",
    "Creación de documentos"
   ]
  },
  "onboarding-routine": {
   "title": "Onboarding de nuevas incorporaciones cada lunes, en piloto automático",
   "context": "Una Routine semanal encuentra las nuevas incorporaciones de la semana siguiente, inicia su onboarding y asigna a cada una un portátil del almacén de IT.",
   "steps": [
    "Prepara las nuevas incorporaciones, una plantilla de proceso de onboarding y portátiles en el almacén.",
    "Pide a ONE: «Cada lunes a las 9:00 prepara a las nuevas incorporaciones de la semana siguiente: inicia su onboarding y asigna a cada una un portátil del almacén». ONE comprueba que puede hacerlo, muestra una vista previa y tú confirmas una sola vez.",
    "Arranca el proceso de onboarding de cada nueva incorporación, con las primeras tareas ya listas. ONE informa de a quién ha preparado y envía el mismo resumen por correo.",
    "En IT Inventory cada nueva incorporación tiene un portátil asignado, listo para el primer día."
   ],
   "wow": "La Routine no se limita a informar. Cada lunes inicia el onboarding y entrega los portátiles por sí sola.",
   "who": "People Ops y responsables de IT de empresas que contratan cada semana. Responde a «el onboarding se pierde entre RR. HH. e IT y el primer día empieza con espera». Scale-ups, tecnología, retail y hostelería con contratación constante.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Vista de turnos agrupada por subequipo",
   "context": "Un cliente quería ver las asignaciones de turnos de un vistazo, con una vista que Shift Planning no ofrece. La vista se construyó en directo con ONE como artifact.",
   "asked": [
    "Todos los empleados del equipo, incluidos los subequipos, agrupados por subequipo.",
    "Cada subequipo tiene su color.",
    "Las asignaciones semanales son barras. Los días consecutivos con el mismo turno forman una sola barra con hora de inicio y fin.",
    "Compacta: una semana, todos los subequipos en una sola página."
   ],
   "wow": "Una vista que el producto no tiene, creada en directo durante la conversación con el cliente.",
   "who": "Empresas con equipos organizados en subequipos y turnos semanales, por ejemplo retail y ventas.",
   "note": "Esta es una solución alternativa. La vista compacta de Shift Planning filtra por equipo y subequipo, pero no agrupa a los empleados por subequipo con colores distintos. El artifact cubre ese hueco.",
   "promptLabel": "Primer prompt (traducido del original)",
   "promptMeta": "Tras el primer prompt, ONE hace una pregunta de aclaración. El caso completo requiere varios pasos.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Crea una vista general de todos los empleados del equipo Retail y Ventas, incluidos todos los subequipos, ordenados por subequipo. Marca cada subequipo con su propio color. También quiero ver la vista semanal de las asignaciones como barras. Los días consecutivos con el mismo turno pueden dibujarse como una sola barra que abarque varios días, con hora de inicio y fin."
  },
  "offsite": {
   "title": "Planificar un offsite con el equipo, con un solo prompt",
   "context": "ONE revisa las ausencias registradas del equipo, respeta el presupuesto, busca hoteles y restaurantes en la web y entrega un plan terminado en PDF, todo dentro de Factorial y con los permisos de quien lo pide.",
   "why": [
    "Contexto de empresa: lee las ausencias reales del equipo, algo que una IA genérica no puede hacer.",
    "Web y datos internos a la vez: información actual de hoteles y restaurantes, combinada con los datos de Factorial.",
    "Trabajo terminado, no una respuesta de chat: un PDF listo para enviar al equipo.",
    "Conectado con otros productos: la cena y los viajes pasan por Expenses."
   ],
   "who": "Managers y equipos de Office y People. Es una tarea pesada: requiere el plan Plus o Max.",
   "promptLabel": "Prompt completo (en inglés)",
   "promptMeta": "El prompt original está en inglés. ONE responde en el idioma del usuario. Adapta destino, equipo, fechas y presupuesto al cliente.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Crear una formación desde cero",
   "context": "ONE construye una formación completa, con estructura y contenidos, lista para asignar al equipo.",
   "who": "RR. HH., L&D y responsables de formación. Es una tarea pesada: requiere el plan Plus o Max.",
   "promptLabel": "Prompt",
   "promptMeta": "Cambia el tema y la duración según el cliente.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Crea una formación de onboarding de 30 minutos sobre nuestra política de gastos para las nuevas incorporaciones."
  },
  "creare-ticket": {
   "title": "Abrir un ticket hablando con ONE",
   "context": "El empleado describe el problema con sus palabras y ONE abre el ticket. Con el agente Ticket resolver, el ticket puede incluso resolverse solo.",
   "who": "Todos los empleados.",
   "promptLabel": "Prompt",
   "promptMeta": "Ejemplo de petición de un empleado.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "Necesito acceso a Power BI, abre un ticket a TI."
  },
  "creare-analisi": {
   "title": "Crear un análisis con los datos de la empresa",
   "context": "Haz una pregunta sobre los datos de la empresa y obtén el gráfico o el dashboard. Puedes guardarlo y cambiar las fechas cuando quieras, sin consumir uso.",
   "who": "Managers, RR. HH., Finanzas y dirección.",
   "promptLabel": "Prompt",
   "promptMeta": "Cambia la métrica y el periodo según el cliente.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Muéstrame las horas extra por equipo de los últimos 3 meses."
  },
  "creare-pdf": {
   "title": "Crear un PDF o una imagen",
   "context": "Imágenes, documentos, presentaciones y PDF, desde cero o sobre las plantillas de la empresa.",
   "who": "Todos.",
   "promptLabel": "Prompt",
   "promptMeta": "Ejemplo: un PDF con todas las políticas de la empresa.",
   "mods": [
    "ONE",
    "Documentos"
   ],
   "prompt": "Crea un PDF con todas las políticas que tengo en mi empresa."
  },
  "creare-routine": {
   "title": "Una rutina que envía el informe cada semana",
   "context": "Configuras un prompt una vez y ONE lo ejecuta cada día o cada semana: envía informes y alertas y también puede realizar acciones.",
   "who": "Managers.",
   "note": "Una rutina usa el consumo personal de quien la creó, no el pool de créditos de la empresa, y consume en cada ejecución.",
   "promptLabel": "Prompt",
   "promptMeta": "Ejemplo: los fichajes olvidados del equipo la semana anterior.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Cada lunes a las 9:00, envíame los fichajes olvidados de la semana pasada de mi equipo."
  },
  "domanda-web": {
   "title": "Una pregunta a la web, combinada con los datos de la empresa",
   "context": "Información actual de internet con las fuentes citadas, combinada con los datos de la propia empresa cuando hace falta.",
   "who": "Todos.",
   "promptLabel": "Prompt",
   "promptMeta": "Ejemplo: la previsión del tiempo en Barcelona y la asistencia prevista del equipo a la oficina.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Consulta la previsión del tiempo en Barcelona para los próximos siete días y compárala con la asistencia prevista de mi equipo a la oficina. Recomiéndame el mejor día para una comida en una terraza, priorizando un tiempo agradable y seco y el día en que haya menos gente de baja o ausente. Incluye la previsión y la asistencia prevista del día de trabajo que recomiendes."
  },
  "creare-spesa": {
   "title": "Crear un gasto a partir de un ticket",
   "context": "Subes el ticket y ONE crea el gasto por ti, sin formularios que rellenar.",
   "who": "Empleados que viajan o realizan gastos.",
   "promptLabel": "Prompt",
   "promptMeta": "Adjunta la foto o el archivo del ticket a la petición.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Aquí está mi ticket del taxi de la visita de ayer al cliente, crea el gasto."
  },
  "pay-gap": {
   "title": "Brecha salarial de género por puesto",
   "context": "ONE analiza la brecha salarial por puesto y antigüedad a partir de los datos salariales y muestra dónde se concentran las diferencias.",
   "steps": [
    "Pide a ONE que analice la brecha salarial de la empresa.",
    "ONE muestra la brecha global y después la de cada puesto.",
    "Pide un análisis en profundidad, a igualdad de puesto, nivel, horas de trabajo y antigüedad.",
    "ONE señala las discrepancias salariales que requieren una revisión más detallada."
   ],
   "wow": "Se ve dónde se concentran las diferencias, en lugar de quedarse en la media.",
   "who": "RR. HH. y dirección.",
   "promptLabel": "Prompt",
   "promptMeta": "El segundo prompt es la petición de análisis en profundidad.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Analiza la brecha salarial en mi empresa.\n\nDespués haz un análisis en profundidad, comparando los mismos puestos y niveles, las horas de trabajo y la antigüedad."
  },
  "ag-ats-chiamate": {
   "title": "ATS: llamadas de cribado con IA",
   "pain": "Baja tasa de contacto y horas de los recruiters dedicadas a las primeras llamadas.",
   "does": "Llama a los candidatos, les hace un cribado y evalúa sus competencias lingüísticas, en varios idiomas.",
   "credits": "20 créditos por llamada",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: notas y transcripciones de las entrevistas",
   "pain": "Las notas se pierden después de las entrevistas.",
   "does": "Recoge las notas y las transcripciones de las entrevistas directamente en el ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: los tickets se resuelven solos",
   "pain": "Peticiones repetitivas de TI y RR. HH.",
   "does": "Analiza la petición, revisa el inventario y ejecuta el plan con un clic.",
   "credits": "10 créditos",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Agente de política de gastos: cada gasto revisado",
   "pain": "Finanzas revisa cada ticket a mano.",
   "does": "Revisa cada gasto frente a una política escrita en lenguaje natural, antes de la aprobación.",
   "credits": "2 créditos",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Fichajes olvidados: detectados y gestionados",
   "pain": "Los fichajes olvidados se descubren al hacer la nómina.",
   "does": "Detecta y resuelve las incoherencias según la política, por ejemplo aprobando automáticamente las horas extra de menos de 30 minutos.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Sustitución de turnos: llamadas al personal disponible",
   "pain": "Los turnos sin cubrir se cubren a mano, por teléfono.",
   "does": "Llama al personal disponible según las reglas de la empresa.",
   "credits": "50 créditos",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
