/* Obsah webu. Jen údaje určené veřejnosti: bez jmen nájemců, osob a interních kalkulací. */
window.AREAL = {
  poly: {"gE": "108,136 111,127 128,108 135,101 142,102 256,208 255,217 229,246 221,246 108,139", "gA": "848,497 875,461 887,464 900,477 870,516 864,516 848,502", "gB": "774,527 776,520 794,500 802,501 830,524 828,533 807,554 799,553 774,529", "gC": "907,669 976,592 988,596 1018,621 1024,632 958,712 949,711 907,674", "gF": "691,689 744,633 765,649 771,655 772,663 719,717", "gD": "724,720 753,690 791,723 791,731 769,757 764,757 724,722", "gE2": "871,726 898,696 914,711 888,741 871,728", "oC": "86,112 112,80 118,80 133,94 106,130 100,130 86,117", "oA": "12,188 30,106 36,102 245,308 245,312 213,346 194,365 189,365 12,193", "oE": "230,250 259,217 267,220 716,630 714,639 705,649 679,675 674,675 230,253", "oB": "197,367 247,315 252,315 295,352 299,360 249,419 236,412 199,375 197,368", "oF": "252,422 294,371 301,364 306,364 749,779 748,789 715,831 708,833 476,642 252,426", "oH": "776,616 854,530 865,534 921,585 919,593 851,673 842,679 776,622", "oI": "703,598 757,541 767,544 786,563 786,568 730,623 724,623 703,604", "oK": "756,686 775,661 781,661 819,695 804,716 795,720 756,688", "oG": "731,839 807,748 815,749 902,830 900,837 830,920 818,915 731,843", "bC": "887,501 904,478 909,478 982,538 981,545 957,568 942,559 887,503", "bG": "973,558 974,553 984,550 1002,554 1001,561 990,573 973,561", "bD": "914,628 960,578 965,577 974,584 973,591 928,641 914,633", "bE": "959,715 1027,634 1035,635 1046,644 1046,650 977,730 971,730 959,720", "bB": "890,743 916,713 944,735 941,745 921,767 914,767 890,745", "bA": "841,755 866,730 915,772 915,779 889,804 841,763", "nJ": "818,505 824,496 829,496 845,508 845,514 838,523 818,510"},

  modules: [
    /* ZELENÁ: Plán zefektivnění podle pachtovní smlouvy */
    { id:'0', phase:'g', code:'0', path:'plan/0', polys:[],
      name:'Identita areálu', where:'celý areál',
      tag:'Jeden název, jedno značení, čitelný vstup',
      cost:'0,3–0,4', done:'12/2027',
      img:'img/vratnice_navrh.jpg', alt:'Návrh vrátnice v barvách areálu s nápisem Areál Zastávka',
      points:[
        'Manuál areálu: název, logo, barvy, písmo a pravidla značení',
        'Vjezdová tabule s mapou, označení 15 objektů, směrovky a parkování',
        'Odsouhlasí se jako první, protože určuje vzhled všech dalších modulů'
      ],
      gallery:[['img/hero.jpg','Vjezd do areálu dnes večer, nová brána už stojí'],['img/vratnice_navrh.jpg','Návrh vrátnice v barvách areálu'],['img/id_znaceni.jpg','Směrové cedule a označení hal'],['img/id_paleta.jpg','Barvy a materiály podle manuálu: antracit, tmavě šedá, zelená a rezavá corten'],['img/id_noc.jpg','Noční varianta vjezdu, ilustrační vizualizace']]
    },
    { id:'A', phase:'g', code:'A', path:'plan/a', polys:['gA'],
      name:'HO č. 1, žlutý domeček', where:'kanceláře v přízemí',
      tag:'Přízemí připravené pro kanceláře',
      cost:'1,2–1,6', done:'12/2027',
      points:[
        'Opravy stěn, podhledy, elektro, sanita a nové dveře v přízemí',
        'Rozvody vody v celém domě',
        'Oprava venkovních schodů',
        'Účel užívání se nemění'
      ]
    },
    { id:'B', phase:'g', code:'B', path:'plan/b', polys:['gB'],
      name:'HO č. 2, červený domeček', where:'z ubytovny kanceláře',
      tag:'Prázdná ubytovna se mění na kanceláře',
      cost:'2,0–2,7', done:'12/2027',
      img:'img/ho2_1np.jpg', alt:'Půdorys 1. NP HO č. 2 s kancelářemi',
      points:[
        '316 m² na dvou podlažích, dnes prakticky prázdné',
        'Kanceláře, zasedačka a sociální zázemí, místnosti dohromady asi 260 m²',
        'Potřebuje změnu užívání a požárně bezpečnostní řešení',
        'Lze realizovat samostatně, nezávisle na hale č. 10'
      ],
      gallery:[['img/ho2_1np.jpg','Návrh dispozice, 1. NP'],['img/ho2_2np.jpg','Návrh dispozice, 2. NP']]
    },
    { id:'C', phase:'g', code:'C', path:'plan/c', polys:['gC'],
      name:'Hala č. 5', where:'zateplení',
      tag:'Zateplená hala místo plechové skořápky',
      cost:'1,7–2,3', done:'12/2027',
      img:'img/hala5.jpg', alt:'Interiér haly č. 5: ocelová konstrukce a plechová střecha bez zateplení',
      points:[
        'Zateplení střechy, 800 m²',
        'Zateplení stěn, které nesousedí s jinými prostory',
        'Po posouzení i výměna oken a dveří; rozsah určí projekt'
      ],
      gallery:[['img/hala5.jpg','Hala č. 5 dnes']]
    },
    { id:'D', phase:'g', code:'D', path:'plan/d', polys:['gD'],
      name:'Hala č. 10', where:'nová hala',
      tag:'Nová zateplená hala na nevyužité ploše',
      cost:'6,0–7,4', done:'6/2028',
      img:'img/hala10_2.jpg', alt:'Vizualizace nové montované haly v antracitu s oranžovým pásem u vrat',
      points:[
        'Montovaná zateplená hala 20 × 13 m, asi 260 m², v barvách areálu',
        'Stojí jižně od haly č. 1 u hlavní ulice areálu',
        'Nejdéle trvá povolování, 6 až 11 měsíců kvůli kolektoru pod pozemkem a ochrannému pásmu dráhy',
        'Samotná montáž zabere 13 týdnů'
      ],
      gallery:[['img/hala10_1.jpg','Pohled od hlavní ulice areálu'],['img/hala10_2.jpg','Od parkoviště'],['img/hala10_3.jpg','Od boční komunikace']]
    },
    { id:'E', phase:'g', code:'E', path:'plan/e', polys:['gE','gE2'],
      name:'Kontejnery u garáží a vedle HO č. 3', where:'malé sklady a nová vrátnice',
      tag:'21 malých skladů nad garážemi a za nimi',
      cost:'2,2–3,4', done:'12/2027',
      img:'img/e_garaze.jpg', alt:'Fotomontáž: garáže s patrem antracitových skladových kontejnerů',
      points:[
        'Garáže zůstávají; za ně přijde řada kontejnerů, nad ně patro na samostatné ocelové konstrukci',
        '24 kontejnerů 20′ u garáží, 21 jednotek k pronájmu, asi 330 m²',
        'Další až 4 kontejnery na zpevněné ploše vedle HO č. 3',
        'U vjezdu nová vrátnice v barvách areálu',
        'Obci zůstane připravené místo, konstrukce a vrátnice'
      ],
      gallery:[['img/e_kolaz.jpg','Vrátnice a kontejnery u garáží: dnes a návrh'],['img/e_promena.jpg','Proměna krátkého a dlouhého bloku garáží a přízemní řada za nimi'],['img/e_prezentace.jpg','Řez, půdorysy, pohledy a barvy kontejnerů u garáží'],['img/e_garaze.jpg','Fotomontáž do dnešní fotky'],['img/e_konstrukce.jpg','Koncepční schéma konstrukce, ne projekt'],['img/vjezd.jpg','Vrátnice, brána a kontejnery nad garážemi']]
    },
    { id:'F', phase:'g', code:'F', path:'plan/f', polys:['gF'],
      name:'Příprava nabíjení', where:'u trafostanice',
      tag:'Čtyři nabíjecí místa: v noci tahače, přes den auta',
      cost:'0,95–1,5', done:'6/2027',
      points:[
        'Příprava pro dvě nabíjecí stanice se čtyřmi místy za trafostanicí',
        'Kabely, řízení výkonu, měřicí transformátory, základy, obrubník a zpevněná plocha',
        'Stanice samotné pořizuje a provozuje pachtýř, mimo plán i limit',
        'Po skončení pachtu zůstane přípojka a obě stání obci'
      ],
      day:true
    },

    /* ORANŽOVÁ: dlouhodobá vize po roce 2035, katalog k diskuzi */
    { id:'v0', wave:2, phase:'o', code:'0', path:'vize/0', polys:[], group:'Základ: sítě a plochy', name:'Kanalizace a voda', where:'celý areál',
      tag:'Bez kanalizace nejde nabídnout nic se zázemím, proto jde první',
      points:['Areálová kanalizace a rozvod vody, které dnes chybí','Teprve s ní se otevře sociální zázemí, malé jednotky, reuse centrum i větší sběrný dvůr','V době pachtu se nezaplatí a stavba by na měsíce omezila provoz, proto je prvním krokem další etapy','Do té doby kamerový průzkum ukáže stav a trasy dnešní kanalizace'] },
    { id:'v1', wave:2, phase:'o', code:'1', path:'vize/1', polys:[], group:'Základ: sítě a plochy', name:'Energetika', where:'celý areál',
      tag:'Silný přívod pro haly, nabíjení a fotovoltaiku',
      points:['Silnější přívod proudu a místo pro technologie','Nabíjení nákladních i osobních aut navazuje na přípravu z doby pachtu','Střechy jako nosiče fotovoltaiky a energetické úložiště'] },
    { id:'v2', wave:2, phase:'o', code:'2', path:'vize/2', polys:[], group:'Základ: sítě a plochy', name:'Zpevněné plochy', where:'celý areál',
      tag:'Komunikace a plochy až po uložení sítí',
      points:['Nové povrchy, odvodnění a osvětlení','Až po kanalizaci a kabelových trasách, aby se nově položené plochy znovu nerozkopávaly'] },
    { id:'vA', wave:3, phase:'o', code:'A', path:'vize/a', polys:['oA'], group:'Služba městu', name:'Větší sběrný dvůr', where:'pás podél dráhy',
      tag:'Sběrný dvůr asi 2 459 m² místo dnešních 1 261 m²',
      points:['Sběrný dvůr v areálu už funguje, tady se jen rozšiřuje','Přesun jinam by znamenal nové územní řízení','Nový sjezd z ulice, oplocení a připojení na vodu, kanalizaci a elektřinu'],
      img:'img/vize_sberny_dvur.jpg', gallery:[['img/vize_sberny_dvur.jpg','Koncept rozšířeného sběrného dvora, 2 459 m²']] },
    { id:'vB', wave:3, phase:'o', code:'B', path:'vize/b', polys:['oB'], group:'Služba městu', name:'Reuse centrum', where:'vedle sběrného dvora',
      tag:'Věci k dalšímu použití místo do odpadu, asi 1 087 m²',
      points:['Navazuje přímo na sběrný dvůr','Hala asi 264 m² s regály a modulární buňky se zázemím','Kóje pro sypké materiály a stavebniny'],
      img:'img/vize_reuse.jpg', gallery:[['img/vize_reuse.jpg','Koncept reuse centra, 1 087 m² včetně haly 264 m²']] },
    { id:'vC', wave:4, phase:'o', code:'C', path:'vize/c', polys:['oC'], group:'Zázemí a vzhled', name:'Recepce u vjezdu', where:'u brány',
      tag:'Důstojný vstup, kde návštěva zjistí, kam jet',
      points:['Navazuje na novou vrátnici z doby pachtu','Přidá napojení na kanalizaci a zázemí','Jednotné značení a mapa areálu u vjezdu'],
      img:'img/vize_vjezd.jpg', gallery:[['img/vize_vjezd.jpg','Vjezd s recepcí a značením, ilustrační vizualizace']] },
    { id:'vE', wave:5, phase:'o', code:'E', path:'vize/e', polys:['oE'], group:'Campus a HUB', name:'Smart Campus', where:'pás podél ulice Za Zastávkou',
      tag:'Malé jednotky 50–150 m² se zázemím a zelení',
      points:['Kontejnerový koncept od garáží pokračuje podél ulice','Kreativní kampus se zázemím a veřejně přístupnou zelení','Fotovoltaika a energetické úložiště'],
      links:[['/historie-03-2026/faze2.html','Původní koncept Smart Campusu z března 2026, s příklady proměn brownfieldů v zahraničí']],
      img:'img/vize_ulice.jpg', gallery:[['img/vize_ulice.jpg','Vnitřní ulice kampusu, ilustrační vizualizace'],['img/vize_campus.jpg','Jednotky, dílny a kavárna, ilustrační vizualizace']] },
    { id:'vF', wave:5, phase:'o', code:'F', path:'vize/f', polys:['oF'], group:'Campus a HUB', name:'Řemeslný HUB', where:'mezi ulicí a dráhou',
      tag:'Dílny a sklady pro živnostníky, kteří dnes nemají kam',
      points:['Kontejnerový park podél ulice se zpevněnými plochami a zelení','Obsluhuje pražské živnostníky a řemeslníky','Potřebuje kanalizaci, proto až po ní'],
      links:[['/historie-03-2026/faze1.html','Původní koncept Řemeslného HUBu z března 2026']],
      img:'img/vize_brana.jpg', gallery:[['img/vize_brana.jpg','Řemeslný HUB u vjezdu, ilustrační vizualizace']] },
    { id:'vJ', wave:4, phase:'o', code:'J', path:'vize/j', polys:['nJ'], group:'Zázemí a vzhled', name:'Komín jako orientační bod', where:'u garáží',
      tag:'Nasvícený komín s nápisem ZASTÁVKA, vidět z daleka ve dne i v noci',
      points:['Komín dnes stojí prázdný','Dřík v barvách areálu s nápisem ZASTÁVKA, výstražné pruhy a světla zůstávají','Může nést techniku operátorů bez další investice','Oprava ochozů patří do běžných oprav'],
      img:'img/komin_noc.jpg', gallery:[['img/komin_den.jpg','Komín v barvách areálu ve dne, fotomontáž'],['img/komin_noc.jpg','Nasvícený komín v noci, fotomontáž']] },
    { id:'vG', wave:6, phase:'o', code:'G', path:'vize/g', polys:['oG'], group:'Nové haly', name:'Víceúčelová hala', where:'zadní část areálu',
      tag:'Vysoká zateplená hala pro sklad i natáčení',
      points:['Navazuje na další víceúčelové haly z vize','Výška a rozpětí pro sklad i filmovou produkci'] },
    { id:'vH', wave:6, phase:'o', code:'H', path:'vize/h', polys:['oH'], group:'Nové haly', name:'Nová hala s patrem', where:'místo hlavní budovy',
      tag:'Hala s patrem místo dnešní hlavní budovy, asi 1 954 m² k pronájmu',
      points:['Hala asi 1 289 m² a 2. NP asi 665 m²','Varianta, kterou potvrdí nebo vyvrátí ekonomické posouzení'] },
    { id:'vI', wave:6, phase:'o', code:'I', path:'vize/i', polys:['oI'], group:'Nové haly', name:'Nová hala I', where:'místo haly č. 4', tag:'Zateplená hala místo dnešní haly č. 4' },
    { id:'vK', wave:6, phase:'o', code:'K', path:'vize/k', polys:['oK'], group:'Nové haly', name:'Nová hala K', where:'místo haly č. 1', tag:'Zateplená hala místo dnešní haly č. 1' },

    /* MODRÁ: stávající objekty */
    { id:'sA', wave:4, phase:'b', code:'A', path:'objekty/a', polys:['bA'], name:'Hala č. 3', where:'stávající objekt', tag:'Nový plášť, barvy a značení podle identity areálu' },
    { id:'sB', wave:4, phase:'b', code:'B', path:'objekty/b', polys:['bB'], name:'Sociální zázemí a HO č. 3', where:'stávající objekty', tag:'Sociální zázemí doplněné o kanceláře' },
    { id:'sC', wave:4, phase:'b', code:'C', path:'objekty/c', polys:['bC'], name:'Hala č. 2', where:'stávající objekt', tag:'Jednotný vzhled podle identity areálu' },
    { id:'sD', wave:4, phase:'b', code:'D', path:'objekty/d', polys:['bD'], name:'Sklad a garáž', where:'stávající objekty', tag:'Jednotný vzhled podle identity areálu' },
    { id:'sE', wave:4, phase:'b', code:'E', path:'objekty/e', polys:['bE'], name:'Hala č. 6', where:'stávající objekt', tag:'Jednotný vzhled podle identity areálu' },
    { id:'sG', wave:4, phase:'b', code:'G', path:'objekty/g', polys:['bG'], name:'Parkování u HO č. 4', where:'plocha po kontejnerech', tag:'Plocha pro parkování na místě dnešních buněk' }
  ]
};

