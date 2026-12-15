/* ONE en casos reales · textos en pt-br. */
window.PC = {
 "ui": {
  "nav": "Casos reais",
  "title": "O que o ONE sabe fazer, visto em ação",
  "sub": "Exemplos do ONE em ação, entre casos reais com clientes e demos criadas pela equipe. Cada card traz o contexto, um vídeo e, quando houver, o prompt para reutilizar nas suas demos.",
  "live": "Disponível",
  "lCase": "O caso",
  "lHow": "Como funciona",
  "lWhy": "Por que funciona",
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
  "previewCap": "A visualização criada pelo ONE, com dados de exemplo e em alemão, como no caso original. Passe o mouse sobre as barras para ver o nome do turno e o local.",
  "one": "1 caso",
  "many": "{n} casos",
  "watch": "Assistir ao vídeo",
  "opensIn": "Abre no {src}, com sua conta Factorial.",
  "fromMin": "A partir do minuto {t}."
 },
 "areas": {
  "it": "TI",
  "mgr": "Gestores",
  "everyone": "Para todos",
  "finance": "Finanças",
  "exec": "Diretoria",
  "hr": "RH",
  "hrit": "RH + TI",
  "ops": "Operações"
 },
 "items": {
  "cash-flow": {
   "title": "Previsão de fluxo de caixa que se atualiza sozinha",
   "context": "Dar à área financeira uma visão futura do caixa, construída com os pagamentos e recebimentos que a empresa já faz no Factorial.",
   "steps": [
    "Conecte as contas bancárias via open banking no Treasury e programe os pagamentos de rotina: faturas de fornecedores, reembolsos de despesas, adiantamentos salariais e folha de pagamento.",
    "Peça ao ONE uma previsão de fluxo de caixa para as próximas semanas.",
    "Mostre o resultado como uma tabela de previsão com saídas, entradas e saldo final por data, sempre atualizada."
   ],
   "wow": "A planilha de fluxo de caixa mantida à mão vira uma previsão que sai direto do sistema que a empresa já usa.",
   "who": "CFOs, gerentes financeiros e controllers. Negociações lideradas pela área financeira em que é preciso mostrar valor em todo o domínio financeiro, e não módulo por módulo. Empresas que fazem os pagamentos no Factorial, mas preveem o fluxo de caixa no Excel.",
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
   "context": "Um painel para o comitê executivo ou o conselho de administração. Cobre recrutamento, turnover, absenteísmo, plano de headcount e alocação de custos, e sinaliza os pontos que a diretoria deve discutir.",
   "why": [
    "Começa pelos objetivos de ROI, não pelas funcionalidades.",
    "Separa os benefícios esperados dos resultados medidos.",
    "Mostra a projeção salarial de 2027 com as contratações proporcionais ao mês de entrada.",
    "Sinaliza os dados que faltam em vez de escondê-los, o que gera confiança nas equipes financeiras."
   ],
   "wow": "Um painel para a reunião de diretoria, criado com um único pedido e transparente sobre os dados que faltam.",
   "who": "Demos com CEOs e CFOs, principalmente quando é preciso falar de ROI e orçamento.",
   "promptLabel": "Prompt completo em português",
   "promptMeta": "Substitua [Client], os objetivos de ROI, o percentual de aumento e os intervalos de datas de acordo com o cliente. O prompt está no idioma escolhido nesta página.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Crie um painel executivo para a [Client], com todos os títulos e explicações em português. Apresente primeiro os objetivos de ROI: integração de aquisições, requisitos de qualificação para clientes, otimização de custos e autonomia dos gestores. Diferencie os benefícios esperados dos resultados medidos.\n\nInclua projeções salariais para 2027 usando tanto a base salarial individual quanto a base do resumo do plano, apresentando separadamente qualquer divergência. Aplique um aumento de 3% aos salários existentes a partir de 1º de janeiro de 2027 e calcule proporcionalmente as contratações previstas pelo mês de entrada, sem aplicar outro aumento aos novos salários.\n\nMostre cards de indicadores, barras empilhadas dos componentes de custo, custos por cargo, despesas mensais projetadas, cronograma de contratações e tabela de resumo executivo. Acrescente headcount, equivalentes em tempo integral, admissões, desligamentos e turnover mensal de janeiro a outubro de 2026, além dos dados disponíveis de absenteísmo e horas registradas versus previstas.\n\nSinalize aprovações pendentes, dados faltantes, diferenças de população, possível dupla contagem de substituições e encargos patronais, bônus, orçamentos, economias e perímetro do grupo não verificados. Nunca trate valores desconhecidos como zero nem assiduidade como produtividade.\n\nMostre a evolução mês a mês do absenteísmo e do turnover de janeiro a outubro de 2026, com gráficos de linhas separados e uma tabela de detalhamento mensal.\n\nTurnover: desligamentos ÷ média do headcount inicial e final × 100. Mostre as admissões, os desligamentos, o denominador e as variações mensais em pontos percentuais.\n\nAbsenteísmo: horas de absenteísmo aprovadas ÷ horas previstas para os mesmos dias-colaborador × 100. Diferencie o absenteísmo do total de ausências, explicando explicitamente as categorias de licenças excluídas.\n\nMostre, para cada mês, as contagens/horas subjacentes, a cobertura da população e os dados faltantes. Apresente os meses indisponíveis como lacunas, e não como zero, e não ligue as linhas entre os meses faltantes.\n\nCompare as taxas calculadas de forma independente com as taxas reportadas e sinalize as divergências. Não faça a média dos percentuais mensais para obter uma taxa do período.\n\nMantenha a assiduidade separada da produtividade, preserve as duas projeções salariais e os alertas existentes e mantenha todos os títulos e explicações em português."
  },
  "assenze-malattia": {
   "title": "Acompanhamento dos afastamentos por doença",
   "context": "Automatizar o controle dos afastamentos por doença, dos limites e dos relatórios recorrentes.",
   "steps": [
    "Configure os tipos de afastamento por doença, os limites e os destinatários.",
    "Peça ao ONE que resuma os afastamentos por doença aprovados e agrupe as pessoas por duração.",
    "O Time Off reúne as ausências aprovadas e calcula dias e ocorrências.",
    "O Analytics e as Routines mostram o resultado como tabela ou painel que se atualiza automaticamente."
   ],
   "wow": "O controle manual em um bloco de notas vira uma visão dos afastamentos sempre atualizada.",
   "who": "Administradores de RH e People Ops em fase avançada de avaliação. Responde à objeção «controlamos à mão regras complexas de afastamento por doença». Setores com quadros de pessoal complexos.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Ajustes dos saldos direto do holerite",
   "context": "Antes, os ajustes dos saldos de ausências eram feitos à mão ou com um modelo de Excel. Agora o ONE obtém esses valores do último holerite de cada colaborador.",
   "steps": [
    "Faça o upload dos holerites na seção Documentos dedicada.",
    "Peça ao ONE que leia o último holerite de cada colaborador e faça os ajustes.",
    "O ONE leva em conta as particularidades do caso: o período do ciclo, a conversão entre horas e dias e outros detalhes.",
    "Os saldos do Factorial mostram os mesmos valores do último holerite."
   ],
   "wow": "Em poucos passos, os saldos batem com o último holerite, sem modelos nem ajustes manuais.",
   "who": "Equipes de RH e folha de pagamento que alinham os saldos de férias e licenças com o holerite, principalmente em uma migração para o Factorial ou depois de um fechamento mensal.",
   "promptLabel": "Prompt",
   "promptMeta": "Formulação curta. Adapte o período e o grupo de colaboradores ao cliente.",
   "mods": [
    "ONE",
    "Ausências",
    "Documentos"
   ],
   "prompt": "Leia o último holerite de cada colaborador e faça os ajustes dos saldos de ausências, para que os saldos do Factorial batam com os do holerite."
  },
  "documenti-disciplinari": {
   "title": "Documentos disciplinares em segundos",
   "context": "Criar na hora qualquer documento de advertência, pronto para a assinatura do colaborador.",
   "steps": [
    "Peça ao ONE que emita uma advertência por escrito ao colaborador indicado por não ter comparecido ao trabalho no horário previsto.",
    "O documento fica pronto para ser enviado ao colaborador para assinatura."
   ],
   "wow": "Não é preciso ter documentos diferentes para cada colaborador nem assinaturas em papel, e você economiza todo o tempo que isso exige.",
   "who": "Gerentes de RH e People Ops que lidam com advertências e suspensões usando modelos e assinaturas em papel.",
   "mods": [
    "ONE",
    "Criação de documentos"
   ]
  },
  "onboarding-routine": {
   "title": "Onboarding dos novos colaboradores toda segunda-feira, no piloto automático",
   "context": "Uma Routine semanal encontra os novos colaboradores da semana seguinte, inicia o onboarding deles e atribui a cada um um notebook do estoque de TI.",
   "steps": [
    "Prepare os novos colaboradores que vão chegar, um modelo de processo de onboarding e notebooks em estoque.",
    "Peça ao ONE: «Toda segunda-feira às 9h, prepare os novos colaboradores da próxima semana: inicie o onboarding deles e atribua a cada um um notebook do estoque». O ONE verifica se consegue fazer isso, mostra uma prévia e confirma uma única vez.",
    "O processo de onboarding de cada novo colaborador começa, com as primeiras tarefas já prontas. O ONE informa quem ele preparou e envia o mesmo resumo por e-mail.",
    "No IT Inventory, cada novo colaborador tem um notebook atribuído, pronto para o primeiro dia."
   ],
   "wow": "A Routine não se limita a gerar um relatório. Toda segunda-feira ela inicia o onboarding e entrega os notebooks sozinha.",
   "who": "People Ops e gerentes de TI de empresas que contratam toda semana. Responde a «o onboarding se perde entre RH e TI e o primeiro dia começa com espera». Scale-ups, tecnologia, varejo e hotelaria com contratações constantes.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Visão de turnos agrupada por subequipe",
   "context": "Um cliente queria ver as atribuições de turnos de relance, com uma visão que o Shift Planning não oferece. A visão foi construída ao vivo com o ONE como artifact.",
   "asked": [
    "Todos os colaboradores da equipe, incluindo as subequipes, agrupados por subequipe.",
    "Cada subequipe tem sua própria cor.",
    "As atribuições semanais são barras. Os dias consecutivos com o mesmo turno formam uma única barra com horário de início e de término.",
    "Compacta: uma semana, todas as subequipes em uma só página."
   ],
   "wow": "Uma visão que o produto não tem, criada ao vivo durante a conversa com o cliente.",
   "who": "Empresas com equipes organizadas em subequipes e turnos semanais, por exemplo varejo e vendas.",
   "note": "Esta é uma solução alternativa. A visão compacta do Shift Planning filtra por equipe e subequipe, mas não agrupa os colaboradores por subequipe com cores diferentes. O artifact preenche essa lacuna.",
   "promptLabel": "Primeiro prompt (traduzido do original)",
   "promptMeta": "Depois do primeiro prompt, o ONE faz uma pergunta de esclarecimento. O caso completo tem várias etapas.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Crie uma visão geral de todos os colaboradores da equipe Varejo e Vendas, incluindo todas as subequipes, ordenados por subequipe. Marque cada subequipe com uma cor própria. Também quero ver a visão semanal das atribuições como barras. Os dias consecutivos com o mesmo turno podem ser desenhados como uma única barra que abrange vários dias, com horário de início e de término."
  },
  "offsite": {
   "title": "Planejar um offsite com a equipe a partir de um só prompt",
   "context": "O ONE consulta as ausências registradas da equipe, respeita o orçamento, busca hotéis e restaurantes na web e entrega um plano pronto em PDF, tudo dentro do Factorial e com as permissões de quem faz o pedido.",
   "why": [
    "Contexto da empresa: lê as ausências reais da equipe, algo que uma IA genérica não consegue fazer.",
    "Web e dados internos juntos: informações atualizadas sobre hotéis e restaurantes, combinadas com os dados do Factorial.",
    "Trabalho concluído, não uma resposta de chat: um PDF para enviar na hora para a equipe.",
    "Conectado aos outros produtos: o jantar e as viagens passam pelo Expenses."
   ],
   "who": "Gestores e equipes de Office e People. É uma tarefa pesada: exige o plano Plus ou Max.",
   "promptLabel": "Prompt completo (em inglês)",
   "promptMeta": "O prompt original está em inglês. O ONE responde no idioma do usuário. Adapte destino, equipe, datas e orçamento ao cliente.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Criar um treinamento do zero",
   "context": "O ONE monta um treinamento completo, com estrutura e conteúdos, pronto para atribuir à equipe.",
   "who": "RH, T&D e gerentes de treinamento. É uma tarefa pesada: exige o plano Plus ou Max.",
   "promptLabel": "Prompt",
   "promptMeta": "Troque o tema e a duração de acordo com o cliente.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Crie um treinamento de onboarding de 30 minutos sobre a nossa política de despesas para os novos colaboradores."
  },
  "creare-ticket": {
   "title": "Abrir um chamado conversando com o ONE",
   "context": "O colaborador descreve o problema com as próprias palavras e o ONE abre o chamado. Com o agente Ticket resolver, o chamado pode até se resolver sozinho.",
   "who": "Todos os colaboradores.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo de pedido de um colaborador.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "Preciso de acesso ao Power BI, abra um chamado para a TI."
  },
  "creare-analisi": {
   "title": "Criar uma análise com os dados da empresa",
   "context": "Faça uma pergunta sobre os dados da empresa e receba o gráfico ou o painel. Você pode salvá-lo e mudar as datas quando quiser, sem consumir uso.",
   "who": "Gestores, RH, Finanças e diretoria.",
   "promptLabel": "Prompt",
   "promptMeta": "Troque a métrica e o período de acordo com o cliente.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Mostre as horas extras por equipe nos últimos 3 meses."
  },
  "creare-pdf": {
   "title": "Criar um PDF ou uma imagem",
   "context": "Imagens, documentos, apresentações e PDFs, do zero ou a partir dos modelos da empresa.",
   "who": "Todos.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo: um PDF com todas as políticas da empresa.",
   "mods": [
    "ONE",
    "Documentos"
   ],
   "prompt": "Crie um PDF com todas as políticas que tenho na minha empresa."
  },
  "creare-routine": {
   "title": "Uma rotina que envia o relatório toda semana",
   "context": "Você define um prompt uma vez e o ONE executa todo dia ou toda semana: envia relatórios e alertas e também pode realizar ações.",
   "who": "Gestores.",
   "note": "Uma rotina usa o consumo pessoal de quem a criou, não o pool de créditos da empresa, e consome a cada execução.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo: as marcações de ponto faltando da equipe na semana anterior.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Toda segunda-feira às 9h, me envie as marcações de ponto faltando da semana passada da minha equipe."
  },
  "domanda-web": {
   "title": "Uma pergunta à web, combinada com os dados da empresa",
   "context": "Informações atualizadas da internet com as fontes citadas, combinadas com os dados da própria empresa quando for útil.",
   "who": "Todos.",
   "promptLabel": "Prompt",
   "promptMeta": "Exemplo: a previsão do tempo em Barcelona e a presença prevista da equipe no escritório.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Consulte a previsão do tempo em Barcelona para os próximos sete dias e compare com a presença prevista da minha equipe no escritório. Recomende o melhor dia para um almoço no terraço, priorizando tempo agradável e seco e o dia com menos pessoas ausentes. Inclua a previsão e a presença prevista do dia útil que você recomendar."
  },
  "creare-spesa": {
   "title": "Criar uma despesa a partir de um comprovante",
   "context": "Faça o upload do comprovante e o ONE cria a despesa para você, sem formulários para preencher.",
   "who": "Colaboradores que viajam ou têm despesas.",
   "promptLabel": "Prompt",
   "promptMeta": "Anexe ao pedido a foto ou o arquivo do comprovante.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Este é o meu comprovante do táxi da visita de ontem ao cliente, crie a despesa."
  },
  "pay-gap": {
   "title": "Diferença salarial de gênero por cargo",
   "context": "O ONE analisa a diferença salarial por cargo e tempo de casa a partir dos dados salariais e mostra onde as diferenças se concentram.",
   "steps": [
    "Peça ao ONE que analise a diferença salarial da empresa.",
    "O ONE mostra a diferença geral e depois a de cada cargo.",
    "Peça uma análise aprofundada, com igualdade de posição, nível, horas de trabalho e tempo de casa.",
    "O ONE sinaliza as discrepâncias salariais que merecem uma análise mais cuidadosa."
   ],
   "wow": "Dá para ver onde as diferenças se concentram, em vez de ficar só na média.",
   "who": "RH e diretoria.",
   "promptLabel": "Prompt",
   "promptMeta": "O segundo prompt é o pedido de análise aprofundada.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Analise a diferença salarial na minha empresa.\n\nDepois faça uma análise aprofundada, comparando os mesmos cargos e níveis, as horas de trabalho e o tempo de casa."
  },
  "ag-ats-chiamate": {
   "title": "ATS: ligações de triagem com IA",
   "pain": "Baixa taxa de contato e horas dos recrutadores gastas nas primeiras ligações.",
   "does": "Liga para os candidatos, faz a triagem e avalia o domínio de idiomas deles, conversando em várias línguas.",
   "credits": "20 créditos por ligação",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: anotações e transcrições das entrevistas",
   "pain": "As anotações se perdem depois das entrevistas.",
   "does": "Reúne as anotações e as transcrições das entrevistas direto no ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: os chamados se resolvem sozinhos",
   "pain": "Pedidos repetitivos de TI e RH.",
   "does": "Analisa o pedido, verifica o inventário e executa o plano com um clique.",
   "credits": "10 créditos",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Agente de política de despesas: cada despesa conferida",
   "pain": "A área financeira confere cada comprovante à mão.",
   "does": "Confere cada despesa com base em uma política escrita em linguagem natural, antes da aprovação.",
   "credits": "2 créditos",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Marcações de ponto faltando: identificadas e tratadas",
   "pain": "As marcações de ponto faltando só são descobertas no fechamento da folha de pagamento.",
   "does": "Identifica e resolve as inconsistências de acordo com a política, por exemplo aprovando automaticamente as horas extras com menos de 30 minutos.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Substituição de turnos: ligações para o pessoal disponível",
   "pain": "Os turnos em aberto são cobertos à mão, por telefone.",
   "does": "Liga para o pessoal disponível de acordo com as regras da empresa.",
   "credits": "50 créditos",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
