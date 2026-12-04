// ===== Staffel 3: „Al otro lado del mundo“ – Chile (nur wenn man Spanisch lernt) =====
// Valparaíso (Hügel, Fischerhafen, Fiestas Patrias) und die Atacama-Wüste mit den Sternen des Südens.
const CL_ON=((window.LCFG0||{}).t||'es')==='es';
// Wörter: chilenisches Spanisch – in der Übersetzung steht, wie man es in Spanien sagt
const DICT_CL=`
# --- Valparaíso ---
el cerro|der Hügel, der Berg (in der Stadt)|n:B1||Mi casa está en lo alto del cerro.|Mein Haus liegt oben auf dem Hügel.
el mural|das Wandbild|n:B1||En Valparaíso hay murales en casi todas las paredes.|In Valparaíso gibt es auf fast jeder Wand Wandbilder.
la micro|der Stadtbus (Chile; Spanien: el autobús)|n:B1||Tomo la micro para ir al centro.|Ich nehme den Bus, um ins Zentrum zu fahren.
el pasaje|der Fahrschein (Chile; Spanien: el billete)|n:B1||¿Cuánto cuesta el pasaje a Santiago?|Wie viel kostet der Fahrschein nach Santiago?
el celular|das Handy (Lateinamerika; Spanien: el móvil)|n:B1||Se me quedó el celular en la casa.|Ich habe mein Handy zu Hause liegen lassen.
cachai|verstehst du? (Chile, umgangssprachlich)|f:B1||Mañana no hay clases, ¿cachai?|Morgen ist keine Schule, verstehst du?
al tiro|sofort (Chile; Spanien: enseguida)|f:B1||Espérame, vuelvo al tiro.|Warte auf mich, ich bin sofort zurück.
harto|viel, sehr (Chile)|d:B1||Hoy hace harto frío.|Heute ist es sehr kalt.
bacán|toll, super (Chile, umgangssprachlich)|a:B1||¡Qué bacán tu polera!|Wie toll dein T-Shirt ist!
la polera|das T-Shirt (Chile; Spanien: la camiseta)|n:B1||Me compré una polera azul.|Ich habe mir ein blaues T-Shirt gekauft.
# --- La once ---
la once|die „Once“, Teezeit am frühen Abend (Chile)|n:B1:pl=-||A las seis tomamos once con pan y palta.|Um sechs gibt es „Once“ mit Brot und Avocado.
la palta|die Avocado (Chile; Spanien: el aguacate)|n:B1||Me encanta el pan con palta.|Ich liebe Brot mit Avocado.
la marraqueta|das knusprige Brötchen (Chile)|n:B1||Compro marraquetas calentitas en la panadería.|Ich kaufe warme Brötchen in der Bäckerei.
la frutilla|die Erdbeere (Chile; Spanien: la fresa)|n:B1||En diciembre las frutillas están dulcísimas.|Im Dezember sind die Erdbeeren besonders süß.
el durazno|der Pfirsich (Lateinamerika; Spanien: el melocotón)|n:B1||Este durazno está muy jugoso.|Dieser Pfirsich ist sehr saftig.
la guagua|das Baby (Chile; Spanien: el bebé)|n:B1||La guagua duerme en su cuna.|Das Baby schläft in seiner Wiege.
el living|das Wohnzimmer (Chile; Spanien: el salón)|n:B1||Vemos la tele en el living.|Wir sehen im Wohnzimmer fern.
el refrigerador|der Kühlschrank (Lateinamerika; Spanien: la nevera)|n:B1||La leche está en el refrigerador.|Die Milch ist im Kühlschrank.
el quiltro|der Mischlingshund (Chile)|n:B1||El quiltro del barrio duerme al sol.|Der Mischlingshund aus dem Viertel schläft in der Sonne.
el hervidor|der Wasserkocher|n:B1||Pon agua en el hervidor para el té.|Füll Wasser in den Wasserkocher für den Tee.
la postal|die Postkarte|n:B1||Te mandé una postal desde Chile.|Ich habe dir eine Postkarte aus Chile geschickt.
# --- La caleta ---
la caleta|der kleine Fischerhafen (Chile)|n:B1||Los pescadores vuelven a la caleta al amanecer.|Die Fischer kehren bei Tagesanbruch in den kleinen Hafen zurück.
el lobo marino|der Seelöwe|n:B1||Un lobo marino duerme sobre las rocas.|Ein Seelöwe schläft auf den Felsen.
la cocinería|die Garküche, das einfache Lokal (Chile)|n:B1||En la cocinería del mercado se come barato.|In der Garküche auf dem Markt isst man günstig.
la empanada de pino|die Empanada mit Hackfleischfüllung (Chile)|n:B1||El domingo comemos empanadas de pino.|Am Sonntag essen wir Empanadas „de pino“.
el pebre|das Pebre, scharfe Tomaten-Koriander-Soße (Chile)|n:B1:pl=-||El pan con pebre es mi entrada favorita.|Brot mit Pebre ist meine liebste Vorspeise.
la sopaipilla|die Sopaipilla, frittiertes Kürbisgebäck (Chile)|n:B1||Cuando llueve, comemos sopaipillas.|Wenn es regnet, essen wir Sopaipillas.
el choclo|der Maiskolben, der Mais (Südamerika; Spanien: la mazorca)|n:B1||El pastel de choclo es un plato típico.|Der Maisauflauf ist ein typisches Gericht.
la jaiba|die Krabbe (Lateinamerika; Spanien: el cangrejo)|n:B1||En la caja hay una jaiba enorme.|In der Kiste ist eine riesige Krabbe.
el mote con huesillo|Mote con huesillo, Getränk aus Weizen und Trockenpfirsichen (Chile)|n:B1:pl=-||En verano tomo mote con huesillo.|Im Sommer trinke ich Mote con huesillo.
la luca|tausend Pesos (Chile, umgangssprachlich)|n:B1||La empanada cuesta dos lucas.|Die Empanada kostet zweitausend Pesos.
# --- Fiestas Patrias ---
las fiestas patrias|die Nationalfeiertage (Chile, 18. September)|n:B1:pl=-||En las fiestas patrias todos bailan cueca.|An den Nationalfeiertagen tanzen alle Cueca.
la fonda|das Festzelt (zu den Fiestas Patrias)|n:B1||Vamos a la fonda a comer empanadas.|Wir gehen ins Festzelt, Empanadas essen.
la cueca|die Cueca, chilenischer Nationaltanz|n:B1||Mi abuelo baila la cueca con un pañuelo.|Mein Opa tanzt die Cueca mit einem Taschentuch.
el huaso|der Huaso, chilenischer Landmann und Reiter|n:B1||El huaso lleva poncho y sombrero.|Der Huaso trägt Poncho und Hut.
la chupalla|der Strohhut des Huaso (Chile)|n:B1||Con la chupalla no me da el sol.|Mit dem Strohhut bekomme ich keine Sonne ab.
el volantín|der Drachen zum Steigenlassen (Chile; Spanien: la cometa)|n:B1||En septiembre los niños vuelan volantines.|Im September lassen die Kinder Drachen steigen.
el pololo|der feste Freund (Chile; Spanien: el novio)|n:B1||Mi hermana viene con su pololo.|Meine Schwester kommt mit ihrem Freund.
la polola|die feste Freundin (Chile; Spanien: la novia)|n:B1||Javi y su polola bailan juntos.|Javi und seine Freundin tanzen zusammen.
el carrete|die Party, das Feiern (Chile; Spanien: la fiesta, la juerga)|n:B1||El carrete terminó a las cuatro de la mañana.|Die Party war um vier Uhr morgens zu Ende.
fome|langweilig (Chile)|a:B1||La película fue súper fome.|Der Film war total langweilig.
# --- Atacama ---
la cordillera|die Bergkette (die Anden)|n:B1||Desde Santiago se ve la cordillera nevada.|Von Santiago aus sieht man die verschneite Andenkette.
el salar|der Salzsee|n:B1||El salar brilla como la nieve.|Der Salzsee glänzt wie Schnee.
el géiser|der Geysir|n:B1||El géiser echa vapor al amanecer.|Der Geysir stößt bei Tagesanbruch Dampf aus.
la vicuña|das Vikunja|n:B1||La vicuña vive en el altiplano.|Das Vikunja lebt im Hochland.
la llama|das Lama|n:B1||La llama lleva una cinta de colores.|Das Lama trägt ein buntes Band.
el temblor|das leichte Erdbeben|n:B1||Anoche hubo un temblor, pero nadie se asustó.|Letzte Nacht gab es ein leichtes Erdbeben, aber niemand hat sich erschreckt.
la quebrada|die Schlucht|n:B1||Caminamos por la quebrada hasta el río.|Wir sind durch die Schlucht bis zum Fluss gewandert.
el bloqueador|die Sonnencreme (Chile; Spanien: la crema solar)|n:B1||Ponte bloqueador: el sol quema.|Creme dich ein: Die Sonne brennt.
el altiplano|das Hochland (der Anden)|n:B1||En el altiplano el aire es muy fino.|Im Hochland ist die Luft sehr dünn.
la pega|die Arbeit, der Job (Chile; Spanien: el curro)|n:B1||Mañana empiezo una pega nueva.|Morgen fange ich einen neuen Job an.
# --- Las estrellas del sur ---
la antena|die Antenne|n:B1||Las antenas del observatorio giran juntas.|Die Antennen der Sternwarte drehen sich gemeinsam.
despejado|wolkenlos, klar|a:B1||Hoy el cielo está despejado.|Heute ist der Himmel wolkenlos.
la Vía Láctea|die Milchstraße|n:B1:pl=-||En el desierto se ve la Vía Láctea.|In der Wüste sieht man die Milchstraße.
la Cruz del Sur|das Kreuz des Südens (Sternbild)|n:B1:pl=-||La Cruz del Sur está en la bandera de varios países.|Das Kreuz des Südens ist auf der Flagge mehrerer Länder.
la constelación|das Sternbild|n:B1||Orión es una constelación muy conocida.|Orion ist ein sehr bekanntes Sternbild.
el hemisferio|die Erdhalbkugel|n:B1||Chile está en el hemisferio sur.|Chile liegt auf der Südhalbkugel.
austral|südlich (Süd-…)|a:B1||El cielo austral tiene estrellas distintas.|Der Südhimmel hat andere Sterne.
`;
if(CL_ON)for(const raw of DICT_CL.split('\n')){const l=raw.trim();if(!l||l[0]==='#')continue;const f=l.split('|');if(f.length<3)continue;
 const [es,de,tp,cap,ex,exde]=f;const tt=tp.split(':');const o={es,de,t:tt[0],caps:[],ex:ex||'',exde:exde||'',zones:new Set(),cl:true};
 for(const x of tt.slice(1)){if(x.startsWith('pl='))o.pl=x.slice(3);if(x==='B1'||x==='B2')o.lvl=x}if(DICT[es])console.warn('dup',es);DICT[es]=o;DICT_ORDER.push(es)}

