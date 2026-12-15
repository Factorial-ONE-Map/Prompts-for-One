/* ONE en casos reales · textos en pt. */
window.PC = {
 "ui": {
  "nav": "Casos reais",
  "title": "O que o ONE sabe fazer, visto em ação",
  "sub": "Exemplos do ONE em ação, entre casos reais com clientes e demos criadas pela equipa. Cada cartão tem o contexto, um vídeo e, quando existe, o prompt para reutilizar nas suas demos.",
  "live": "Disponível",
  "lCase": "O caso",
  "lHow": "Como funciona",
  "lWhy": "Porque funciona",
  "lAsked": "O que o cliente pedia",
  "lWow": "Efeito uau",
  "lWho": "Para quem funciona",
  "lResult": "O resultado",
  "lPain": "O problema",
  "lDoes": "O que faz",
  "lCredits": "Créditos",
  "copy": "Copiar o prompt",
  "copied": "Copiado",
  "soon": "Vídeo em breve",
  "soonSub": "A gravação deste caso será adicionada aqui.",
  "previewCap": "A vista criada pelo ONE, com dados de exemplo e em alemão, como no caso original. Passe o rato sobre as barras para ver o nome do turno e o local.",
  "one": "1 caso",
  "many": "{n} casos",
  "watch": "Ver o vídeo",
  "opensIn": "Abre no {src}, com a sua conta Factorial.",
  "fromMin": "A partir do minuto {t}."
 },
 "areas": {
  "it": "TI",
  "mgr": "Gestores",
  "everyone": "Para todos",
  "finance": "Finanças",
  "exec": "Direção",
  "hr": "RH",
  "hrit": "RH + TI",
  "ops": "Operações"
 },
 "items": {
  "cash-flow": {
   "title": "Previsão de tesouraria que se atualiza sozinha",
   "context": "Dar à área financeira uma visão futura da tesouraria, construída com os pagamentos e recebimentos que a empresa já realiza no Factorial.",
   "steps": [
    "Ligue as contas bancárias através de open banking no Treasury e programe os pagamentos habituais: faturas de fornecedores, reembolsos de despesas, adiantamentos salariais e processamento salarial.",
    "Peça ao ONE uma previsão de tesouraria para as próximas semanas.",
    "Mostre-a como tabela de previsão com saídas, entradas e saldo final por data, sempre atualizada."
   ],
   "wow": "A folha de tesouraria mantida à mão passa a ser uma previsão que sai diretamente do sistema que a empresa já usa.",
   "who": "CFOs, responsáveis financeiros e controllers. Negócios liderados pela área financeira em que é preciso mostrar valor em todo o domínio financeiro, e não módulo a módulo. Empresas que fazem os pagamentos no Factorial mas preveem a tesouraria no Excel.",
   "promptLabel": "Prompt completo (em inglês)",
   "promptMeta": "O prompt original está em inglês. O ONE responde no idioma do cliente.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Painel executivo para CEOs e CFOs",
   "context": "Um painel para o comité executivo ou o conselho de administração. Cobre recrutamento, rotatividade, absentismo, plano de efetivos e atribuição de custos, e assinala os pontos que a direção deve discutir.",
   "why": [
    "Abre com os objetivos de ROI, não com as funcionalidades.",
    "Separa os benefícios esperados dos resultados medidos.",
    "Mostra a projeção salarial de 2027 com as contratações proporcionais ao mês de entrada.",
    "Assinala os dados em falta em vez de os esconder, o que gera confiança junto das equipas financeiras."
   ],
   "wow": "Um painel para a reunião de direção, criado com um único pedido e honesto sobre os dados que faltam.",
   "who": "Demos com CEOs e CFOs, sobretudo quando é preciso falar de ROI e orçamento.",
   "promptLabel": "Prompt completo em português",
   "promptMeta": "Substitua [Client], os objetivos de ROI, a percentagem de aumento e os intervalos de datas conforme o cliente. O prompt está no idioma escolhido nesta página.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Crie um painel executivo para a [Client], com todos os títulos e explicações em português. Apresente primeiro os objetivos de ROI: integração de aquisições, requisitos de qualificação para clientes, otimização de custos e autonomia dos gestores. Diferencie os benefícios esperados dos resultados medidos.\n\nInclua projeções salariais para 2027 utilizando tanto a base salarial individual como a base do resumo do plano, apresentando separadamente qualquer divergência. Aplique um aumento de 3% aos salários existentes a partir de 1 de janeiro de 2027 e calcule proporcionalmente as contratações previstas pelo mês de entrada, sem aplicar outro aumento aos novos salários.\n\nMostre cartões de indicadores, barras empilhadas dos componentes de custo, custos por cargo, despesas mensais projetadas, calendário de contratações e tabela de síntese executiva. Acrescente efetivos, equivalentes a tempo inteiro, entradas, saídas e rotatividade mensal de janeiro a outubro de 2026, além dos dados disponíveis de absentismo e horas registadas versus previstas.\n\nSinalize aprovações pendentes, dados em falta, diferenças de população, possível dupla contabilização de substituições e contribuições patronais, prémios, orçamentos, poupanças e perímetro do grupo não verificados. Nunca trate valores desconhecidos como zero nem assiduidade como produtividade.\n\nMostre a evolução mês a mês do absentismo e da rotatividade de janeiro a outubro de 2026, com gráficos de linhas separados e uma tabela de detalhe mensal.\n\nRotatividade: saídas ÷ média dos efetivos inicial e final × 100. Mostre as entradas, as saídas, o denominador e as variações mensais em pontos percentuais.\n\nAbsentismo: horas de absentismo aprovadas ÷ horas previstas para os mesmos dias-colaborador × 100. Diferencie o absentismo do total de ausências, explicando explicitamente as categorias de licenças excluídas.\n\nMostre, para cada mês, as contagens/horas subjacentes, a cobertura da população e os dados em falta. Apresente os meses indisponíveis como lacunas, e não como zero, e não ligue as linhas através dos meses em falta.\n\nCompare as taxas calculadas de forma independente com as taxas reportadas e sinalize as divergências. Não faça a média das percentagens mensais para obter uma taxa do período.\n\nMantenha a assiduidade separada da produtividade, preserve ambas as projeções salariais e os alertas existentes, e mantenha todos os títulos e explicações em português."
  },
  "assenze-malattia": {
   "title": "Acompanhamento das ausências por doença",
   "context": "Automatizar o controlo das ausências por doença, dos limiares e dos relatórios recorrentes.",
   "steps": [
    "Configure os tipos de ausência por doença, os limiares e os destinatários.",
    "Peça ao ONE que resuma as ausências por doença aprovadas e agrupe as pessoas por duração.",
    "O Time Off recolhe as ausências aprovadas e calcula dias e ocorrências.",
    "O Analytics e as Routines mostram o resultado como tabela ou painel que se atualiza automaticamente."
   ],
   "wow": "O registo manual num bloco de notas passa a ser uma vista das ausências sempre atualizada.",
   "who": "Administradores de RH e People Ops em fase avançada de avaliação. Responde à objeção «registamos à mão regras complexas de doença». Setores com forças de trabalho complexas.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Ajustes dos contadores diretamente a partir do recibo de vencimento",
   "context": "Antes, os ajustes dos contadores de ausências faziam-se à mão ou com um modelo de Excel. Agora o ONE obtém-nos do último recibo de vencimento de cada colaborador.",
   "steps": [
    "Carregue os recibos de vencimento na secção Documentos dedicada.",
    "Peça ao ONE que leia o último recibo de cada colaborador e faça os ajustes.",
    "O ONE tem em conta as especificidades do caso: o período do ciclo, a conversão entre horas e dias e outros pormenores.",
    "Os contadores do Factorial mostram os mesmos valores do último recibo de vencimento."
   ],
   "wow": "Em poucos passos, os contadores coincidem com o último recibo de vencimento, sem modelos nem ajustes manuais.",
   "who": "Equipas de RH e processamento salarial que alinham os saldos de férias e licenças com o recibo de vencimento, sobretudo numa migração para o Factorial ou depois de um fecho mensal.",
   "promptLabel": "Prompt",
   "promptMeta": "Formulação curta. Adapte o período e o grupo de colaboradores ao cliente.",
   "mods": [
    "ONE",
    "Ausências",
    "Documentos"
   ],
   "prompt": "Lê o último recibo de vencimento de cada colaborador e faz os ajustes dos contadores de ausências, para que os saldos do Factorial coincidam com os do recibo."
  },
  "documenti-disciplinari": {
   "title": "Documentos disciplinares em segundos",
   "context": "Criar num instante qualquer documento de sanção, pronto para a assinatura do colaborador.",
   "steps": [
    "Peça ao ONE que emita uma advertência escrita ao colaborador indicado por não se ter apresentado ao trabalho à hora prevista.",
    "O documento fica pronto para ser enviado ao colaborador para assinatura."
   ],
   "wow": "Não são precisos documentos diferentes para cada colaborador nem assinaturas em papel, e poupa-se todo o tempo que isso exige.",
   "who": "Responsáveis de RH e People Ops que gerem advertências e sanções com modelos e assinaturas em papel.",
   "mods": [
    "ONE",
    "Criação de documentos"
   ]
  },
  "onboarding-routine": {
   "title": "Onboarding dos novos colaboradores todas as segundas-feiras, em piloto automático",
   "context": "Uma Routine semanal encontra os novos colaboradores da semana seguinte, inicia o seu onboarding e atribui a cada um um portátil do armazém de IT.",
   "steps": [
    "Prepare os novos colaboradores que vão chegar, um modelo de processo de onboarding e portáteis em armazém.",
    "Peça ao ONE: «Todas as segundas-feiras às 9:00, prepara os novos colaboradores da próxima semana: inicia o seu onboarding e atribui a cada um um portátil do armazém». O ONE verifica que o consegue fazer, mostra uma pré-visualização e confirma uma só vez.",
    "Começa o processo de onboarding de cada novo colaborador, com as primeiras tarefas já prontas. O ONE indica quem preparou e envia o mesmo resumo por e-mail.",
    "No IT Inventory cada novo colaborador tem um portátil atribuído, pronto para o primeiro dia."
   ],
   "wow": "A Routine não se limita a fazer um relatório. Todas as segundas-feiras inicia o onboarding e entrega os portáteis sozinha.",
   "who": "People Ops e responsáveis de IT de empresas que contratam todas as semanas. Responde a «o onboarding perde-se entre RH e IT e o primeiro dia começa com espera». Scale-ups, tecnologia, retalho e hotelaria com contratações constantes.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Vista de turnos agrupada por subequipa",
   "context": "Um cliente queria ver as atribuições de turnos num relance, com uma vista que o Shift Planning não oferece. A vista foi construída em direto com o ONE como artifact.",
   "asked": [
    "Todos os colaboradores da equipa, incluindo as subequipas, agrupados por subequipa.",
    "Cada subequipa tem a sua cor.",
    "As atribuições semanais são barras. Os dias consecutivos com o mesmo turno formam uma única barra com hora de início e de fim.",
    "Compacta: uma semana, todas as subequipas numa só página."
   ],
   "wow": "Uma vista que o produto não tem, criada em direto durante a conversa com o cliente.",
   "who": "Empresas com equipas organizadas em subequipas e turnos semanais, por exemplo retalho e vendas.",
   "note": "Esta é uma solução alternativa. A vista compacta do Shift Planning filtra por equipa e subequipa, mas não agrupa os colaboradores por subequipa com cores distintas. O artifact preenche essa lacuna.",
   "promptLabel": "Primeiro prompt (traduzido do original)",
   "promptMeta": "Depois do primeiro prompt, o ONE faz uma pergunta de esclarecimento. O caso completo tem vários passos.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Cria uma visão geral de todos os colaboradores da equipa Retalho e Vendas, incluindo todas as subequipas, ordenados por subequipa. Marca cada subequipa com a sua própria cor. Quero também ver a visão semanal das atribuições como barras. Os dias consecutivos com o mesmo turno podem ser desenhados como uma única barra que abrange vários dias, com hora de início e de fim."
  },
  "offsite": {
   "title": "Planear um offsite com a equipa, a partir de um só prompt",
   "context": "O ONE consulta as ausências registadas da equipa, respeita o orçamento, procura hotéis e restaurantes na web e entrega um plano finalizado em PDF, tudo dentro do Factorial e com as permissões de quem o pede.",
   "why": [
    "Contexto da empresa: lê as ausências reais da equipa, algo que uma IA genérica não consegue fazer.",
    "Web e dados internos em conjunto: informação atual sobre hotéis e restaurantes, combinada com os dados do Factorial.",
    "Trabalho concluído, não uma resposta de chat: um PDF para enviar logo à equipa.",
    "Ligado aos outros produtos: o jantar e as viagens passam pelo Expenses."
   ],
   "who": "Gestores e equipas de Office e People. É uma tarefa pesada: exige o plano Plus ou Max.",
   "promptLabel": "Prompt completo (em inglês)",
   "promptMeta": "O prompt original está em inglês. O ONE responde no idioma do utilizador. Adapte destino, equipa, datas e orçamento ao cliente.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Criar uma formação de raiz",
   "context": "O ONE constrói uma formação completa, com estrutura e conteúdos, pronta a atribuir à equipa.",
   "who": "RH, L&D e responsáveis de formação. É uma tarefa pesada: exige o plano Plus ou Max.",
   "promptLabel": "Prompt",
   "promptMeta": "Altere o tema e a duração conforme o cliente.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Cria uma formação de onboarding de 30 minutos sobre a nossa política de despesas para os novos colaboradores."
  },
  "creare-ticket": {
   "title": "Abrir um ticket a falar com o ONE",
   "context": "O colaborador descreve o problema por palavras suas e o ONE abre o ticket. Com o agente Ticket resolver, o ticket pode até resolver-se sozinho.",
   "who": "Todos os colaboradores.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo de pedido de um colaborador.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "Preciso de acesso ao Power BI, abre um ticket para a TI."
  },
  "creare-analisi": {
   "title": "Criar uma análise com os dados da empresa",
   "context": "Faça uma pergunta sobre os dados da empresa e obtenha o gráfico ou o painel. Pode guardá-lo e alterar as datas quando quiser, sem consumir utilização.",
   "who": "Gestores, RH, Finanças e direção.",
   "promptLabel": "Prompt",
   "promptMeta": "Altere a métrica e o período conforme o cliente.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Mostra-me as horas extra por equipa nos últimos 3 meses."
  },
  "creare-pdf": {
   "title": "Criar um PDF ou uma imagem",
   "context": "Imagens, documentos, apresentações e PDF, de raiz ou sobre os modelos da empresa.",
   "who": "Todos.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo: um PDF com todas as políticas da empresa.",
   "mods": [
    "ONE",
    "Documentos"
   ],
   "prompt": "Cria um PDF com todas as políticas que tenho na minha empresa."
  },
  "creare-routine": {
   "title": "Uma rotina que envia o relatório todas as semanas",
   "context": "Define um prompt uma vez e o ONE executa-o todos os dias ou todas as semanas: envia relatórios e alertas e também pode realizar ações.",
   "who": "Gestores.",
   "note": "Uma rotina usa o consumo pessoal de quem a criou, não o pool de créditos da empresa, e consome em cada execução.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo: as marcações de ponto em falta da equipa na semana anterior.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Todas as segundas-feiras às 9:00, envia-me as marcações de ponto em falta da semana passada da minha equipa."
  },
  "domanda-web": {
   "title": "Uma pergunta à web, combinada com os dados da empresa",
   "context": "Informação atual da internet com as fontes citadas, combinada com os dados da própria empresa quando é útil.",
   "who": "Todos.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo: a previsão do tempo em Barcelona e a presença prevista da equipa no escritório.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Consulta a previsão do tempo em Barcelona para os próximos sete dias e compara-a com a presença prevista da minha equipa no escritório. Recomenda-me o melhor dia para um almoço no terraço, dando prioridade a tempo agradável e seco e ao dia em que haja menos pessoas ausentes. Inclui a previsão e a presença prevista do dia de trabalho que recomendares."
  },
  "creare-spesa": {
   "title": "Criar uma despesa a partir de um recibo",
   "context": "Carrega o recibo e o ONE cria a despesa por si, sem formulários para preencher.",
   "who": "Colaboradores que viajam ou têm despesas.",
   "promptLabel": "Prompt",
   "promptMeta": "Anexe a fotografia ou o ficheiro do recibo ao pedido.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Aqui está o meu recibo do táxi da visita de ontem ao cliente, cria a despesa."
  },
  "pay-gap": {
   "title": "Disparidade salarial de género por função",
   "context": "O ONE analisa a disparidade salarial por função e antiguidade a partir dos dados salariais e mostra onde se concentram as diferenças.",
   "steps": [
    "Peça ao ONE que analise a disparidade salarial da empresa.",
    "O ONE mostra a disparidade global e depois a de cada função.",
    "Peça uma análise aprofundada, a igualdade de posição, nível, horas de trabalho e antiguidade.",
    "O ONE assinala as discrepâncias salariais que merecem uma análise mais atenta."
   ],
   "wow": "Vê-se onde se concentram as diferenças, em vez de ficar pela média.",
   "who": "RH e direção.",
   "promptLabel": "Prompt",
   "promptMeta": "O segundo prompt é o pedido de análise aprofundada.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Analisa a disparidade salarial na minha empresa.\n\nDepois faz uma análise aprofundada, comparando as mesmas funções e níveis, as horas de trabalho e a antiguidade."
  },
  "ag-ats-chiamate": {
   "title": "ATS: chamadas de triagem com IA",
   "pain": "Baixa taxa de contacto e horas dos recrutadores gastas nas primeiras chamadas.",
   "does": "Liga aos candidatos, faz a triagem e avalia as suas competências linguísticas, em vários idiomas.",
   "credits": "20 créditos por chamada",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: notas e transcrições das entrevistas",
   "pain": "As notas perdem-se depois das entrevistas.",
   "does": "Recolhe as notas e as transcrições das entrevistas diretamente no ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: os tickets resolvem-se sozinhos",
   "pain": "Pedidos repetitivos de TI e RH.",
   "does": "Analisa o pedido, verifica o inventário e executa o plano com um clique.",
   "credits": "10 créditos",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Agente de política de despesas: cada despesa verificada",
   "pain": "A área financeira verifica cada recibo à mão.",
   "does": "Verifica cada despesa face a uma política escrita em linguagem natural, antes da aprovação.",
   "credits": "2 créditos",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Marcações de ponto em falta: detetadas e tratadas",
   "pain": "As marcações de ponto em falta só se descobrem no processamento salarial.",
   "does": "Deteta e resolve as incoerências segundo a política, por exemplo aprovando automaticamente as horas extra com menos de 30 minutos.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Substituição de turnos: chamadas ao pessoal disponível",
   "pain": "Os turnos por preencher cobrem-se à mão, por telefone.",
   "does": "Liga ao pessoal disponível de acordo com as regras da empresa.",
   "credits": "50 créditos",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
