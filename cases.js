/* ONE en casos reales: fichas del artefacto «ONE nei casi reali» (diciembre 2026).
 * h = módulo donde aparece (talento, tiempo, finanzas, nomina, it, core), a = área, r = roles que la ven en el filtro, ag = uso agéntico, live = disponible, preview = vista de resultado. Textos por idioma en cases/<idioma>.js.
 * src = dónde está el vídeo: [servicio, enlace]. Los 20 vídeos están en la carpeta de Drive «Video one» (un archivo por caso, con el mismo nombre
 * que su id). Son internos de Factorial: la página enlaza a Drive y no los copia en este repositorio público. */
(function () {
const DRIVE = id => 'https://drive.google.com/file/d/' + id + '/view';
window.PCASES = [{"id":"cash-flow","h":"finanzas","a":"finance","r":["cfo"],"src":["Google Drive",DRIVE("1FmfRRL1Y6vqFGKYimRNmIi8A2H09SOGA")]},
{"id":"dashboard-direzione","h":"core","a":"exec","r":["ceo","cfo"],"src":["Google Drive",DRIVE("1PTWN9-4OwYOybLDsFV8reqW6P_U_LYot")]},
{"id":"assenze-malattia","h":"tiempo","a":"hr","r":["hr"],"src":["Google Drive",DRIVE("1q5AUFpDdqye9CCMnGyXVToTyg-tQpzSS")]},
{"id":"rettifiche-contatori","h":"tiempo","a":"hr","r":["hr"],"src":["Google Drive",DRIVE("1O7Y8jO_6M2vG3HyqFgLyPksrePyfxIZ2")]},
{"id":"documenti-disciplinari","h":"core","a":"hr","r":["hr"],"src":["Google Drive",DRIVE("1TwuRPpme8iQRoKEGvfwqwnKIv_FOcbzp")]},
{"id":"onboarding-routine","h":"it","a":"hrit","r":["hr","it"],"src":["Google Drive",DRIVE("1QQCfeoH4VZGbh5F8bVKLltD0U9gIyNFO")]},
{"id":"turni-artifact","h":"tiempo","a":"ops","r":["mgr"],"preview":"img/turnos.svg"},
{"id":"offsite","h":"core","a":"mgr","r":["mgr"],"src":["Google Drive",DRIVE("1010n6n_Z8fwKjRBpy7MoavNXymjcToVi")]},
{"id":"creare-training","h":"talento","a":"hr","r":["hr"],"src":["Google Drive",DRIVE("14j1yyKtzw5q1CXbqjz3d3cEw0Azcf92E")]},
{"id":"creare-ticket","h":"it","a":"it","r":["it"],"src":["Google Drive",DRIVE("1hCrE9zU_Q9OqODyJ91L5wmkEuSXW0K-k")]},
{"id":"creare-analisi","h":"core","a":"exec","r":["ceo","cfo"],"src":["Google Drive",DRIVE("1hqjeDqXt5IbLBm3A_B5KSdCPZAt2NcIN")]},
{"id":"creare-pdf","h":"core","a":"everyone","r":["hr","mgr","emp","cfo","ceo","it"],"src":["Google Drive",DRIVE("1hUsKn8FJbSBA9x_QFglxbDLe0VhOSfGk")]},
{"id":"creare-routine","h":"core","a":"mgr","r":["mgr"],"src":["Google Drive",DRIVE("1xxIdY3CdIjWrky-4SNpcfK2jozmofQUP")]},
{"id":"domanda-web","h":"core","a":"everyone","r":["hr","mgr","emp","cfo","ceo","it"],"src":["Google Drive",DRIVE("1ScKrfhk1zuVS3gVSGxR528Ws9z60Bm2C")]},
{"id":"creare-spesa","h":"finanzas","a":"finance","r":["cfo"],"src":["Google Drive",DRIVE("1eXWykj8oQF-GiGL_YGmBTonvdcJITeJ5")]},
{"id":"pay-gap","h":"nomina","a":"hr","r":["hr"]},
{"id":"ag-ats-chiamate","h":"talento","a":"hr","r":["hr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1-EolPqbPuZc2tX83EpahpYy-vIjLyyZl")]},
{"id":"ag-ats-colloqui","h":"talento","a":"hr","r":["hr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1moLysdJHGLxHQc0m1P6QQHj2jHC8OjOV")]},
{"id":"ag-ticket","h":"it","a":"it","r":["it"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1hBZxLFrAJwYZlvoDb_vFCRdLO4XtENyt")]},
{"id":"ag-spese","h":"finanzas","a":"finance","r":["cfo"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1fiK6i2nsXlhb4s_lwKTUZZNOVYlZHrr1")]},
{"id":"ag-timbrature","h":"tiempo","a":"ops","r":["mgr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1ODos8hdjh5xNhAfi7RWzui1kT5yhCxgH")]},
{"id":"ag-turni","h":"tiempo","a":"ops","r":["mgr"],"ag":1,"live":1,"src":["Google Drive",DRIVE("1Ewf2P1Kktr8y5bHp7OrlY5i6kdqPT_30")]}];
})();
