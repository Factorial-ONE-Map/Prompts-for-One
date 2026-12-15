/* ONE en casos reales · textos en en. */
window.PC = {
 "ui": {
  "nav": "Real cases",
  "title": "What ONE can do, seen in action",
  "sub": "Examples of ONE in action, from real customer cases and demos built by the team. Each card has the context, a video and, where there is one, the prompt to reuse in your demos.",
  "live": "Available",
  "lCase": "The case",
  "lHow": "How it works",
  "lWhy": "Why it works",
  "lAsked": "What the customer asked for",
  "lWow": "Wow effect",
  "lWho": "Who it works for",
  "lResult": "The result",
  "lPain": "The problem",
  "lDoes": "What it does",
  "lCredits": "Credits",
  "copy": "Copy prompt",
  "copied": "Copied",
  "soon": "Video coming soon",
  "soonSub": "The recording for this case will be added here.",
  "previewCap": "The view built by ONE, with sample data and in German, as in the original case. Hover over the bars to see the shift name and location.",
  "one": "1 case",
  "many": "{n} cases",
  "watch": "Watch the video",
  "opensIn": "Opens in {src}, with your Factorial account.",
  "fromMin": "From minute {t}."
 },
 "areas": {
  "it": "IT",
  "mgr": "Managers",
  "everyone": "Everyone",
  "finance": "Finance",
  "exec": "Executive",
  "hr": "HR",
  "hrit": "HR + IT",
  "ops": "Operations"
 },
 "items": {
  "cash-flow": {
   "title": "Cash flow forecast that updates itself",
   "context": "Give finance a forward view of cash, built from the payments and collections the company already runs in Factorial.",
   "steps": [
    "Connect the bank accounts through open banking in Treasury and schedule the usual payments: supplier invoices, expense reimbursements, salary advances and payroll.",
    "Ask ONE for a cash flow forecast for the coming weeks.",
    "Show it as a forecast table with outflows, inflows and closing balance for each date, always up to date."
   ],
   "wow": "The hand-maintained cash spreadsheet becomes a forecast that comes straight out of the system the company already uses.",
   "who": "CFOs, finance managers and controllers. Finance-led deals where you need to show value across the whole finance domain, not module by module. Companies that run payments in Factorial but forecast cash in Excel.",
   "promptLabel": "Full prompt (in English)",
   "promptMeta": "ONE answers in the customer's language.",
   "mods": [
    "ONE",
    "Treasury",
    "Analytics"
   ],
   "prompt": "Create a cashflow forecast dashboard using the available balances of bank accounts connected to Treasury as the opening balance. Show the balance synchronization date.\n\nInclude outstanding cash movements:\n- Purchase invoices to pay.\n- Employee expense reimbursements.\n- Salary advances to individual employees.\n- Payroll payments to individual employees.\n- If available, ONLY issued sales invoices with an outstanding balance as cash inflows, using their due dates and remaining amounts to collect. Exclude drafts, quotations, pro forma invoices, cancelled invoices and fully collected invoices.\n\nUse the scheduled payment date for outflows. If unavailable, use the due date and clearly label this assumption. Start the forecast today and extend it to the latest known payment or collection date.\n\nCreate:\n1. A step-line chart showing the opening balance and projected balance after the movements on each date. Outflows decrease the balance; inflows increase it. Movements on the same date may produce one combined change in the chart. Never sum running balances.\n2. A detailed table with ONE ROW PER INDIVIDUAL MOVEMENT, even when several movements share the same date. Include: calculation order, forecast date, original due date, description/reference, supplier/customer/employee when available, currency, opening balance before the movement, movement type, one amount column, signed net cashflow, and closing balance after the movement.\n\nUse ONE movement-type column, not separate amount columns for invoices, expenses, advances or payroll. Each row represents exactly one purchase invoice payment, expense reimbursement, salary advance, individual payroll payment or issued sales invoice collection.\n\nAmounts are positive in the amount column. Net cashflow is negative for outflows and positive for inflows. Closing balance equals opening balance plus net cashflow.\n\nAvoid double-counting invoices, expenses or payroll already represented by payment requests, batches or transfers. Exclude settled amounts and account for partial payments. Do not invent missing amounts, dates, beneficiaries or bank-account relationships. Keep currencies separate unless an explicit conversion is available.\n\nKeep undated movements outside the dated forecast and report them separately. Flag overdue movements and disclose any assumed forecast date. Do not treat overdue sales invoices as guaranteed collections today. Distinguish expected movements from confirmed SEPA executions. Do not invent execution times or an actual processing order for movements sharing a date.\n\nIf a source is unavailable or returns no matching records, explain the coverage limitation without creating placeholder movements or treating missing payroll as zero. Highlight projected negative balances and clearly state all assumptions."
  },
  "dashboard-direzione": {
   "title": "Executive dashboard for CEOs and CFOs",
   "context": "A dashboard for the executive committee or the board. It covers recruitment, turnover, absenteeism, headcount plan and cost attribution, and flags the points leadership should discuss.",
   "why": [
    "It opens with ROI objectives, not features.",
    "It separates expected benefits from measured results.",
    "It shows the 2027 salary projection with hires prorated by start month.",
    "It flags missing data instead of hiding it, which builds trust with finance people."
   ],
   "wow": "A leadership-meeting dashboard, built from a single request and honest about the data that is missing.",
   "who": "Demos with CEOs and CFOs, especially when you need to discuss ROI and budget.",
   "promptLabel": "Full prompt in English",
   "promptMeta": "Replace [Client], the ROI objectives, the increase percentage and the date ranges to fit the customer. The prompt is in the language selected on this page.",
   "mods": [
    "ONE",
    "Analytics"
   ],
   "prompt": "Create an executive dashboard for [Client], with all titles and explanations in English. Put ROI objectives first: acquisition integration, client qualification requirements, cost optimization, and manager autonomy. Distinguish expected benefits from measured results.\n\nInclude 2027 salary projections using both the individual salary baseline and the plan summary baseline, displaying any discrepancy separately. Apply a 3% increase to existing salaries from January 1, 2027, and prorate planned hires by their starting month, without applying an additional increase to new salaries.\n\nShow KPI cards, stacked cost-driver bars, hiring costs by position, monthly projected spending, a hiring calendar, and an executive summary table. Add January–October 2026 headcount, FTE, hires, departures, and monthly turnover, plus available absence and clocked-versus-planned hours data.\n\nClearly flag pending hiring approvals, missing data, population differences, potential replacement double counting, and unverified employer contributions, bonuses, budgets, savings, and group scope. Never treat unknown values as zero or attendance as productivity.\n\nShow month-by-month absenteeism and turnover progression for January–October 2026, using separate line charts and a monthly detail table.\n\nTurnover: departures ÷ average starting and ending headcount × 100. Show hires, departures, the denominator, and monthly changes in percentage points.\n\nAbsenteeism: approved absenteeism hours ÷ planned hours for the same employee-days × 100. Distinguish absenteeism from total time off, explicitly explaining excluded leave categories.\n\nShow each month's underlying counts/hours, population coverage, and missing data. Display unavailable months as gaps—not zero—and do not connect lines across missing months.\n\nCompare independently calculated rates with reported rates and flag discrepancies. Do not average monthly percentages into a period rate.\n\nKeep attendance separate from productivity, preserve both salary projections and existing warnings, and keep all titles and explanations in English."
  },
  "assenze-malattia": {
   "title": "Sickness absence monitoring",
   "context": "Automate the tracking of sickness absence, thresholds and recurring reports.",
   "steps": [
    "Configure the sickness absence types, the thresholds and the recipients.",
    "Ask ONE to summarise approved sickness absences and group people by duration.",
    "Time Off pulls the approved absences and calculates days and instances.",
    "Analytics and Routines show the result as a table or dashboard that refreshes automatically."
   ],
   "wow": "Manual tracking in a notepad becomes an always up-to-date view of absences.",
   "who": "HR administrators and People Ops in a late-stage evaluation. It answers the objection “we track complex sickness rules by hand”. Industries with complex workforces.",
   "mods": [
    "ONE",
    "Time Off",
    "Analytics",
    "Routines"
   ]
  },
  "rettifiche-contatori": {
   "title": "Time off balance adjustments straight from the payslip",
   "context": "Time off balance adjustments used to be done by hand or with an Excel template. Now ONE derives them from each employee's latest payslip.",
   "steps": [
    "Upload the payslips to the dedicated Documents section.",
    "Ask ONE to read each employee's latest payslip and make the adjustments.",
    "ONE takes the specifics of the case into account: the cycle period, the conversion between hours and days and other details.",
    "The balances in Factorial show the same values as the latest payslip."
   ],
   "wow": "In a few steps the balances match the latest payslip, with no template and no manual adjustments.",
   "who": "HR and payroll teams aligning vacation and leave balances with the payslip, especially during a migration to Factorial or after a monthly close.",
   "promptLabel": "Prompt",
   "promptMeta": "Short wording. Adapt the period and the group of employees to the customer.",
   "mods": [
    "ONE",
    "Time Off",
    "Documents"
   ],
   "prompt": "Read the latest payslip of each employee and adjust the time off balances so that the balances in Factorial match those on the payslip."
  },
  "documenti-disciplinari": {
   "title": "Disciplinary documents in seconds",
   "context": "Create any sanction document in an instant, ready for the employee's signature.",
   "steps": [
    "Ask ONE to issue a written warning to the named employee for not showing up for work at the scheduled time.",
    "The document is ready to be sent to the employee for signature."
   ],
   "wow": "No need for different documents for each employee or signatures on paper, and all the time they take is saved.",
   "who": "HR leads and People Ops who handle warnings and sanctions with templates and paper signatures.",
   "mods": [
    "ONE",
    "Document creation"
   ]
  },
  "onboarding-routine": {
   "title": "New-hire onboarding every Monday, on autopilot",
   "context": "A weekly Routine finds next week's new hires, starts their onboarding and gives each one a laptop from IT stock.",
   "steps": [
    "Prepare the incoming new hires, an onboarding process template and laptops in stock.",
    "Ask ONE: “Every Monday at 9:00, get next week's new hires ready: start their onboarding and give each a laptop from stock.” ONE checks it can do it, shows a preview, and you confirm once.",
    "Each new hire's onboarding process starts, with the first tasks already waiting. ONE reports who it set up and emails the same summary.",
    "In IT Inventory each new hire has a laptop assigned, ready for day one."
   ],
   "wow": "The Routine does more than report. Every Monday it starts onboarding and hands out laptops on its own.",
   "who": "People Ops and IT managers at companies that hire every week. It answers “onboarding falls between HR and IT, and day one starts with waiting”. Scale-ups, tech, retail and hospitality with steady hiring.",
   "mods": [
    "ONE",
    "Routines",
    "Onboarding",
    "IT Inventory"
   ]
  },
  "turni-artifact": {
   "title": "Shift view grouped by sub-team",
   "context": "A customer wanted to see shift assignments at a glance, with a view that Shift Planning does not offer. The view was built live with ONE as an artifact.",
   "asked": [
    "All employees of the team, including sub-teams, grouped by sub-team.",
    "Each sub-team has its own color.",
    "Weekly assignments are bars. Consecutive days with the same shift form a single bar with start and end time.",
    "Compact: one week, all sub-teams on a single page."
   ],
   "wow": "A view the product does not have, created live during the conversation with the customer.",
   "who": "Companies with teams organised in sub-teams and weekly shifts, for example retail and sales.",
   "note": "This is a workaround. Shift Planning's compact view filters by team and sub-team but does not group employees by sub-team with distinct colors. The artifact fills that gap.",
   "promptLabel": "First prompt",
   "promptMeta": "After the first prompt ONE asks a clarifying question. The full case takes several steps.",
   "mods": [
    "ONE",
    "Shift Management",
    "Artifacts"
   ],
   "prompt": "Build me an overview of all employees in the Retail and Sales team, including all sub-teams, sorted by sub-team. Mark each sub-team in its own color. I also want to see the weekly overview of assignments as bars. Consecutive days with the same shift can be drawn as one bar spanning several days, with start and end time."
  },
  "offsite": {
   "title": "Plan a team offsite from a single prompt",
   "context": "ONE checks the team's recorded time off, respects the budget, searches the web for hotels and restaurants and delivers a finished plan as a PDF, all inside Factorial and within the permissions of whoever asks.",
   "why": [
    "Company context: it reads the team's real time off, which a generic AI cannot do.",
    "Web and internal data together: live hotel and restaurant information, combined with Factorial data.",
    "Finished work, not a chat answer: a PDF you can send straight to the team.",
    "Connected to the other products: dinner and travel go through Expenses."
   ],
   "who": "Managers and Office and People teams. It is a heavy task: it needs the Plus or Max plan.",
   "promptLabel": "Full prompt",
   "promptMeta": "Adapt destination, team, dates and budget to the customer.",
   "mods": [
    "ONE",
    "Time Off",
    "Expenses",
    "Web"
   ],
   "prompt": "Plan a Q4 2026 offsite in Girona for the Managers team. Check recorded time off and recommend the best weekday dates for a maximum of 2 nights.\n\nWe have a hotel-only budget of €400 per attendee; dinner, travel, and activities will be handled through expenses separately. Assume single rooms unless the hotel rate requires shared rooms, and flag any budget risk.\n\nCreate a polished PDF with:\n1. Three hotel options suitable for a seven-person work offsite, including meeting-space suitability, location, and quote requirements\n2. One high-quality, current photo for each hotel, sourced from the hotel's official website where available, with the hotel name clearly labeled\n3. One recommended restaurant for a group dinner, including group-menu and dietary considerations\n4. Recommended dates plus two alternatives\n5. A practical planning checklist\n\nPrioritize central Girona, easy arrival logistics, cancellation flexibility, and clear visuals."
  },
  "creare-training": {
   "title": "Create a training from scratch",
   "context": "ONE builds a complete training, with structure and content, ready to assign to the team.",
   "who": "HR, L&D and training managers. It is a heavy task: it needs the Plus or Max plan.",
   "promptLabel": "Prompt",
   "promptMeta": "Change the topic and duration to fit the customer.",
   "mods": [
    "ONE",
    "LMS"
   ],
   "prompt": "Create a 30-minute onboarding training on our expense policy for new hires."
  },
  "creare-ticket": {
   "title": "Open a ticket by talking to ONE",
   "context": "The employee describes the problem in their own words and ONE files the ticket. With the Ticket resolver agent the ticket can even solve itself.",
   "who": "Every employee.",
   "promptLabel": "Prompt",
   "promptMeta": "Example of an employee request.",
   "mods": [
    "ONE",
    "Tickets"
   ],
   "prompt": "I need access to Power BI, open a ticket to IT."
  },
  "creare-analisi": {
   "title": "Create an analysis from company data",
   "context": "Ask a question about company data and get the chart or dashboard. You can save it and change the dates whenever you want, without using up usage.",
   "who": "Managers, HR, Finance and leadership.",
   "promptLabel": "Prompt",
   "promptMeta": "Change the metric and period to fit the customer.",
   "mods": [
    "ONE",
    "Analytics",
    "Time Tracking"
   ],
   "prompt": "Show me overtime hours by team for the last 3 months."
  },
  "creare-pdf": {
   "title": "Create a PDF or an image",
   "context": "Images, documents, decks and PDFs, from scratch or on the company's templates.",
   "who": "Everyone.",
   "promptLabel": "Prompt",
   "promptMeta": "Example: a PDF with all the company's policies.",
   "mods": [
    "ONE",
    "Documents"
   ],
   "prompt": "Create a PDF of all the policies I have in my company."
  },
  "creare-routine": {
   "title": "A routine that sends the report every week",
   "context": "You set a prompt once and ONE runs it every day or week: it sends reports and alerts and can also take actions.",
   "who": "Managers.",
   "note": "A routine runs on the personal allowance of whoever created it, not the company credit pool, and it consumes on every run.",
   "promptLabel": "Prompt",
   "promptMeta": "Example: last week's missed clock-ins for the team.",
   "mods": [
    "ONE",
    "Routines",
    "Time Tracking"
   ],
   "prompt": "Every Monday at 9:00, send me last week's missed clock-ins for my team."
  },
  "domanda-web": {
   "title": "A web question, combined with company data",
   "context": "Current information from the internet with sources cited, combined with the company's own data when useful.",
   "who": "Everyone.",
   "promptLabel": "Prompt",
   "promptMeta": "Example: Barcelona's weather forecast and the team's planned office attendance.",
   "mods": [
    "ONE",
    "Web",
    "Time Off"
   ],
   "prompt": "Check Barcelona's forecast for the next seven days and compare it with my team's planned office attendance. Recommend the best day for a terrace lunch, prioritizing pleasant, dry weather and the day when the most team members are not off. Include the forecast and expected attendance for your recommended work day."
  },
  "creare-spesa": {
   "title": "Create an expense from a receipt",
   "context": "Upload the receipt and ONE creates the expense for you, with no forms to fill in.",
   "who": "Employees who travel or spend.",
   "promptLabel": "Prompt",
   "promptMeta": "Attach the photo or file of the receipt to the request.",
   "mods": [
    "ONE",
    "Expenses"
   ],
   "prompt": "Here's my taxi receipt from yesterday's client visit, create the expense."
  },
  "pay-gap": {
   "title": "Gender pay gap by role",
   "context": "ONE analyses the pay gap by role and seniority from the salary data and shows where the differences are concentrated.",
   "steps": [
    "Ask ONE to analyse the company's pay gap.",
    "ONE shows the overall gap and then the gap by role.",
    "Ask for an in-depth analysis, comparing the same position, level, working hours and seniority.",
    "ONE flags the salary discrepancies that need a closer look."
   ],
   "wow": "You see where the differences are concentrated, instead of stopping at the average.",
   "who": "HR and leadership.",
   "promptLabel": "Prompt",
   "promptMeta": "The second prompt is the request for the in-depth analysis.",
   "mods": [
    "ONE",
    "Analytics",
    "Compensation"
   ],
   "prompt": "Please analyze the pay gap in my company.\n\nThen run an in-depth analysis comparing the same positions and levels, working hours and seniority."
  },
  "ag-ats-chiamate": {
   "title": "ATS: AI screening calls",
   "pain": "Low contact rate and recruiter hours spent on first calls.",
   "does": "Calls candidates, screens them and tests their language skills, in multiple languages.",
   "credits": "20 credits per call",
   "mods": [
    "ATS"
   ]
  },
  "ag-ats-colloqui": {
   "title": "ATS: interview notes and transcripts",
   "pain": "Notes get lost after interviews.",
   "does": "Captures interview notes and transcripts directly inside the ATS.",
   "mods": [
    "ATS"
   ]
  },
  "ag-ticket": {
   "title": "Ticket resolver: tickets resolve themselves",
   "pain": "Repetitive IT and HR requests.",
   "does": "Analyses the request, checks the inventory and runs the plan in one click.",
   "credits": "10 credits",
   "mods": [
    "Tickets"
   ]
  },
  "ag-spese": {
   "title": "Expense policy agent: every expense checked",
   "pain": "Finance checks every receipt by hand.",
   "does": "Checks each expense against a policy written in natural language, before approval.",
   "credits": "2 credits",
   "mods": [
    "Expenses"
   ]
  },
  "ag-timbrature": {
   "title": "Missed clock-ins: spotted and handled",
   "pain": "Missed clock-ins are discovered at payroll.",
   "does": "Spots and resolves inconsistencies by policy, for example auto-approving overtime under 30 minutes.",
   "mods": [
    "Time Tracking"
   ]
  },
  "ag-turni": {
   "title": "Shift replacement: calling available staff",
   "pain": "Open shifts are filled by phone, by hand.",
   "does": "Calls available staff based on the company's rules.",
   "credits": "50 credits",
   "mods": [
    "Shift Management"
   ]
  }
 }
};
