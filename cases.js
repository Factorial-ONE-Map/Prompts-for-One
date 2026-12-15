/* ONE en casos reales: fichas del artefacto «ONE nei casi reali» (diciembre 2026).
 * h = módulo donde aparece (talento, tiempo, finanzas, nomina, it, core), a = área, r = roles que la ven en el filtro, ag = uso agéntico, live = disponible, preview = vista de resultado. Textos por idioma en cases/<idioma>.js.
 * src = dónde está el vídeo: [servicio, enlace, minuto de inicio opcional]. Los vídeos son internos de Factorial: la página enlaza a su sitio
 * (Slack #one-demo, Notion «One, your personal IA agent», carpeta de Drive «One in action», Modjo) y no los copia en este repositorio público. */
(function () {
const SLACK = id => 'https://factorialteam.slack.com/files/' + id;
const DRIVE = id => 'https://drive.google.com/file/d/' + id + '/view';
const NOTION = (file, block, name) => 'https://app.notion.com/signed/attachment%3A' + file + '%3A' + name +
  '?table=block&id=' + block + '&spaceId=a1aab64e-268d-4b66-8fe3-8c02ec4f05c4&cache=v2';
window.PCASES = [{"id":"cash-flow","h":"finanzas","a":"finance","r":["cfo"],"src":["Slack",SLACK("U09KTBP4M7X/F0C9J99E0F4")]},
{"id":"dashboard-direzione","h":"core","a":"exec","r":["ceo","cfo"],"src":["Slack",SLACK("U09F66XER34/F0CJR0X4JKZ")]},
{"id":"assenze-malattia","h":"tiempo","a":"hr","r":["hr"],"src":["Modjo","https://app.modjo.ai/call-details/937305"]},
{"id":"rettifiche-contatori","h":"tiempo","a":"hr","r":["hr"]},
{"id":"documenti-disciplinari","h":"core","a":"hr","r":["hr"],"src":["Modjo","https://app.modjo.ai/deals/7155368/call/975493","40:19"]},
{"id":"onboarding-routine","h":"it","a":"hrit","r":["hr","it"],"src":["Slack",SLACK("U090H24QRBM/F0CA4TUUBDZ")]},
{"id":"turni-artifact","h":"tiempo","a":"ops","r":["mgr"],"preview":"img/turnos.svg"},
{"id":"offsite","h":"core","a":"mgr","r":["mgr"],"src":["Google Drive",DRIVE("1rBZ3xMtbDERGSbJpSQ6X-VjCqMnzTFlW")]},
{"id":"creare-training","h":"talento","a":"hr","r":["hr"],"src":["Notion",NOTION("54680959-2994-4700-8320-f64139cb3c8e","3eb5e6e0-51ee-804d-b733-df6b0e29aa48","Trainings.mp4")]},
{"id":"creare-ticket","h":"it","a":"it","r":["it"],"src":["Notion",NOTION("e0333e55-3de9-422b-b093-23415e92d7b0","3eb5e6e0-51ee-80cb-bee4-c34d59675afd","Tickets.mp4")]},
{"id":"creare-analisi","h":"core","a":"exec","r":["ceo","cfo"],"src":["Notion",NOTION("915a6489-afba-4582-84eb-ada31ecc0cd2","3eb5e6e0-51ee-8077-a090-fe59f1f7ea3d","Time_off.mp4")]},
{"id":"creare-pdf","h":"core","a":"everyone","r":["hr","mgr","emp","cfo","ceo","it"],"src":["Notion",NOTION("fb4f72af-4320-40ad-8123-882ca72268ac","3eb5e6e0-51ee-80fe-8d90-ffefac103117","cursorful-video-1790807513827.mp4")]},
{"id":"creare-routine","h":"core","a":"mgr","r":["mgr"],"src":["Notion",NOTION("ac71071c-3fb1-4eba-85f8-43620431e54e","3eb5e6e0-51ee-8092-91c6-e23b16868ae9","cursorful-video-1790807729828.mp4")]},
{"id":"domanda-web","h":"core","a":"everyone","r":["hr","mgr","emp","cfo","ceo","it"],"src":["Notion",NOTION("aa2ab712-4bee-44ea-a349-7fbe86791bb6","3eb5e6e0-51ee-8004-844f-de1df91122a0","cursorful-video-1790809635799.mp4")]},
{"id":"creare-spesa","h":"finanzas","a":"finance","r":["cfo"],"src":["Notion",NOTION("aacb6dc8-5f4e-4fd4-9094-ebecd953eac0","3eb5e6e0-51ee-8042-bc2a-dfc26a96d189","cursorful-video-1790808731845.mp4")]},
{"id":"pay-gap","h":"nomina","a":"hr","r":["hr"]},
{"id":"ag-ats-chiamate","h":"talento","a":"hr","r":["hr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1apKYokkF64QFpFhjSSRiVQt5VfDfE96D")]},
{"id":"ag-ats-colloqui","h":"talento","a":"hr","r":["hr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1_fkL2ry2jqk1w2BWBrjp1GFaUPdyBV5s")]},
{"id":"ag-ticket","h":"it","a":"it","r":["it"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1d85bOvB53LtPwrktvi6Y9VLNnkESuuZr")]},
{"id":"ag-spese","h":"finanzas","a":"finance","r":["cfo"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1Axp5hiazD8S4VjaDZUdK_QkZyDTYg4Xa")]},
{"id":"ag-timbrature","h":"tiempo","a":"ops","r":["mgr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1PT6gcVoc4FF7_3vfKOXWAJt_bUGbLxnY")]},
{"id":"ag-turni","h":"tiempo","a":"ops","r":["mgr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1BoxOm8q7v4ZTd5sNL5DxHdTZF-GNv856")]}];
})();