/* Inspirace ze zahraničí z konceptu z března 2026. Fotky z veřejných zdrojů projektů, ilustrační. */
window.AREAL.insp = {
  vE: [
    ['img/insp/seoul2.jpg','Common Ground','Soul, Jižní Korea','Kampus z asi 200 kontejnerů s obchody, kancelářemi a kavárnami'],
    ['img/insp/brixton.jpg','Pop Brixton','Londýn, Velká Británie','Kreativní hub z kontejnerů pro malé firmy, dílny a gastro'],
    ['img/insp/reffen.jpg','Reffen','Kodaň, Dánsko','Street food a dílny v kontejnerech na bývalé průmyslové ploše'],
    ['img/insp/boxpark2.jpg','Boxpark','Londýn, Velká Británie','Patrový kontejnerový park se živým parterem a terasou'],
    ['img/insp/boxpark_katar.jpg','Box Park','Dauhá, Katar','Barevný kontejnerový pás jako veřejný prostor'],
    ['img/insp/lisabon.jpg','Tagus Linear Park','Lisabon, Portugalsko','Lineární park na průmyslovém nábřeží'],
    ['img/insp/toronto.jpg','Kontejnerový trh','Toronto, Kanada','Sezónní trh, který oživí volnou plochu'],
    ['img/insp/urbanrigger.jpg','Urban Rigger','Kodaň, Dánsko','Kontejnery s dvorem, zelení a společným zázemím']
  ],
  vF: [
    ['img/insp/sklady.jpg','Kontejnerové sklady a garáže','příklad ze zahraničí','Řada malých skladů s vlastními vraty, jako budou nad garážemi'],
    ['img/insp/koma.jpg','Modulární jednotky','příklad ze zahraničí','Patrové jednotky pro dílny a kanceláře se společným vstupem'],
    ['img/insp/garaze.jpg','Kreativní kontejnery','Kelowna, Kanada','Barevné kontejnery jako obchody a dílny kolem náměstí']
  ],
  vJ: [
    ['img/insp/battersea.jpg','Battersea Power Station','Londýn, Velká Británie','Průmyslové komíny jako noční orientační bod čtvrti']
  ]
};