const STORY3=!CL_ON?[]:[
 {id:'s3valpo',season:3,num:'',t:'Valparaíso',de:'Valparaíso',time:11,start:[1548,30,-PI/2],zones:['valpo'],
  insp:'Staffel 3 – Vorbild: Valparaíso in Chile, die Hafenstadt mit ihren bunten Hügeln (cerros), den über hundert Jahre alten Schrägaufzügen und unzähligen Wandbildern. Seit 2003 UNESCO-Welterbe.',
  intro:[['Medio año después llega una carta a la librería. Es de Valparaíso, en Chile: la tía Mercedes, la hermana pequeña de tu abuela, te invita a visitarla.','Ein halbes Jahr später kommt ein Brief in die Buchhandlung. Er ist aus Valparaíso in Chile: Tante Mercedes, die kleine Schwester deiner Oma, lädt dich ein.'],
   ['Después de un vuelo larguísimo, bajas de la micro junto al puerto. Aquí el español suena distinto…','Nach einem endlos langen Flug steigst du am Hafen aus dem Bus. Hier klingt das Spanisch anders …']],
  words:['la micro','el pasaje','el cerro','el mural','el celular','la polera','cachai','al tiro','harto','bacán'],
  steps:[{f:'la micro',es:'Baja de la micro.',de:'Steig aus dem Bus (der „micro“).',say:'En Chile, el autobús de la ciudad se llama «la micro».'},
   {f:'el pasaje',es:'Guarda tu pasaje.',de:'Steck deinen Fahrschein ein.',say:'En España decía «el billete». Aquí dicen «el pasaje».'},
   {talk:'javi',es:'Alguien te saluda: habla con él.',de:'Jemand winkt dir: Sprich mit ihm.',lines:[
    ['¡Hola! Soy Javi, el vecino de tu tía Mercedes. Me pidió que te viniera a buscar.','Hallo! Ich bin Javi, der Nachbar deiner Tante Mercedes. Sie hat mich gebeten, dich abzuholen.'],
    ['Aquí en Valparaíso hay [harto] que ver: cuarenta y dos [cerros=el cerro], miles de [murales=el mural]… ¡Es [bacán]!','Hier in Valparaíso gibt es viel zu sehen: zweiundvierzig Hügel, Tausende Wandbilder … Es ist großartig!'],
    ['¿[Cachai]? «[Al tiro]» significa «enseguida». Te muestro el barrio y [al tiro] vamos donde tu tía.','Verstehst du? „Al tiro“ heißt „sofort“. Ich zeige dir das Viertel, und dann gehen wir sofort zu deiner Tante.']]},
   {f:'el mural',es:'Mira el mural grande.',de:'Schau dir das große Wandbild an.',say:'Un zorro entre estrellas… ¡como en el libro de la abuela!'},
   {f:'el cerro',es:'Lee el letrero del cerro.',de:'Lies das Schild am Hügel.',say:'«Cerro Alegre». Las casas suben por el cerro como una escalera de colores.'},
   {f:'el ascensor',es:'Mira el ascensor del cerro.',de:'Schau dir den Schrägaufzug am Hügel an.',say:'Aquí los ascensores son funiculares de más de cien años. ¡Sube y baja!'},
   {f:'el celular',es:'Saca una foto con el celular.',de:'Mach ein Foto mit dem Handy.',say:'En España decía «el móvil». Aquí todos dicen «el celular».'},
   {f:'la polera',es:'Compra una polera de recuerdo.',de:'Kauf ein T-Shirt als Andenken.',say:'«Polera» es la camiseta. ¡Me encanta esta!'},
   {talk:'javi',es:'Habla otra vez con Javi.',de:'Sprich noch einmal mit Javi.',lines:[
    ['¡Te queda [bacán] la [polera]! Ya, vamos: tu tía nos espera para tomar once.','Das T-Shirt steht dir super! So, los: Deine Tante wartet mit der „Once“ auf uns.']]}],
  diary:['Hoy llegué a Valparaíso, en Chile. Bajé de la micro con mi pasaje y conocí a Javi, el vecino de la tía Mercedes. Aquí hay harto que ver: cerros de colores, murales por todas partes y ascensores muy antiguos. Saqué fotos con el celular y me compré una polera. Javi siempre dice «¿cachai?» y «al tiro». ¡Es bacán!',
   'Heute bin ich in Valparaíso in Chile angekommen. Ich bin mit meinem Fahrschein aus dem Bus gestiegen und habe Javi kennengelernt, den Nachbarn von Tante Mercedes. Hier gibt es viel zu sehen: bunte Hügel, überall Wandbilder und sehr alte Schrägaufzüge. Ich habe mit dem Handy Fotos gemacht und mir ein T-Shirt gekauft. Javi sagt immer „cachai?“ und „al tiro“. Es ist großartig!']},
 {id:'s3once',season:3,num:'',t:'La once',de:'Die „Once“',time:17.5,zones:['once'],
  insp:'Vorbild: die chilenische „once“ – eine Teestunde am frühen Abend mit Brot, Avocado und Marmelade, die oft das Abendessen ersetzt.',
  intro:[['La casa de la tía Mercedes es azul y tiene vista al mar.','Das Haus von Tante Mercedes ist blau und hat Meerblick.'],['Huele a pan recién hecho.','Es riecht nach frischem Brot.']],
  words:['el quiltro','el living','la guagua','el hervidor','el refrigerador','la frutilla','la marraqueta','la palta','el durazno','la once','la postal'],
  steps:[{f:'el quiltro',es:'Saluda al perro de la puerta.',de:'Begrüß den Hund an der Tür.',say:'Un quiltro: un perro sin raza. ¡Mueve la cola!'},
   {go:'casamer',at:'#door-casamer',es:'Entra en la casa de la tía.',de:'Geh ins Haus der Tante.'},
   {talk:'mercedes',es:'Habla con la tía Mercedes.',de:'Sprich mit Tante Mercedes.',lines:[
    ['¡Por fin llegas! Soy Mercedes, la hermana chica de Carmen. Tienes sus mismos ojos.','Endlich bist du da! Ich bin Mercedes, Carmens kleine Schwester. Du hast genau ihre Augen.'],
    ['Me vine a Chile hace cincuenta años y me quedé. Siéntate en el [living]; ahora tomamos [once=la once].','Ich bin vor fünfzig Jahren nach Chile gekommen und geblieben. Setz dich ins Wohnzimmer; gleich gibt es „Once“.'],
    ['La [once=la once] es la merienda-cena chilena: té, pan, [palta=la palta]… ¿Me ayudas?','Die „Once“ ist die chilenische Teezeit am Abend: Tee, Brot, Avocado … Hilfst du mir?']]},
   {f:'el living',es:'Siéntate en el sofá del living.',de:'Setz dich aufs Sofa im Wohnzimmer.',say:'En Chile, el salón se llama «el living».'},
   {f:'la guagua',es:'Mira la cuna.',de:'Schau in die Wiege.',say:'Una guagua duerme. ¡Chis! «Guagua» quiere decir «bebé».'},
   {f:'el hervidor',es:'Pon agua en el hervidor.',de:'Füll Wasser in den Wasserkocher.',say:'Para el té. En la once nunca falta el té.'},
   {f:'el refrigerador',es:'Abre el refrigerador.',de:'Mach den Kühlschrank auf.',say:'Leche, mantequilla… ¡y frutillas!'},
   {f:'la frutilla',es:'Pon las frutillas en la mesa.',de:'Stell die Erdbeeren auf den Tisch.',say:'¡Frutillas! En España las llamaba «fresas».'},
   {f:'la marraqueta',es:'Corta la marraqueta.',de:'Schneid das Brötchen auf.',say:'Crujiente por fuera, blandita por dentro.'},
   {f:'la palta',es:'Unta la palta en el pan.',de:'Streich die Avocado aufs Brot.',say:'«Palta» es «aguacate». ¡Con sal, buenísima!'},
   {f:'el durazno',es:'Prueba un durazno.',de:'Probier einen Pfirsich.',say:'«Durazno» es «melocotón». ¡Qué dulce!'},
   {talk:'mercedes',es:'Habla otra vez con la tía.',de:'Sprich noch einmal mit der Tante.',lines:[
    ['Carmen y yo nos escribíamos cada mes. Mira: esta [postal=la postal] es la última que me mandó.','Carmen und ich haben uns jeden Monat geschrieben. Schau: Diese Postkarte ist die letzte, die sie mir geschickt hat.'],
    ['Dice: «Algún día vendrá a verte alguien de mi familia. Llévalo al desierto, a mirar las estrellas del sur».','Darauf steht: „Eines Tages wird dich jemand aus meiner Familie besuchen. Bring ihn in die Wüste, die Sterne des Südens anschauen.“']]},
   {f:'la postal',es:'Guarda la postal de la abuela.',de:'Steck die Postkarte der Oma ein.',say:'La guardo dentro de «El principito». Ahí estará segura.'}],
  diary:['La tía Mercedes vive en una casa azul con vista al mar. En la puerta me saludó un quiltro. Tomamos once en el living: té del hervidor, marraqueta con palta, frutillas del refrigerador y duraznos. Una guagua dormía en su cuna. La tía me dio la última postal de la abuela: quiere que mire las estrellas del sur.',
   'Tante Mercedes wohnt in einem blauen Haus mit Meerblick. An der Tür hat mich ein Mischlingshund begrüßt. Wir haben im Wohnzimmer „Once“ gegessen: Tee aus dem Wasserkocher, Brötchen mit Avocado, Erdbeeren aus dem Kühlschrank und Pfirsiche. In einer Wiege schlief ein Baby. Die Tante hat mir Omas letzte Postkarte gegeben: Ich soll mir die Sterne des Südens ansehen.']},
 {id:'s3caleta',season:3,num:'',t:'La caleta',de:'Der Fischerhafen',time:13,zones:['caleta'],
  insp:'Vorbild: die Caletas, kleine Fischerhäfen an der chilenischen Küste, wo Seelöwen auf Fischreste warten und es in einfachen Garküchen Empanadas gibt.',
  intro:[['Al día siguiente, Javi te lleva a la caleta, el pequeño puerto de los pescadores.','Am nächsten Tag nimmt Javi dich mit zur Caleta, dem kleinen Hafen der Fischer.'],['Huele a mar y a empanadas.','Es riecht nach Meer und Empanadas.']],
  words:['la caleta','el lobo marino','la cocinería','la empanada de pino','el pebre','la sopaipilla','el choclo','la jaiba','el mote con huesillo','la luca'],
  steps:[{f:'la caleta',es:'Lee el letrero de la caleta.',de:'Lies das Schild des Fischerhafens.',say:'«Caleta Portales». Botes de todos los colores.'},
   {f:'el lobo marino',es:'Mira el lobo marino en la roca.',de:'Schau dir den Seelöwen auf dem Felsen an.',say:'¡Qué grande! Y qué ruidoso: ¡ouh, ouh!'},
   {talk:'lucho',es:'Habla con don Lucho en la cocinería.',de:'Sprich mit Don Lucho in der Garküche.',lines:[
    ['¡Buenas, buenas! Soy Lucho. Mi [cocinería=la cocinería] es la más rica de la [caleta=la caleta].','Hallo, hallo! Ich bin Lucho. Meine Garküche ist die leckerste im ganzen Fischerhafen.'],
    ['Tengo [empanadas de pino=la empanada de pino]: carne, cebolla, huevo y una aceituna. Y [sopaipillas=la sopaipilla] con [pebre=el pebre].','Ich habe Empanadas „de pino“: Fleisch, Zwiebeln, Ei und eine Olive. Und Sopaipillas mit Pebre.'],
    ['Cada cosa cuesta dos [lucas=la luca]. Una [luca=la luca] son mil pesos, ¿ya?','Alles kostet zwei „Lucas“. Eine Luca sind tausend Pesos, ja?']],
    ask:{q:['¿Qué pides?','Was bestellst du?'],opts:[['Una [empanada de pino=la empanada de pino], por favor.','Eine Empanada de pino, bitte.'],['Dos [sopaipillas=la sopaipilla] con [pebre=el pebre], porfa.','Zwei Sopaipillas mit Pebre, bitte.'],['¿Qué me recomienda, don Lucho?','Was empfehlen Sie mir, Don Lucho?']],
     re:['¡Buena elección! Y de postre, un [mote con huesillo=el mote con huesillo]. Invita la casa.','Gute Wahl! Und als Nachtisch einen Mote con huesillo. Geht aufs Haus.']}},
   {f:'la empanada de pino',es:'Come la empanada.',de:'Iss die Empanada.',say:'¡Calentita y riquísima!'},
   {f:'el pebre',es:'Prueba el pebre.',de:'Probier das Pebre.',say:'Tomate, cebolla, cilantro y ají. ¡Pica un poquito!'},
   {f:'la sopaipilla',es:'Come una sopaipilla.',de:'Iss eine Sopaipilla.',say:'Masa frita de zapallo. ¡Crujiente!'},
   {f:'el choclo',es:'Mira el canasto de choclos.',de:'Schau dir den Korb mit Maiskolben an.',say:'«Choclo» es la mazorca de maíz. ¡Son enormes!'},
   {f:'la jaiba',es:'Mira la jaiba en la caja.',de:'Schau dir die Krabbe in der Kiste an.',say:'¡Se mueve! Mejor no la toco.'},
   {f:'el mote con huesillo',es:'Tómate el mote con huesillo.',de:'Trink den Mote con huesillo.',say:'Trigo y duraznos secos en jugo dulce. ¡Muy refrescante!'},
   {f:'la luca',es:'Paga con lucas.',de:'Bezahl mit „Lucas“.',say:'Cuatro lucas. ¡Gracias, don Lucho!'}],
  diary:['Hoy fuimos a la caleta. En una roca dormía un lobo marino enorme. En la cocinería de don Lucho comí una empanada de pino y sopaipillas con pebre. Vi un canasto de choclos y una jaiba que se movía en su caja. De postre, un mote con huesillo. Pagué con lucas: una luca son mil pesos.',
   'Heute waren wir am Fischerhafen. Auf einem Felsen schlief ein riesiger Seelöwe. In Don Luchos Garküche habe ich eine Empanada de pino und Sopaipillas mit Pebre gegessen. Ich habe einen Korb mit Maiskolben gesehen und eine Krabbe, die sich in ihrer Kiste bewegte. Als Nachtisch gab es Mote con huesillo. Ich habe mit „Lucas“ bezahlt: Eine Luca sind tausend Pesos.']},
 {id:'s3fonda',season:3,num:'',t:'Fiestas Patrias',de:'Die Nationalfeiertage',time:16,zones:['fonda'],
  insp:'Vorbild: die Fiestas Patrias am 18. September – mit Fondas (Festzelten), dem Cueca-Tanz, Huasos mit Strohhut und bunten Drachen über den Hügeln.',
  intro:[['Es 18 de septiembre: ¡Fiestas Patrias! Todo Chile está de fiesta.','Es ist der 18. September: Fiestas Patrias! Ganz Chile feiert.'],['En la plaza hay fondas, música y banderas por todas partes.','Auf dem Platz gibt es Festzelte, Musik und überall Fahnen.']],
  words:['las fiestas patrias','la fonda','la cueca','el huaso','la chupalla','el pololo','la polola','el carrete','fome','el volantín'],
  steps:[{f:'las fiestas patrias',es:'Mira las banderas de las Fiestas Patrias.',de:'Schau dir die Fahnen der Fiestas Patrias an.',say:'Rojo, blanco y azul, con una estrella blanca. ¡Otra estrella!'},
   {f:'la fonda',es:'Ve a la fonda.',de:'Geh zum Festzelt.',say:'Música, empanadas y harta gente.'},
   {talk:'cata',es:'Habla con la chica del pañuelo.',de:'Sprich mit dem Mädchen mit dem Taschentuch.',lines:[
    ['¡Hola! Soy Cata, la [polola=la polola] de Javi. ¡Por fin te conozco!','Hallo! Ich bin Cata, Javis Freundin. Endlich lerne ich dich kennen!'],
    ['La [cueca=la cueca] es nuestro baile nacional. Se baila con un [pañuelo=el pañuelo], como un gallo y una gallina.','Die Cueca ist unser Nationaltanz. Man tanzt sie mit einem Taschentuch, wie ein Hahn und eine Henne.'],
    ['¿Bailas conmigo? ¡No seas [fome=fome]!','Tanzt du mit mir? Sei keine Spaßbremse!']]},
   {f:'el pañuelo',es:'Toma un pañuelo.',de:'Nimm ein Taschentuch.',say:'Un pañuelo blanco. ¡Listo para bailar!'},
   {f:'la cueca',es:'Baila la cueca en el escenario.',de:'Tanz die Cueca auf der Bühne.',say:'¡Vuelta, pañuelo arriba… y zapateo!'},
   {f:'el huaso',es:'Mira al huaso.',de:'Schau dir den Huaso an.',say:'El huaso es el hombre del campo chileno: poncho, botas y espuelas.'},
   {f:'la chupalla',es:'Pruébate una chupalla.',de:'Probier einen Strohhut auf.',say:'El sombrero de paja del huaso. ¡Me queda grande!'},
   {talk:'javi2',es:'Habla con Javi.',de:'Sprich mit Javi.',lines:[
    ['¡Bailaste harto bien! Cata es mi [polola=la polola] hace dos años. Yo soy su [pololo=el pololo].','Du hast echt gut getanzt! Cata ist seit zwei Jahren meine Freundin. Ich bin ihr Freund.'],
    ['Esta noche hay [carrete=el carrete] en el cerro. ¡Vente!','Heute Abend gibt es eine Party auf dem Hügel. Komm mit!']],
    ask:{q:['¿Qué le contestas a Javi?','Was antwortest du Javi?'],opts:[['¡Ya, po! Me encanta el [carrete=el carrete].','Klar! Ich liebe Partys.'],['Hoy no, necesito dormir. ¿Mañana?','Heute nicht, ich muss schlafen. Morgen?'],['¿Y qué es «[fome=fome]»? Para no decirlo mal…','Und was heißt „fome“? Damit ich es nicht falsch sage …']],
     re:['Jaja, «[fome=fome]» es aburrido. ¡Como esa charla de allá! Y mañana volamos [volantín=el volantín] en el cerro.','Haha, „fome“ heißt langweilig. Wie der Vortrag da drüben! Und morgen lassen wir auf dem Hügel Drachen steigen.']}},
   {f:'fome',es:'Mira el cartel de la charla.',de:'Schau dir das Plakat des Vortrags an.',say:'«Charla: historia de los impuestos». Sí… bastante fome.'},
   {f:'el volantín',es:'Mira los volantines sobre el cerro.',de:'Schau dir die Drachen über dem Hügel an.',say:'En septiembre, el cielo se llena de volantines.'}],
  diary:['Hoy fueron las Fiestas Patrias. En la plaza había fondas y banderas por todas partes. Cata, la polola de Javi, me enseñó a bailar la cueca con un pañuelo. Vi a un huaso y me probé su chupalla. Javi es el pololo de Cata. Esta noche hay carrete en el cerro, y mañana volamos volantín. ¡Nada de fome!',
   'Heute waren die Fiestas Patrias. Auf dem Platz gab es überall Festzelte und Fahnen. Cata, Javis Freundin, hat mir beigebracht, die Cueca mit einem Taschentuch zu tanzen. Ich habe einen Huaso gesehen und seinen Strohhut aufprobiert. Javi ist Catas Freund. Heute Abend gibt es eine Party auf dem Hügel, und morgen lassen wir Drachen steigen. Überhaupt nicht langweilig!']},
 {id:'s3atacama',season:3,num:'',t:'El desierto de Atacama',de:'Die Atacama-Wüste',time:9,start:[1846,32,-PI/2],zones:['atacama'],
  insp:'Vorbild: die Atacama-Wüste im Norden Chiles, die trockenste Wüste der Welt – mit Salzseen, Geysiren auf über 4000 Metern, Vikunjas und den Vulkanen der Anden.',
  intro:[['La tía Mercedes cumple la promesa de Carmen: te manda al norte, al desierto de Atacama.','Tante Mercedes hält Carmens Versprechen: Sie schickt dich in den Norden, in die Atacama-Wüste.'],
   ['Después de una noche en bus, llegas a San Pedro de Atacama. El aire es seco y el cielo, enorme.','Nach einer Nacht im Bus kommst du in San Pedro de Atacama an. Die Luft ist trocken und der Himmel riesig.']],
  words:['la pega','la cordillera','el altiplano','el bloqueador','el salar','la vicuña','la llama','el géiser','el temblor','la quebrada'],
  steps:[{talk:'amaru',es:'Habla con Amaru, el guía.',de:'Sprich mit Amaru, dem Reiseführer.',lines:[
    ['¡Bienvenido al desierto más seco del mundo! Soy Amaru. Mi [pega=la pega] es mostrar este lugar.','Willkommen in der trockensten Wüste der Welt! Ich bin Amaru. Mein Job ist es, diesen Ort zu zeigen.'],
    ['Allá está la [cordillera=la cordillera] de los Andes, con sus volcanes. Más arriba está el [altiplano=el altiplano].','Dort ist die Andenkette mit ihren Vulkanen. Weiter oben liegt das Hochland.'],
    ['El sol aquí es muy fuerte. ¿Trajiste [bloqueador=el bloqueador]?','Die Sonne ist hier sehr stark. Hast du Sonnencreme dabei?']]},
   {f:'el bloqueador',es:'Ponte bloqueador.',de:'Creme dich mit Sonnencreme ein.',say:'«Bloqueador» es la crema solar. ¡Factor 50!'},
   {f:'la cordillera',es:'Mira la cordillera.',de:'Schau dir die Bergkette an.',say:'Volcanes con nieve, en pleno desierto.'},
   {f:'el salar',es:'Camina hasta el salar.',de:'Geh bis zum Salzsee.',say:'Todo es blanco: sal y más sal.'},
   {f:'la vicuña',es:'Busca la vicuña.',de:'Such das Vikunja.',say:'Es pariente salvaje de la llama, y muy tímida.'},
   {f:'la llama',es:'Saluda a la llama.',de:'Begrüß das Lama.',say:'¡Me mira raro! Mejor no la molesto.'},
   {f:'el géiser',es:'Mira el géiser.',de:'Schau dir den Geysir an.',say:'¡Fsss! El vapor sale de la tierra.'},
   {f:'el temblor',es:'¿Qué pasa? Quédate quieto junto a la roca.',de:'Was ist los? Bleib ruhig am Felsen stehen.',say:'Un temblor… la tierra se mueve un poquito. Aquí es normal.'},
   {f:'la quebrada',es:'Entra en la quebrada.',de:'Geh in die Schlucht.',say:'Paredes rojas y un río pequeño. ¡Qué silencio!'},
   {talk:'amaru',es:'Habla otra vez con Amaru.',de:'Sprich noch einmal mit Amaru.',lines:[
    ['Esta noche no habrá ni una nube. Te llevo al observatorio: allá trabaja mi hermana.','Heute Nacht wird es keine einzige Wolke geben. Ich bringe dich zur Sternwarte: Dort arbeitet meine Schwester.']]}],
  diary:['Llegué al desierto de Atacama. Amaru, el guía, me enseñó la cordillera de los Andes y me habló del altiplano. Me puse bloqueador, porque el sol quema. Caminé hasta el salar, vi una vicuña tímida y una llama curiosa. El géiser echaba vapor y de repente hubo un temblor. Terminamos en una quebrada roja. La pega de Amaru es la más bonita del mundo.',
   'Ich bin in der Atacama-Wüste angekommen. Amaru, der Reiseführer, hat mir die Andenkette gezeigt und mir vom Hochland erzählt. Ich habe mich mit Sonnencreme eingecremt, weil die Sonne brennt. Ich bin bis zum Salzsee gewandert, habe ein scheues Vikunja und ein neugieriges Lama gesehen. Der Geysir stieß Dampf aus, und plötzlich gab es ein leichtes Erdbeben. Zum Schluss waren wir in einer roten Schlucht. Amarus Job ist der schönste der Welt.']},
 {id:'s3cielo',season:3,num:'',t:'Las estrellas del sur',de:'Die Sterne des Südens',time:22,zones:['cielo'],
  insp:'Vorbild: die Sternwarten in der Atacama – etwa ALMA mit seinen 66 Antennen –, wo der Nachthimmel so klar ist wie fast nirgends sonst auf der Welt.',
  intro:[['Es de noche. Nunca has visto un cielo así: parece que hay más estrellas que oscuridad.','Es ist Nacht. Einen solchen Himmel hast du noch nie gesehen: Es scheint mehr Sterne als Dunkelheit zu geben.'],['Unas antenas gigantes miran al cielo en silencio.','Riesige Antennen schauen still in den Himmel.']],
  words:['la antena','despejado','el hemisferio','la Vía Láctea','la Cruz del Sur','la constelación','austral'],
  steps:[{f:'la antena',es:'Mira las antenas del observatorio.',de:'Schau dir die Antennen der Sternwarte an.',say:'Escuchan la luz de estrellas lejanísimas.'},
   {talk:'carolina',es:'Habla con Carolina, la astrónoma.',de:'Sprich mit Carolina, der Astronomin.',lines:[
    ['Hola, soy Carolina, la hermana de Amaru. Esta noche el cielo está [despejado]: ni una nube.','Hallo, ich bin Carolina, Amarus Schwester. Heute Nacht ist der Himmel klar: keine einzige Wolke.'],
    ['Estamos en el [hemisferio=el hemisferio] sur. Aquí se ven estrellas que en Europa nunca verás.','Wir sind auf der Südhalbkugel. Hier sieht man Sterne, die du in Europa nie sehen wirst.'],
    ['Mira esa franja blanca: es la [Vía Láctea=la Vía Láctea], nuestra galaxia.','Schau diesen weißen Streifen: Das ist die Milchstraße, unsere Galaxie.']]},
   {f:'la Vía Láctea',es:'Mira la Vía Láctea desde el mirador.',de:'Schau dir vom Aussichtspunkt aus die Milchstraße an.',say:'Un río de luz que cruza todo el cielo.'},
   {f:'la Cruz del Sur',es:'Busca la Cruz del Sur con el telescopio.',de:'Such das Kreuz des Südens mit dem Teleskop.',say:'Cuatro estrellas en forma de cruz. ¡Ahí está!'},
   {talk:'carolina',es:'Habla otra vez con Carolina.',de:'Sprich noch einmal mit Carolina.',lines:[
    ['La Cruz del Sur es la [constelación=la constelación] más famosa del cielo [austral]. Los marineros la usaban para orientarse.','Das Kreuz des Südens ist das berühmteste Sternbild des Südhimmels. Seeleute haben sich daran orientiert.'],
    ['¿Sabías que el autor de «El principito» fue piloto aquí, en Sudamérica? Volaba de noche sobre los Andes.','Wusstest du, dass der Autor von „Der kleine Prinz“ hier in Südamerika Pilot war? Er flog nachts über die Anden.']],
    ask:{q:['¿Qué sientes bajo este cielo?','Was fühlst du unter diesem Himmel?'],opts:[['Me siento muy poca cosa… pero feliz.','Ich fühle mich ganz klein … aber glücklich.'],['Pienso en la abuela: seguro que una estrella se ríe por ella.','Ich denke an Oma: Bestimmt lacht ein Stern für sie.'],['Quiero volver a Valparaíso y contárselo todo a la tía.','Ich will nach Valparaíso zurück und der Tante alles erzählen.']],
     re:['Las estrellas son las mismas para todos… pero cada uno tiene la suya.','Die Sterne sind für alle dieselben … aber jeder hat seinen eigenen.']}},
   {f:'la postal',es:'Lee la postal de la abuela bajo las estrellas.',de:'Lies Omas Postkarte unter den Sternen.',say:'«Cuando mires el cielo del sur, piensa en mí. Yo estaré riendo en alguna estrella.»'}],
  diary:['Esta noche el cielo estaba despejado. Las antenas del observatorio miraban las estrellas. Carolina me explicó que estamos en el hemisferio sur. Vi la Vía Láctea y, con el telescopio, la Cruz del Sur, la constelación más famosa del cielo austral. Al final leí la postal de la abuela. Una estrella se reía. Creo que era ella.',
   'Heute Nacht war der Himmel klar. Die Antennen der Sternwarte schauten zu den Sternen. Carolina hat mir erklärt, dass wir auf der Südhalbkugel sind. Ich habe die Milchstraße gesehen und mit dem Teleskop das Kreuz des Südens, das berühmteste Sternbild des Südhimmels. Zum Schluss habe ich Omas Postkarte gelesen. Ein Stern lachte. Ich glaube, das war sie.']}
];
const IDLE3={javi:['¿Cachai el cerro? ¡Es bacán!','Siehst du den Hügel? Großartig!'],javi2:['¡Viva Chile!','Es lebe Chile!'],mercedes:['¿Otra tacita de té?','Noch ein Tässchen Tee?'],
 lucho:['¡Empanadas calentitas!','Warme Empanadas!'],cata:['¡Pañuelo arriba!','Taschentuch hoch!'],amaru:['Toma harta agua: aquí el aire es muy seco.','Trink viel Wasser: Hier ist die Luft sehr trocken.'],carolina:['Mira hacia el sur.','Schau nach Süden.']};
// passende Bewegungen zu den Aufgaben
const KEYPOSE3={'la micro':['stroll'],'el pasaje':['take','card',0,0],'el mural':['look'],'el cerro':['lookup'],'el celular':['phonetype','phone','sparkle'],'la polera':['dress',0,'sparkle'],
 'el quiltro':['pet',0,'hearts'],'el living':['sit'],'la guagua':['crouch',0,'hearts'],'el hervidor':['water','cup','drops'],'el refrigerador':['open',0,0,'shake'],'la frutilla':['place','bowl'],'la marraqueta':['cut','knife'],'la palta':['stir','knife'],'el durazno':['eat','obj',0,'hide'],'la postal':['read','paper'],
 'la caleta':['look'],'el lobo marino':['point'],'la empanada de pino':['eat','obj',0,'hide'],'el pebre':['eat','spoon'],'la sopaipilla':['eat','obj',0,'hide'],'el choclo':['lift','obj'],'la jaiba':['surprised'],'el mote con huesillo':['drink','glass'],'la luca':['pay','coin','sparkle'],
 'las fiestas patrias':['cheer',0,'sparkle'],'la fonda':['stroll'],'el pañuelo':['take','paper'],'la cueca':['dance',0,'notes'],'el huaso':['tiphat'],'la chupalla':['dress',0,'sparkle'],'fome':['think'],'el volantín':['lookup',0,'sparkle'],
 'el bloqueador':['wash',0,'sparkle'],'la cordillera':['look'],'el salar':['stroll'],'la vicuña':['crouch'],'la llama':['wave'],'el géiser':['surprised',0,'drops'],'el temblor':['surprised',0,'dust','shake'],'la quebrada':['stroll'],
 'la antena':['lookup'],'la Vía Láctea':['lookup',0,'sparkle'],'la Cruz del Sur':['scope',0,'sparkle']};
