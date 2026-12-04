// ===== Wörterbuch =====
// es | de | Typ (n=Nomen, v=Verb, a=Adjektiv, d=Adverb/Präposition, f=Ausdruck) [:pl=Plural | :- kein Plural | :fem] | Principito-Kapitel | Beispiel | Übersetzung
const DICT_TXT=`
# --- Plaza ---
la plaza|der Platz|n||Quedamos en la plaza a las cinco.|Wir treffen uns um fünf auf dem Platz.
la fuente|der Brunnen (Springbrunnen), die Quelle|n|23|Me gusta escuchar el agua de la fuente.|Ich höre gern das Wasser des Brunnens.
el agua|das Wasser|n:pl=las aguas:fem|2,23,24,25|Después de tantos días en el desierto, ¡qué buena estaba el agua!|Nach so vielen Tagen in der Wüste – wie gut war das Wasser!
beber|trinken|v|12,23|Bebo un poco de agua fresca.|Ich trinke ein bisschen frisches Wasser.
fresco|frisch, kühl|a|25|Por la mañana el aire está fresco.|Morgens ist die Luft frisch.
la farola|die Straßenlaterne|n|14|La farola se enciende cuando llega la noche.|Die Straßenlaterne geht an, wenn die Nacht kommt.
el farol|die Laterne|n|14|El farolero enciende su farol.|Der Laternenanzünder zündet seine Laterne an.
encender|anzünden, einschalten|v|13,14|Enciendo la luz porque ya es de noche.|Ich mache das Licht an, weil es schon Nacht ist.
apagar|ausmachen, löschen|v|14|Apago la lámpara y me duermo.|Ich mache die Lampe aus und schlafe ein.
la luz|das Licht|n:pl=las luces|16|La luz de la farola es amarilla.|Das Licht der Laterne ist gelb.
el banco|die Bank (Sitzbank, Geldbank)|n|13|Me siento en el banco a descansar.|Ich setze mich auf die Bank, um auszuruhen.
sentarse|sich setzen|v|6,21|Me siento en el banco a leer.|Ich setze mich zum Lesen auf die Bank.
descansar|sich ausruhen|v|14|Después de trabajar, descanso un rato.|Nach der Arbeit ruhe ich mich eine Weile aus.
la estatua|die Statue|n||La estatua del rey está en el centro de la plaza.|Die Statue des Königs steht in der Mitte des Platzes.
el reloj|die Uhr|n||El reloj de la torre da las doce.|Die Turmuhr schlägt zwölf.
el ayuntamiento|das Rathaus|n||El alcalde trabaja en el ayuntamiento.|Der Bürgermeister arbeitet im Rathaus.
la torre|der Turm|n||Desde la torre se ve todo el pueblo.|Vom Turm aus sieht man das ganze Dorf.
la hora|die Stunde, die Uhrzeit|n|14|¿Qué hora es? Son las cuatro.|Wie spät ist es? Es ist vier.
el pueblo|das Dorf|n|21|Vivo en un pueblo pequeño y tranquilo.|Ich wohne in einem kleinen, ruhigen Dorf.
el árbol|der Baum|n|5|Los niños juegan debajo del árbol.|Die Kinder spielen unter dem Baum.
la sombra|der Schatten|n||Hace calor; busco la sombra.|Es ist heiß; ich suche den Schatten.
la rama|der Ast, Zweig|n|5|El pájaro está en una rama.|Der Vogel sitzt auf einem Ast.
la hoja|das Blatt|n||En otoño caen las hojas.|Im Herbst fallen die Blätter.
la paloma|die Taube|n|4|Las palomas comen en la plaza.|Die Tauben fressen auf dem Platz.
volar|fliegen|v|9|Los pájaros vuelan hacia el sur.|Die Vögel fliegen nach Süden.
el pájaro|der Vogel|n|9|Un pájaro canta en el tejado.|Ein Vogel singt auf dem Dach.
la papelera|der Papierkorb, Mülleimer|n||Tira el papel a la papelera, por favor.|Wirf das Papier bitte in den Mülleimer.
tirar|wegwerfen; ziehen|v||No tires basura al suelo.|Wirf keinen Müll auf den Boden.
el buzón|der Briefkasten|n||En España los buzones son amarillos.|In Spanien sind die Briefkästen gelb.
la carta|der Brief; die Speisekarte|n||Escribo una carta a mi abuela.|Ich schreibe meiner Oma einen Brief.
el sello|die Briefmarke|n||Necesito un sello para la carta.|Ich brauche eine Briefmarke für den Brief.
mandar|schicken; befehlen|v|10|Te mando una postal desde la playa.|Ich schicke dir eine Postkarte vom Strand.
el quiosco|der Kiosk|n||Compro el periódico en el quiosco.|Ich kaufe die Zeitung am Kiosk.
el periódico|die Zeitung|n||Mi abuelo lee el periódico cada mañana.|Mein Opa liest jeden Morgen die Zeitung.
la revista|die Zeitschrift|n||Esta revista habla de viajes.|Diese Zeitschrift handelt von Reisen.
el cartel|das Plakat, Schild|n||El cartel dice: «Fiesta el sábado».|Auf dem Plakat steht: „Fest am Samstag".
el perro|der Hund|n||Mi perro se llama Toby.|Mein Hund heißt Toby.
el naranjo|der Orangenbaum|n||En Sevilla hay naranjos en muchas calles.|In Sevilla stehen in vielen Straßen Orangenbäume.
la maceta|der Blumentopf|n||En las paredes blancas hay macetas azules.|An den weißen Wänden hängen blaue Blumentöpfe.
el geranio|die Geranie|n|4|La casa tiene geranios en las ventanas.|Das Haus hat Geranien an den Fenstern.
pasear|spazieren gehen|v|21|Los domingos paseamos por el parque.|Sonntags gehen wir im Park spazieren.
el vecino|der Nachbar|n||Mi vecino siempre me saluda.|Mein Nachbar grüßt mich immer.
saludar|grüßen|v|11|Saludo a todo el mundo con una sonrisa.|Ich grüße alle mit einem Lächeln.
el suelo|der Boden|n||Las hojas cubren el suelo.|Die Blätter bedecken den Boden.
la flor|die Blume|n|7,8,18|En su planeta vive una sola flor.|Auf seinem Planeten lebt eine einzige Blume.
# --- Cafetería ---
la cafetería|das Café|n||Desayuno en la cafetería de la esquina.|Ich frühstücke im Café an der Ecke.
la terraza|die Terrasse|n||Cuando hace sol, nos sentamos en la terraza.|Wenn die Sonne scheint, sitzen wir auf der Terrasse.
la mesa|der Tisch|n||La mesa está junto a la ventana.|Der Tisch steht am Fenster.
la silla|der Stuhl|n|6|Si mueves la silla, ves el sol otra vez.|Wenn du den Stuhl verrückst, siehst du die Sonne wieder.
el camarero|der Kellner|n||El camarero trae dos cafés.|Der Kellner bringt zwei Kaffee.
la cuenta|die Rechnung|n|13|La cuenta, por favor.|Die Rechnung, bitte.
la propina|das Trinkgeld|n||Dejo una pequeña propina.|Ich lasse ein kleines Trinkgeld da.
la taza|die Tasse|n||Una taza de té, por favor.|Eine Tasse Tee, bitte.
el café con leche|der Milchkaffee|n:pl=los cafés con leche||Por la mañana tomo un café con leche.|Morgens trinke ich einen Milchkaffee.
el azúcar|der Zucker|n:-||¿Quieres azúcar en el café?|Möchtest du Zucker in den Kaffee?
la cuchara|der Löffel|n||Necesito una cuchara para la sopa.|Ich brauche einen Löffel für die Suppe.
el vaso|das (Trink-)Glas|n||Un vaso de agua, por favor.|Ein Glas Wasser, bitte.
el zumo de naranja|der Orangensaft|n:pl=los zumos de naranja||El zumo de naranja es natural.|Der Orangensaft ist frisch gepresst.
el bocadillo|das belegte Brötchen|n||Me como un bocadillo de queso.|Ich esse ein Käsebrötchen.
la sombrilla|der Sonnenschirm|n||Abre la sombrilla, hace mucho sol.|Spann den Sonnenschirm auf, die Sonne brennt.
pedir|bestellen; bitten um|v||Pido un café y un cruasán.|Ich bestelle einen Kaffee und ein Croissant.
tomar|nehmen; trinken, essen|v||¿Qué vas a tomar?|Was nimmst du?
¿Qué vas a tomar?|Was nimmst du? / Was möchtest du trinken?|f||
¿Me trae la cuenta, por favor?|Bringen Sie mir bitte die Rechnung?|f||
# --- Panadería ---
la panadería|die Bäckerei|n||La panadería abre a las siete.|Die Bäckerei öffnet um sieben.
el panadero|der Bäcker|n||El panadero trabaja de noche.|Der Bäcker arbeitet nachts.
el pan|das Brot|n|21|El zorro no come pan, pero le encanta el color del trigo.|Der Fuchs isst kein Brot, aber er liebt die Farbe des Weizens.
la barra de pan|das Baguette, Stangenweißbrot|n:pl=las barras de pan||Compro una barra de pan cada día.|Ich kaufe jeden Tag ein Baguette.
el cruasán|das Croissant|n||Este cruasán está crujiente.|Dieses Croissant ist knusprig.
la magdalena|das Küchlein, die Madeleine|n||Las magdalenas de mi abuela son las mejores.|Die Küchlein meiner Oma sind die besten.
la tarta|die Torte|n||Hacemos una tarta para tu cumpleaños.|Wir backen eine Torte für deinen Geburtstag.
la galleta|der Keks|n||Los niños comen galletas con leche.|Die Kinder essen Kekse mit Milch.
el horno|der Ofen|n||El pan está en el horno.|Das Brot ist im Ofen.
hornear|backen|v||El panadero hornea pan desde las cuatro.|Der Bäcker backt seit vier Uhr Brot.
la harina|das Mehl|n||Para el pan necesitas harina, agua y sal.|Für Brot brauchst du Mehl, Wasser und Salz.
el mostrador|die Theke, der Ladentisch|n||Los pasteles están en el mostrador.|Die Kuchen liegen auf der Theke.
la caja registradora|die Kasse|n:pl=las cajas registradoras||Pagas en la caja registradora.|Du bezahlst an der Kasse.
el dinero|das Geld|n:-|13|No tengo mucho dinero.|Ich habe nicht viel Geld.
la moneda|die Münze|n||Tengo tres monedas de un euro.|Ich habe drei Ein-Euro-Münzen.
pagar|bezahlen|v||¿Puedo pagar con tarjeta?|Kann ich mit Karte bezahlen?
costar|kosten|v||¿Cuánto cuesta una barra?|Wie viel kostet ein Baguette?
¿Cuánto cuesta?|Wie viel kostet das?|f||
Quisiera...|Ich hätte gern …|f||
la bolsa|die Tüte, Tasche|n||¿Necesitas una bolsa?|Brauchst du eine Tüte?
caliente|heiß, warm|a||El pan todavía está caliente.|Das Brot ist noch warm.
crujiente|knusprig|a||Me encanta el pan crujiente.|Ich liebe knuspriges Brot.
la estantería|das Regal|n||Los libros están en la estantería.|Die Bücher stehen im Regal.
# --- Mercado ---
el mercado|der Markt|n|21|Los sábados hay mercado en la plaza.|Samstags ist Markt auf dem Platz.
el puesto|der (Markt-)Stand|n||Este puesto vende fruta y verdura.|Dieser Stand verkauft Obst und Gemüse.
la vendedora|die Verkäuferin|n||La vendedora me da una bolsa.|Die Verkäuferin gibt mir eine Tüte.
la fruta|das Obst|n||Como fruta todos los días.|Ich esse jeden Tag Obst.
la verdura|das Gemüse|n||La verdura de este puesto es muy fresca.|Das Gemüse an diesem Stand ist sehr frisch.
la manzana|der Apfel|n||Una manzana al día, salud para toda la vida.|Ein Apfel am Tag, Gesundheit fürs ganze Leben.
la naranja|die Orange|n||Las naranjas de Valencia son famosas.|Die Orangen aus Valencia sind berühmt.
el limón|die Zitrone|n||El limón es muy ácido.|Die Zitrone ist sehr sauer.
el plátano|die Banane|n||Los plátanos de Canarias son pequeños y dulces.|Die Bananen von den Kanaren sind klein und süß.
la uva|die (Wein-)Traube|n|21|En Nochevieja comemos doce uvas.|An Silvester essen wir zwölf Trauben.
la fresa|die Erdbeere|n||Las fresas están maduras.|Die Erdbeeren sind reif.
la sandía|die Wassermelone|n||En verano comemos sandía.|Im Sommer essen wir Wassermelone.
el tomate|die Tomate|n||Necesito tomates para el gazpacho.|Ich brauche Tomaten für den Gazpacho.
la zanahoria|die Karotte|n||Al conejo le gustan las zanahorias.|Der Hase mag Karotten.
la lechuga|der (Kopf-)Salat|n||Lavo la lechuga para la ensalada.|Ich wasche den Salat für die Salatschüssel.
la patata|die Kartoffel|n||Hago una tortilla de patatas.|Ich mache eine Kartoffeltortilla.
la cebolla|die Zwiebel|n||Cortar cebolla me hace llorar.|Zwiebeln schneiden bringt mich zum Weinen.
el pimiento|die Paprika|n||Este pimiento rojo es dulce.|Diese rote Paprika ist süß.
el kilo|das Kilo|n||¿Me pone un kilo de tomates?|Geben Sie mir ein Kilo Tomaten?
la balanza|die Waage|n||La vendedora pone las uvas en la balanza.|Die Verkäuferin legt die Trauben auf die Waage.
la cesta|der Korb|n||Llevo la fruta en una cesta.|Ich trage das Obst in einem Korb.
maduro|reif|a||Este plátano no está maduro todavía.|Diese Banane ist noch nicht reif.
barato|billig|a||Hoy las naranjas están muy baratas.|Heute sind die Orangen sehr billig.
caro|teuer|a||¡Qué caro es este queso!|Wie teuer dieser Käse ist!
elegir|(aus)wählen|v||Puedes elegir la fruta que quieras.|Du kannst das Obst aussuchen, das du möchtest.
probar|probieren|v||¿Puedo probar una uva?|Darf ich eine Traube probieren?
vender|verkaufen|v|23|Ella vende fruta en el mercado.|Sie verkauft Obst auf dem Markt.
comprar|kaufen|v|21|La gente ya no tiene tiempo: lo compra todo hecho.|Die Leute haben keine Zeit mehr: sie kaufen alles fertig.
la tienda|der Laden, das Geschäft|n|21|Hay una tienda nueva en mi calle.|In meiner Straße gibt es einen neuen Laden.
el comerciante|der Händler|n|21,23|El comerciante vendía píldoras contra la sed.|Der Händler verkaufte Pillen gegen den Durst.
# --- Calle ---
la calle|die Straße|n||Vivo en la calle Mayor.|Ich wohne in der Hauptstraße.
el coche|das Auto|n||Mi coche es pequeño y rojo.|Mein Auto ist klein und rot.
la bicicleta|das Fahrrad|n||Voy al trabajo en bicicleta.|Ich fahre mit dem Fahrrad zur Arbeit.
el semáforo|die Ampel|n||Espera, el semáforo está en rojo.|Warte, die Ampel ist rot.
el paso de peatones|der Zebrastreifen|n:pl=los pasos de peatones||Cruzamos por el paso de peatones.|Wir gehen über den Zebrastreifen.
cruzar|überqueren|v||Cruza la calle con cuidado.|Überquere die Straße vorsichtig.
la señal|das (Verkehrs-)Schild|n||Esta señal significa «prohibido aparcar».|Dieses Schild bedeutet „Parkverbot".
aparcar|parken|v||Aquí no se puede aparcar.|Hier darf man nicht parken.
conducir|(Auto) fahren|v||Mi hermana conduce muy bien.|Meine Schwester fährt sehr gut Auto.
la esquina|die Ecke|n||La farmacia está en la esquina.|Die Apotheke ist an der Ecke.
la parada de autobús|die Bushaltestelle|n:pl=las paradas de autobús||Te espero en la parada de autobús.|Ich warte an der Bushaltestelle auf dich.
el autobús|der Bus|n||El autobús llega con cinco minutos de retraso.|Der Bus kommt fünf Minuten zu spät.
esperar|warten; hoffen|v|21|Espero el autobús desde hace diez minutos.|Ich warte seit zehn Minuten auf den Bus.
el horario|der Fahrplan, die Öffnungszeiten|n||Mira el horario: el próximo sale a las diez.|Schau auf den Fahrplan: der nächste fährt um zehn.
el billete|die Fahrkarte; der Geldschein|n||Compro un billete de ida y vuelta.|Ich kaufe eine Hin- und Rückfahrkarte.
subir|einsteigen; hinaufgehen|v||Subo al autobús por la puerta delantera.|Ich steige vorne in den Bus ein.
bajar|aussteigen; hinuntergehen|v||Bajo en la próxima parada.|Ich steige an der nächsten Haltestelle aus.
salir|hinausgehen; abfahren|v||El autobús sale cada diez minutos.|Der Bus fährt alle zehn Minuten ab.
el conductor|der Fahrer|n||El conductor nos saluda.|Der Fahrer grüßt uns.
el asiento|der Sitz(platz)|n||¿Está libre este asiento?|Ist dieser Platz frei?
la ventanilla|das Fenster (im Fahrzeug)|n|22|Me siento junto a la ventanilla.|Ich setze mich ans Fenster.
el pasajero|der Fahrgast, Passagier|n|2|Los pasajeros bajan del autobús.|Die Fahrgäste steigen aus dem Bus.
el timbre|die Klingel|n||Pulso el timbre para bajar.|Ich drücke die Klingel, um auszusteigen.
parar|anhalten|v||El autobús para delante de la estación.|Der Bus hält vor dem Bahnhof.
la próxima parada|die nächste Haltestelle|n:pl=las próximas paradas||Próxima parada: el campo.|Nächste Haltestelle: das Land.
la máquina de billetes|der Fahrkartenautomat|n:pl=las máquinas de billetes||La máquina de billetes no acepta monedas.|Der Fahrkartenautomat nimmt keine Münzen.
la barra|die Haltestange; die Stange|n||Agárrate a la barra.|Halt dich an der Stange fest.
la mochila|der Rucksack|n||Llevo agua en la mochila.|Ich habe Wasser im Rucksack.
llegar|ankommen|v||Llegamos al campo a mediodía.|Wir kommen mittags auf dem Land an.
viajar|reisen|v|22|Me encanta viajar en tren.|Ich liebe es, mit dem Zug zu reisen.
el viaje|die Reise|n|9|¡Buen viaje!|Gute Reise!
el mapa|die (Land-)Karte|n|15|Busco el pueblo en el mapa.|Ich suche das Dorf auf der Karte.
# --- Parque / Rosaleda ---
el parque|der Park|n||Los niños juegan en el parque.|Die Kinder spielen im Park.
el jardín|der Garten|n|20|Mi abuela tiene un jardín lleno de flores.|Meine Oma hat einen Garten voller Blumen.
la rosaleda|der Rosengarten|n|20|La rosaleda del parque es preciosa.|Der Rosengarten im Park ist wunderschön.
la rosa|die Rose|n|8,20,21|Su rosa es diferente de todas las demás.|Seine Rose ist anders als alle anderen.
el rosal|der Rosenstrauch|n|20|El rosal está lleno de flores.|Der Rosenstrauch ist voller Blüten.
la espina|der Dorn|n|7|Cuidado, el rosal tiene espinas.|Vorsicht, der Rosenstrauch hat Dornen.
el pétalo|das Blütenblatt|n|8,18|La margarita tiene muchos pétalos blancos.|Das Gänseblümchen hat viele weiße Blütenblätter.
el capullo|die Knospe|n|8|El capullo se abre por la mañana.|Die Knospe öffnet sich am Morgen.
regar|gießen|v|8|Riego la rosa cada mañana.|Ich gieße die Rose jeden Morgen.
la regadera|die Gießkanne|n|8|Lleno la regadera de agua.|Ich fülle die Gießkanne mit Wasser.
cuidar|pflegen, sich kümmern um|v|21,27|Cuido de mi flor como de un tesoro.|Ich kümmere mich um meine Blume wie um einen Schatz.
oler|riechen|v|21|Esta rosa huele muy bien.|Diese Rose riecht sehr gut.
el perfume|der Duft, das Parfüm|n|8|Me encanta el perfume de las rosas.|Ich liebe den Duft der Rosen.
orgulloso|stolz|a|8|La rosa es muy orgullosa.|Die Rose ist sehr stolz.
frágil|zerbrechlich|a|24|Una flor es algo muy frágil.|Eine Blume ist etwas sehr Zerbrechliches.
único|einzigartig, einzig|a|21|Cada persona es única.|Jeder Mensch ist einzigartig.
la campana de cristal|die Glasglocke|n:pl=las campanas de cristal|8,9|Por la noche pongo a la rosa bajo una campana de cristal.|Nachts stelle ich die Rose unter eine Glasglocke.
el biombo|der Wandschirm|n|8|El biombo protege a la flor del viento.|Der Wandschirm schützt die Blume vor dem Wind.
la corriente de aire|der Luftzug|n:pl=las corrientes de aire|8|Cierra la ventana, hay corriente de aire.|Mach das Fenster zu, es zieht.
proteger|schützen|v|8|Las espinas no protegen mucho a la rosa.|Die Dornen schützen die Rose nicht sehr.
la oruga|die Raupe|n|9|Si quieres mariposas, tienes que aceptar algunas orugas.|Wenn du Schmetterlinge willst, musst du ein paar Raupen akzeptieren.
la mariposa|der Schmetterling|n|9|Una mariposa blanca vuela entre las flores.|Ein weißer Schmetterling fliegt zwischen den Blumen.
el estanque|der Teich|n||Hay patos en el estanque.|Im Teich sind Enten.
el pato|die Ente|n||El pato nada en el estanque.|Die Ente schwimmt im Teich.
la hierba|das Gras|n|20,21|Me tumbé en la hierba a mirar las nubes.|Ich legte mich ins Gras, um die Wolken anzuschauen.
tumbarse|sich hinlegen|v|20|Me tumbo en la hierba y miro el cielo.|Ich lege mich ins Gras und schaue in den Himmel.
el columpio|die Schaukel|n||Los niños se suben al columpio.|Die Kinder steigen auf die Schaukel.
el tobogán|die Rutsche|n||El tobogán es muy alto.|Die Rutsche ist sehr hoch.
jugar|spielen|v|21|Ven a jugar conmigo.|Komm, spiel mit mir.
la semilla|der Samen|n|5|Las semillas esperan bajo tierra hasta la primavera.|Die Samen warten unter der Erde bis zum Frühling.
plantar|pflanzen|v||Planto un árbol en el jardín.|Ich pflanze einen Baum im Garten.
crecer|wachsen|v|5|Los baobabs crecen muy rápido.|Die Affenbrotbäume wachsen sehr schnell.
la tierra|die Erde (Boden)|n|5|La semilla está debajo de la tierra.|Der Samen liegt unter der Erde.
la pala|die Schaufel|n||Hago un agujero con la pala.|Ich grabe ein Loch mit der Schaufel.
la abeja|die Biene|n|13|Las abejas hacen miel.|Bienen machen Honig.
bonito|hübsch, schön|a||¡Qué jardín tan bonito!|Was für ein schöner Garten!
la belleza|die Schönheit|n|8|La belleza de la flor lo emocionaba.|Die Schönheit der Blume rührte ihn.
la jardinera|die Gärtnerin|n||La jardinera cuida las rosas.|Die Gärtnerin pflegt die Rosen.
# --- Casa ---
la casa|das Haus|n|4,24|Mi casa tiene un tejado rojo.|Mein Haus hat ein rotes Dach.
la puerta|die Tür|n||Cierra la puerta, por favor.|Mach bitte die Tür zu.
abrir|öffnen|v||Abro la ventana para ver el jardín.|Ich öffne das Fenster, um den Garten zu sehen.
cerrar|schließen|v||Cierro los ojos y escucho.|Ich schließe die Augen und höre zu.
entrar|hineingehen, eintreten|v||Entro en casa y me quito los zapatos.|Ich gehe ins Haus und ziehe die Schuhe aus.
la llave|der Schlüssel|n||¿Dónde están mis llaves?|Wo sind meine Schlüssel?
la ventana|das Fenster|n||Desde la ventana veo la plaza.|Vom Fenster aus sehe ich den Platz.
el tejado|das Dach|n|4|Hay palomas en el tejado.|Auf dem Dach sind Tauben.
la chimenea|der Kamin, Schornstein|n|9|En invierno encendemos la chimenea.|Im Winter zünden wir den Kamin an.
el ladrillo|der Ziegelstein|n|4|La casa es de ladrillo rojo.|Das Haus ist aus rotem Backstein.
la cocina|die Küche; der Herd|n||La cocina huele a pan.|Die Küche riecht nach Brot.
la nevera|der Kühlschrank|n||La leche está en la nevera.|Die Milch ist im Kühlschrank.
la sartén|die Pfanne|n:pl=las sartenes||Frío un huevo en la sartén.|Ich brate ein Ei in der Pfanne.
la olla|der Kochtopf|n||La sopa está en la olla.|Die Suppe ist im Topf.
cocinar|kochen|v||Mi padre cocina una paella.|Mein Vater kocht eine Paella.
el fregadero|die Spüle|n||Los platos sucios están en el fregadero.|Das schmutzige Geschirr ist in der Spüle.
lavar|waschen, spülen|v||Lavo los platos después de comer.|Ich spüle nach dem Essen das Geschirr.
el plato|der Teller|n||Pon los platos en la mesa.|Stell die Teller auf den Tisch.
el cuchillo|das Messer|n||Corta el pan con el cuchillo.|Schneide das Brot mit dem Messer.
el tenedor|die Gabel|n||Como la ensalada con tenedor.|Ich esse den Salat mit der Gabel.
cortar|schneiden|v||Corto la cebolla en trozos pequeños.|Ich schneide die Zwiebel in kleine Stücke.
el huevo|das Ei|n||Las gallinas ponen huevos.|Die Hühner legen Eier.
la leche|die Milch|n:-||Bebo un vaso de leche.|Ich trinke ein Glas Milch.
el queso|der Käse|n||El queso manchego es de España.|Der Manchego-Käse kommt aus Spanien.
el desayuno|das Frühstück|n|9|El desayuno está listo.|Das Frühstück ist fertig.
desayunar|frühstücken|v|9|Desayuno a las ocho.|Ich frühstücke um acht.
el microondas|die Mikrowelle|n:pl=los microondas||Caliento la leche en el microondas.|Ich wärme die Milch in der Mikrowelle.
calentar|erwärmen, heizen|v|9|Caliento la sopa en la cocina.|Ich wärme die Suppe auf dem Herd.
el salón|das Wohnzimmer|n||Vemos una película en el salón.|Wir schauen im Wohnzimmer einen Film.
el sofá|das Sofa|n||El gato duerme en el sofá.|Die Katze schläft auf dem Sofa.
la tele|der Fernseher|n||Apaga la tele, por favor.|Mach bitte den Fernseher aus.
el sillón|der Sessel|n||Mi abuelo lee en su sillón.|Mein Opa liest in seinem Sessel.
la lámpara|die Lampe|n|24|La lámpara da una luz suave.|Die Lampe gibt ein sanftes Licht.
la alfombra|der Teppich|n||La alfombra es muy suave.|Der Teppich ist sehr weich.
el libro|das Buch|n|1,15|Este libro me lo regaló mi madre.|Dieses Buch hat mir meine Mutter geschenkt.
leer|lesen|v||Leo un capítulo cada noche.|Ich lese jeden Abend ein Kapitel.
la planta|die Pflanze|n|5|Riego las plantas los lunes.|Ich gieße montags die Pflanzen.
el cuadro|das Bild, Gemälde|n||Este cuadro parece un sombrero... ¿o no?|Dieses Bild sieht aus wie ein Hut … oder?
el dormitorio|das Schlafzimmer|n||Mi dormitorio es pequeño pero bonito.|Mein Schlafzimmer ist klein, aber hübsch.
la cama|das Bett|n||Hago la cama cada mañana.|Ich mache jeden Morgen das Bett.
la almohada|das Kopfkissen|n||Esta almohada es muy blanda.|Dieses Kissen ist sehr weich.
la manta|die (Bett-)Decke|n||Hace frío: necesito otra manta.|Es ist kalt: ich brauche noch eine Decke.
el armario|der Schrank|n||Mi ropa está en el armario.|Meine Kleidung ist im Schrank.
la ropa|die Kleidung|n:-||Me pongo ropa cómoda.|Ich ziehe bequeme Kleidung an.
la bufanda|der Schal|n||Me pongo la bufanda amarilla.|Ich lege den gelben Schal um.
el despertador|der Wecker|n||El despertador suena a las siete.|Der Wecker klingelt um sieben.
dormir|schlafen|v|2|Duermo ocho horas cada noche.|Ich schlafe jede Nacht acht Stunden.
despertarse|aufwachen|v|8|Me despierto con el sol.|Ich wache mit der Sonne auf.
levantarse|aufstehen|v||Me levanto temprano.|Ich stehe früh auf.
acostarse|ins Bett gehen|v||Me acuesto a las once.|Ich gehe um elf ins Bett.
vestirse|sich anziehen|v||Me visto rápido porque llego tarde.|Ich ziehe mich schnell an, weil ich spät dran bin.
soñar|träumen|v||Anoche soñé con un zorro.|Letzte Nacht habe ich von einem Fuchs geträumt.
el sueño|der Traum; der Schlaf|n|26|Tengo sueño: me voy a la cama.|Ich bin müde: ich gehe ins Bett.
el baño|das Bad(ezimmer)|n||El baño está al final del pasillo.|Das Bad ist am Ende des Flurs.
la ducha|die Dusche|n||Me doy una ducha rápida.|Ich dusche kurz.
ducharse|(sich) duschen|v||Me ducho por la mañana.|Ich dusche morgens.
la bañera|die Badewanne|n||El pato de goma está en la bañera.|Die Gummiente ist in der Badewanne.
el lavabo|das Waschbecken|n||Me lavo las manos en el lavabo.|Ich wasche mir am Waschbecken die Hände.
el espejo|der Spiegel|n||Me miro en el espejo.|Ich schaue in den Spiegel.
el jabón|die Seife|n||Lávate las manos con jabón.|Wasch dir die Hände mit Seife.
la toalla|das Handtuch|n||La toalla está mojada.|Das Handtuch ist nass.
el cepillo de dientes|die Zahnbürste|n:pl=los cepillos de dientes||Mi cepillo de dientes es azul.|Meine Zahnbürste ist blau.
lavarse|sich waschen|v||Me lavo la cara con agua fría.|Ich wasche mir das Gesicht mit kaltem Wasser.
el inodoro|die Toilette (WC)|n||El inodoro está al lado de la ducha.|Die Toilette ist neben der Dusche.
el escritorio|der Schreibtisch|n|13|Trabajo en mi escritorio.|Ich arbeite an meinem Schreibtisch.
el dibujo|die Zeichnung|n|1,2|De niño hice un dibujo de una boa.|Als Kind zeichnete ich eine Boa.
dibujar|zeichnen|v|1,2|¿Me dibujas un cordero?|Zeichnest du mir ein Schaf?
el lápiz|der Bleistift|n:pl=los lápices|15|Escribo a lápiz.|Ich schreibe mit Bleistift.
el papel|das Papier|n|13|Apunto el número en un papel.|Ich notiere die Nummer auf einem Zettel.
la caja|die Kiste, Schachtel|n|2|El aviador dibujó una caja con un cordero dentro.|Der Flieger zeichnete eine Kiste mit einem Schaf darin.
el agujero|das Loch|n|2|La caja tiene tres agujeros para respirar.|Die Kiste hat drei Löcher zum Atmen.
la boa|die Boa (Riesenschlange)|n|1|La boa se tragó un elefante entero.|Die Boa hat einen ganzen Elefanten verschluckt.
el elefante|der Elefant|n|1|Dentro de la boa hay un elefante.|In der Boa ist ein Elefant.
el sombrero|der Hut|n|1,11|Mi abuelo lleva un sombrero de paja.|Mein Opa trägt einen Strohhut.
la obra maestra|das Meisterwerk|n:pl=las obras maestras|1|Este cuadro es una obra maestra.|Dieses Gemälde ist ein Meisterwerk.
la persona mayor|der/die Erwachsene|n:pl=las personas mayores|1,4|Las personas mayores siempre tienen prisa.|Die Erwachsenen haben es immer eilig.
el miedo|die Angst|n|1,26|Tengo miedo de las arañas.|Ich habe Angst vor Spinnen.
# --- Farmacia ---
la farmacia|die Apotheke|n||La farmacia abre hasta las nueve.|Die Apotheke hat bis neun geöffnet.
la píldora|die Pille|n|23|Una píldora a la semana y ya no tienes sed.|Eine Pille pro Woche und du hast keinen Durst mehr.
la medicina|die Medizin, das Medikament|n||Tómate la medicina después de comer.|Nimm das Medikament nach dem Essen.
la sed|der Durst|n:-|23,24|Tengo una sed terrible.|Ich habe schrecklichen Durst.
tener sed|Durst haben|f|24|¿Tienes sed? Toma agua.|Hast du Durst? Nimm Wasser.
calmar|beruhigen, stillen|v|23|El agua calma la sed.|Wasser stillt den Durst.
ahorrar|sparen|v|23|Con el tren ahorro mucho tiempo.|Mit dem Zug spare ich viel Zeit.
el tiempo|die Zeit; das Wetter|n|21,23|Has perdido mucho tiempo con tu rosa.|Du hast viel Zeit für deine Rose aufgewendet.
el minuto|die Minute|n|14,23|Espera un minuto, por favor.|Warte bitte eine Minute.
la semana|die Woche|n|23|Voy al mercado una vez a la semana.|Ich gehe einmal pro Woche auf den Markt.
el jarabe|der (Husten-)Saft|n||Este jarabe es para la tos.|Dieser Saft ist gegen Husten.
la tos|der Husten|n:-|8|Tengo tos desde ayer.|Ich habe seit gestern Husten.
toser|husten|v|8|La rosa tosió un poco.|Die Rose hustete ein bisschen.
enfermo|krank|a|2|Este cordero está muy enfermo.|Dieses Schaf ist sehr krank.
la tirita|das Pflaster|n||Ponte una tirita en el dedo.|Kleb dir ein Pflaster auf den Finger.
el termómetro|das Thermometer|n||El termómetro marca treinta y ocho grados.|Das Thermometer zeigt achtunddreißig Grad.
doler|wehtun|v||Me duele la cabeza.|Mir tut der Kopf weh.
la receta|das Rezept|n||Sin receta no te puedo dar esta medicina.|Ohne Rezept kann ich dir dieses Medikament nicht geben.
sano|gesund|a||Comer fruta es muy sano.|Obst essen ist sehr gesund.
# --- Biblioteca ---
la biblioteca|die Bibliothek|n||En la biblioteca hay que hablar bajo.|In der Bibliothek muss man leise sprechen.
la bibliotecaria|die Bibliothekarin|n||La bibliotecaria me recomienda un libro.|Die Bibliothekarin empfiehlt mir ein Buch.
el globo terráqueo|der Globus|n:pl=los globos terráqueos||Busco España en el globo terráqueo.|Ich suche Spanien auf dem Globus.
el cuaderno|das Heft|n|15|Apunto las palabras nuevas en mi cuaderno.|Ich schreibe die neuen Wörter in mein Heft.
la pluma|die (Schreib-)Feder|n|15|El geógrafo escribe con pluma.|Der Geograph schreibt mit Feder.
la tinta|die Tinte|n|15|Con tinta ya no se puede borrar.|Mit Tinte kann man nicht mehr radieren.
escribir|schreiben|v|15|Escribo un diario en español.|Ich schreibe ein Tagebuch auf Spanisch.
el ordenador|der Computer|n||Busco información en el ordenador.|Ich suche Informationen am Computer.
el silencio|die Stille|n|12|En el desierto hay un silencio enorme.|In der Wüste herrscht eine riesige Stille.
callarse|still sein, schweigen|v|10|¡Cállate y escucha!|Sei still und hör zu!
el telescopio|das Teleskop|n|4|Con el telescopio veo los planetas.|Mit dem Teleskop sehe ich die Planeten.
el astrónomo|der Astronom|n|4|Un astrónomo descubrió el asteroide en 1909.|Ein Astronom entdeckte den Asteroiden 1909.
el asteroide|der Asteroid|n|4,9|Un asteroide es como un planeta muy pequeño.|Ein Asteroid ist wie ein sehr kleiner Planet.
el planeta|der Planet|n|3,4|¿Vienes de otro planeta?|Kommst du von einem anderen Planeten?
la cifra|die Zahl, Ziffer|n|4|Escribe la cifra en el papel.|Schreib die Zahl auf das Papier.
el número|die Nummer, die Zahl|n|4|Cada asteroide tiene un número.|Jeder Asteroid hat eine Nummer.
contar|zählen; erzählen|v|13|Cuento las estrellas una y otra vez.|Ich zähle die Sterne immer wieder.
explicar|erklären|v|1|¿Me lo puedes explicar otra vez?|Kannst du mir das noch einmal erklären?
comprender|verstehen|v|1,3|Ahora comprendo por qué tu rosa es tan importante.|Jetzt verstehe ich, warum deine Rose so wichtig ist.
la pregunta|die Frage|n|3|Tengo una pregunta.|Ich habe eine Frage.
preguntar|fragen|v|3|Le pregunto el camino a un señor.|Ich frage einen Herrn nach dem Weg.
responder|antworten|v|3|No respondió a mi pregunta.|Er hat auf meine Frage nicht geantwortet.
conocer|kennen(lernen)|v|21|¿Conoces El principito?|Kennst du den kleinen Prinzen?
aprender|lernen|v||Aprendo diez palabras cada día.|Ich lerne jeden Tag zehn Wörter.
# --- Campo ---
el campo|das Land; das Feld|n|21|Los domingos vamos al campo.|Sonntags fahren wir aufs Land.
el trigo|der Weizen|n:-|21|Cuando veo el trigo dorado, pienso en ti.|Wenn ich den goldenen Weizen sehe, denke ich an dich.
el campo de trigo|das Weizenfeld|n:pl=los campos de trigo|21|Me gusta el ruido del viento en el campo de trigo.|Ich mag das Rauschen des Windes im Weizenfeld.
dorado|golden|a|21|Tienes el pelo dorado como el trigo.|Du hast goldenes Haar wie der Weizen.
el zorro|der Fuchs|n|21|El zorro vivía debajo del manzano.|Der Fuchs lebte unter dem Apfelbaum.
domesticar|zähmen|v|21|Si me domesticas, seremos amigos.|Wenn du mich zähmst, werden wir Freunde.
crear lazos|Bande knüpfen, Beziehungen schaffen|f|21|
el lazo|das Band, die Bindung; die Schleife|n|21|Entre tú y yo hay un lazo.|Zwischen dir und mir gibt es ein Band.
la paciencia|die Geduld|n:-|21|Hay que tener mucha paciencia.|Man muss viel Geduld haben.
el rito|das Ritual|n|21|Desayunar juntos los domingos es nuestro rito.|Sonntags zusammen frühstücken ist unser Ritual.
el corazón|das Herz|n|21|Hay cosas que solo ve el corazón.|Es gibt Dinge, die nur das Herz sieht.
lo esencial|das Wesentliche|f|21,24|Lo esencial no se ve a simple vista.|Das Wesentliche sieht man nicht auf den ersten Blick.
invisible|unsichtbar|a|21,24|El aire es invisible.|Die Luft ist unsichtbar.
el ojo|das Auge|n|21|Cierra los ojos y escucha.|Schließ die Augen und hör zu.
responsable|verantwortlich|a|21|Eres responsable de tu rosa.|Du bist verantwortlich für deine Rose.
el secreto|das Geheimnis|n|21|Te voy a contar un secreto.|Ich verrate dir ein Geheimnis.
el amigo|der Freund|n|21|Mi mejor amigo vive en Sevilla.|Mein bester Freund wohnt in Sevilla.
la amistad|die Freundschaft|n|21|Nuestra amistad es muy importante.|Unsere Freundschaft ist sehr wichtig.
el cazador|der Jäger|n|21|Los cazadores tienen escopetas.|Die Jäger haben Gewehre.
cazar|jagen|v|21|El zorro caza gallinas.|Der Fuchs jagt Hühner.
la escopeta|das (Jagd-)Gewehr|n|21|El cazador deja la escopeta en casa.|Der Jäger lässt das Gewehr zu Hause.
la gallina|das Huhn|n|21|Las gallinas ponen huevos.|Die Hühner legen Eier.
el gallinero|der Hühnerstall|n||Las gallinas duermen en el gallinero.|Die Hühner schlafen im Hühnerstall.
la madriguera|der (Tier-)Bau|n|21|El zorro vuelve a su madriguera.|Der Fuchs geht zurück in seinen Bau.
el paso|der Schritt|n|21|Oigo pasos en la escalera.|Ich höre Schritte auf der Treppe.
el ruido|das Geräusch, der Lärm|n|21,22|Los trenes hacen mucho ruido.|Die Züge machen viel Lärm.
aburrirse|sich langweilen|v|21|Me aburro un poco.|Ich langweile mich ein bisschen.
la granja|der Bauernhof|n||En la granja hay vacas y gallinas.|Auf dem Bauernhof gibt es Kühe und Hühner.
la granjera|die Bäuerin|n||La granjera se levanta muy temprano.|Die Bäuerin steht sehr früh auf.
la vaca|die Kuh|n||La vaca nos da leche.|Die Kuh gibt uns Milch.
la oveja|das Schaf|n|2|Las ovejas comen hierba.|Die Schafe fressen Gras.
el cordero|das Lamm (im Buch: das Schaf)|n|2,7,25|El principito quería un dibujo de un cordero.|Der kleine Prinz wollte eine Zeichnung von einem Schaf.
el carnero|der Widder|n|2|Esto no es un cordero, es un carnero: tiene cuernos.|Das ist kein Schaf, das ist ein Widder: er hat Hörner.
el cuerno|das Horn|n|2|El carnero tiene dos cuernos.|Der Widder hat zwei Hörner.
el bozal|der Maulkorb|n|7,25,27|El perro lleva bozal en el autobús.|Der Hund trägt im Bus einen Maulkorb.
la correa|die Leine, der Riemen|n|25,27|Pon la correa al perro.|Leg dem Hund die Leine an.
la cuerda|das Seil|n|3,25|Ato el cordero con una cuerda.|Ich binde das Schaf mit einem Seil an.
la estaca|der Pflock|n|3|La cuerda está atada a una estaca.|Das Seil ist an einen Pflock gebunden.
atar|anbinden, festbinden|v|3|Si no lo atas, se va a perder.|Wenn du es nicht anbindest, geht es verloren.
perderse|sich verirren, verloren gehen|v|3|Me perdí en el campo.|Ich habe mich auf dem Land verirrt.
la valla|der Zaun|n|7|La vaca está detrás de la valla.|Die Kuh steht hinter dem Zaun.
el granero|die Scheune|n||El trigo se guarda en el granero.|Der Weizen wird in der Scheune gelagert.
el tractor|der Traktor|n||El granjero conduce el tractor.|Der Bauer fährt den Traktor.
el molino|die Mühle|n||El molino convierte el trigo en harina.|Die Mühle macht aus Weizen Mehl.
el viento|der Wind|n|18|El viento mueve las hojas.|Der Wind bewegt die Blätter.
la colina|der Hügel|n||Subimos a la colina para ver el pueblo.|Wir steigen auf den Hügel, um das Dorf zu sehen.
el camino|der Weg|n||Este camino lleva al río.|Dieser Weg führt zum Fluss.
el río|der Fluss|n|15|El río es largo y tranquilo.|Der Fluss ist lang und ruhig.
el puente|die Brücke|n||Cruzamos el río por el puente.|Wir überqueren den Fluss über die Brücke.
el pez|der Fisch (lebend)|n:pl=los peces||Hay muchos peces en el río.|Im Fluss gibt es viele Fische.
la viña|der Weinberg|n|21|En otoño trabajamos en la viña.|Im Herbst arbeiten wir im Weinberg.
el jueves|der Donnerstag|n:pl=los jueves|21|El jueves voy al médico.|Am Donnerstag gehe ich zum Arzt.
bailar|tanzen|v|21|¿Bailamos?|Tanzen wir?
el baile|der Tanz|n|21|Hay baile en la plaza esta noche.|Heute Abend wird auf dem Platz getanzt.
el manzano|der Apfelbaum|n|21|El zorro duerme debajo del manzano.|Der Fuchs schläft unter dem Apfelbaum.
la estación|der Bahnhof; die Jahreszeit|n|22|El tren sale de la estación a las seis.|Der Zug fährt um sechs vom Bahnhof ab.
el tren|der Zug|n|22|El tren pasa como un trueno.|Der Zug donnert vorbei.
el guardagujas|der Weichensteller|n:pl=los guardagujas|22|El guardagujas manda los trenes a la derecha o a la izquierda.|Der Weichensteller schickt die Züge nach rechts oder links.
la vía|das Gleis|n|22|No camines por la vía.|Lauf nicht auf den Gleisen.
el andén|der Bahnsteig|n||Te espero en el andén dos.|Ich warte auf Bahnsteig zwei auf dich.
el viajero|der Reisende|n|22|Los viajeros esperan en el andén.|Die Reisenden warten auf dem Bahnsteig.
la maleta|der Koffer|n||Mi maleta pesa mucho.|Mein Koffer ist sehr schwer.
la taquilla|der (Fahrkarten-)Schalter|n||Compro el billete en la taquilla.|Ich kaufe die Fahrkarte am Schalter.
la cabina|die Kabine, das Häuschen|n|22|El guardagujas trabaja en una cabina.|Der Weichensteller arbeitet in einem Häuschen.
rápido|schnell|a|22|El tren rápido no para aquí.|Der Schnellzug hält hier nicht.
el trueno|der Donner|n|22|Después del rayo viene el trueno.|Nach dem Blitz kommt der Donner.
la muñeca de trapo|die Stoffpuppe|n:pl=las muñecas de trapo|22|La niña duerme con su muñeca de trapo.|Das Mädchen schläft mit ihrer Stoffpuppe.
la nariz|die Nase|n:pl=las narices|22|Me pica la nariz.|Meine Nase juckt.
aplastar|plattdrücken, zerquetschen|v|22|No aplastes las flores.|Zerdrück die Blumen nicht.
el cristal|das Glas, die Scheibe|n|8,22|El cristal de la ventanilla está frío.|Die Scheibe des Fensters ist kalt.
contento|zufrieden, froh|a|22|Estoy muy contento de verte.|Ich bin sehr froh, dich zu sehen.
oír|hören|v|22|¿Oyes el tren?|Hörst du den Zug?
el observatorio|die Sternwarte|n||El observatorio está en la colina.|Die Sternwarte steht auf dem Hügel.
la astrónoma|die Astronomin|n|4|La astrónoma mira las estrellas cada noche.|Die Astronomin schaut jede Nacht die Sterne an.
la estrella|der Stern|n|13,26|Esta noche hay muchas estrellas.|Heute Nacht gibt es viele Sterne.
el cielo|der Himmel|n|26|El cielo está lleno de estrellas.|Der Himmel ist voller Sterne.
la noche|die Nacht|n|24|Por la noche miro las estrellas.|Nachts schaue ich die Sterne an.
la luna|der Mond|n|17|La luna brilla sobre el desierto.|Der Mond scheint über der Wüste.
ver|sehen|v|21|Desde aquí veo todo el valle.|Von hier aus sehe ich das ganze Tal.
despegar|abheben, starten|v||El avión despega a las diez.|Das Flugzeug hebt um zehn ab.
# --- Desierto ---
el desierto|die Wüste|n|2,24|De día el desierto quema, de noche hace frío.|Tagsüber brennt die Wüste, nachts ist es kalt.
la arena|der Sand|n:-|2,17|La arena brilla bajo la luna.|Der Sand glänzt unter dem Mond.
la duna|die Düne|n|24|Las dunas cambian de forma con el viento.|Die Dünen ändern ihre Form mit dem Wind.
la roca|der Fels|n||Detrás de la roca hay sombra.|Hinter dem Felsen ist Schatten.
el cactus|der Kaktus|n:pl=los cactus||El cactus tiene muchas espinas.|Der Kaktus hat viele Stacheln.
el avión|das Flugzeug|n|1,3|Mi avión tuvo una avería en el Sahara.|Mein Flugzeug hatte eine Panne in der Sahara.
el aviador|der Flieger|n|2|El aviador intenta reparar su avión.|Der Flieger versucht, sein Flugzeug zu reparieren.
el piloto|der Pilot|n|1|El piloto aterriza el avión.|Der Pilot landet das Flugzeug.
la avería|die Panne|n|2,24|El coche tiene una avería.|Das Auto hat eine Panne.
el motor|der Motor|n|2,7|El motor hace un ruido raro.|Der Motor macht ein komisches Geräusch.
reparar|reparieren|v|2,7|Intento reparar el motor yo solo.|Ich versuche, den Motor allein zu reparieren.
la herramienta|das Werkzeug|n|2|Tengo las herramientas en una caja.|Ich habe das Werkzeug in einer Kiste.
el martillo|der Hammer|n|7|Necesito un martillo y unos clavos.|Ich brauche einen Hammer und ein paar Nägel.
el perno|der Bolzen|n|7|Este perno está demasiado apretado.|Dieser Bolzen sitzt zu fest.
el tornillo|die Schraube|n|7|Falta un tornillo.|Es fehlt eine Schraube.
el ala|der Flügel|n:pl=las alas:fem||El ala del avión está rota.|Der Flügel des Flugzeugs ist kaputt.
la hélice|der Propeller|n||La hélice no gira.|Der Propeller dreht sich nicht.
caer|fallen|v|3|Las hojas caen en otoño.|Die Blätter fallen im Herbst.
el náufrago|der Schiffbrüchige|n|2|El náufrago vive solo en una isla.|Der Schiffbrüchige lebt allein auf einer Insel.
el océano|der Ozean|n|2,15|El océano Pacífico es enorme.|Der Pazifische Ozean ist riesig.
solo|allein|a|2,17|Estoy solo en el desierto.|Ich bin allein in der Wüste.
la soledad|die Einsamkeit|n:-|17|A veces me gusta la soledad.|Manchmal mag ich die Einsamkeit.
el pozo|der (Zieh-)Brunnen|n|24,25|Encontramos el pozo al amanecer.|Wir fanden den Brunnen bei Sonnenaufgang.
la polea|die (Seil-)Rolle|n|25|La polea chirría un poco.|Die Rolle quietscht ein bisschen.
el cubo|der Eimer|n|25|Subo el cubo lleno de agua.|Ich ziehe den vollen Eimer Wasser hoch.
sacar|herausholen, ziehen|v|25|Saco agua del pozo.|Ich hole Wasser aus dem Brunnen.
la canción|das Lied|n|25|Mi abuela me cantaba una canción.|Meine Oma sang mir ein Lied vor.
el tesoro|der Schatz|n|24|Los piratas esconden un tesoro.|Die Piraten verstecken einen Schatz.
esconder|verstecken, verbergen|v|24|¿Dónde escondes las llaves?|Wo versteckst du die Schlüssel?
brillar|glänzen, leuchten|v|24|El sol brilla sobre el mar.|Die Sonne scheint über dem Meer.
la serpiente|die Schlange|n|17,26|La serpiente es amarilla y muy delgada.|Die Schlange ist gelb und sehr dünn.
el veneno|das Gift|n|26|Esta serpiente tiene veneno.|Diese Schlange hat Gift.
morder|beißen|v|26|El perro no muerde.|Der Hund beißt nicht.
el tobillo|der Knöchel|n|17,26|Me he torcido el tobillo.|Ich habe mir den Knöchel verstaucht.
el anillo|der Ring|n|17|Lleva un anillo de oro.|Sie trägt einen goldenen Ring.
el enigma|das Rätsel|n|17|Hablas siempre con enigmas.|Du sprichst immer in Rätseln.
el muro|die Mauer|n|26|La serpiente estaba sentada en el muro.|Die Schlange saß auf der Mauer.
la piedra|der Stein|n|26|El muro es de piedra.|Die Mauer ist aus Stein.
la montaña|der Berg|n|15,19|Desde una montaña alta se ve todo el planeta.|Von einem hohen Berg sieht man den ganzen Planeten.
el eco|das Echo|n|19|«Hola», dice el eco.|„Hallo", sagt das Echo.
repetir|wiederholen|v|19|¿Puedes repetirlo, por favor?|Kannst du das bitte wiederholen?
la raíz|die Wurzel|n:pl=las raíces|5,18|Este árbol tiene raíces muy largas.|Dieser Baum hat sehr lange Wurzeln.
la caravana|die Karawane|n|18|Una vez vi pasar una caravana.|Einmal sah ich eine Karawane vorbeiziehen.
el camello|das Kamel|n||El camello puede vivir días sin beber.|Das Kamel kann tagelang ohne Trinken leben.
la bandada de pájaros|der Vogelschwarm|n:pl=las bandadas de pájaros|9|Una bandada de pájaros cruza el cielo.|Ein Vogelschwarm zieht über den Himmel.
morir|sterben|v|26|Las flores no mueren del todo si alguien las recuerda.|Blumen sterben nicht ganz, wenn sich jemand an sie erinnert.
volver|zurückkehren|v|26,27|Quiero volver a mi planeta.|Ich will auf meinen Planeten zurückkehren.
el cascabel|das Glöckchen|n|26,27|El gato lleva un cascabel en el cuello.|Die Katze trägt ein Glöckchen am Hals.
reír|lachen|v|26|Los niños ríen en el parque.|Die Kinder lachen im Park.
la risa|das Lachen|n|26,27|Me encanta tu risa.|Ich liebe dein Lachen.
llorar|weinen|v|8,20,26|No llores, mañana será otro día.|Weine nicht, morgen ist ein neuer Tag.
la lágrima|die Träne|n|7|Tenía lágrimas en los ojos.|Er hatte Tränen in den Augen.
el regalo|das Geschenk|n|25,26|Te voy a hacer un regalo.|Ich werde dir ein Geschenk machen.
el cuerpo|der Körper|n|26|Me duele todo el cuerpo.|Mir tut der ganze Körper weh.
pesado|schwer|a|26|Esta maleta es muy pesada.|Dieser Koffer ist sehr schwer.
la corteza|die Rinde|n|26|La corteza del árbol es dura.|Die Rinde des Baumes ist hart.
el amanecer|die Morgendämmerung, der Sonnenaufgang|n|2,24|Me desperté al amanecer.|Ich bin bei Tagesanbruch aufgewacht.
la puesta de sol|der Sonnenuntergang|n:pl=las puestas de sol|6|En un planeta pequeño puedes ver muchas puestas de sol en un día.|Auf einem kleinen Planeten kannst du an einem Tag viele Sonnenuntergänge sehen.
cansado|müde|a|24|Estoy cansado de caminar.|Ich bin müde vom Gehen.
morir de sed|verdursten|f|24|
la gota|der Tropfen|n|24|Una gota de lluvia cae en mi nariz.|Ein Regentropfen fällt auf meine Nase.
el principito|der kleine Prinz|n:-||El principito tenía el pelo dorado.|Der kleine Prinz hatte goldenes Haar.
el misterio|das Geheimnis, Rätsel|n|2,27|Hay un misterio en esta historia.|In dieser Geschichte steckt ein Geheimnis.
la Tierra|die Erde (Planet)|n:-|16|La Tierra no es un planeta cualquiera.|Die Erde ist kein beliebiger Planet.
el niño|das Kind, der Junge|n|1|El niño juega con su perro.|Der Junge spielt mit seinem Hund.
# --- B 612 ---
el volcán|der Vulkan|n:pl=los volcanes|9,19|En su planeta hay tres volcanes pequeños.|Auf seinem Planeten gibt es drei kleine Vulkane.
deshollinar|(den Schornstein) fegen|v|9|Deshollina sus volcanes cada mañana.|Er fegt jeden Morgen seine Vulkane.
activo|aktiv|a|9|Dos volcanes están activos.|Zwei Vulkane sind aktiv.
apagado|erloschen, ausgeschaltet|a|9|Uno de los volcanes está apagado.|Einer der Vulkane ist erloschen.
la erupción|der Ausbruch|n|9|Si los deshollinas bien, no hay erupciones.|Wenn man sie gut fegt, gibt es keine Ausbrüche.
el baobab|der Affenbrotbaum|n|5|El baobab es un árbol enorme de África.|Der Affenbrotbaum ist ein riesiger Baum aus Afrika.
arrancar|ausreißen; starten (Motor)|v|5|Arranco los brotes de baobab cada día.|Ich reiße jeden Tag die Affenbrotbaum-Triebe aus.
el brote|der Trieb, Spross|n|5|Un brote pequeño parece inofensivo.|Ein kleiner Trieb sieht harmlos aus.
la catástrofe|die Katastrophe|n|5|¡Olvidé las llaves! ¡Qué catástrofe!|Ich habe die Schlüssel vergessen! Was für eine Katastrophe!
la disciplina|die Disziplin|n:-|5|Es una cuestión de disciplina.|Es ist eine Frage der Disziplin.
el perezoso|der Faulpelz|n|5|El perezoso no arrancó los baobabs.|Der Faulpelz riss die Affenbrotbäume nicht aus.
triste|traurig|a|6|Hoy estoy un poco triste.|Heute bin ich ein bisschen traurig.
la tristeza|die Traurigkeit|n:-|6,27|Se me pasa la tristeza.|Die Traurigkeit vergeht mir.
la melancolía|die Wehmut, Melancholie|n:-|3|Las tardes de otoño me dan melancolía.|Herbstnachmittage machen mich wehmütig.
mover|bewegen, verschieben|v|6|Muevo la silla unos pasos.|Ich rücke den Stuhl ein paar Schritte.
el tigre|der Tiger|n|8|El tigre es un animal peligroso.|Der Tiger ist ein gefährliches Tier.
la garra|die Kralle|n|8|El gato tiene garras.|Die Katze hat Krallen.
mentir|lügen|v|8|La flor mintió un poco.|Die Blume log ein bisschen.
la mentira|die Lüge|n|15|Eso es una mentira.|Das ist eine Lüge.
la ternura|die Zärtlichkeit|n:-|8|Mira a su perro con ternura.|Sie schaut ihren Hund zärtlich an.
el remordimiento|die Reue, Gewissensbisse|n|8|Siento remordimiento por lo que dije.|Ich bereue, was ich gesagt habe.
perdonar|verzeihen|v|9|¿Me perdonas? Lo siento mucho.|Verzeihst du mir? Es tut mir sehr leid.
despedirse|sich verabschieden|v|9,21|Me despido de mi flor.|Ich verabschiede mich von meiner Blume.
el adiós|der Abschied, das Lebewohl|n:pl=los adioses|9,21|Le dijo adiós a la flor.|Er sagte der Blume Lebewohl.
feliz|glücklich|a|9|Quiero que seas feliz.|Ich will, dass du glücklich bist.
ingenuo|naiv|a|8|No seas tan ingenuo.|Sei nicht so naiv.
débil|schwach|a|7,17|Después de la gripe me siento débil.|Nach der Grippe fühle ich mich schwach.
el principito-planeta|-|f:skip||
# --- Rey ---
el rey|der König|n:pl=los reyes|10|El rey vive solo en su planeta.|Der König lebt allein auf seinem Planeten.
el trono|der Thron|n|10|El rey está sentado en su trono.|Der König sitzt auf seinem Thron.
el manto|der (Königs-)Mantel|n|10|El manto del rey es muy largo.|Der Mantel des Königs ist sehr lang.
el armiño|der Hermelin|n|10|El manto del rey es de armiño.|Der Mantel des Königs ist aus Hermelin.
la corona|die Krone|n|10|El rey lleva una corona de oro.|Der König trägt eine goldene Krone.
el súbdito|der Untertan|n|10|Para un rey, todos los hombres son súbditos.|Für einen König sind alle Menschen Untertanen.
ordenar|befehlen; ordnen|v|10|El médico me ordena descansar.|Der Arzt verordnet mir Ruhe.
obedecer|gehorchen|v|10|El perro obedece a su dueña.|Der Hund gehorcht seiner Besitzerin.
la orden|der Befehl|n:pl=las órdenes|10|El rey da órdenes razonables.|Der König gibt vernünftige Befehle.
la autoridad|die Autorität|n|10|La profesora tiene mucha autoridad en clase.|Die Lehrerin hat viel Autorität in der Klasse.
razonable|vernünftig|a|10|Es una orden razonable.|Das ist ein vernünftiger Befehl.
bostezar|gähnen|v|10|Bostezo porque tengo sueño.|Ich gähne, weil ich müde bin.
juzgar|urteilen, richten|v|10|No me juzgues sin conocerme.|Urteile nicht über mich, ohne mich zu kennen.
la rata|die Ratte|n|10|Hay una rata en el sótano.|Im Keller ist eine Ratte.
el ministro|der Minister|n|10|El ministro habla en la tele.|Der Minister spricht im Fernsehen.
el embajador|der Botschafter|n|10|El embajador vive en Madrid.|Der Botschafter wohnt in Madrid.
reinar|herrschen, regieren|v|10|Aquí reina el silencio.|Hier herrscht Stille.
el universo|das Universum|n|10|El universo es enorme.|Das Universum ist riesig.
# --- Vanidoso ---
el vanidoso|der Eitle|n|11|El vanidoso solo escucha los elogios.|Der Eitle hört nur Lob.
vanidoso|eitel|a|11|Mi primo es un poco vanidoso.|Mein Cousin ist ein bisschen eitel.
admirar|bewundern|v|11|Te admiro mucho.|Ich bewundere dich sehr.
el admirador|der Bewunderer|n|11|La cantante tiene muchos admiradores.|Die Sängerin hat viele Bewunderer.
aplaudir|(Beifall) klatschen|v|11|El público aplaude al final.|Das Publikum klatscht am Ende.
guapo|schön, gutaussehend|a|11|Eres el más guapo del planeta.|Du bist der Schönste auf dem Planeten.
inteligente|klug, intelligent|a|11|Es una niña muy inteligente.|Sie ist ein sehr kluges Mädchen.
rico|reich; lecker|a|11,13|¡Qué rico está este pastel!|Wie lecker dieser Kuchen ist!
# --- Bebedor ---
el bebedor|der Trinker|n|12|El bebedor estaba sentado delante de muchas botellas.|Der Trinker saß vor vielen Flaschen.
la botella|die Flasche|n|12|Una botella de agua, por favor.|Eine Flasche Wasser, bitte.
vacío|leer|a|12|La botella está vacía.|Die Flasche ist leer.
lleno|voll|a|12|El cubo está lleno de agua.|Der Eimer ist voll Wasser.
la vergüenza|die Scham|n:-|12|Me da vergüenza hablar en público.|Ich schäme mich, vor Leuten zu sprechen.
avergonzarse|sich schämen|v|12|No te avergüences de tus errores.|Schäm dich nicht für deine Fehler.
olvidar|vergessen|v|12|No olvides lo que te he dicho.|Vergiss nicht, was ich dir gesagt habe.
# --- Hombre de negocios ---
el hombre de negocios|der Geschäftsmann|n:pl=los hombres de negocios|13|El hombre de negocios está muy ocupado.|Der Geschäftsmann ist sehr beschäftigt.
ocupado|beschäftigt|a|13|Lo siento, ahora estoy ocupado.|Tut mir leid, ich bin gerade beschäftigt.
serio|ernst; seriös|a|7,13|Soy un hombre serio.|Ich bin ein ernsthafter Mann.
sumar|addieren, zusammenzählen|v|13|Tres y dos suman cinco.|Drei und zwei macht fünf.
el cigarrillo|die Zigarette|n|13|Aquí está prohibido fumar cigarrillos.|Hier ist Zigarettenrauchen verboten.
el cajón|die Schublade|n|13|Guardo los papeles en el cajón.|Ich bewahre die Papiere in der Schublade auf.
poseer|besitzen|v|13|Posee tres casas y un barco.|Er besitzt drei Häuser und ein Boot.
el millón|die Million|n:pl=los millones|13|Hay quinientos millones de estrellas.|Es gibt fünfhundert Millionen Sterne.
útil|nützlich|a|13|Este mapa es muy útil.|Diese Karte ist sehr nützlich.
inútil|nutzlos|a|13|Es inútil discutir con él.|Es ist sinnlos, mit ihm zu streiten.
la mosca|die Fliege|n|13|Hay una mosca en mi sopa.|In meiner Suppe ist eine Fliege.
la cosa|die Sache, das Ding|n|7|Tengo muchas cosas que hacer.|Ich habe viel zu tun.
importar|wichtig sein|v|7|No me importa el dinero.|Geld ist mir nicht wichtig.
# --- Farolero ---
el farolero|der Laternenanzünder|n|14|El farolero es fiel a la consigna.|Der Laternenanzünder ist dem Befehl treu.
la consigna|die Anweisung, Losung|n|14|La consigna es clara: nadie entra.|Die Anweisung ist klar: niemand kommt rein.
fiel|treu|a|14|Mi perro es muy fiel.|Mein Hund ist sehr treu.
la frente|die Stirn|n|14,24|Tengo fiebre: tócame la frente.|Ich habe Fieber: fühl meine Stirn.
el pañuelo|das Taschentuch|n|13,14|¿Tienes un pañuelo?|Hast du ein Taschentuch?
el día|der Tag|n|14|Aquí un día dura un minuto.|Hier dauert ein Tag eine Minute.
buenos días|guten Morgen, guten Tag|f|14|
buenas noches|guten Abend, gute Nacht|f|14|
el oficio|der Beruf, das Handwerk|n|14|El oficio de panadero es duro.|Der Beruf des Bäckers ist hart.
# --- Geógrafo ---
el geógrafo|der Geograph|n|15|El geógrafo sabe dónde están los mares y los ríos.|Der Geograph weiß, wo die Meere und Flüsse sind.
el explorador|der Forscher, Entdecker|n|15|El explorador cuenta lo que ha visto.|Der Entdecker erzählt, was er gesehen hat.
explorar|erkunden, erforschen|v|15|Quiero explorar el desierto.|Ich will die Wüste erkunden.
apuntar|notieren, aufschreiben|v|15|Apunto tu número de teléfono.|Ich notiere deine Telefonnummer.
la prueba|der Beweis; die Prüfung|n|15|¿Tienes pruebas?|Hast du Beweise?
efímero|vergänglich|a|15|La belleza es efímera.|Schönheit ist vergänglich.
desaparecer|verschwinden|v|15|El sol desaparece detrás de la montaña.|Die Sonne verschwindet hinter dem Berg.
eterno|ewig|a|15|Las montañas son casi eternas.|Die Berge sind fast ewig.
la ciudad|die Stadt|n|15|Madrid es una ciudad grande.|Madrid ist eine große Stadt.
aconsejar|raten, empfehlen|v|15|Te aconsejo visitar la Tierra.|Ich rate dir, die Erde zu besuchen.
# --- Erweiterung: Schule ---
el colegio|die Schule|n||Mi hermano va al colegio en bicicleta.|Mein Bruder fährt mit dem Fahrrad zur Schule.
la clase|die Klasse; der Unterricht|n||La clase empieza a las nueve.|Der Unterricht beginnt um neun.
la maestra|die Lehrerin|n||La maestra explica muy bien.|Die Lehrerin erklärt sehr gut.
la pizarra|die Tafel|n||La maestra escribe en la pizarra.|Die Lehrerin schreibt an die Tafel.
la tiza|die Kreide|n||Se me ha roto la tiza.|Mir ist die Kreide abgebrochen.
el pupitre|das Schulpult|n||Mi nombre está escrito en el pupitre.|Mein Name steht auf dem Schulpult.
el alumno|der Schüler|n||Hay veinte alumnos en la clase.|In der Klasse sind zwanzig Schüler.
el recreo|die (Schul-)Pause|n||En el recreo jugamos al fútbol.|In der Pause spielen wir Fußball.
# --- Erweiterung: Bar de tapas ---
el bar|die Bar, Kneipe|n||Quedamos en el bar de la esquina.|Wir treffen uns in der Bar an der Ecke.
la tapa|die Tapa (Häppchen)|n||Con cada bebida te ponen una tapa.|Zu jedem Getränk gibt es eine Tapa.
la tortilla|die Tortilla (Kartoffelomelett)|n||La tortilla de mi abuela es la mejor.|Omas Tortilla ist die beste.
el gazpacho|der Gazpacho (kalte Tomatensuppe)|n||En verano tomamos gazpacho bien frío.|Im Sommer essen wir eiskalten Gazpacho.
la aceituna|die Olive|n||¿Quieres unas aceitunas?|Möchtest du ein paar Oliven?
el jamón|der Schinken|n:pl=los jamones||El jamón está cortado muy fino.|Der Schinken ist sehr dünn geschnitten.
la croqueta|die Krokette|n||Estas croquetas son caseras.|Diese Kroketten sind hausgemacht.
la servilleta|die Serviette|n||¿Me das una servilleta?|Gibst du mir eine Serviette?
compartir|teilen|v||Vamos a compartir las tapas.|Wir teilen uns die Tapas.
¡Que aproveche!|Guten Appetit!|f||
# --- Erweiterung: Feria ---
la feria|das Volksfest, die Feria|n||En abril hay feria en Sevilla.|Im April ist in Sevilla Feria.
la portada|das Eingangstor (der Feria)|n||La portada se ilumina a medianoche.|Das Eingangstor leuchtet um Mitternacht auf.
la caseta|das Festzelt (Caseta)|n||Cenamos en la caseta de unos amigos.|Wir essen im Festzelt von Freunden zu Abend.
el farolillo|der Lampion|n||Miles de farolillos iluminan la calle.|Tausende Lampions beleuchten die Straße.
la noria|das Riesenrad|n||Desde la noria se ve todo el pueblo.|Vom Riesenrad aus sieht man das ganze Dorf.
la guitarra|die Gitarre|n||Mi tío toca la guitarra.|Mein Onkel spielt Gitarre.
el flamenco|der Flamenco|n||El flamenco es música y baile.|Flamenco ist Musik und Tanz.
la bailaora|die Flamencotänzerin|n||La bailaora baila con mucha fuerza.|Die Flamencotänzerin tanzt mit viel Kraft.
el churro|der Churro (Spritzgebäck)|n||Desayunamos churros con chocolate.|Wir frühstücken Churros mit Schokolade.
el chocolate|die (heiße) Schokolade|n||El chocolate está muy caliente.|Die Schokolade ist sehr heiß.
# --- Erweiterung: Playa ---
la playa|der Strand|n||Vamos a la playa el domingo.|Am Sonntag gehen wir an den Strand.
el mar|das Meer|n||El mar está tranquilo hoy.|Das Meer ist heute ruhig.
la ola|die Welle|n||Las olas son muy grandes.|Die Wellen sind sehr groß.
nadar|schwimmen|v||Me encanta nadar en el mar.|Ich liebe es, im Meer zu schwimmen.
la concha|die Muschel|n||He encontrado una concha blanca.|Ich habe eine weiße Muschel gefunden.
el castillo de arena|die Sandburg|n:pl=los castillos de arena||Los niños hacen un castillo de arena.|Die Kinder bauen eine Sandburg.
el sol|die Sonne|n||Hace mucho sol: ponte crema.|Die Sonne scheint stark: creme dich ein.
la gaviota|die Möwe|n||Una gaviota me roba el bocadillo.|Eine Möwe klaut mir mein Brötchen.
el bañador|die Badehose, der Badeanzug|n||Me pongo el bañador y voy al agua.|Ich ziehe die Badehose an und gehe ins Wasser.
el socorrista|der Rettungsschwimmer|n||El socorrista vigila la playa.|Der Rettungsschwimmer bewacht den Strand.
la bandera|die Flagge|n||Con bandera roja no se puede nadar.|Bei roter Flagge darf man nicht schwimmen.
la palmera|die Palme|n||El paseo está lleno de palmeras.|Die Promenade ist voller Palmen.
el chiringuito|die Strandbar|n||Comemos sardinas en el chiringuito.|Wir essen Sardinen in der Strandbar.
el balcón|der Balkon; der Aussichtsbalkon|n||Desde el balcón se ve el mar.|Vom Balkon aus sieht man das Meer.
# --- Erweiterung: Puerto ---
el puerto|der Hafen|n||Los barcos vuelven al puerto por la tarde.|Die Schiffe kehren am Nachmittag in den Hafen zurück.
el barco|das Schiff|n||El barco sale a las seis.|Das Schiff legt um sechs ab.
la barca|das (kleine) Boot|n||Mi abuelo tenía una barca azul.|Mein Opa hatte ein blaues Boot.
el pescador|der Fischer|n||El pescador sale al mar de noche.|Der Fischer fährt nachts aufs Meer.
la red|das Netz|n:pl=las redes||El pescador repara la red.|Der Fischer flickt das Netz.
pescar|angeln, fischen|v||Hoy no he pescado nada.|Heute habe ich nichts gefangen.
el ancla|der Anker|n:pl=las anclas:fem||El barco echa el ancla.|Das Schiff wirft den Anker.
la balsa|das Floß|n|2|Un náufrago construyó una balsa.|Ein Schiffbrüchiger baute ein Floß.
la isla|die Insel|n||A lo lejos se ve una isla.|In der Ferne sieht man eine Insel.
# --- Erweiterung: Faro ---
el faro|der Leuchtturm|n||El faro guía a los barcos de noche.|Der Leuchtturm leitet nachts die Schiffe.
el farero|der Leuchtturmwärter|n||El farero vive junto al mar.|Der Leuchtturmwärter wohnt am Meer.
la escalera|die Treppe; die Leiter|n||La escalera del faro tiene cien escalones.|Die Treppe des Leuchtturms hat hundert Stufen.
la tormenta|der Sturm, das Gewitter|n||Esta noche viene una tormenta.|Heute Nacht kommt ein Sturm.
la niebla|der Nebel|n||Con niebla no se ve nada.|Bei Nebel sieht man nichts.
el horizonte|der Horizont|n||El sol desaparece en el horizonte.|Die Sonne verschwindet am Horizont.
el rayo|der Blitz; der (Licht-)Strahl|n||Un rayo de luz entra por la ventana.|Ein Lichtstrahl fällt durchs Fenster.
iluminar|beleuchten|v||La luz del faro ilumina el mar.|Das Licht des Leuchtturms beleuchtet das Meer.
la brújula|der Kompass|n||Con la brújula siempre encuentras el norte.|Mit dem Kompass findest du immer Norden.
# --- Erweiterung: Tren ---
el vagón|der Waggon|n:pl=los vagones||Nuestro asiento está en el vagón tres.|Unser Platz ist in Wagen drei.
el revisor|der Schaffner|n||El revisor pide los billetes.|Der Schaffner kontrolliert die Fahrkarten.
el pasillo|der Gang, Flur|n||No dejes la maleta en el pasillo.|Lass den Koffer nicht im Gang stehen.
el equipaje|das Gepäck|n:-||Pon el equipaje arriba.|Leg das Gepäck nach oben.
el retraso|die Verspätung|n||El tren tiene diez minutos de retraso.|Der Zug hat zehn Minuten Verspätung.
el túnel|der Tunnel|n:pl=los túneles||Todo se pone oscuro en el túnel.|Im Tunnel wird alles dunkel.
el paisaje|die Landschaft|n|27|Para mí es el paisaje más bonito del mundo.|Für mich ist es die schönste Landschaft der Welt.
el destino|das (Reise-)Ziel; das Schicksal|n||¿Cuál es tu destino?|Wohin fährst du?
# --- Erweiterung: Sierra Nevada ---
la sierra|das Gebirge|n||En invierno subimos a la sierra.|Im Winter fahren wir ins Gebirge.
la guía|die (Berg-)Führerin; der Reiseführer|n||La guía conoce todos los senderos.|Die Bergführerin kennt alle Wanderwege.
el sendero|der Wanderweg|n||Seguimos el sendero hasta la cascada.|Wir folgen dem Wanderweg bis zum Wasserfall.
el pino|die Kiefer|n||El bosque huele a pino.|Der Wald riecht nach Kiefer.
la cascada|der Wasserfall|n||La cascada hace mucho ruido.|Der Wasserfall ist sehr laut.
la cabra|die Ziege|n||Una cabra salta de roca en roca.|Eine Ziege springt von Fels zu Fels.
la cabaña|die Hütte|n||Dormimos en una cabaña de madera.|Wir schlafen in einer Holzhütte.
la nieve|der Schnee|n:-||Arriba todavía hay nieve.|Oben liegt noch Schnee.
el mirador|der Aussichtspunkt|n||Desde el mirador se ve todo el valle.|Vom Aussichtspunkt sieht man das ganze Tal.
escalar|klettern|v||Me gusta escalar con cuerda.|Ich klettere gern mit Seil.
el pico|die (Berg-)Spitze, der Gipfel|n||El pico más alto se llama Mulhacén.|Der höchste Gipfel heißt Mulhacén.
la cima|der Gipfel|n||Llegamos a la cima a mediodía.|Mittags erreichen wir den Gipfel.
el montañero|der Bergsteiger|n||El montañero lleva una mochila enorme.|Der Bergsteiger trägt einen riesigen Rucksack.
gritar|schreien, rufen|v||No hace falta gritar, te oigo.|Du musst nicht schreien, ich höre dich.
el valle|das Tal|n||El pueblo está en el valle.|Das Dorf liegt im Tal.
puntiagudo|spitz|a|19|Las rocas son puntiagudas como agujas.|Die Felsen sind spitz wie Nadeln.
la imaginación|die Fantasie, Vorstellungskraft|n:-|19|Los niños tienen mucha imaginación.|Kinder haben viel Fantasie.
el águila|der Adler|n:pl=las águilas:fem||Un águila vuela sobre la montaña.|Ein Adler fliegt über dem Berg.
# --- Kernverben (in Dialogen) ---
ser|sein (Wesen, Identität)|v||Soy el panadero del pueblo.|Ich bin der Bäcker des Dorfes.
estar|sein (Zustand, Ort)|v||El pan está caliente.|Das Brot ist warm.
tener|haben|v||Tengo agua para ocho días.|Ich habe Wasser für acht Tage.
hacer|machen, tun|v||¿Qué haces aquí?|Was machst du hier?
ir|gehen, fahren|v||Mañana voy al campo.|Morgen fahre ich aufs Land.
venir|kommen|v||¿Vienes conmigo?|Kommst du mit?
poder|können|v||No puedo jugar contigo todavía.|Ich kann noch nicht mit dir spielen.
querer|wollen; lieben|v||¿Qué quieres?|Was möchtest du?
saber|wissen; können (gelernt)|v||¿Sabes dónde está el pozo?|Weißt du, wo der Brunnen ist?
decir|sagen|v||¿Qué dices?|Was sagst du?
poner|stellen, legen, setzen|v||Pon la rosa bajo la campana.|Stell die Rose unter die Glocke.
dar|geben|v||Te doy mi perfume.|Ich gebe dir meinen Duft.
traer|(her)bringen|v||¿Me traes un vaso de agua?|Bringst du mir ein Glas Wasser?
parecer|scheinen, aussehen wie|v||Pareces cansado.|Du siehst müde aus.
caminar|(zu Fuß) gehen|v||Camino por la plaza.|Ich gehe über den Platz.
correr|rennen|v||Corro para no perder el autobús.|Ich renne, um den Bus nicht zu verpassen.
saltar|springen|v||El zorro salta por encima de la valla.|Der Fuchs springt über den Zaun.
# --- Orts-Präpositionen & Uhrzeit (erscheinen im Spiel-HUD) ---
cerca de|in der Nähe von|d||Vivo cerca de la plaza.|Ich wohne in der Nähe des Platzes.
al lado de|neben|d||El banco está al lado de la fuente.|Die Bank steht neben dem Brunnen.
delante de|vor (räumlich)|d||Te espero delante de la panadería.|Ich warte vor der Bäckerei auf dich.
detrás de|hinter|d||El gato está detrás del sofá.|Die Katze ist hinter dem Sofa.
debajo de|unter|d||El zorro está debajo del manzano.|Der Fuchs ist unter dem Apfelbaum.
dentro de|in, innerhalb von|d||El cordero está dentro de la caja.|Das Schaf ist in der Kiste.
lejos de|weit weg von|d|3|El desierto está lejos del pueblo.|Die Wüste ist weit weg vom Dorf.
en punto|Punkt (Uhrzeit)|f||Son las tres en punto.|Es ist Punkt drei.
y cuarto|Viertel nach|f||Son las cinco y cuarto.|Es ist Viertel nach fünf.
y media|halb (…+1)|f||Son las siete y media.|Es ist halb acht.
menos cuarto|Viertel vor|f||Son las nueve menos cuarto.|Es ist Viertel vor neun.
la mañana|der Morgen, Vormittag|n||Por la mañana desayuno.|Morgens frühstücke ich.
la tarde|der Nachmittag, frühe Abend|n||Por la tarde paseo.|Nachmittags gehe ich spazieren.
la madrugada|die frühen Morgenstunden|n||Son las tres de la madrugada.|Es ist drei Uhr früh.
# ===== Staffel 2: La ciudad (B1/B2) =====
# --- Ankunft ---
el barrio|das (Stadt-)Viertel|n:B1||Vivo en un barrio tranquilo.|Ich wohne in einem ruhigen Viertel.
la avenida|die Allee, breite Straße|n:B1||La avenida tiene muchos árboles.|Die Allee hat viele Bäume.
el edificio|das Gebäude|n:B1||Mi piso está en un edificio antiguo.|Meine Wohnung ist in einem alten Gebäude.
la acera|der Bürgersteig|n:B1||Camina por la acera, no por la calle.|Geh auf dem Bürgersteig, nicht auf der Straße.
el tráfico|der Verkehr|n:-:B1||A las ocho hay mucho tráfico.|Um acht ist viel Verkehr.
el atasco|der Stau|n:B1||Llego tarde por un atasco.|Ich komme wegen eines Staus zu spät.
el cruce|die Kreuzung|n:B1||Gira a la derecha en el próximo cruce.|Bieg an der nächsten Kreuzung rechts ab.
el peatón|der Fußgänger|n:pl=los peatones:B1||Esta calle es solo para peatones.|Diese Straße ist nur für Fußgänger.
el plano|der Stadtplan|n:B1||Mira el plano para no perderte.|Schau auf den Stadtplan, damit du dich nicht verläufst.
acostumbrarse|sich gewöhnen|v:B1||Poco a poco me acostumbro a la ciudad.|Nach und nach gewöhne ich mich an die Stadt.
# --- Wohnung ---
el piso|die Wohnung; das Stockwerk|n:B1||Busco un piso de dos habitaciones.|Ich suche eine Zweizimmerwohnung.
la casera|die Vermieterin|n:B1||La casera vive en el primer piso.|Die Vermieterin wohnt im ersten Stock.
el alquiler|die Miete|n:B1||El alquiler se paga a principio de mes.|Die Miete wird am Monatsanfang bezahlt.
la fianza|die Kaution|n:B2||La fianza es de dos meses.|Die Kaution beträgt zwei Monatsmieten.
el contrato|der Vertrag|n:B1||Lee bien el contrato antes de firmar.|Lies den Vertrag gut, bevor du unterschreibst.
firmar|unterschreiben; signieren|v:B1||Firma aquí, por favor.|Unterschreib bitte hier.
amueblado|möbliert|a:B1||El piso está amueblado.|Die Wohnung ist möbliert.
luminoso|hell, lichtdurchflutet|a:B1||El salón es muy luminoso.|Das Wohnzimmer ist sehr hell.
el ascensor|der Aufzug|n:pl=los ascensores:B1||El ascensor no funciona: sube por la escalera.|Der Aufzug geht nicht: Nimm die Treppe.
la calefacción|die Heizung|n:-:B1||En invierno pongo la calefacción.|Im Winter mache ich die Heizung an.
el compañero de piso|der Mitbewohner|n:pl=los compañeros de piso:B1||Mi compañero de piso cocina muy bien.|Mein Mitbewohner kocht sehr gut.
# --- Umzug ---
la mudanza|der Umzug|n:B1||La mudanza es el sábado.|Der Umzug ist am Samstag.
la caja de cartón|der Karton|n:pl=las cajas de cartón:B1||Tengo veinte cajas de cartón.|Ich habe zwanzig Kartons.
el mueble|das Möbelstück|n:B1||Necesito un mueble para los libros.|Ich brauche ein Möbelstück für die Bücher.
montar|aufbauen, zusammenbauen|v:B1||Montamos la cama en una hora.|Wir haben das Bett in einer Stunde aufgebaut.
las instrucciones|die (Bau-)Anleitung|n:pl=las instrucciones:B1||Sin instrucciones no sé montarlo.|Ohne Anleitung kann ich es nicht aufbauen.
el destornillador|der Schraubenzieher|n:B2||Pásame el destornillador.|Gib mir den Schraubenzieher.
colgar|aufhängen|v:B1||Cuelgo el cuadro en la pared.|Ich hänge das Bild an die Wand.
el enchufe|die Steckdose|n:B1||No hay ningún enchufe cerca de la cama.|Neben dem Bett gibt es keine Steckdose.
la bombilla|die Glühbirne|n:B1||Hay que cambiar la bombilla.|Die Glühbirne muss gewechselt werden.
instalarse|sich einrichten, einziehen|v:B1||Ya me he instalado en mi piso nuevo.|Ich habe mich schon in meiner neuen Wohnung eingerichtet.
# --- Supermarkt ---
el supermercado|der Supermarkt|n:B1||El supermercado abre a las nueve.|Der Supermarkt öffnet um neun.
el carro|der Einkaufswagen|n:B1||Coge un carro, que compramos mucho.|Nimm einen Einkaufswagen, wir kaufen viel.
la sección|die Abteilung|n:pl=las secciones:B1||La leche está en la sección de lácteos.|Die Milch ist in der Milchabteilung.
la oferta|das Angebot|n:B1||Hoy el aceite está de oferta.|Heute ist das Öl im Angebot.
la marca|die Marke|n:B1||Esta marca es más barata.|Diese Marke ist billiger.
la fecha de caducidad|das Haltbarkeitsdatum|n:pl=las fechas de caducidad:B2||Mira siempre la fecha de caducidad.|Schau immer aufs Haltbarkeitsdatum.
congelado|tiefgekühlt|a:B1||Compro verdura congelada.|Ich kaufe Tiefkühlgemüse.
el producto|das Produkt|n:B1||Es un producto de la región.|Das ist ein Produkt aus der Region.
la cola|die (Warte-)Schlange|n:B1||Hay mucha cola en la caja.|An der Kasse ist eine lange Schlange.
la cajera|die Kassiererin|n:B1||La cajera me da el tique.|Die Kassiererin gibt mir den Kassenbon.
el tique|der Kassenbon|n:B1||Guarda el tique por si quieres devolverlo.|Heb den Bon auf, falls du es zurückgeben willst.
# --- Rathaus ---
la cita previa|der (Behörden-)Termin|n:pl=las citas previas:B2||Sin cita previa no te atienden.|Ohne Termin wirst du nicht bedient.
el trámite|der Behördengang|n:B2||Es un trámite muy sencillo.|Das ist ein ganz einfacher Behördengang.
el formulario|das Formular|n:B1||Rellena este formulario.|Füll dieses Formular aus.
rellenar|ausfüllen|v:B1||Hay que rellenar todos los datos.|Man muss alle Angaben ausfüllen.
el documento|das Dokument|n:B1||Trae un documento de identidad.|Bring einen Ausweis mit.
el pasaporte|der Reisepass|n:B1||Mi pasaporte caduca este año.|Mein Pass läuft dieses Jahr ab.
el funcionario|der Beamte|n:B1||El funcionario revisa mis papeles.|Der Beamte prüft meine Papiere.
la firma|die Unterschrift|n:B1||Falta tu firma aquí abajo.|Hier unten fehlt deine Unterschrift.
empadronarse|sich (beim Einwohneramt) anmelden|v:B2||Al llegar, tienes que empadronarte.|Nach der Ankunft musst du dich anmelden.
el certificado|die Bescheinigung|n:B2||Aquí tiene su certificado.|Hier ist Ihre Bescheinigung.
el plazo|die Frist|n:B2||El plazo termina el viernes.|Die Frist endet am Freitag.
la burocracia|die Bürokratie|n:-:B2||¡Cuánta burocracia!|Wie viel Bürokratie!
# --- Bank ---
la cuenta bancaria|das Bankkonto|n:pl=las cuentas bancarias:B1||Quiero abrir una cuenta bancaria.|Ich möchte ein Bankkonto eröffnen.
la tarjeta|die (Bank-)Karte|n:B1||¿Puedo pagar con tarjeta?|Kann ich mit Karte zahlen?
el cajero automático|der Geldautomat|n:pl=los cajeros automáticos:B1||Saco dinero del cajero automático.|Ich hebe Geld am Automaten ab.
sacar dinero|Geld abheben|f:B1||Tengo que sacar dinero.|Ich muss Geld abheben.
ingresar|einzahlen|v:B2||Ingreso el sueldo en la cuenta.|Ich zahle das Gehalt aufs Konto ein.
la transferencia|die Überweisung|n:B1||Te hago una transferencia.|Ich mache dir eine Überweisung.
la comisión|die Gebühr|n:pl=las comisiones:B2||Este banco no cobra comisiones.|Diese Bank erhebt keine Gebühren.
gastar|ausgeben|v:B1||Gasto demasiado en ropa.|Ich gebe zu viel für Kleidung aus.
el sueldo|das Gehalt|n:B1||Cobro el sueldo a final de mes.|Ich bekomme mein Gehalt am Monatsende.
la contraseña|das Passwort, die PIN|n:B1||No le digas a nadie tu contraseña.|Sag niemandem dein Passwort.
el préstamo|der Kredit, das Darlehen|n:B2||Pidieron un préstamo para el piso.|Sie haben einen Kredit für die Wohnung aufgenommen.
la empleada|die Angestellte|n:B1||La empleada del banco es muy amable.|Die Bankangestellte ist sehr freundlich.
# --- Vorstellungsgespräch ---
la librería|die Buchhandlung|n:B1||Trabajo en una librería pequeña.|Ich arbeite in einer kleinen Buchhandlung.
la librera|die Buchhändlerin|n:B1||La librera conoce todos los libros.|Die Buchhändlerin kennt alle Bücher.
la entrevista|das Vorstellungsgespräch; das Interview|n:B1||Mañana tengo una entrevista de trabajo.|Morgen habe ich ein Vorstellungsgespräch.
el currículum|der Lebenslauf|n:pl=los currículums:B1||Envía tu currículum por correo.|Schick deinen Lebenslauf per Mail.
la experiencia|die Erfahrung|n:B1||¿Tienes experiencia en ventas?|Hast du Erfahrung im Verkauf?
el puesto de trabajo|die Arbeitsstelle|n:pl=los puestos de trabajo:B1||Hay un puesto de trabajo libre.|Es gibt eine freie Stelle.
la jornada|der Arbeitstag|n:B2||Mi jornada empieza a las diez.|Mein Arbeitstag beginnt um zehn.
a tiempo parcial|in Teilzeit|f:B2||Trabajo a tiempo parcial.|Ich arbeite in Teilzeit.
contratar|einstellen, anstellen|v:B1||Te contratamos desde el lunes.|Wir stellen dich ab Montag ein.
la jefa|die Chefin|n:B1||Mi jefa es muy justa.|Meine Chefin ist sehr gerecht.
ponerse nervioso|nervös werden|f:B1||Antes de una entrevista me pongo nervioso.|Vor einem Vorstellungsgespräch werde ich nervös.
el escaparate|das Schaufenster|n:B1||Me gusta mirar escaparates.|Ich schaue gern Schaufenster an.
# --- Erster Arbeitstag ---
el compañero de trabajo|der Kollege|n:pl=los compañeros de trabajo:B1||Mis compañeros de trabajo son simpáticos.|Meine Kollegen sind nett.
la tarea|die Aufgabe|n:B1||Tu primera tarea es ordenar los libros.|Deine erste Aufgabe ist, die Bücher zu sortieren.
encargarse de|sich kümmern um, zuständig sein für|v:B2||Yo me encargo de los pedidos.|Ich kümmere mich um die Bestellungen.
el pedido|die Bestellung|n:B1||El pedido llega mañana.|Die Bestellung kommt morgen.
el cliente|der Kunde|n:B1||El cliente siempre tiene razón… casi siempre.|Der Kunde hat immer recht … fast immer.
atender|bedienen, sich kümmern um|v:B1||¿Te están atendiendo?|Wirst du schon bedient?
recomendar|empfehlen|v:B1||¿Me recomiendas un libro?|Empfiehlst du mir ein Buch?
la novedad|die Neuerscheinung, Neuheit|n:B1||Las novedades están en la mesa.|Die Neuerscheinungen liegen auf dem Tisch.
el descanso|die Pause|n:B1||Tengo media hora de descanso.|Ich habe eine halbe Stunde Pause.
equivocarse|sich irren, einen Fehler machen|v:B1||Perdona, me he equivocado.|Entschuldige, ich habe mich geirrt.
darse cuenta de|merken, bemerken|v:B2||No me di cuenta de la hora.|Ich habe die Uhrzeit nicht bemerkt.
# --- Metro ---
el metro|die U-Bahn|n:B1||Voy al trabajo en metro.|Ich fahre mit der U-Bahn zur Arbeit.
la línea|die Linie|n:B1||Coge la línea tres.|Nimm die Linie drei.
la dirección|die Richtung; die Adresse|n:pl=las direcciones:B1||Ve en dirección centro.|Fahr Richtung Zentrum.
el transbordo|das Umsteigen|n:B2||En la próxima estación hago transbordo.|An der nächsten Station steige ich um.
el abono|die Monatskarte, das Abo|n:B2||Con el abono viajo todo el mes.|Mit der Monatskarte fahre ich den ganzen Monat.
recargar|aufladen|v:B2||Tengo que recargar la tarjeta del metro.|Ich muss die U-Bahn-Karte aufladen.
la máquina|der Automat, die Maschine|n:B1||La máquina no acepta billetes.|Der Automat nimmt keine Scheine.
el torno|das Drehkreuz|n:B2||Pasa la tarjeta por el torno.|Halt die Karte ans Drehkreuz.
la escalera mecánica|die Rolltreppe|n:pl=las escaleras mecánicas:B1||La escalera mecánica está rota.|Die Rolltreppe ist kaputt.
la hora punta|die Stoßzeit|n:pl=las horas punta:B1||En hora punta el metro va lleno.|Zur Stoßzeit ist die U-Bahn voll.
empujar|drücken, schubsen|v:B1||¡No empujes!|Schubs nicht!
# --- Gesundheitszentrum ---
el centro de salud|das Gesundheitszentrum (Hausarzt)|n:pl=los centros de salud:B1||Pido cita en el centro de salud.|Ich mache einen Termin im Gesundheitszentrum.
la médica|die Ärztin|n:B1||La médica me escucha con atención.|Die Ärztin hört mir aufmerksam zu.
la cita|der Termin; die Verabredung|n:B1||Tengo cita a las diez.|Ich habe um zehn einen Termin.
la sala de espera|das Wartezimmer|n:pl=las salas de espera:B1||Espera en la sala de espera.|Warte im Wartezimmer.
el síntoma|das Symptom|n:B2||¿Qué síntomas tienes?|Welche Symptome hast du?
la fiebre|das Fieber|n:-:B1||Tengo fiebre desde ayer.|Ich habe seit gestern Fieber.
el resfriado|die Erkältung|n:B1||Solo es un resfriado.|Es ist nur eine Erkältung.
el dolor de cabeza|die Kopfschmerzen|n:pl=los dolores de cabeza:B1||Tengo un dolor de cabeza horrible.|Ich habe schreckliche Kopfschmerzen.
recetar|verschreiben|v:B2||La médica me receta un jarabe.|Die Ärztin verschreibt mir einen Saft.
la tarjeta sanitaria|die Versichertenkarte|n:pl=las tarjetas sanitarias:B2||Trae tu tarjeta sanitaria.|Bring deine Versichertenkarte mit.
¡Que te mejores!|Gute Besserung!|f:B1||
# --- Kleidung ---
la tienda de ropa|das Bekleidungsgeschäft|n:pl=las tiendas de ropa:B1||Abren una tienda de ropa nueva.|Ein neues Bekleidungsgeschäft eröffnet.
el dependiente|der Verkäufer (im Laden)|n:B1||El dependiente me ayuda a buscar mi talla.|Der Verkäufer hilft mir, meine Größe zu finden.
la talla|die (Kleider-)Größe|n:B1||¿Qué talla usas?|Welche Größe trägst du?
el probador|die Umkleidekabine|n:pl=los probadores:B1||Los probadores están al fondo.|Die Umkleiden sind hinten.
probarse|anprobieren|v:B1||¿Me puedo probar este abrigo?|Kann ich diesen Mantel anprobieren?
quedar bien|gut stehen, passen|f:B1||Esa chaqueta te queda muy bien.|Die Jacke steht dir sehr gut.
el abrigo|der Mantel|n:B1||En invierno llevo abrigo.|Im Winter trage ich einen Mantel.
la chaqueta|die Jacke|n:B1||Llévate una chaqueta, que refresca.|Nimm eine Jacke mit, es wird kühl.
los vaqueros|die Jeans|n:pl=los vaqueros:B1||Me compro unos vaqueros.|Ich kaufe mir eine Jeans.
el jersey|der Pullover|n:pl=los jerséis:B1||Este jersey es de lana.|Dieser Pullover ist aus Wolle.
las rebajas|der Schlussverkauf|n:pl=las rebajas:B1||En enero empiezan las rebajas.|Im Januar beginnt der Schlussverkauf.
devolver|zurückgeben, umtauschen|v:B1||Quiero devolver estos zapatos.|Ich möchte diese Schuhe zurückgeben.
el descuento|der Rabatt|n:B1||Tiene un veinte por ciento de descuento.|Es gibt zwanzig Prozent Rabatt.
# --- Fitnessstudio ---
el gimnasio|das Fitnessstudio|n:B1||Voy al gimnasio tres veces por semana.|Ich gehe dreimal pro Woche ins Fitnessstudio.
la entrenadora|die Trainerin|n:B1||La entrenadora me corrige la postura.|Die Trainerin korrigiert meine Haltung.
entrenar|trainieren|v:B1||Entreno por las mañanas.|Ich trainiere morgens.
la espalda|der Rücken|n:B1||Me duele la espalda.|Mir tut der Rücken weh.
la rodilla|das Knie|n:B1||Me he hecho daño en la rodilla.|Ich habe mir das Knie verletzt.
el hombro|die Schulter|n:B1||Sube los brazos por encima de los hombros.|Heb die Arme über die Schultern.
la pierna|das Bein|n:B1||Estira bien las piernas.|Streck die Beine gut.
estirar|dehnen|v:B1||Antes de correr, estira.|Dehn dich vor dem Laufen.
sudar|schwitzen|v:B1||¡Cómo sudo!|Wie ich schwitze!
el esfuerzo|die Anstrengung|n:B2||Con esfuerzo, todo se consigue.|Mit Anstrengung schafft man alles.
estar en forma|fit sein|f:B1||Quiero estar en forma para el verano.|Ich will für den Sommer fit sein.
la salud|die Gesundheit|n:-:B1||La salud es lo primero.|Gesundheit geht vor.
# --- Abendessen mit Freunden ---
la cena|das Abendessen|n:B1||La cena está lista.|Das Abendessen ist fertig.
invitar|einladen|v:B1||Te invito a cenar.|Ich lade dich zum Abendessen ein.
el invitado|der Gast|n:B1||Los invitados llegan a las nueve.|Die Gäste kommen um neun.
echar de menos|vermissen|f:B1||Echo de menos a mi familia.|Ich vermisse meine Familie.
llevarse bien|sich gut verstehen|f:B1||Me llevo muy bien con Leo.|Ich verstehe mich sehr gut mit Leo.
la confianza|das Vertrauen|n:-:B2||Te lo cuento porque tengo confianza en ti.|Ich erzähle es dir, weil ich dir vertraue.
tener ganas de|Lust haben auf, sich freuen auf|f:B1||Tengo ganas de verte.|Ich freue mich darauf, dich zu sehen.
el recuerdo|die Erinnerung|n:B1||Esta foto es un recuerdo bonito.|Dieses Foto ist eine schöne Erinnerung.
agradecer|danken, dankbar sein für|v:B2||Te agradezco mucho la ayuda.|Ich danke dir sehr für die Hilfe.
el brindis|der Trinkspruch|n:pl=los brindis:B2||Hagamos un brindis por los amigos.|Lasst uns auf die Freunde anstoßen.
¡Salud!|Prost!; Gesundheit!|f:B1||
sincero|ehrlich, aufrichtig|a:B1||Te voy a ser sincero.|Ich will ehrlich zu dir sein.
# --- Schlechte Nachrichten ---
el aumento|die Erhöhung|n:B2||Hay un aumento del alquiler.|Es gibt eine Mieterhöhung.
el cierre|die Schließung|n:B2||Anuncian el cierre de la tienda.|Sie kündigen die Schließung des Ladens an.
la deuda|die Schuld (Geld)|n:B2||Tiene deudas con el banco.|Sie hat Schulden bei der Bank.
los gastos|die Ausgaben, Kosten|n:pl=los gastos:B1||Los gastos son más altos que los ingresos.|Die Ausgaben sind höher als die Einnahmen.
los ingresos|die Einnahmen|n:pl=los ingresos:B2||Este mes los ingresos han bajado.|Diesen Monat sind die Einnahmen gesunken.
el beneficio|der Gewinn; der Nutzen|n:B2||La librería casi no tiene beneficios.|Die Buchhandlung macht kaum Gewinn.
el presupuesto|das Budget; der Kostenvoranschlag|n:B2||Hacemos un presupuesto para el año.|Wir machen ein Budget für das Jahr.
preocupado|besorgt|a:B1||Marta está muy preocupada.|Marta ist sehr besorgt.
la solución|die Lösung|n:pl=las soluciones:B1||Seguro que hay una solución.|Bestimmt gibt es eine Lösung.
proponer|vorschlagen|v:B1||Propongo hablar con los vecinos.|Ich schlage vor, mit den Nachbarn zu reden.
rendirse|aufgeben|v:B2||¡No nos vamos a rendir!|Wir geben nicht auf!
la crisis|die Krise|n:pl=las crisis:B1||Muchas tiendas pequeñas están en crisis.|Viele kleine Läden stecken in der Krise.
# --- Radio ---
la noticia|die Nachricht|n:B1||¿Has oído la noticia?|Hast du die Nachricht gehört?
la periodista|die Journalistin|n:B1||La periodista hace preguntas difíciles.|Die Journalistin stellt schwierige Fragen.
la emisora|der (Radio-)Sender|n:B2||Es una emisora de radio local.|Das ist ein lokaler Radiosender.
el micrófono|das Mikrofon|n:B1||Habla cerca del micrófono.|Sprich nah ans Mikrofon.
el titular|die Schlagzeile|n:B2||El titular de hoy es sobre el barrio.|Die heutige Schlagzeile handelt vom Viertel.
el artículo|der Artikel|n:B1||Escribe un artículo para el periódico.|Sie schreibt einen Artikel für die Zeitung.
publicar|veröffentlichen|v:B1||Mañana publican la entrevista.|Morgen veröffentlichen sie das Interview.
informar|informieren, berichten|v:B1||La radio informa sobre el tiempo.|Das Radio berichtet übers Wetter.
las redes sociales|die sozialen Netzwerke|n:pl=las redes sociales:B1||Lo comparto en las redes sociales.|Ich teile es in den sozialen Netzwerken.
la campaña|die Kampagne|n:B2||Empezamos una campaña para salvar la librería.|Wir starten eine Kampagne, um die Buchhandlung zu retten.
el oyente|der Hörer|n:B2||Muchos oyentes llaman a la radio.|Viele Hörer rufen beim Radio an.
el anuncio|die Anzeige, Werbung|n:B1||Ponemos un anuncio en la radio.|Wir schalten eine Anzeige im Radio.
# --- Fluss & Umwelt ---
el medio ambiente|die Umwelt|n:-:B1||Hay que cuidar el medio ambiente.|Man muss die Umwelt schützen.
la contaminación|die Verschmutzung|n:-:B1||La contaminación del río ha bajado.|Die Verschmutzung des Flusses ist gesunken.
reciclar|recyceln|v:B1||Reciclo el papel y el vidrio.|Ich recycle Papier und Glas.
el contenedor|der (Müll-)Container|n:pl=los contenedores:B1||El contenedor amarillo es para el plástico.|Der gelbe Container ist für Plastik.
la basura|der Müll|n:-:B1||Saca la basura, por favor.|Bring bitte den Müll raus.
el plástico|das Plastik|n:B1||Usa menos plástico.|Benutz weniger Plastik.
el vidrio|das Glas (Material)|n:-:B1||Las botellas van al contenedor de vidrio.|Flaschen kommen in den Glascontainer.
el cartón|die Pappe|n:-:B1||El cartón va con el papel.|Pappe kommt zum Papier.
la energía|die Energie|n:B1||Ahorrar energía es fácil.|Energie sparen ist einfach.
sostenible|nachhaltig|a:B2||Queremos un barrio más sostenible.|Wir wollen ein nachhaltigeres Viertel.
el voluntario|der Freiwillige|n:B1||Los voluntarios limpian el río.|Die Freiwilligen säubern den Fluss.
el carril bici|der Radweg|n:pl=los carriles bici:B1||Voy al trabajo por el carril bici.|Ich fahre über den Radweg zur Arbeit.
el cambio climático|der Klimawandel|n:-:B1||El cambio climático nos afecta a todos.|Der Klimawandel betrifft uns alle.
# --- Polizeiwache ---
la comisaría|die Polizeiwache|n:B1||Voy a la comisaría a poner una denuncia.|Ich gehe zur Wache, um Anzeige zu erstatten.
la agente|die Polizistin|n:B1||La agente me toma los datos.|Die Polizistin nimmt meine Daten auf.
la denuncia|die Anzeige (bei der Polizei)|n:B2||Quiero poner una denuncia.|Ich möchte Anzeige erstatten.
el robo|der Diebstahl|n:B1||Ha habido un robo en el metro.|In der U-Bahn gab es einen Diebstahl.
robar|stehlen|v:B1||Me han robado la cartera.|Man hat mir den Geldbeutel gestohlen.
el ladrón|der Dieb|n:pl=los ladrones:B1||El ladrón huyó corriendo.|Der Dieb rannte weg.
la cartera|der Geldbeutel|n:B1||En la cartera tenía el carné.|Im Geldbeutel hatte ich den Ausweis.
el testigo|der Zeuge|n:B2||Un testigo lo vio todo.|Ein Zeuge hat alles gesehen.
sospechar|vermuten, verdächtigen|v:B2||Sospecho que fue en el metro.|Ich vermute, es war in der U-Bahn.
describir|beschreiben|v:B1||¿Puede describir al ladrón?|Können Sie den Dieb beschreiben?
la policía|die Polizei|n:B1||Llama a la policía.|Ruf die Polizei.
la pista|die Spur, der Hinweis|n:B1||La policía busca una pista.|Die Polizei sucht eine Spur.
# --- Nachbarschaftsversammlung ---
la reunión|die Versammlung, Besprechung|n:pl=las reuniones:B1||La reunión es a las siete.|Die Versammlung ist um sieben.
el centro cívico|das Bürgerzentrum|n:pl=los centros cívicos:B2||La reunión es en el centro cívico.|Die Versammlung ist im Bürgerzentrum.
la propuesta|der Vorschlag|n:B1||Tengo una propuesta.|Ich habe einen Vorschlag.
votar|abstimmen, wählen|v:B1||Vamos a votar.|Lasst uns abstimmen.
la mayoría|die Mehrheit|n:B1||La mayoría está a favor.|Die Mehrheit ist dafür.
la opinión|die Meinung|n:pl=las opiniones:B1||¿Cuál es tu opinión?|Was ist deine Meinung?
estar de acuerdo|einverstanden sein, gleicher Meinung sein|f:B1||Estoy de acuerdo contigo.|Ich bin deiner Meinung.
discutir|diskutieren; streiten|v:B1||Discutimos durante una hora.|Wir haben eine Stunde lang diskutiert.
la ventaja|der Vorteil|n:B1||La ventaja es que está cerca.|Der Vorteil ist, dass es nah ist.
el inconveniente|der Nachteil|n:B2||El único inconveniente es el precio.|Der einzige Nachteil ist der Preis.
convencer|überzeugen|v:B1||Me has convencido.|Du hast mich überzeugt.
sin embargo|jedoch, trotzdem|f:B1||Es caro; sin embargo, vale la pena.|Es ist teuer; trotzdem lohnt es sich.
por lo tanto|deshalb, folglich|f:B2||Somos muchos; por lo tanto, podemos ganar.|Wir sind viele; folglich können wir gewinnen.
# --- Bücherfest ---
organizar|organisieren|v:B1||Organizamos una fiesta del libro.|Wir organisieren ein Bücherfest.
el evento|die Veranstaltung|n:B1||El evento empieza a las seis.|Die Veranstaltung beginnt um sechs.
el escenario|die Bühne|n:B1||Sube al escenario.|Geh auf die Bühne.
el público|das Publikum|n:-:B1||El público aplaude.|Das Publikum klatscht.
la autora|die Autorin|n:B1||La autora firma sus libros.|Die Autorin signiert ihre Bücher.
el éxito|der Erfolg|n:B1||¡La fiesta es un éxito!|Das Fest ist ein Erfolg!
emocionarse|gerührt sein|v:B2||Al final, Marta se emociona.|Am Ende ist Marta gerührt.
lograr|erreichen, schaffen|v:B2||¡Lo hemos logrado!|Wir haben es geschafft!
el ambiente|die Stimmung, Atmosphäre|n:B1||Hay muy buen ambiente.|Es herrscht eine tolle Stimmung.
celebrar|feiern|v:B1||Vamos a celebrarlo.|Lass uns das feiern.
a pesar de|trotz|f:B2||A pesar de la lluvia, vino mucha gente.|Trotz des Regens kamen viele Leute.
la entrada|die Eintrittskarte; der Eingang|n:B1||La entrada es gratis.|Der Eintritt ist frei.
# --- Abschluss ---
el futuro|die Zukunft|n:-:B1||¿Qué planes tienes para el futuro?|Welche Pläne hast du für die Zukunft?
la meta|das Ziel|n:B1||Mi meta es hablar español con fluidez.|Mein Ziel ist es, fließend Spanisch zu sprechen.
conseguir|erreichen, bekommen|v:B1||Lo vas a conseguir.|Du wirst es schaffen.
valer la pena|sich lohnen|f:B1||Vale la pena intentarlo.|Es lohnt sich, es zu versuchen.
aunque|obwohl|f:B1||Aunque estoy cansado, estoy feliz.|Obwohl ich müde bin, bin ich glücklich.
además|außerdem|f:B1||Es bonito y, además, barato.|Es ist schön und außerdem billig.
en cambio|dagegen, hingegen|f:B2||Yo soy tranquilo; Leo, en cambio, es muy nervioso.|Ich bin ruhig; Leo dagegen ist sehr nervös.
sobre todo|vor allem|f:B1||Me gusta el barrio, sobre todo el río.|Ich mag das Viertel, vor allem den Fluss.
de hecho|tatsächlich, in der Tat|f:B2||De hecho, ya hablo bastante bien.|Tatsächlich spreche ich schon ganz gut.
al fin y al cabo|letztendlich|f:B2||Al fin y al cabo, todo salió bien.|Letztendlich ist alles gut gegangen.
el hogar|das Zuhause|n:B2||Este barrio ya es mi hogar.|Dieses Viertel ist schon mein Zuhause.
seguir adelante|weitermachen|f:B2||Hay que seguir adelante.|Man muss weitermachen.

`;
const DICT={};const DICT_ORDER=[];
(function(){for(const raw of DICT_TXT.split('\n')){const l=raw.trim();if(!l||l[0]==='#')continue;const f=l.split('|');if(f.length<3)continue;
 const [es,de,tp,cap,ex,exde]=f;const tt=tp.split(':');if(tt.includes('skip'))continue;const t=tt[0];
 const o={es,de,t,caps:cap?cap.split(',').map(Number):[],ex:ex||'',exde:exde||'',zones:new Set()};
 for(const x of tt.slice(1)){if(x.startsWith('pl='))o.pl=x.slice(3);if(x==='-')o.pl='-';if(x==='fem')o.fem=true;if(x==='B1'||x==='B2')o.lvl=x}
 if(DICT[es])console.warn('dup',es);DICT[es]=o;DICT_ORDER.push(es)}})();
const CHAPTERS=['La boa y el elefante','La avería y el cordero','El avión','El asteroide B 612','Los baobabs','Las puestas de sol','Las espinas','La rosa','La partida','El rey','El vanidoso','El bebedor','El hombre de negocios','El farolero','El geógrafo','La Tierra','La serpiente','La flor del desierto','El eco','El jardín de rosas','El zorro','El guardagujas','El comerciante','El pozo en el desierto','El agua del pozo','La serpiente y el muro','Seis años después'];
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV','XXV','XXVI','XXVII'];
// Plural / Formen
function deAcc(s){return s.replace(/á/g,'a').replace(/é/g,'e').replace(/í/g,'i').replace(/ó/g,'o').replace(/ú/g,'u')}
function nounSplit(es){const m=es.match(/^(el|la|los|las|lo)\s+(.*)$/);return m?{art:m[1],w:m[2]}:{art:'',w:es}}
function pluralWord(w){if(/[aeiouáéó]$/.test(w))return w+'s';if(/z$/.test(w))return w.slice(0,-1)+'ces';if(/[íú]$/.test(w))return w+'es';
 if(/[áéíóú][ns]$/.test(w))return deAcc(w.slice(0,-1))+w.slice(-1)+'es';if(/[^aeiou]s$/.test(w)||/[aeiou]s$/.test(w)&&!/(és|ás|ós)$/.test(w))return w;
 return w+'es'}
function plural(o){if(o.pl)return o.pl==='-'?null:o.pl;const {art,w}=nounSplit(o.es);if(!art)return null;const parts=w.split(' ');parts[0]=pluralWord(parts[0]);
 if(parts[1]&&!['de','con','a','en'].includes(parts[1]))parts[1]=pluralWord(parts[1]);
 return (o.fem||art==='la'?'las':'los')+' '+parts.join(' ')}
function gender(o){const {art}=nounSplit(o.es);if(o.fem)return 'f';return art==='la'||art==='las'?'f':art?'m':''}
function adjForms(w){if(w.endsWith('o'))return [w,w.slice(0,-1)+'a',w+'s',w.slice(0,-1)+'as'];if(/or$/.test(w))return [w,w+'a',w+'es',w+'as'];
 if(/[aeiou]$/.test(w))return [w,w,w+'s',w+'s'];const p=/[áéíóú][ns]$/.test(w)?deAcc(w)+'es':w.endsWith('z')?w.slice(0,-1)+'ces':(/l$/.test(w)&&/[áéíóú]/.test(w)&&!/[áéíóú][^aeiou]*l$/.test(w)?w+'es':w+'es');return [w,w,p,p]}

// ===== 3D-Bausteine =====
const C={grass:0x9bd770,grass2:0x86c95e,path:0xf3e1b5,stone:0xdcd6c8,stoneD:0xb9b2a2,wood:0xc08a5a,woodD:0x8e6040,roofR:0xe9735f,roofB:0x5f93dc,roofG:0x6fbb7f,
 wall:0xfff6e6,wallY:0xffe7a6,wallP:0xffd7de,wallB:0xd7ecff,wallG:0xdff3d2,leaf:0x62c16a,leaf2:0x4fae5b,trunk:0x93633f,water:0x74cdf2,metal:0xa7b0bc,dark:0x3d3d4c,
 white:0xffffff,red:0xec5b5b,yellow:0xffd54f,orange:0xffa040,pink:0xff9fc9,purple:0xa97fdb,blue:0x5ab0ea,sand:0xf3d79e,sand2:0xe7c27f,gold:0xf6c744,black:0x26262e,cream:0xfff2d6,green:0x55b86a,brown:0x9a6a44,grey:0xb8bcc6};
let GRAD;function gradTex(){if(GRAD)return GRAD;const d=new Uint8Array([110,110,110,255,170,170,170,255,225,225,225,255,255,255,255,255]);GRAD=new THREE.DataTexture(d,4,1,THREE.RGBAFormat);GRAD.minFilter=GRAD.magFilter=THREE.NearestFilter;GRAD.needsUpdate=true;return GRAD}
const MATS={};
function M(col,o){const k=col+(o?JSON.stringify(o):'');if(MATS[k])return MATS[k];const m=new THREE.MeshToonMaterial(Object.assign({color:col,gradientMap:gradTex()},o||{}));return MATS[k]=m}
const GEO={};
function geo(t,a){const k=t+a.join(',');if(GEO[k])return GEO[k];let g;const P=Math.PI;
 switch(t){case'b':g=new THREE.BoxGeometry(a[0],a[1],a[2]);break;
 case'c':g=new THREE.CylinderGeometry(a[0],a[1],a[2],a[3]||18);break;
 case's':g=new THREE.SphereGeometry(a[0],a[1]||18,a[2]||14);break;
 case'h':g=new THREE.SphereGeometry(a[0],20,12,0,P*2,0,a[1]||P/2);break;
 case'k':g=new THREE.ConeGeometry(a[0],a[1],a[2]||18);break;
 case't':g=new THREE.TorusGeometry(a[0],a[1],a[2]||8,a[3]||22,a[4]||P*2);break;
 case'd':g=new THREE.DodecahedronGeometry(a[0],0);break;
 case'o':g=new THREE.OctahedronGeometry(a[0],0);break;
 case'p':g=new THREE.PlaneGeometry(a[0],a[1]);break;
 case'q':g=new THREE.CircleGeometry(a[0],a[1]||28);break;}
 return GEO[k]=g}
function part(g,t,a,col,p,r,s,o){const m=new THREE.Mesh(geo(t,a),typeof col==='object'?col:M(col,o));if(p)m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0],r[1],r[2]);if(s)m.scale.set(s[0],s[1],s[2]);
 m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
const grp=()=>new THREE.Group();
const PI=Math.PI;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function sign(g,text,w,h,bg,fg,p,r,fs){text=typeof SG==='function'?SG(text):text;if(typeof SIGNLOG!=='undefined')SIGNLOG.add(text);const tex=canvasTex(Math.round(w*128),Math.round(h*128),(x,W,H)=>{x.fillStyle=bg;const R=Math.min(W,H)*0.25;x.beginPath();x.moveTo(R,0);x.arcTo(W,0,W,H,R);x.arcTo(W,H,0,H,R);x.arcTo(0,H,0,0,R);x.arcTo(0,0,W,0,R);x.fill();
 x.fillStyle=fg;x.font='800 '+Math.round(H*(fs||0.55))+'px "Baloo 2", "Nunito", sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,W/2,H*0.54)});
 const m=new THREE.Mesh(geo('p',[w,h]),new THREE.MeshBasicMaterial({map:tex,transparent:true}));if(p)m.position.set(...p);if(r)m.rotation.set(...r);g.add(m);return m}
function picture(g,w,h,draw,p,r){const tex=canvasTex(256,Math.round(256*h/w),draw);const m=new THREE.Mesh(geo('p',[w,h]),new THREE.MeshBasicMaterial({map:tex}));if(p)m.position.set(...p);if(r)m.rotation.set(...r);g.add(m);return m}
// ---------- Figur (Chibi) ----------
function chibi(o){o=Object.assign({skin:0xffd9b8,hair:0x6b4a32,shirt:0x7cc6f0,pants:0x4f6fa8,shoe:0x6b4a3a,ears:'none',eye:0x2a2230},o||{});
 // Schwarze Katze: ganzer Körper im Fell, goldene Augen, Schnurrhaare, langer Schwanz
 const BC=o.ears==='blackcat';if(BC){const F=0x24222b;Object.assign(o,{skin:F,shirt:F,pants:F,shoe:F,sleeve:F,eye:0xf2c230,tail:'blackcat',muzzle:0x34313c})}
 const g=grp(),b=grp();g.add(b);const R={root:g,body:b};
 const leg=x=>{const l=grp();l.position.set(x,0.34,0);part(l,'c',[0.085,0.075,0.3,10],o.pants,[0,-0.15,0]);part(l,'s',[0.1,10,8],o.shoe,[0,-0.31,0.035],null,[1,0.6,1.35]);b.add(l);return l};
 R.legL=leg(-0.12);R.legR=leg(0.12);
 const torso=part(b,'c',[0.19,0.27,0.44,16],o.shirt,[0,0.56,0]);
 if(o.skirt)part(b,'k',[0.33,0.32,16],o.skirt,[0,0.47,0]);
 const arm=x=>{const a=grp();a.position.set(x,0.72,0);part(a,'c',[0.065,0.06,0.3,8],o.sleeve||o.shirt,[0,-0.14,0]);part(a,'s',[0.075,10,8],o.skin,[0,-0.3,0]);a.rotation.z=x>0?0.25:-0.25;b.add(a);return a};
 R.armL=arm(-0.25);R.armR=arm(0.25);
 const head=grp();head.position.set(0,1.08,0);b.add(head);R.head=head;
 part(head,'s',[0.43,24,18],o.skin,[0,0,0],null,[1.08,0.96,1]);
 const eye=x=>{part(head,'s',[0.058,12,10],o.eye,[x,0.02,0.39],null,BC?[1.15,1.35,0.55]:[1,1.4,0.55]);if(BC)part(head,'s',[0.02,8,6],0x111014,[x,0.02,0.425],null,[0.7,2.6,0.4]);part(head,'s',[0.02,8,6],0xffffff,[x+0.018,0.06,0.43])};eye(-0.14);eye(0.14);
 part(head,'s',[0.065,10,8],0xffa3a3,[-0.25,-0.1,0.32],null,[1,0.6,0.4]);part(head,'s',[0.065,10,8],0xffa3a3,[0.25,-0.1,0.32],null,[1,0.6,0.4]);
 part(head,'t',[0.045,0.014,6,10,PI],0x8a3d3d,[0,-0.11,0.41],[0,0,PI]);
 const e=o.ears;
 if(e==='none'||e==='human'){part(head,'h',[0.455,1.35],o.hair,[0,0.02,-0.03],[-0.5,0,0],[1.08,1,1.04]);part(head,'s',[0.16,12,10],o.hair,[-0.2,0.28,0.25],null,[1.3,0.7,0.8]);part(head,'s',[0.15,12,10],o.hair,[0.14,0.3,0.27],null,[1.3,0.65,0.8]);
  if(o.long)part(head,'s',[0.3,12,10],o.hair,[0,-0.15,-0.25],null,[1.3,1.2,0.8])}
 const snout=(c,nose)=>{part(head,'s',[0.16,14,10],c,[0,-0.1,0.36],null,[1.15,0.75,0.8]);part(head,'s',[0.05,10,8],nose||0x3a2a2a,[0,-0.04,0.48],null,[1.3,0.9,0.9])};
 if(BC){[-1,1].forEach(s=>{part(head,'k',[0.14,0.27,4],o.skin,[s*0.24,0.42,0],[0,PI/4,s*-0.3]);part(head,'k',[0.075,0.15,4],0xd98aa0,[s*0.24,0.41,0.05],[0,PI/4,s*-0.3]);
  [-0.04,0.03].forEach(dy=>part(head,'c',[0.005,0.005,0.3,4],0xe8e6ee,[s*0.3,-0.07+dy,0.4],[0,0,PI/2+s*dy*3]))});snout(o.muzzle,0xff8fa3)}
 if(e==='cat'){[-1,1].forEach(s=>{part(head,'k',[0.13,0.24,4],o.skin,[s*0.24,0.4,0],[0,PI/4,s*-0.3]);part(head,'k',[0.07,0.14,4],0xffb3c1,[s*0.24,0.39,0.05],[0,PI/4,s*-0.3])});snout(o.muzzle||0xfff3e6,0xff8fa3)}
 if(e==='bear'){[-1,1].forEach(s=>{part(head,'s',[0.13],o.skin,[s*0.3,0.34,-0.05]);part(head,'s',[0.07],o.inner||0xf2c9a0,[s*0.3,0.34,0.03],null,[1,1,0.5])});snout(o.muzzle||0xf5dcc0)}
 if(e==='rabbit'){[-1,1].forEach(s=>{part(head,'s',[0.1],o.skin,[s*0.13,0.62,-0.05],[0,0,s*-0.15],[0.8,2.6,0.6]);part(head,'s',[0.05],0xffb3c1,[s*0.13,0.62,0.0],[0,0,s*-0.15],[0.8,2.4,0.4])});snout(o.muzzle||0xffffff,0xff8fa3)}
 if(e==='dog'){[-1,1].forEach(s=>part(head,'s',[0.13],o.ear||0x7a5236,[s*0.42,0.05,0],[0,0,s*0.4],[0.7,1.6,0.9]));snout(o.muzzle||0xfff3e6)}
 if(e==='fox'){[-1,1].forEach(s=>{part(head,'k',[0.14,0.32,4],o.skin,[s*0.24,0.45,0],[0,PI/4,s*-0.25]);part(head,'k',[0.07,0.12,4],0x3a2a2a,[s*0.29,0.58,0],[0,PI/4,s*-0.25])});
  part(head,'k',[0.17,0.32,12],0xfff6ea,[0,-0.1,0.42],[PI/2,0,0]);part(head,'s',[0.05],0x2a2020,[0,-0.1,0.6])}
 if(e==='owl'){[-1,1].forEach(s=>part(head,'k',[0.08,0.2,4],o.skin,[s*0.3,0.42,0],[0,0,s*-0.4]));part(head,'k',[0.06,0.14,8],0xffb347,[0,-0.08,0.45],[PI/2+0.4,0,0]);
  [-1,1].forEach(s=>part(head,'t',[0.11,0.018,6,16],0x5a4632,[s*0.14,0.02,0.42]))}
 if(e==='duck'){part(head,'s',[0.14],0xffa833,[0,-0.1,0.42],null,[1.3,0.45,1])}
 if(e==='sheep'){for(let i=0;i<7;i++){const a=i/7*PI*2;part(head,'s',[0.17,10,8],0xffffff,[Math.cos(a)*0.32,0.25+Math.sin(a)*0.12,-0.05+Math.sin(a*2)*0.05])}}
 if(e==='mouse'){[-1,1].forEach(s=>{part(head,'c',[0.2,0.2,0.04,16],o.skin,[s*0.32,0.38,0],[PI/2,0,s*0.3]);part(head,'c',[0.13,0.13,0.045,16],0xffb3c1,[s*0.32,0.38,0.01],[PI/2,0,s*0.3])});snout(o.muzzle||0xffffff,0xff8fa3)}
 if(e==='lion'){part(head,'t',[0.44,0.16,10,20],o.mane||0xc8803a,[0,0,-0.05]);[-1,1].forEach(s=>part(head,'s',[0.1],o.skin,[s*0.3,0.36,0]));snout(o.muzzle||0xfff0d6)}
 if(e==='penguin'){part(head,'s',[0.33],0xffffff,[0,-0.06,0.18],null,[1.1,1,0.7]);part(head,'k',[0.06,0.16,8],0xffb347,[0,-0.06,0.48],[PI/2,0,0])}
 if(e==='turtle'){part(b,'s',[0.42,16,12],0x6f9e4f,[0,0.6,-0.22],null,[1,1,0.6]);part(b,'s',[0.3,8,6],0x8fbf6a,[0,0.75,-0.4],null,[1,1,0.4])}
 if(e==='giraffe'){[-1,1].forEach(s=>{part(head,'c',[0.03,0.03,0.25,6],o.skin,[s*0.13,0.5,0]);part(head,'s',[0.05],0x7a5236,[s*0.13,0.64,0])});snout(o.muzzle||0xf5dcc0)}
 if(e==='walrus'){snout(o.muzzle||0xc49a7c,0x3a2a2a);[-1,1].forEach(s=>part(head,'k',[0.03,0.25,6],0xffffff,[s*0.07,-0.3,0.42],[PI,0,0]))}
 if(o.tail){const tl=grp();tl.position.set(0,0.45,-0.22);b.add(tl);R.tail=tl;
  if(o.tail==='fox'){part(tl,'s',[0.16],o.skin,[0,0.05,-0.18],[0.6,0,0],[0.9,0.9,2]);part(tl,'s',[0.1],0xffffff,[0,0.18,-0.45])}
  else if(o.tail==='blackcat'){part(tl,'c',[0.045,0.04,0.42,8],o.skin,[0,0.12,-0.16],[-0.9,0,0]);part(tl,'c',[0.04,0.03,0.3,8],o.skin,[0,0.38,-0.3],[-0.2,0,0]);part(tl,'s',[0.04],o.skin,[0,0.53,-0.33])}
  else if(o.tail==='cat')part(tl,'c',[0.04,0.04,0.5,8],o.skin,[0,0.2,-0.15],[-0.7,0,0]);
  else part(tl,'s',[0.08],o.skin,[0,0,-0.05])}
 if(o.scarf){part(b,'t',[0.2,0.07,8,16],o.scarf,[0,0.8,0],[PI/2,0,0]);const sc=part(b,'b',[0.1,0.35,0.05],o.scarf,[0.12,0.55,-0.22],[0.3,0,0.2]);R.scarf=sc}
 if(o.hat==='crown'){const h=grp();h.position.set(0,0.42,0);head.add(h);part(h,'c',[0.2,0.2,0.14,12],C.gold);for(let i=0;i<6;i++){const a=i/6*PI*2;part(h,'k',[0.05,0.12,4],C.gold,[Math.cos(a)*0.17,0.12,Math.sin(a)*0.17])}part(h,'s',[0.04],C.red,[0,0.02,0.2])}
 if(o.hat==='top'){part(head,'c',[0.4,0.4,0.03,20],o.hatc||0x7a3fb0,[0,0.32,0],[-0.1,0,0]);part(head,'c',[0.25,0.25,0.42,20],o.hatc||0x7a3fb0,[0,0.54,-0.02],[-0.1,0,0]);part(head,'c',[0.255,0.255,0.08,20],C.gold,[0,0.38,-0.01],[-0.1,0,0])}
 if(o.hat==='cap')part(head,'h',[0.44,1.1],o.hatc||0x4f8a4f,[0,0.08,0],[-0.2,0,0],[1.1,0.9,1.1]);
 if(o.hat==='flat'){part(head,'c',[0.5,0.5,0.03,20],o.hatc||0xe8c070,[0,0.33,0]);part(head,'c',[0.27,0.3,0.16,20],o.hatc||0xe8c070,[0,0.42,0])}
 if(o.glasses){[-1,1].forEach(s=>part(head,'t',[0.08,0.012,6,14],0x333333,[s*0.14,0.02,0.42]))}
 if(o.cape)part(b,'c',[0.25,0.55,0.75,16,],o.cape,[0,0.45,-0.03],null,null);
 if(o.apron)part(b,'b',[0.36,0.4,0.05],o.apron,[0,0.5,0.22]);
 g.userData.rig=R;return g}
function animChar(c,t,spd,extra,ph){const R=c.userData.rig;if(!R)return;R.armL.rotation.set(0,0,-0.25);R.armR.rotation.set(0,0,0.25);R.armL.scale.setScalar(1);R.armR.scale.setScalar(1);R.body.rotation.set(0,0,0);R.head.rotation.set(0,0,0);const s=Math.min(1,spd);const w=Math.sin(t*(spd>1.2?14:9))*0.65*s;
 R.legL.rotation.x=w;R.legR.rotation.x=-w;R.armL.rotation.x=-w*0.9;R.armR.rotation.x=w*0.9;
 R.body.position.y=Math.abs(Math.sin(t*(spd>1.2?14:9)))*0.06*s+(s<0.05?Math.sin(t*2)*0.012:0);
 R.head.rotation.z=Math.sin(t*4.5)*0.04*s;if(R.tail)R.tail.rotation.y=Math.sin(t*3)*0.4;
 if(extra==='talk'){R.head.rotation.x=Math.sin(t*8)*0.05;R.armR.rotation.z=0.4+Math.sin(t*5)*0.25}
 if(extra==='wave'){R.armR.rotation.z=1.9+Math.sin(t*12)*0.35;R.armR.rotation.x=-0.3}
 if(extra==='sit'){R.legL.rotation.x=R.legR.rotation.x=-1.4;R.body.position.y=-0.18}
 if(extra&&extra!=='talk'&&extra!=='wave'&&extra!=='sit'&&typeof applyPose==='function')applyPose(R,extra,ph||0,t)}
// ---------- Modellbibliothek ----------
const MD={
 letter:()=>{const g=grp();part(g,'b',[0.3,0.012,0.2],0xfff6e0,[0,0.006,0]);part(g,'b',[0.3,0.013,0.01],0xe0c9a0,[0,0.007,0],[0,0.6,0]);part(g,'c',[0.03,0.03,0.015,10],0xc94f4f,[0,0.016,0]);return g},
 key:()=>{const g=grp();part(g,'b',[0.3,0.06,0.04],C.woodD,[0,0,0]);part(g,'t',[0.05,0.015,6,12],C.gold,[0,-0.09,0.03]);part(g,'b',[0.02,0.12,0.012],C.gold,[0,-0.2,0.03]);part(g,'b',[0.05,0.02,0.012],C.gold,[0.02,-0.24,0.03]);return g},
 pots:()=>{const g=grp();for(let i=0;i<3;i++){part(g,'c',[0.16,0.11,0.24,10],0x2f6fd6,[i*0.5-0.5,0.12,0]);part(g,'s',[0.16,8,6],[0xe8394a,0xff7aa8,0xffffff][i],[i*0.5-0.5,0.3,0],null,[1,0.7,1]);part(g,'s',[0.12,8,6],0x4fae5b,[i*0.5-0.45,0.26,0.05],null,[1.2,0.6,1])}return g},
 tree:o=>{const g=grp();const lc=o.c||C.leaf;part(g,'c',[0.2,0.3,1.7,10],C.trunk,[0,0.85,0]);part(g,'s',[1.25,14,12],lc,[0,2.4,0]);part(g,'s',[0.85,12,10],lc,[0.75,2.0,0.3]);part(g,'s',[0.8,12,10],o.c2||C.leaf2,[-0.65,2.1,-0.3]);
  if(o.fruit)for(let i=0;i<9;i++){const a=i*2.4;part(g,'s',[0.13,8,6],o.fruit,[Math.cos(a)*1.1,2.0+Math.sin(i)*0.7,Math.sin(a)*1.1])}return g},
 pine:o=>{const g=grp();part(g,'c',[0.18,0.25,1,8],C.trunk,[0,0.5,0]);part(g,'k',[1.2,1.8,10],0x4aa35c,[0,1.8,0]);part(g,'k',[0.9,1.4,10],0x55b268,[0,2.7,0]);return g},
 bush:o=>{const g=grp();part(g,'s',[0.7,12,10],o.c||C.leaf2,[0,0.45,0],null,[1.2,0.8,1]);if(o.f)for(let i=0;i<5;i++)part(g,'s',[0.09,8,6],o.f,[Math.cos(i*1.3)*0.6,0.7+Math.sin(i)*0.15,Math.sin(i*1.3)*0.5]);return g},
 fountain:()=>{const g=grp();part(g,'c',[2.7,2.9,0.6,28],C.stone,[0,0.3,0]);part(g,'c',[2.4,2.4,0.06,28],C.water,[0,0.6,0]);part(g,'c',[0.35,0.45,1.7,12],C.stone,[0,1.2,0]);
  part(g,'c',[1.05,0.6,0.28,20],C.stone,[0,2.0,0]);part(g,'c',[0.9,0.9,0.04,20],C.water,[0,2.13,0]);const w=part(g,'s',[0.28,12,10],0xbfeaff,[0,2.4,0]);w.name='bob';
  for(let i=0;i<6;i++){const a=i/6*PI*2;part(g,'k',[0.08,0.5,6],0xbfeaff,[Math.cos(a)*1.2,0.85,Math.sin(a)*1.2],[Math.sin(a)*0.4,0,-Math.cos(a)*0.4])}return g},
 farola:()=>{const g=grp();part(g,'c',[0.08,0.11,3.2,8],C.dark,[0,1.6,0]);part(g,'b',[0.48,0.55,0.48],C.dark,[0,3.35,0]);const b=part(g,'s',[0.2,10,8],0xfff1a8,[0,3.32,0],null,null,{emissive:0x000000});b.name='bulb';
  part(g,'k',[0.42,0.32,4],C.dark,[0,3.78,0],[0,PI/4,0]);return g},
 bench:o=>{const g=grp();part(g,'b',[1.8,0.12,0.55],o.c||C.wood,[0,0.5,0]);part(g,'b',[1.8,0.42,0.1],o.c||C.wood,[0,0.85,-0.25]);[-0.75,0.75].forEach(x=>part(g,'b',[0.1,0.5,0.5],C.dark,[x,0.25,0]));return g},
 statue:()=>{const g=grp();part(g,'b',[1.6,1.3,1.6],C.stoneD,[0,0.65,0]);const k=chibi({skin:0xd8d2c4,hair:0xd8d2c4,shirt:0xd8d2c4,pants:0xd8d2c4,shoe:0xd8d2c4,hat:'crown',eye:0x9b9484});k.scale.setScalar(1.3);k.position.y=1.3;g.add(k);return g},
 building:o=>{const g=grp();const w=o.w||9,d=o.d||8,h=o.h||5;part(g,'b',[w,h,d],o.wall||C.wall,[0,h/2,0]);
  const r=(d+1)/1.732;part(g,'c',[r,r,w+0.6,3],o.roof||C.roofR,[0,h+r*0.5,0],[-PI/2,0,PI/2]);
  if(o.chimney)part(g,'b',[0.8,1.8,0.8],0xb0644a,[w*0.28,h+1.4,-d*0.15]);
  part(g,'b',[1.5,2.4,0.14],o.door||0x2f6fd6,[0,1.2,d/2+0.04]);part(g,'b',[1.7,0.16,0.18],0xfdf9f2,[0,2.48,d/2+0.06]);part(g,'s',[0.07],C.gold,[0.5,1.2,d/2+0.14]);
  [-1,1].forEach(s=>{part(g,'b',[1.4,1.2,0.12],0xbfe6ff,[s*w*0.3,2.3,d/2+0.05]);part(g,'b',[1.6,0.14,0.2],C.white,[s*w*0.3,1.65,d/2+0.1]);
   if(h>6)part(g,'b',[1.4,1.2,0.12],0xbfe6ff,[s*w*0.3,5.2,d/2+0.05])});
  if(o.pots!==false)[-1,1].forEach(s=>{for(let i=0;i<3;i++){const px=s*w*0.3-0.45+i*0.45;part(g,'c',[0.11,0.08,0.18,10],0x2f6fd6,[px,1.85,d/2+0.12]);part(g,'s',[0.1,8,6],[0xe8394a,0xff7aa8,0xe8394a][i],[px,2.0,d/2+0.12],null,[1,0.7,1]);part(g,'s',[0.08,8,6],0x4fae5b,[px+0.05,1.97,d/2+0.16],null,[1,0.5,1])}});
  if(o.awning){for(let i=0;i<6;i++)part(g,'b',[w*0.8/6,0.1,1.3],i%2?C.white:o.awning,[-w*0.4+w*0.8/6*(i+0.5),3.3,d/2+0.6],[0.35,0,0])}
  if(o.sign)sign(g,o.sign,Math.min(w*0.75,o.sign.length*0.55+1),0.9,o.signbg||'#fffaf0',o.signfg||'#5a3e2b',[0,o.awning?4.05:3.4,d/2+0.12]);
  if(o.cross){const cr=grp();cr.position.set(w/2-0.6,h-0.6,d/2+0.25);part(cr,'b',[0.9,0.3,0.12],0x3ccf6e,null,null,null,{emissive:0x1a7a3a});part(cr,'b',[0.3,0.9,0.12],0x3ccf6e,null,null,null,{emissive:0x1a7a3a});g.add(cr)}
  return g},
 townhall:()=>{const g=grp();part(g,'b',[12,6,8],C.wallY,[0,3,0]);part(g,'b',[12.6,0.6,8.6],C.roofB,[0,6.3,0]);part(g,'b',[3.2,4,3.2],C.wallY,[0,8.6,0]);part(g,'k',[2.7,2.6,4],C.roofB,[0,11.9,0],[0,PI/4,0]);
  part(g,'c',[1.15,1.15,0.12,24],C.white,[0,8.8,1.62],[PI/2,0,0]);part(g,'b',[0.08,0.8,0.06],C.black,[0,9.1,1.72]);part(g,'b',[0.6,0.08,0.06],C.black,[0.25,8.8,1.72]);
  part(g,'b',[1.8,2.8,0.14],C.woodD,[0,1.4,4.05]);for(const x of [-4.2,-2.2,2.2,4.2]){part(g,'b',[1.2,1.6,0.12],0xbfe6ff,[x,3.6,4.05]);part(g,'c',[0.3,0.3,6,10],C.white,[x>0?x+1:x-1,3,4.2])}
  sign(g,'AYUNTAMIENTO',6,0.8,'#fffaf0','#3f5e9e',[0,5.4,4.1]);const f=grp();f.position.set(0,6.6,3.8);part(f,'c',[0.04,0.04,2.4,6],C.dark,[0,1.2,0]);part(f,'b',[1.1,0.36,0.03],0xe8443a,[0.55,2.1,0]);part(f,'b',[1.1,0.3,0.035],0xffd24a,[0.55,2.1,0]);g.add(f);return g},
 kiosk:()=>{const g=grp();part(g,'c',[1.3,1.3,2.3,6],0x5fb07a,[0,1.15,0]);part(g,'k',[1.9,1.1,6],C.roofR,[0,2.85,0]);part(g,'b',[1.6,0.8,0.5],C.white,[0,1.1,1.2]);
  for(let i=0;i<4;i++)part(g,'b',[0.34,0.04,0.45],[0xffffff,0xf2f2f2,0xffe0e0,0xe0f0ff][i],[-0.6+i*0.4,1.53,1.2],[0,0.1*i,0]);return g},
 buzon:()=>{const g=grp();part(g,'c',[0.07,0.07,0.6,8],C.dark,[0,0.3,0]);part(g,'b',[0.6,0.85,0.5],0xffd21f,[0,1.0,0]);part(g,'c',[0.3,0.3,0.6,16,],0xffd21f,[0,1.42,0],[0,0,PI/2],[1,1,1]);part(g,'b',[0.36,0.05,0.04],C.black,[0,1.15,0.26]);return g},
 papelera:()=>{const g=grp();part(g,'c',[0.3,0.25,0.85,14],0x4f9e64,[0,0.43,0]);part(g,'t',[0.3,0.04,6,16],0x3f7e50,[0,0.86,0],[PI/2,0,0]);return g},
 cartel:o=>{const g=grp();[-0.85,0.85].forEach(x=>part(g,'c',[0.06,0.06,2.2,8],C.woodD,[x,1.1,0]));part(g,'b',[2,1.4,0.1],C.wood,[0,1.6,0]);
  picture(g,1.8,1.2,(x,W,H)=>{x.fillStyle='#bfe8a4';x.fillRect(0,0,W,H);x.fillStyle='#f3e1b5';x.fillRect(0,H*0.6,W,H*0.12);x.fillRect(W*0.46,0,W*0.08,H);x.fillStyle='#74cdf2';x.beginPath();x.arc(W/2,H*0.45,14,0,7);x.fill();
   x.fillStyle='#5a3e2b';x.font='bold 15px Nunito, sans-serif';x.fillText('Plaza',W/2-18,H*0.33);x.fillText('Mercado',8,22);x.fillText('Parque',8,H*0.45);x.fillText('Bus',W-40,H*0.9);x.fillText('Casa',10,H*0.88);x.fillText('Café',W-48,24);
   x.fillStyle='#ec5b5b';x.beginPath();x.arc(W*0.38,H*0.4,6,0,7);x.fill()},[0,1.6,0.06]);return g},
 paloma:()=>{const g=grp();part(g,'s',[0.16,10,8],0xb9bcc8,[0,0.18,0],null,[1,0.85,1.4]);part(g,'s',[0.1,10,8],0x8f93a6,[0,0.34,0.17]);part(g,'k',[0.03,0.08,6],C.orange,[0,0.33,0.29],[PI/2,0,0]);part(g,'s',[0.03,6,6],C.black,[0.06,0.37,0.23]);return g},
 dog:o=>{const g=grp();const c=o.c||0xd9a066;part(g,'s',[0.3,12,10],c,[0,0.45,0],null,[1,0.85,1.45]);part(g,'s',[0.26,12,10],c,[0,0.75,0.4]);part(g,'s',[0.12,10,8],0xfff3e6,[0,0.68,0.6],null,[1.1,0.8,1]);part(g,'s',[0.05],C.black,[0,0.72,0.7]);
  [-1,1].forEach(s=>{part(g,'s',[0.1],0x7a5236,[s*0.22,0.82,0.36],null,[0.6,1.4,0.8]);part(g,'s',[0.04],C.black,[s*0.1,0.82,0.6])});[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.07,0.07,0.3,8],c,[a*0.14,0.15,b2*0.25]));
  const t=part(g,'c',[0.04,0.03,0.3,6],c,[0,0.6,-0.45],[-0.7,0,0]);t.name='wag';return g},
 table:o=>{const g=grp();if(o.sq){part(g,'b',[o.w||1.4,0.08,o.d||0.9],o.c||C.wood,[0,0.76,0]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>part(g,'b',[0.08,0.76,0.08],o.c||C.woodD,[a*((o.w||1.4)/2-0.1),0.38,b2*((o.d||0.9)/2-0.1)]))}
  else{part(g,'c',[0.6,0.6,0.06,20],o.c||C.white,[0,0.76,0]);part(g,'c',[0.05,0.05,0.76,8],C.dark,[0,0.38,0]);part(g,'c',[0.3,0.3,0.04,12],C.dark,[0,0.02,0])}return g},
 chair:o=>{const g=grp();const c=o.c||C.wood;part(g,'b',[0.46,0.06,0.46],c,[0,0.46,0]);part(g,'b',[0.46,0.5,0.06],c,[0,0.72,-0.2]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>part(g,'b',[0.05,0.46,0.05],C.dark,[a*0.19,0.23,b2*0.19]));return g},
 sombrilla:o=>{const g=grp();part(g,'c',[0.04,0.04,2.4,6],C.white,[0,1.2,0]);part(g,'k',[1.5,0.6,8],o.c||0xff8a7a,[0,2.4,0]);part(g,'k',[1.52,0.3,8],C.white,[0,2.25,0],[0,PI/8,0]);return g},
 cup:o=>{const g=grp();part(g,'c',[0.075,0.06,0.1,12],o.c||C.white,[0,0.05,0]);part(g,'c',[0.065,0.065,0.01,12],o.fill||0x8a5a3a,[0,0.095,0]);part(g,'t',[0.035,0.012,6,10],o.c||C.white,[0.08,0.05,0]);part(g,'c',[0.12,0.12,0.012,14],C.white,[0,0.003,0]);return g},
 glass:o=>{const g=grp();part(g,'c',[0.06,0.05,0.16,12],0xdff6ff,[0,0.08,0],null,null,{transparent:true,opacity:0.6});part(g,'c',[0.052,0.048,o.full===false?0.01:0.12,12],o.fill||0xbfeaff,[0,o.full===false?0.01:0.065,0]);return g},
 spoon:()=>{const g=grp();part(g,'b',[0.02,0.01,0.16],C.metal,[0,0.01,0]);part(g,'s',[0.025,8,6],C.metal,[0,0.01,0.09],null,[1,0.3,1.4]);return g},
 plate:o=>{const g=grp();part(g,'c',[0.2,0.15,0.03,18],o.c||C.white,[0,0.015,0]);if(o.food)part(g,'s',[0.09,10,8],o.food,[0,0.06,0],null,[1.4,0.6,1]);return g},
 sandwich:()=>{const g=grp();part(g,'c',[0.07,0.07,0.34,10],0xe9b872,[0,0.08,0],[0,0,PI/2]);part(g,'b',[0.3,0.03,0.1],0x7ac46a,[0,0.07,0]);return g},
 sugar:()=>{const g=grp();part(g,'c',[0.07,0.07,0.1,12],C.white,[0,0.05,0]);part(g,'s',[0.06,8,6],C.white,[0,0.11,0],null,[1,0.5,1]);return g},
 stall:o=>{const g=grp();part(g,'b',[2.6,0.12,1.2],C.wood,[0,0.9,0]);part(g,'b',[2.6,0.8,0.08],C.woodD,[0,0.45,0.58]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>part(g,'c',[0.05,0.05,2.4,6],C.white,[a*1.25,1.2,b2*0.55]));
  for(let i=0;i<6;i++)part(g,'b',[2.8/6,0.08,1.6],i%2?C.white:(o.c||C.red),[-1.4+2.8/6*(i+0.5),2.45,0.1],[0.2,0,0]);return g},
 crate:o=>{const g=grp();part(g,'b',[0.75,0.25,0.55],C.wood,[0,0.125,0]);const f=FRUIT[o.f]||FRUIT.apple;f(g);return g},
 balanza:()=>{const g=grp();part(g,'b',[0.4,0.15,0.3],C.white,[0,0.075,0]);part(g,'c',[0.04,0.04,0.15,8],C.metal,[0,0.22,0]);part(g,'c',[0.2,0.18,0.03,16],C.metal,[0,0.3,0]);part(g,'b',[0.15,0.08,0.01],0x9fe6a0,[0,0.08,0.151]);return g},
 basket:()=>{const g=grp();part(g,'c',[0.3,0.22,0.28,14],0xc9965a,[0,0.14,0]);part(g,'t',[0.25,0.025,6,16,PI],0xa87a45,[0,0.28,0]);for(let i=0;i<4;i++)part(g,'s',[0.08,8,6],[C.red,C.orange,C.yellow,0x8bd36a][i],[Math.cos(i*1.6)*0.13,0.3,Math.sin(i*1.6)*0.1]);return g},
 car:o=>{const g=grp();const c=o.c||0xff7f7f;part(g,'b',[1.8,0.6,3.4],c,[0,0.6,0]);part(g,'b',[1.6,0.6,1.8],c,[0,1.15,-0.2]);part(g,'b',[1.62,0.45,1.5],0xcdefff,[0,1.17,-0.2]);
  [[-1,1.1],[1,1.1],[-1,-1.1],[1,-1.1]].forEach(([a,b2])=>part(g,'c',[0.36,0.36,0.25,14],C.black,[a*0.88,0.36,b2],[0,0,PI/2]));part(g,'s',[0.12,8,6],0xfff3a0,[-0.6,0.65,1.7]);part(g,'s',[0.12,8,6],0xfff3a0,[0.6,0.65,1.7]);return g},
 bike:o=>{const g=grp();[-0.55,0.55].forEach(z=>part(g,'t',[0.33,0.04,6,18],C.black,[0,0.36,z],[0,PI/2,0]));part(g,'b',[0.05,0.05,1.0],o.c||0x3fa9f5,[0,0.6,0],[0.25,0,0]);part(g,'b',[0.05,0.5,0.05],o.c||0x3fa9f5,[0,0.6,-0.2]);
  part(g,'b',[0.1,0.05,0.25],C.black,[0,0.88,-0.22]);part(g,'b',[0.5,0.04,0.04],C.dark,[0,0.95,0.45]);part(g,'c',[0.025,0.025,0.55,6],C.dark,[0,0.68,0.5]);return g},
 semaforo:()=>{const g=grp();part(g,'c',[0.07,0.07,3,8],C.dark,[0,1.5,0]);part(g,'b',[0.42,1.15,0.32],0x2e3440,[0,3.1,0]);
  [['r',0xff4d4d,3.45],['y',0xffc83d,3.1],['g',0x3ddc7b,2.75]].forEach(([n,c,y])=>{const m=part(g,'s',[0.13,10,8],c,[0,y,0.16],null,[1,1,0.5],{emissive:0x000000});m.material=m.material.clone();m.name='L'+n});return g},
 senal:()=>{const g=grp();part(g,'c',[0.05,0.05,2.4,8],C.metal,[0,1.2,0]);sign(g,'P',0.7,0.7,'#2f6fd6','#ffffff',[0,2.35,0.03],null,0.7);part(g,'b',[0.75,0.06,0.02],0xe84040,[0,2.35,0.045],[0,0,-PI/4]);return g},
 busstop:()=>{const g=grp();part(g,'b',[3.6,0.12,1.6],0x3cb4a8,[0,2.6,0]);[-1.7,1.7].forEach(x=>part(g,'b',[0.1,2.6,0.1],C.dark,[x,1.3,-0.7]));part(g,'b',[3.4,1.8,0.06],0xd6f3ff,[0,1.5,-0.72],null,null,{transparent:true,opacity:0.55});
  part(g,'b',[2.4,0.1,0.45],C.wood,[0,0.55,-0.4]);part(g,'c',[0.05,0.05,3.2,8],C.dark,[2.1,1.6,0.6]);sign(g,'BUS 612',1.2,0.5,'#3cb4a8','#ffffff',[2.1,3.0,0.65],null,0.5);
  picture(g,0.9,1.1,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#3cb4a8';x.fillRect(0,0,W,40);x.fillStyle='#fff';x.font='bold 22px Nunito';x.fillText('HORARIO',20,28);x.fillStyle='#333';x.font='18px Nunito';['Pueblo  :00','Campo  :10','Desierto :20','Pueblo  :30'].forEach((t,i)=>x.fillText(t,16,74+i*44))},[-1.0,1.5,-0.68]);return g},
 crosswalk:()=>{const g=grp();for(let i=0;i<6;i++){const m=part(g,'p',[0.6,6.4],C.white,[-1.75+i*0.7,0.02,0],[-PI/2,0,0]);m.castShadow=false}return g},
 bus:()=>{const g=grp();part(g,'b',[2.6,2.4,9],0x3cb4a8,[0,1.6,0]);part(g,'b',[2.64,0.8,8.2],0xd8f4ff,[0,2.1,-0.2]);part(g,'b',[2.4,0.9,0.06],0xd8f4ff,[0,2.1,4.52]);part(g,'b',[2.66,0.25,9.04],C.white,[0,1.45,0]);
  [[-1,3],[1,3],[-1,-3],[1,-3]].forEach(([a,b2])=>part(g,'c',[0.5,0.5,0.35,16],C.black,[a*1.25,0.5,b2],[0,0,PI/2]));sign(g,'612 · PUEBLO ESTRELLA',2.2,0.35,'#20302e','#ffe680',[0,2.75,4.53],null,0.6);
  part(g,'s',[0.15,8,6],0xfff3a0,[-0.9,0.9,4.5]);part(g,'s',[0.15,8,6],0xfff3a0,[0.9,0.9,4.5]);return g},
 rosebush:o=>{const g=grp();part(g,'s',[0.65,12,10],0x4c9e57,[0,0.5,0],null,[1.2,0.85,1]);for(let i=0;i<8;i++){const a=i*0.8;part(g,'s',[0.12,8,6],o.c||0xe8475f,[Math.cos(a)*0.55,0.65+Math.sin(i*1.7)*0.2,Math.sin(a)*0.45])}return g},
 rose:o=>{const g=grp();part(g,'c',[0.025,0.03,0.6,6],0x3f8e4a,[0,0.3,0]);part(g,'s',[0.07,8,6],0x5bb062,[0.06,0.3,0],null,[1.6,0.5,0.8]);
  const h=grp();h.position.y=0.66;g.add(h);part(h,'s',[0.13,12,10],o.c||0xe23b52,[0,0,0]);for(let i=0;i<5;i++){const a=i/5*PI*2;part(h,'s',[0.09,8,6],o.c||0xe23b52,[Math.cos(a)*0.1,0.02,Math.sin(a)*0.1],null,[1,1.2,0.6])}
  if(o.face){part(h,'s',[0.022],C.black,[-0.05,0.0,0.13]);part(h,'s',[0.022],C.black,[0.05,0.0,0.13])}g.userData.head=h;return g},
 dome:()=>{const g=grp();part(g,'h',[0.4],0xdff6ff,[0,0,0],null,[1,1.4,1],{transparent:true,opacity:0.35});part(g,'s',[0.06],0xdff6ff,[0,0.58,0],null,null,{transparent:true,opacity:0.6});return g},
 screen:()=>{const g=grp();[-0.42,0,0.42].forEach((x,i)=>part(g,'b',[0.42,1.0,0.04],[0xfbe7c6,0xf6d6a8,0xfbe7c6][i],[x,0.55,Math.abs(x)*0.25],[0,i===0?0.6:i===2?-0.6:0,0]));return g},
 wateringcan:()=>{const g=grp();part(g,'c',[0.16,0.18,0.28,14],0x6ab0e6,[0,0.14,0]);part(g,'c',[0.025,0.04,0.35,8],0x6ab0e6,[0.2,0.22,0],[0,0,-0.9]);part(g,'t',[0.1,0.02,6,12,PI],0x4f8fc4,[0,0.3,0]);return g},
 caterpillar:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'s',[0.07,8,6],i%2?0x9be15d:0x7cc84a,[0,0.07,-i*0.11]);part(g,'s',[0.02],C.black,[0.03,0.11,0.06]);part(g,'s',[0.02],C.black,[-0.03,0.11,0.06]);return g},
 butterfly:o=>{const g=grp();const w=grp();w.name='wings';g.add(w);[-1,1].forEach(s=>{const x=part(w,'s',[0.16,8,6],o.c||0xffb3e0,[s*0.15,0,0],null,[1,0.15,0.8]);x.name='w'+s});part(g,'c',[0.02,0.02,0.2,6],C.dark,[0,0,0],[PI/2,0,0]);return g},
 pond:()=>{const g=grp();const m=part(g,'q',[3.2,32],C.water,[0,0.03,0],[-PI/2,0,0]);m.castShadow=false;part(g,'t',[3.2,0.25,6,32],C.stone,[0,0.05,0],[PI/2,0,0]);for(let i=0;i<3;i++)part(g,'c',[0.3,0.3,0.03,10],0x5fb062,[Math.cos(i*2)*2,0.05,Math.sin(i*2)*1.8]);return g},
 duck:()=>{const g=grp();part(g,'s',[0.22,10,8],C.white,[0,0.15,0],null,[1,0.7,1.3]);part(g,'s',[0.14,10,8],C.white,[0,0.38,0.2]);part(g,'b',[0.1,0.05,0.14],C.orange,[0,0.36,0.36]);part(g,'s',[0.025],C.black,[0.07,0.42,0.28]);return g},
 swing:()=>{const g=grp();[-1.2,1.2].forEach(x=>{part(g,'c',[0.06,0.06,2.6,8],0xec7a5a,[x,1.25,0.4],[-0.15,0,0]);part(g,'c',[0.06,0.06,2.6,8],0xec7a5a,[x,1.25,-0.4],[0.15,0,0])});part(g,'c',[0.06,0.06,2.5,8],0xec7a5a,[0,2.5,0],[0,0,PI/2]);
  const s=grp();s.name='seat';s.position.set(0,2.5,0);g.add(s);[-0.25,0.25].forEach(x=>part(s,'c',[0.015,0.015,1.8,4],C.dark,[x,-0.9,0]));part(s,'b',[0.6,0.06,0.3],0x5ab0ea,[0,-1.8,0]);return g},
 slide:()=>{const g=grp();part(g,'b',[0.8,0.08,3],0xffc94d,[0,1.0,0.6],[-0.55,0,0]);part(g,'b',[0.8,1.6,0.8],0x5ab0ea,[0,0.8,-1.4]);for(let i=0;i<4;i++)part(g,'b',[0.6,0.06,0.15],C.white,[0,0.3+i*0.4,-1.9]);return g},
 shovel:()=>{const g=grp();part(g,'c',[0.025,0.025,1.0,6],C.wood,[0,0.6,0],[0.2,0,0]);part(g,'b',[0.22,0.28,0.03],C.metal,[0,0.12,-0.1],[0.2,0,0]);return g},
 seedbag:()=>{const g=grp();part(g,'b',[0.3,0.4,0.15],0xe8d2a0,[0,0.2,0]);for(let i=0;i<4;i++)part(g,'s',[0.03,6,4],0x7a5236,[0.2+i*0.04,0.03,0.1-i*0.05]);return g},
 bee:()=>{const g=grp();part(g,'s',[0.08,8,6],C.yellow,[0,0,0],null,[1,0.9,1.3]);part(g,'t',[0.07,0.015,4,12],C.black,[0,0,0.02]);[-1,1].forEach(s=>part(g,'s',[0.05,6,4],0xffffff,[s*0.06,0.07,0],null,[1,0.3,0.7],{transparent:true,opacity:0.7}));return g},
 flowerbed:o=>{const g=grp();part(g,'b',[o.w||3,0.3,o.d||1.2],0x8a5a3b,[0,0.15,0]);for(let i=0;i<14;i++)part(g,'s',[0.1,8,6],[0xff8fb1,C.yellow,0xffffff,0xb48bff][i%4],[(Math.random()-0.5)*(o.w||3)*0.9,0.4,(Math.random()-0.5)*(o.d||1.2)*0.8]);return g},
 // Innenraum
 room:o=>{const g=grp();const w=o.w,d=o.d;const fl=part(g,'b',[w,0.2,d],o.floor||0xe9c9a0,[0,-0.1,0]);fl.castShadow=false;part(g,'b',[w,o.h||3.2,0.3],o.wall||C.wall,[0,(o.h||3.2)/2,-d/2-0.15]);
  [-1,1].forEach(s=>part(g,'b',[0.3,o.h||3.2,d],o.wall||C.wall,[s*(w/2+0.15),(o.h||3.2)/2,0]));part(g,'b',[w+0.6,0.4,0.3],o.trim||C.wood,[0,0.2,-d/2-0.1]);return g},
 wall:o=>{const g=grp();part(g,'b',[o.w||0.2,o.h||2.4,o.d||4],o.c||C.wall,[0,(o.h||2.4)/2,0]);return g},
 fridge:()=>{const g=grp();part(g,'b',[0.85,1.9,0.7],0xf4f8fb,[0,0.95,0]);part(g,'b',[0.86,0.03,0.71],0xc9d3de,[0,1.25,0]);part(g,'b',[0.05,0.4,0.05],C.metal,[0.33,1.5,0.37]);part(g,'b',[0.05,0.3,0.05],C.metal,[0.33,0.9,0.37]);
  part(g,'s',[0.05],C.red,[-0.2,1.6,0.36]);part(g,'s',[0.05],C.yellow,[-0.05,1.45,0.36]);return g},
 stove:()=>{const g=grp();part(g,'b',[0.85,0.9,0.7],0xf4f8fb,[0,0.45,0]);part(g,'b',[0.86,0.04,0.71],C.dark,[0,0.92,0]);[[-0.2,-0.15],[0.2,-0.15],[-0.2,0.15],[0.2,0.15]].forEach(([x,z])=>part(g,'t',[0.1,0.02,6,14],C.black,[x,0.95,z],[PI/2,0,0]));
  part(g,'b',[0.6,0.4,0.03],0x333344,[0,0.45,0.36]);return g},
 pan:()=>{const g=grp();part(g,'c',[0.2,0.17,0.06,16],C.dark,[0,0.03,0]);part(g,'c',[0.025,0.025,0.35,6],C.woodD,[0.33,0.05,0],[0,0,PI/2]);part(g,'s',[0.06,8,6],C.white,[0,0.06,0],null,[1.4,0.3,1.4]);part(g,'s',[0.03,8,6],C.yellow,[0,0.08,0]);return g},
 pot:()=>{const g=grp();part(g,'c',[0.18,0.18,0.24,16],0xd04848,[0,0.12,0]);part(g,'c',[0.19,0.19,0.03,16],0xb83a3a,[0,0.25,0]);part(g,'s',[0.03],C.dark,[0,0.28,0]);return g},
 counter:o=>{const g=grp();part(g,'b',[o.w||1.6,0.9,0.7],o.c||0xe6d2b5,[0,0.45,0]);part(g,'b',[(o.w||1.6)+0.05,0.06,0.75],o.top||0xf7f3ec,[0,0.93,0]);if(o.sink){part(g,'b',[0.6,0.04,0.45],C.metal,[0,0.965,0]);part(g,'c',[0.03,0.03,0.3,6],C.metal,[0,1.1,-0.25]);part(g,'c',[0.025,0.025,0.18,6],C.metal,[0,1.25,-0.17],[PI/2,0,0])}return g},
 knife:()=>{const g=grp();part(g,'b',[0.03,0.01,0.12],C.dark,[0,0.01,-0.06]);part(g,'b',[0.035,0.005,0.16],C.metal,[0,0.01,0.08]);return g},
 fork:()=>{const g=grp();part(g,'b',[0.02,0.01,0.16],C.metal,[0,0.01,0]);for(let i=0;i<3;i++)part(g,'b',[0.006,0.008,0.06],C.metal,[-0.012+i*0.012,0.01,0.1]);return g},
 egg:()=>{const g=grp();part(g,'c',[0.12,0.1,0.06,12],0xc9965a,[0,0.03,0]);for(let i=0;i<3;i++)part(g,'s',[0.045,8,6],0xfff8ec,[-0.05+i*0.05,0.08,0],null,[1,1.3,1]);return g},
 milk:()=>{const g=grp();part(g,'b',[0.12,0.25,0.12],C.white,[0,0.125,0]);part(g,'b',[0.122,0.08,0.122],0x5ab0ea,[0,0.12,0]);part(g,'k',[0.09,0.06,4],C.white,[0,0.28,0],[0,PI/4,0]);return g},
 cheese:()=>{const g=grp();part(g,'c',[0.16,0.16,0.1,3],0xffd75e,[0,0.05,0]);part(g,'s',[0.02],0xe8b840,[0.05,0.1,0]);return g},
 microwave:()=>{const g=grp();part(g,'b',[0.55,0.32,0.38],0x5a5f6e,[0,0.16,0]);part(g,'b',[0.35,0.22,0.02],0x2a2e3a,[-0.06,0.16,0.2]);part(g,'b',[0.08,0.2,0.02],0x9fe6a0,[0.19,0.16,0.2]);return g},
 sofa:o=>{const g=grp();const c=o.c||0x8fb8e8;part(g,'b',[2.2,0.45,0.9],c,[0,0.3,0]);part(g,'b',[2.2,0.6,0.25],c,[0,0.7,-0.35]);[-1,1].forEach(s=>part(g,'b',[0.25,0.55,0.9],c,[s*1.1,0.45,0]));part(g,'s',[0.2,8,6],0xffd0e0,[-0.6,0.65,-0.1],null,[1,1,0.5]);return g},
 tv:()=>{const g=grp();part(g,'b',[1.6,0.5,0.4],C.woodD,[0,0.25,0]);part(g,'b',[1.3,0.78,0.06],C.black,[0,0.95,0]);part(g,'b',[1.2,0.68,0.01],0x6fd0ff,[0,0.95,0.035]);return g},
 armchair:o=>{const g=grp();const c=o.c||0xf2a65a;part(g,'b',[0.9,0.45,0.85],c,[0,0.3,0]);part(g,'b',[0.9,0.65,0.22],c,[0,0.75,-0.32]);[-1,1].forEach(s=>part(g,'b',[0.18,0.55,0.85],c,[s*0.45,0.45,0]));return g},
 lamp:()=>{const g=grp();part(g,'c',[0.2,0.2,0.04,12],C.dark,[0,0.02,0]);part(g,'c',[0.025,0.025,1.5,6],C.dark,[0,0.77,0]);const s=part(g,'c',[0.15,0.28,0.32,14,],0xfff1c4,[0,1.55,0],null,null,{emissive:0x332a10});return g},
 rug:o=>{const g=grp();const m=part(g,'c',[o.r||1.2,o.r||1.2,0.02,28],o.c||0xf6b6c8,[0,0.01,0]);m.castShadow=false;part(g,'t',[(o.r||1.2)*0.75,0.03,4,28],C.white,[0,0.02,0],[PI/2,0,0]);return g},
 shelf:o=>{const g=grp();const w=o.w||2,h=o.h||2.2;part(g,'b',[w,h,0.4],o.c||C.wood,[0,h/2,0]);for(let i=1;i<4;i++)part(g,'b',[w-0.1,0.05,0.38],C.woodD,[0,i*h/4,0.03]);
  if(o.books!==false)for(let r=0;r<3;r++)for(let i=0;i<Math.floor(w*5);i++)if(Math.random()>0.2)part(g,'b',[0.12,0.34+Math.random()*0.1,0.28],[C.red,C.blue,C.yellow,0x8bd36a,C.purple,C.orange][(i+r)%6],[-w/2+0.15+i*0.19,r*h/4+0.24,0.05]);return g},
 book:o=>{const g=grp();part(g,'b',[0.35,0.06,0.48],o.c||0x3f6fd6,[0,0.03,0]);part(g,'b',[0.33,0.05,0.46],C.cream,[0.01,0.03,0]);return g},
 plant:()=>{const g=grp();part(g,'c',[0.2,0.15,0.35,12],0xd9774f,[0,0.175,0]);for(let i=0;i<5;i++)part(g,'s',[0.16,8,6],C.leaf,[Math.cos(i*1.3)*0.12,0.5+i*0.08,Math.sin(i*1.3)*0.12],null,[0.7,1.3,0.7]);return g},
 painting:o=>{const g=grp();part(g,'b',[1.3,1.0,0.06],C.gold,[0,0,0]);picture(g,1.15,0.85,o.draw,[0,0,0.04]);return g},
 bed:o=>{const g=grp();part(g,'b',[1.3,0.35,2.1],C.wood,[0,0.25,0]);part(g,'b',[1.3,0.9,0.1],C.wood,[0,0.55,-1.0]);part(g,'b',[1.2,0.2,1.95],C.white,[0,0.5,0]);return g},
 pillow:()=>{const g=grp();part(g,'s',[0.3,10,8],0xfff6f0,[0,0.08,0],null,[1.3,0.35,0.7]);return g},
 blanket:o=>{const g=grp();part(g,'b',[1.25,0.08,1.2],o.c||0x8fd0b0,[0,0.04,0]);return g},
 wardrobe:()=>{const g=grp();part(g,'b',[1.4,2.2,0.6],0xd9b48a,[0,1.1,0]);part(g,'b',[0.02,2.0,0.02],C.woodD,[0,1.1,0.31]);[-0.1,0.1].forEach(x=>part(g,'s',[0.04],C.gold,[x,1.1,0.32]));return g},
 clothes:()=>{const g=grp();part(g,'b',[0.4,0.08,0.35],0xe87878,[0,0.04,0]);part(g,'b',[0.38,0.07,0.3],0x6fa8e0,[0.02,0.11,0]);part(g,'b',[0.35,0.06,0.3],0xf2f2f2,[-0.02,0.17,0]);return g},
 scarfhook:()=>{const g=grp();part(g,'b',[0.5,0.08,0.06],C.woodD,[0,1.6,0]);part(g,'b',[0.12,0.9,0.04],0xffd23f,[0,1.15,0.05]);part(g,'b',[0.12,0.7,0.04],0xffd23f,[0.08,1.2,0.07],[0,0,0.1]);return g},
 alarm:()=>{const g=grp();part(g,'c',[0.1,0.1,0.06,14],C.red,[0,0.12,0],[PI/2,0,0]);part(g,'c',[0.08,0.08,0.01,14],C.white,[0,0.12,0.035],[PI/2,0,0]);[-1,1].forEach(s=>part(g,'s',[0.04,8,6],C.gold,[s*0.07,0.21,0]));return g},
 shower:()=>{const g=grp();part(g,'b',[1,0.1,1],C.white,[0,0.05,0]);part(g,'c',[0.03,0.03,2.1,6],C.metal,[0.4,1.05,-0.4]);part(g,'c',[0.12,0.08,0.06,12],C.metal,[0.25,2.05,-0.25]);part(g,'b',[0.02,1.8,1],0xdff6ff,[-0.5,1,0],null,null,{transparent:true,opacity:0.4});return g},
 bathtub:()=>{const g=grp();part(g,'b',[1.7,0.6,0.8],C.white,[0,0.3,0]);part(g,'b',[1.5,0.05,0.6],0xbfeaff,[0,0.56,0]);part(g,'duck'==='x'?'s':'s',[0.07],C.yellow,[0.3,0.62,0]);return g},
 sink:()=>{const g=grp();part(g,'c',[0.1,0.14,0.8,10],C.white,[0,0.4,0]);part(g,'c',[0.3,0.2,0.18,16],C.white,[0,0.88,0]);part(g,'c',[0.02,0.02,0.15,6],C.metal,[0,1.02,-0.15]);return g},
 mirror:()=>{const g=grp();part(g,'b',[0.7,0.9,0.05],C.wood,[0,0,0]);part(g,'b',[0.6,0.8,0.02],0xcfeeff,[0,0,0.03]);return g},
 soap:()=>{const g=grp();part(g,'b',[0.12,0.05,0.08],0xff9fc9,[0,0.025,0]);for(let i=0;i<3;i++)part(g,'s',[0.025,6,4],0xffffff,[0.03*i,0.07,0],null,null,{transparent:true,opacity:0.7});return g},
 towel:()=>{const g=grp();part(g,'b',[0.6,0.04,0.04],C.metal,[0,1.3,0]);part(g,'b',[0.5,0.7,0.05],0x6ab0e6,[0,1.0,0.03]);return g},
 toothbrush:()=>{const g=grp();part(g,'c',[0.04,0.04,0.12,8],0xdff6ff,[0,0.06,0]);part(g,'b',[0.015,0.2,0.015],0x5ab0ea,[0.01,0.18,0],[0,0,0.15]);return g},
 toilet:()=>{const g=grp();part(g,'c',[0.22,0.17,0.4,14],C.white,[0,0.2,0.1]);part(g,'c',[0.25,0.25,0.05,14],C.white,[0,0.42,0.1]);part(g,'b',[0.45,0.5,0.2],C.white,[0,0.6,-0.2]);return g},
 desk:o=>{const g=grp();part(g,'b',[1.4,0.08,0.75],o.c||C.wood,[0,0.76,0]);part(g,'b',[0.45,0.72,0.7],o.c||C.wood,[0.45,0.36,0]);[-1,1].forEach(z=>part(g,'b',[0.06,0.72,0.06],C.woodD,[-0.62,0.36,z*0.3]));part(g,'s',[0.03],C.gold,[0.45,0.5,0.36]);return g},
 drawing:o=>{const g=grp();picture(g,0.42,0.3,o.draw,[0,0.005,0],[-PI/2,0,0]);return g},
 pencil:()=>{const g=grp();part(g,'c',[0.012,0.012,0.18,6],C.yellow,[0,0.012,0],[0,0,PI/2]);part(g,'k',[0.012,0.03,6],0xf2d2a9,[0.105,0.012,0],[0,0,-PI/2]);return g},
 paper:()=>{const g=grp();part(g,'b',[0.3,0.01,0.4],C.white,[0,0.005,0]);return g},
 sheepbox:()=>{const g=grp();part(g,'b',[0.5,0.32,0.36],0xd8b27a,[0,0.16,0]);[-0.12,0,0.12].forEach(x=>part(g,'c',[0.03,0.03,0.01,8],C.dark,[x,0.2,0.181],[PI/2,0,0]));part(g,'b',[0.52,0.04,0.38],0xc79e66,[0,0.33,0]);return g},
 oven:()=>{const g=grp();part(g,'b',[2,1.7,1.3],0xc8735a,[0,0.85,0]);part(g,'h',[1,PI/2],0xc8735a,[0,1.7,0],null,[1,0.7,0.65]);part(g,'c',[0.45,0.45,0.1,16,],C.dark,[0,0.9,0.62],[PI/2,0,0]);
  part(g,'s',[0.28,10,8],0xffa040,[0,0.85,0.6],null,[1,0.6,0.3],{emissive:0xcc5500});part(g,'c',[0.2,0.2,1.2,10],0xa65d48,[0.6,2.4,-0.3]);return g},
 shopcounter:o=>{const g=grp();part(g,'b',[o.w||3,1,0.8],o.c||0xf0c98f,[0,0.5,0]);part(g,'b',[(o.w||3)+0.1,0.08,0.9],C.white,[0,1.04,0]);part(g,'b',[(o.w||3)-0.2,0.4,0.6],0xdff6ff,[0,1.28,0],null,null,{transparent:true,opacity:0.4});return g},
 baguette:()=>{const g=grp();part(g,'c',[0.07,0.06,0.6,10],0xe0a85c,[0,0.07,0],[0,0,PI/2]);for(let i=0;i<3;i++)part(g,'b',[0.08,0.02,0.04],0xf2d3a0,[-0.15+i*0.15,0.135,0],[0,0.5,0]);return g},
 croissant:()=>{const g=grp();part(g,'t',[0.1,0.055,8,12,PI*1.3],0xe3a24f,[0,0.055,0],[PI/2,0,0]);return g},
 muffin:()=>{const g=grp();part(g,'c',[0.08,0.06,0.08,12],0xff9fc9,[0,0.04,0]);part(g,'s',[0.09,10,8],0xd99a5a,[0,0.1,0],null,[1,0.7,1]);return g},
 cake:()=>{const g=grp();part(g,'c',[0.3,0.3,0.22,18],0xffc9d9,[0,0.11,0]);part(g,'c',[0.31,0.31,0.05,18],C.white,[0,0.23,0]);for(let i=0;i<6;i++){const a=i/6*PI*2;part(g,'s',[0.04],C.red,[Math.cos(a)*0.22,0.28,Math.sin(a)*0.22])}return g},
 cookies:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'c',[0.08,0.08,0.025,12],0xd9a35f,[0,0.015+i*0.027,0],[0,i,0]);for(let i=0;i<3;i++)part(g,'s',[0.015,6,4],0x4a2a1a,[Math.cos(i*2)*0.04,0.12,Math.sin(i*2)*0.04]);return g},
 flour:()=>{const g=grp();part(g,'s',[0.3,12,10],0xf3ead8,[0,0.3,0],null,[1,1.2,0.8]);part(g,'c',[0.12,0.18,0.12,8],0xf3ead8,[0,0.68,0]);part(g,'c',[0.13,0.13,0.03,8],0xc9965a,[0,0.66,0]);return g},
 register:()=>{const g=grp();part(g,'b',[0.5,0.25,0.4],0x5a6d8e,[0,0.125,0]);part(g,'b',[0.4,0.22,0.06],0x2a2e3a,[0,0.38,-0.05],[-0.4,0,0]);part(g,'b',[0.34,0.14,0.01],0x9fe6a0,[0,0.38,-0.01],[-0.4,0,0]);return g},
 coins:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'c',[0.05,0.05,0.012,14],C.gold,[Math.cos(i*1.7)*0.06,0.006+(i>2?0.012:0),Math.sin(i*1.7)*0.06]);return g},
 bag:()=>{const g=grp();part(g,'b',[0.3,0.38,0.18],0xd9b07a,[0,0.19,0]);part(g,'t',[0.07,0.012,4,10,PI],0xb98a52,[0,0.38,0]);part(g,'c',[0.06,0.06,0.35,8],0xe0a85c,[0.06,0.4,0],[0.2,0,0.1]);return g},
 pills:()=>{const g=grp();part(g,'c',[0.16,0.16,0.3,16],0xdff6ff,[0,0.15,0],null,null,{transparent:true,opacity:0.45});for(let i=0;i<14;i++)part(g,'s',[0.035,6,4],[C.red,C.yellow,0x7bd3a0,C.blue][i%4],[Math.cos(i*2.1)*0.08,0.04+Math.floor(i/5)*0.06,Math.sin(i*2.1)*0.08],null,[1,0.6,1.4]);part(g,'c',[0.17,0.17,0.05,16],C.white,[0,0.32,0]);return g},
 syrup:()=>{const g=grp();part(g,'c',[0.07,0.07,0.2,12],0x9a4a2a,[0,0.1,0]);part(g,'c',[0.03,0.03,0.06,8],C.white,[0,0.23,0]);part(g,'b',[0.1,0.08,0.005],C.white,[0,0.1,0.07]);return g},
 thermo:()=>{const g=grp();part(g,'c',[0.015,0.015,0.22,6],C.white,[0,0.015,0],[0,0,PI/2]);part(g,'s',[0.025,6,4],C.red,[-0.11,0.015,0]);part(g,'c',[0.006,0.006,0.12,4],C.red,[-0.05,0.02,0],[0,0,PI/2]);return g},
 plasters:()=>{const g=grp();part(g,'b',[0.22,0.06,0.14],0xffffff,[0,0.03,0]);part(g,'b',[0.15,0.01,0.05],0xf2c9a0,[0,0.065,0]);part(g,'b',[0.05,0.012,0.05],0xffffff,[0,0.068,0]);return g},
 boxes:o=>{const g=grp();for(let i=0;i<3;i++)part(g,'b',[0.22,0.15,0.12],[C.white,0xe8f4ff,0xfff0e0][i],[i*0.24-0.24,0.075,0]);part(g,'b',[0.15,0.04,0.005],0x3ccf6e,[-0.24,0.08,0.061]);return g},
 globe:()=>{const g=grp();part(g,'c',[0.15,0.18,0.05,12],C.woodD,[0,0.025,0]);part(g,'c',[0.02,0.02,0.3,6],C.gold,[0,0.17,0]);part(g,'s',[0.22,16,12],0x5aa9e6,[0,0.45,0]);
  for(let i=0;i<4;i++)part(g,'s',[0.09,8,6],0x7cc85a,[Math.cos(i*1.6)*0.16,0.45+Math.sin(i*2.3)*0.1,Math.sin(i*1.6)*0.16],null,[1,0.7,0.4]);part(g,'t',[0.25,0.01,4,20,PI],C.gold,[0,0.45,0],[0,0,PI/2]);return g},
 notebook:()=>{const g=grp();part(g,'b',[0.22,0.02,0.3],0xff8a7a,[0,0.01,0]);part(g,'b',[0.2,0.021,0.28],C.white,[0.01,0.012,0]);return g},
 quill:()=>{const g=grp();part(g,'c',[0.05,0.06,0.08,10],0x2a2e5a,[0,0.04,0]);part(g,'k',[0.02,0.3,6],C.white,[0.02,0.22,0],[0,0,-0.3],[1,1,0.3]);return g},
 computer:()=>{const g=grp();part(g,'b',[0.6,0.4,0.04],C.dark,[0,0.35,0]);part(g,'b',[0.54,0.34,0.01],0x9fd8ff,[0,0.35,0.025]);part(g,'c',[0.03,0.03,0.15,6],C.dark,[0,0.1,0]);part(g,'b',[0.45,0.02,0.15],C.grey,[0,0.01,0.25]);return g},
 telescope:o=>{const g=grp();const s=o.big?2.2:1;[0,2.1,4.2].forEach(a=>part(g,'c',[0.025*s,0.025*s,1.2*s,6],C.woodD,[Math.cos(a)*0.25*s,0.55*s,Math.sin(a)*0.25*s],[Math.sin(a)*0.25,0,-Math.cos(a)*0.25]));
  part(g,'c',[0.08*s,0.12*s,1.0*s,14],o.big?C.white:0xc9a14a,[0,1.25*s,0],[0.9,0,0]);part(g,'c',[0.13*s,0.13*s,0.1*s,14],C.dark,[0,1.55*s,-0.39*s],[0.9,0,0]);return g},
 poster:o=>{const g=grp();picture(g,o.w||1,o.h||1.3,o.draw,[0,0,0]);return g},
 // Bus innen
 bseat:()=>{const g=grp();part(g,'b',[0.9,0.1,0.5],0x3f6fd6,[0,0.5,0]);part(g,'b',[0.9,0.7,0.1],0x3f6fd6,[0,0.85,-0.22]);part(g,'b',[0.08,0.5,0.4],C.metal,[0,0.25,0]);return g},
 pole:()=>{const g=grp();part(g,'c',[0.035,0.035,2.4,8],0xffc94d,[0,1.2,0]);return g},
 bell:()=>{const g=grp();part(g,'c',[0.035,0.035,2.4,8],0xffc94d,[0,1.2,0]);part(g,'b',[0.12,0.16,0.08],C.white,[0,1.3,0.05]);part(g,'c',[0.04,0.04,0.03,10],C.red,[0,1.3,0.1],[PI/2,0,0],null,{emissive:0x550000});return g},
 ticketm:()=>{const g=grp();part(g,'b',[0.5,1.3,0.4],0xf0b030,[0,0.65,0]);part(g,'b',[0.35,0.25,0.02],0x2a2e3a,[0,1.05,0.21]);part(g,'b',[0.2,0.04,0.02],C.dark,[0,0.7,0.21]);return g},
 wheel:()=>{const g=grp();part(g,'b',[0.6,0.9,0.5],C.dark,[0,0.45,0]);part(g,'t',[0.22,0.035,6,16],C.black,[0,1.05,0.1],[-0.8,0,0]);return g},
 backpack:()=>{const g=grp();part(g,'b',[0.3,0.38,0.18],0xff8a5a,[0,0.19,0]);part(g,'b',[0.24,0.14,0.06],0xff6a3a,[0,0.14,0.11]);part(g,'t',[0.08,0.015,4,10,PI],0xd9583a,[0,0.38,0]);return g},
 // Campo
 wheatsign:()=>{const g=grp();part(g,'c',[0.05,0.05,1.2,6],C.woodD,[0,0.6,0]);sign(g,'TRIGO',1,0.45,'#f6c744','#6b4a20',[0,1.2,0.03],null,0.6);for(let i=0;i<5;i++){part(g,'c',[0.012,0.012,1.1,4],0xd9b04a,[0.3+i*0.08,0.55,0.2]);part(g,'s',[0.04,6,4],0xf0c75a,[0.3+i*0.08,1.12,0.2],null,[0.8,2,0.8])}return g},
 den:()=>{const g=grp();part(g,'s',[1.1,14,10],0x8a6a44,[0,0,0],null,[1.3,0.7,1]);part(g,'c',[0.4,0.4,0.1,14],0x2a1e14,[0,0.32,0.95],[1.2,0,0]);for(let i=0;i<4;i++)part(g,'s',[0.18,6,4],C.leaf2,[Math.cos(i*1.6)*1,0.45,Math.sin(i*1.6)*0.7]);return g},
 hen:o=>{const g=grp();part(g,'s',[0.22,10,8],o.c||C.white,[0,0.25,0],null,[1,0.9,1.2]);part(g,'s',[0.13,10,8],o.c||C.white,[0,0.48,0.16]);part(g,'k',[0.04,0.08,6],C.orange,[0,0.47,0.3],[PI/2,0,0]);
  part(g,'b',[0.03,0.1,0.12],C.red,[0,0.62,0.15]);part(g,'s',[0.025],C.black,[0.07,0.51,0.24]);part(g,'s',[0.025],C.black,[-0.07,0.51,0.24]);part(g,'k',[0.12,0.2,6],o.c||C.white,[0,0.38,-0.25],[-0.8,0,0]);
  [-0.07,0.07].forEach(x=>part(g,'c',[0.015,0.015,0.12,4],C.orange,[x,0.06,0]));return g},
 henhouse:()=>{const g=grp();part(g,'b',[1.8,1.2,1.4],0xe9a15a,[0,0.9,0]);part(g,'c',[1.15,1.15,2.1,3],C.roofR,[0,1.85,0],[-PI/2,0,PI/2]);[-0.6,0.6].forEach(x=>[-0.5,0.5].forEach(z=>part(g,'b',[0.1,0.4,0.1],C.woodD,[x,0.2,z])));
  part(g,'b',[0.5,0.5,0.05],C.dark,[0,0.9,0.71]);part(g,'b',[0.5,0.05,1.2],C.wood,[0,0.4,1.2],[0.5,0,0]);return g},
 cow:()=>{const g=grp();part(g,'b',[0.9,0.8,1.6],C.white,[0,1.0,0]);[[0.2,1.2,0.3],[-0.3,0.9,-0.4],[0.25,0.85,-0.2]].forEach(p=>part(g,'s',[0.22,8,6],C.black,[p[0]>0?0.46:-0.46,p[1],p[2]],null,[0.2,1,1.2]));
  part(g,'b',[0.6,0.6,0.6],C.white,[0,1.35,1.0]);part(g,'b',[0.5,0.3,0.2],0xffb3c1,[0,1.18,1.32]);[-1,1].forEach(s=>{part(g,'k',[0.06,0.2,6],0xfff3d6,[s*0.25,1.75,0.95]);part(g,'s',[0.04],C.black,[s*0.18,1.45,1.31])});
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.1,0.1,0.6,8],C.white,[a*0.3,0.3,b2*0.6]));return g},
 sheep:o=>{const g=grp();const s=o.s||1;for(let i=0;i<8;i++)part(g,'s',[0.3*s,10,8],C.white,[Math.cos(i)*0.25*s,(0.75+Math.sin(i*2)*0.12)*s,Math.sin(i*1.7)*0.35*s]);
  part(g,'s',[0.22*s,10,8],0x4a4048,[0,0.85*s,0.55*s],null,[1,1.1,1.1]);part(g,'s',[0.04*s],C.white,[0.08*s,0.9*s,0.75*s]);part(g,'s',[0.04*s],C.white,[-0.08*s,0.9*s,0.75*s]);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.06*s,0.06*s,0.5*s,6],0x4a4048,[a*0.18*s,0.25*s,b2*0.25*s]));
  if(o.horns)[-1,1].forEach(z=>part(g,'t',[0.12,0.05,6,12,PI*1.5],0xe8d2a0,[z*0.2,1.05,0.5],[0,PI/2,0]));return g},
 fence:o=>{const g=grp();const L=o.l||4;for(let i=0;i<=Math.round(L/1.2);i++)part(g,'b',[0.12,1,0.12],C.white,[-L/2+i*L/Math.round(L/1.2),0.5,0]);[0.35,0.75].forEach(y=>part(g,'b',[L,0.1,0.06],C.white,[0,y,0]));return g},
 stake:()=>{const g=grp();part(g,'c',[0.05,0.03,0.7,6],C.woodD,[0,0.35,0]);part(g,'t',[0.12,0.03,6,14],0xd9c08a,[0,0.25,0],[PI/2,0,0]);part(g,'c',[0.015,0.015,1.2,4],0xd9c08a,[0,0.12,0.6],[PI/2-0.1,0,0]);return g},
 barn:()=>{const g=grp();part(g,'b',[6,4,5],0xd9534f,[0,2,0]);part(g,'c',[3.2,3.2,6.4,3],0x6b4a3a,[0,4+1.6,0],[-PI/2,0,PI/2]);part(g,'b',[2.4,2.8,0.1],C.white,[0,1.4,2.53]);part(g,'b',[2.2,0.1,0.12],C.white,[0,1.4,2.58],[0,0,0.85]);part(g,'b',[2.2,0.1,0.12],C.white,[0,1.4,2.58],[0,0,-0.85]);return g},
 tractor:()=>{const g=grp();part(g,'b',[1.3,0.8,2],0x4fae5b,[0,1.1,0.2]);part(g,'b',[1.2,1.0,1],0x4fae5b,[0,1.9,-0.4]);part(g,'b',[1.1,0.7,0.9],0xcdefff,[0,2.0,-0.4]);
  [-1,1].forEach(s=>{part(g,'c',[0.75,0.75,0.4,16],C.black,[s*0.8,0.75,-0.6],[0,0,PI/2]);part(g,'c',[0.4,0.4,0.3,14],C.black,[s*0.75,0.4,1.0],[0,0,PI/2])});part(g,'c',[0.06,0.06,0.8,6],C.dark,[0.4,1.9,0.9]);return g},
 windmill:()=>{const g=grp();part(g,'c',[1.1,1.7,6,12],C.white,[0,3,0]);part(g,'k',[1.4,1.6,12],C.roofR,[0,6.8,0]);part(g,'b',[0.8,1.4,0.1],C.woodD,[0,0.7,1.6]);
  const s=grp();s.name='sails';s.position.set(0,5.6,1.3);g.add(s);for(let i=0;i<4;i++){const a=grp();a.rotation.z=i*PI/2;s.add(a);part(a,'b',[0.15,2.8,0.06],C.woodD,[0,1.5,0]);part(a,'b',[0.7,2.2,0.03],0xfff6e6,[0.4,1.7,0.02])}part(s,'s',[0.25],C.dark);return g},
 river:o=>{const g=grp();const m=part(g,'p',[o.w||4,o.l||100],C.water,[0,0.04,0],[-PI/2,0,0]);m.castShadow=false;[-1,1].forEach(s=>{const b=part(g,'p',[0.6,o.l||100],0xc9b88a,[s*((o.w||4)/2+0.3),0.035,0],[-PI/2,0,0]);b.castShadow=false});return g},
 bridge:()=>{const g=grp();part(g,'b',[6.5,0.25,2.4],C.wood,[0,0.5,0]);[-1,1].forEach(s=>{part(g,'b',[6.5,0.1,0.1],C.woodD,[0,1.3,s*1.15]);for(let i=0;i<6;i++)part(g,'b',[0.1,0.8,0.1],C.woodD,[-3+i*1.2,0.9,s*1.15])});return g},
 fish:()=>{const g=grp();part(g,'s',[0.15,8,6],C.orange,[0,0,0],null,[0.6,0.7,1.4]);part(g,'k',[0.1,0.15,4],C.orange,[0,0,-0.25],[-PI/2,0,0],[1,1,0.3]);part(g,'s',[0.02],C.black,[0.06,0.03,0.12]);return g},
 vines:()=>{const g=grp();for(let r=0;r<3;r++){part(g,'b',[0.08,1.1,6],C.woodD,[r*1.6,0.55,0],null,[1,1,1]);for(let i=0;i<7;i++){part(g,'s',[0.3,8,6],C.leaf2,[r*1.6,1.1,-2.7+i*0.9],null,[0.8,0.7,1]);if(i%2)part(g,'s',[0.12,8,6],0x7a4fa8,[r*1.6+0.2,0.85,-2.7+i*0.9],null,[1,1.4,1])}}return g},
 hill:o=>{const g=grp();const m=part(g,'s',[o.r||8,20,12],o.c||C.grass2,[0,-(o.r||8)*0.6,0],null,[1,o.f||0.55,1]);return g},
 rails:o=>{const g=grp();const L=o.l||160;[-0.6,0.6].forEach(z=>part(g,'b',[L,0.12,0.1],C.metal,[0,0.18,z]));const sl=new THREE.InstancedMesh(geo('b',[0.3,0.1,1.7]),M(C.woodD),Math.round(L/1.2));
  const d=new THREE.Object3D();for(let i=0;i<sl.count;i++){d.position.set(-L/2+i*1.2,0.07,0);d.updateMatrix();sl.setMatrixAt(i,d.matrix)}sl.receiveShadow=true;g.add(sl);return g},
 platform:o=>{const g=grp();part(g,'b',[o.w||36,0.8,4],0xd6d1c6,[0,0.4,0]);part(g,'b',[o.w||36,0.06,0.35],0xffd24a,[0,0.82,-1.7]);return g},
 station:()=>{const g=grp();part(g,'b',[14,5,6],0xffe0c4,[0,2.5,0]);part(g,'b',[15,0.5,7.5],0x6b8fd0,[0,5.25,-0.5]);part(g,'b',[15,0.2,4],0x6b8fd0,[0,3.6,-4.5],[-0.1,0,0]);
  for(let i=0;i<4;i++)part(g,'c',[0.12,0.12,3.6,8],C.white,[-6+i*4,1.8,-6.2]);part(g,'b',[1.6,2.4,0.14],C.woodD,[3,1.2,-3.05]);sign(g,'ESTACIÓN',4.2,0.9,'#fffaf0','#3f5e9e',[0,4.4,-3.1],[0,PI,0]);return g},
 ticketoffice:()=>{const g=grp();part(g,'b',[2,2.4,0.8],0xd9b48a,[0,1.2,0]);part(g,'b',[1.3,0.8,0.05],0xbfe6ff,[0,1.5,0.41]);part(g,'b',[1.5,0.08,0.4],C.wood,[0,1.05,0.55]);sign(g,'TAQUILLA',1.6,0.4,'#3f5e9e','#ffffff',[0,2.15,0.42],null,0.6);return g},
 stationclock:()=>{const g=grp();part(g,'c',[0.06,0.06,3,8],C.dark,[0,1.5,0]);part(g,'c',[0.45,0.45,0.15,24],C.dark,[0,3.2,0],[PI/2,0,0]);[-1,1].forEach(s=>{part(g,'c',[0.4,0.4,0.02,24],C.white,[0,3.2,s*0.08],[PI/2,0,0]);part(g,'b',[0.04,0.3,0.01],C.black,[0,3.32,s*0.095]);part(g,'b',[0.22,0.04,0.01],C.black,[0.1,3.2,s*0.095])});return g},
 suitcase:o=>{const g=grp();part(g,'b',[0.6,0.45,0.25],o.c||0x6a8fd6,[0,0.25,0]);part(g,'t',[0.08,0.02,4,10,PI],C.dark,[0,0.48,0]);part(g,'b',[0.61,0.05,0.26],0xffd24a,[0,0.25,0]);return g},
 ragdoll:()=>{const g=grp();const d=chibi({skin:0xffe0c8,hair:0xd9603a,shirt:0x8fd0b0,pants:0xf2a65a,skirt:0xf2a65a,long:true});d.scale.setScalar(0.25);g.add(d);return g},
 cabin:()=>{const g=grp();part(g,'b',[2.2,2.6,2.2],0x8fb8e8,[0,1.3,0]);part(g,'b',[2.25,0.9,2.25],0xdff6ff,[0,1.9,0]);part(g,'b',[2.6,0.2,2.6],0x4f6fa8,[0,2.7,0]);part(g,'b',[0.08,0.8,0.08],C.red,[1.4,0.4,0.6],[0,0,0.3]);part(g,'s',[0.08],C.red,[1.52,0.82,0.6]);return g},
 train:o=>{const g=grp();const c=o.c||0xe8584a;part(g,'b',[6,2.2,2.4],c,[0,1.5,0]);part(g,'b',[5.6,0.7,2.45],0xdff6ff,[0,2.0,0]);part(g,'c',[1.2,1.2,2.4,16,],c,[3,1.5,0],[PI/2,0,0],[1,1,1]);part(g,'b',[0.05,0.6,1.2],0xfff3a0,[3.82,1.2,0],null,null,{emissive:0x666633});
  for(let k=1;k<3;k++){part(g,'b',[6,2.2,2.4],[0x5ab0ea,0xffc94d][k-1],[-k*6.4,1.5,0]);part(g,'b',[5.6,0.7,2.45],0xdff6ff,[-k*6.4,2.0,0])}
  for(let k=0;k<3;k++)[-2,2].forEach(x=>[-1,1].forEach(z=>part(g,'c',[0.35,0.35,0.2,12],C.black,[-k*6.4+x,0.4,z*1.1],[PI/2,0,0])));return g},
 observatory:()=>{const g=grp();part(g,'c',[3,3.2,3,24],C.white,[0,1.5,0]);part(g,'h',[3.05],0xd7e3f5,[0,3,0]);part(g,'b',[0.9,2.6,0.4],0x2a2e5a,[0,4.1,1.9],[-0.7,0,0]);part(g,'b',[1.3,2.2,0.14],C.woodD,[0,1.1,3.1]);return g},
 // Wüste
 plane:()=>{const g=grp();part(g,'c',[0.7,0.45,5,16],0xe9e2d0,[0,1.1,0],[PI/2,0,0]);part(g,'b',[8,0.12,1.4],0xd94f45,[0,1.2,0.6],[0,0,0.12]);part(g,'b',[2.6,0.1,0.8],0xd94f45,[0,1.3,-2.3]);
  part(g,'b',[0.1,1,0.8],0xd94f45,[0,1.8,-2.3]);part(g,'h',[0.5],0xbfe6ff,[0,1.65,0.2],null,[1,0.8,1.6]);const p=grp();p.name='prop';p.position.set(0,1.1,2.6);g.add(p);part(p,'b',[0.15,2.2,0.06],C.woodD);part(p,'s',[0.15],C.dark);
  [-1,1].forEach(s=>{part(g,'c',[0.05,0.05,0.8,6],C.dark,[s*0.8,0.5,1.0],[0,0,s*0.3]);part(g,'c',[0.3,0.3,0.15,12],C.black,[s*1.0,0.25,1.0],[0,0,PI/2])});part(g,'c',[0.12,0.12,0.1,10],C.black,[0,0.12,-2.4],[0,0,PI/2]);g.rotation.z=0.12;return g},
 engine:()=>{const g=grp();part(g,'b',[0.9,0.6,0.7],0x7a8090,[0,0.3,0]);for(let i=0;i<3;i++)part(g,'c',[0.1,0.1,0.35,10],0xa7b0bc,[-0.25+i*0.25,0.75,0]);part(g,'t',[0.2,0.04,6,14],C.dark,[0.5,0.4,0],[0,PI/2,0]);return g},
 toolbox:()=>{const g=grp();part(g,'b',[0.8,0.35,0.4],0xd9483f,[0,0.175,0]);part(g,'t',[0.15,0.025,4,10,PI],C.dark,[0,0.35,0]);part(g,'b',[0.6,0.02,0.3],C.dark,[0,0.36,0]);return g},
 hammer:()=>{const g=grp();part(g,'c',[0.025,0.025,0.4,6],C.wood,[0,0.03,0],[0,0,PI/2]);part(g,'b',[0.08,0.08,0.18],C.dark,[0.2,0.05,0]);return g},
 bolt:()=>{const g=grp();part(g,'c',[0.06,0.06,0.04,6],C.metal,[0,0.02,0]);part(g,'c',[0.025,0.025,0.18,8],C.metal,[0,0.04,0.1],[PI/2,0,0]);return g},
 screw:()=>{const g=grp();part(g,'c',[0.04,0.04,0.02,12],C.gold,[0,0.01,0]);part(g,'k',[0.02,0.14,8],C.gold,[0,0.02,0.08],[PI/2,0,0]);return g},
 dune:o=>{const g=grp();part(g,'s',[o.r||6,18,10],o.c||C.sand2,[0,-(o.r||6)*0.55,0],null,[1.4,0.6,1]);return g},
 rock:o=>{const g=grp();part(g,'d',[o.r||0.8],o.c||0xc29a6a,[0,(o.r||0.8)*0.5,0],[0.3,0.7,0.2],[1,0.7,1]);return g},
 cactus:()=>{const g=grp();part(g,'c',[0.25,0.28,2.2,10],0x5fa35b,[0,1.1,0]);part(g,'s',[0.25,10,8],0x5fa35b,[0,2.2,0]);[-1,1].forEach(s=>{part(g,'c',[0.15,0.15,0.6,8],0x5fa35b,[s*0.45,1.1,0],[0,0,PI/2]);part(g,'c',[0.15,0.15,0.6,8],0x5fa35b,[s*0.7,1.4,0])});part(g,'s',[0.1],0xff8fb1,[0,2.42,0]);return g},
 well:()=>{const g=grp();part(g,'c',[1.1,1.2,0.9,18],0xcdb38a,[0,0.45,0]);part(g,'c',[0.85,0.85,0.92,18],0x2a3a4a,[0,0.47,0]);[-1,1].forEach(s=>part(g,'b',[0.15,2.2,0.15],C.woodD,[s*1.0,1.5,0]));
  part(g,'c',[0.05,0.05,2.1,6],C.woodD,[0,2.4,0],[0,0,PI/2]);part(g,'c',[0.2,0.2,0.12,14],C.metal,[0,2.4,0],[0,0,PI/2]);part(g,'c',[0.02,0.02,1.2,4],0xd9c08a,[0,1.8,0]);
  part(g,'c',[0.18,0.14,0.25,12],C.metal,[0,1.12,0]);part(g,'k',[1.6,0.8,4],0xb0644a,[0,3.0,0],[0,PI/4,0]);return g},
 stonewall:()=>{const g=grp();part(g,'b',[6,1.6,0.8],0xc8b493,[0,0.8,0]);for(let i=0;i<10;i++)part(g,'d',[0.25],0xb39f7e,[-2.7+i*0.6,0.4+(i%3)*0.4,0.4]);return g},
 snake:()=>{const g=grp();for(let i=0;i<9;i++)part(g,'s',[0.09-i*0.005,10,8],C.yellow,[Math.sin(i*0.9)*0.25,0.08,-i*0.12]);part(g,'s',[0.12,10,8],0xffd23f,[0,0.14,0.12],null,[1,0.8,1.2]);
  part(g,'s',[0.025],C.black,[0.05,0.2,0.2]);part(g,'s',[0.025],C.black,[-0.05,0.2,0.2]);part(g,'b',[0.02,0.01,0.08],C.red,[0,0.12,0.27]);g.userData.rig=null;return g},
 mountain:o=>{const g=grp();part(g,'k',[o.r||12,o.h||22,9],o.c||0xb58b5e,[0,(o.h||22)/2,0]);part(g,'k',[(o.r||12)*0.6,(o.h||22)*0.45,9],0xc79c6c,[3,(o.h||22)*0.22,2]);return g},
 flower3:()=>{const g=grp();part(g,'c',[0.02,0.02,0.4,6],0x5a9e4a,[0,0.2,0]);for(let i=0;i<3;i++){const a=i/3*PI*2;part(g,'s',[0.08,8,6],0xf6e9ff,[Math.cos(a)*0.08,0.42,Math.sin(a)*0.08],null,[1.4,0.4,0.8])}part(g,'s',[0.04],C.yellow,[0,0.44,0]);return g},
 camel:()=>{const g=grp();part(g,'s',[0.6,12,10],0xd9a66a,[0,1.6,0],null,[0.8,0.8,1.4]);part(g,'s',[0.4,10,8],0xd9a66a,[0,2.2,0]);part(g,'c',[0.15,0.2,1.1,8],0xd9a66a,[0,2.1,0.9],[0.6,0,0]);part(g,'s',[0.25,10,8],0xd9a66a,[0,2.6,1.25],null,[0.8,0.8,1.4]);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.09,0.07,1.3,6],0xd9a66a,[a*0.25,0.65,b2*0.5]));part(g,'b',[0.7,0.1,0.8],0xc94f4f,[0,2.0,-0.4]);return g},
 birds:()=>{const g=grp();const f=grp();f.name='flock';g.add(f);for(let i=0;i<9;i++){const b=grp();b.position.set(Math.cos(i*0.7)*1.5,2.5+Math.sin(i)*0.6,Math.sin(i*0.7)*1.5);f.add(b);
  part(b,'s',[0.12,8,6],0xffffff,[0,0,0],null,[1,0.8,1.5]);[-1,1].forEach(s=>{const w=part(b,'b',[0.4,0.03,0.18],0xf0f4ff,[s*0.22,0,0]);w.name='bw'})}
  part(g,'c',[0.05,0.05,1.4,6],C.woodD,[0,0.7,0]);sign(g,'¡A VOLAR!',1.1,0.4,'#5ab0ea','#ffffff',[0,1.3,0.05],null,0.55);return g},
 // Planeten
 volcano:o=>{const g=grp();part(g,'k',[0.9,1.1,14],o.off?0x8a7f7a:0x7a5a4a,[0,0.55,0]);part(g,'c',[0.3,0.3,0.05,12],o.off?0x5a5050:0xff7a2a,[0,1.0,0],null,null,o.off?null:{emissive:0xaa3300});
  if(!o.off)for(let i=0;i<3;i++){const p=part(g,'s',[0.18,8,6],0xe8e8ee,[0,1.3+i*0.4,0],null,null,{transparent:true,opacity:0.8});p.name='smoke';p.userData.i=i}return g},
 sprout:()=>{const g=grp();part(g,'c',[0.02,0.03,0.35,6],0x4f9e4a,[0,0.17,0]);[-1,1].forEach(s=>part(g,'s',[0.08,8,6],0x6fcf6a,[s*0.07,0.33,0],[0,0,s*0.5],[1.4,0.4,0.8]));return g},
 baobab:()=>{const g=grp();part(g,'c',[0.4,0.6,1.8,10],0x9a7a5a,[0,0.9,0]);part(g,'s',[1.0,12,8],0x6fae5b,[0,2.1,0],null,[1.4,0.45,1.4]);for(let i=0;i<5;i++)part(g,'c',[0.06,0.1,0.6,6],0x9a7a5a,[Math.cos(i*1.3)*0.4,1.9,Math.sin(i*1.3)*0.4],[Math.sin(i*1.3)*0.6,0,-Math.cos(i*1.3)*0.6]);return g},
 throne:()=>{const g=grp();part(g,'b',[1.2,0.5,1],0xc94f6a,[0,0.25,0]);part(g,'b',[1.2,1.8,0.25],0xc94f6a,[0,1.1,-0.4]);part(g,'b',[1.3,0.1,1.1],C.gold,[0,0.52,0]);part(g,'s',[0.12],C.gold,[-0.55,2.05,-0.4]);part(g,'s',[0.12],C.gold,[0.55,2.05,-0.4]);return g},
 mantle:()=>{const g=grp();const m=part(g,'c',[4.5,4.5,0.06,32],0x8a3fb8,[0,0.04,0]);m.castShadow=false;for(let i=0;i<40;i++){const a=i*2.4,r=0.8+(i%7)*0.5;part(g,'s',[0.05,6,4],C.black,[Math.cos(a)*r,0.08,Math.sin(a)*r],null,[1,0.3,1.6])}part(g,'t',[4.5,0.15,6,40],C.white,[0,0.06,0],[PI/2,0,0]);return g},
 crown:()=>{const g=grp();part(g,'b',[0.6,0.2,0.6],0xc94f6a,[0,0.6,0]);part(g,'c',[0.08,0.1,0.5,8],C.gold,[0,0.25,0]);part(g,'c',[0.2,0.2,0.14,12],C.gold,[0,0.78,0]);for(let i=0;i<6;i++){const a=i/6*PI*2;part(g,'k',[0.05,0.12,4],C.gold,[Math.cos(a)*0.17,0.9,Math.sin(a)*0.17])}return g},
 rat:()=>{const g=grp();part(g,'s',[0.16,10,8],0x9a9aa8,[0,0.13,0],null,[1,0.8,1.5]);part(g,'s',[0.1,10,8],0x9a9aa8,[0,0.18,0.22]);[-1,1].forEach(s=>part(g,'s',[0.06],0xffb3c1,[s*0.08,0.28,0.18],null,[1,1,0.3]));part(g,'c',[0.01,0.01,0.4,4],0xffb3c1,[0,0.1,-0.4],[1.3,0,0]);return g},
 hatstand:()=>{const g=grp();part(g,'c',[0.04,0.04,1.6,6],C.woodD,[0,0.8,0]);part(g,'c',[0.25,0.25,0.04,12],C.woodD,[0,0.02,0]);part(g,'c',[0.35,0.35,0.03,18],0x7a3fb0,[0,1.62,0]);part(g,'c',[0.22,0.22,0.35,18],0x7a3fb0,[0,1.8,0]);part(g,'c',[0.225,0.225,0.07,18],C.gold,[0,1.68,0]);return g},
 bottles:o=>{const g=grp();for(let i=0;i<(o.n||4);i++){const full=o.full;part(g,'c',[0.07,0.07,0.28,10],full?0x3f8e4a:0xcfeedd,[i*0.18-0.27,0.14,Math.sin(i)*0.08],null,null,full?null:{transparent:true,opacity:0.5});part(g,'c',[0.025,0.03,0.12,8],full?0x3f8e4a:0xcfeedd,[i*0.18-0.27,0.34,Math.sin(i)*0.08],null,null,full?null:{transparent:true,opacity:0.5})}return g},
 papers:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'b',[0.3,0.01,0.4],C.white,[Math.sin(i)*0.03,0.005+i*0.012,Math.cos(i)*0.02],[0,i*0.1,0]);return g},
 drawer:()=>{const g=grp();part(g,'b',[0.45,0.2,0.5],C.wood,[0,0.1,0]);part(g,'b',[0.38,0.02,0.42],C.white,[0,0.21,0]);part(g,'s',[0.03],C.gold,[0,0.1,0.26]);return g},
 cigarette:()=>{const g=grp();part(g,'c',[0.12,0.1,0.04,12],0x888fa0,[0,0.02,0]);part(g,'c',[0.012,0.012,0.14,6],C.white,[0.03,0.05,0],[0,0,PI/2]);part(g,'c',[0.013,0.013,0.03,6],0xd9a066,[-0.05,0.05,0],[0,0,PI/2]);return g},
 star:o=>{const g=grp();const s=part(g,'o',[o.r||0.3],C.gold,[0,o.y||1.6,0],null,[1,1,0.4],{emissive:0x806010});s.name='spin';return g},
 lamppost:()=>{const g=grp();part(g,'c',[0.08,0.12,2.6,8],C.dark,[0,1.3,0]);part(g,'b',[0.5,0.6,0.5],0x2a2e3a,[0,2.9,0]);const b=part(g,'s',[0.18,10,8],0xffd86a,[0,2.88,0],null,null,{emissive:0x000000});b.name='bulb';b.material=b.material.clone();part(g,'k',[0.4,0.3,4],C.dark,[0,3.35,0],[0,PI/4,0]);return g},
 bigbook:()=>{const g=grp();part(g,'b',[1.2,0.08,0.8],0x7a3f2a,[0,0.04,0]);[-0.3,0.3].forEach(x=>part(g,'b',[0.56,0.1,0.75],C.cream,[x,0.12,0],[0,0,x>0?-0.05:0.05]));part(g,'b',[0.4,0.005,0.03],0x555555,[-0.3,0.18,0.1]);part(g,'b',[0.35,0.005,0.03],0x555555,[-0.3,0.18,0]);return g},
 mapstand:()=>{const g=grp();[-0.5,0.5].forEach(x=>part(g,'c',[0.03,0.03,1.8,6],C.woodD,[x,0.9,0]));picture(g,1.2,0.9,(x,W,H)=>{x.fillStyle='#f5e6c4';x.fillRect(0,0,W,H);x.fillStyle='#74cdf2';x.beginPath();x.ellipse(W*0.3,H*0.6,60,40,0.3,0,7);x.fill();x.fillStyle='#7cc85a';x.beginPath();x.ellipse(W*0.7,H*0.35,55,35,-0.3,0,7);x.fill();
  x.strokeStyle='#3a7fd0';x.lineWidth=4;x.beginPath();x.moveTo(W*0.6,H*0.2);x.quadraticCurveTo(W*0.8,H*0.5,W*0.65,H*0.9);x.stroke();x.fillStyle='#8a6a44';x.beginPath();x.moveTo(W*0.75,H*0.2);x.lineTo(W*0.82,H*0.42);x.lineTo(W*0.68,H*0.42);x.fill();x.strokeStyle='#5a3e2b';x.lineWidth=6;x.strokeRect(0,0,W,H)},[0,1.4,0.04]);return g},
 asteroidsign:()=>{const g=grp();part(g,'c',[0.05,0.05,1.2,6],C.woodD,[0,0.6,0]);sign(g,'B 612',0.9,0.45,'#fff3c4','#7a4a20',[0,1.2,0.03],null,0.6);return g},
 hourglass:()=>{const g=grp();[0,0.5].forEach(y=>part(g,'c',[0.2,0.2,0.04,12],C.woodD,[0,y,0]));part(g,'k',[0.16,0.23,12],0xdff6ff,[0,0.37,0],null,null,{transparent:true,opacity:0.5});part(g,'k',[0.16,0.23,12],0xdff6ff,[0,0.13,0],[PI,0,0],null,{transparent:true,opacity:0.5});part(g,'k',[0.1,0.1,10],C.sand,[0,0.07,0]);return g},
};
const FRUIT={
 apple:g=>{for(let i=0;i<6;i++)part(g,'s',[0.09,8,6],C.red,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2])},
 orange:g=>{for(let i=0;i<6;i++)part(g,'s',[0.09,8,6],C.orange,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2])},
 lemon:g=>{for(let i=0;i<6;i++)part(g,'s',[0.07,8,6],0xfff04a,[-0.22+(i%3)*0.22,0.29,-0.1+Math.floor(i/3)*0.2],null,[1,0.8,1.3])},
 banana:g=>{for(let i=0;i<3;i++)part(g,'t',[0.18,0.04,6,12,PI*0.7],C.yellow,[-0.15+i*0.15,0.28,0],[PI/2,0,0.3])},
 grape:g=>{for(let k=0;k<2;k++)for(let i=0;i<8;i++)part(g,'s',[0.045,6,4],0x8a4fc0,[-0.15+k*0.3+Math.cos(i)*0.06,0.28+Math.floor(i/3)*0.04,Math.sin(i)*0.07])},
 strawberry:g=>{for(let i=0;i<10;i++)part(g,'k',[0.05,0.08,6],0xf0404a,[-0.25+(i%5)*0.12,0.3,-0.08+Math.floor(i/5)*0.16],[PI,0,0])},
 watermelon:g=>{part(g,'s',[0.3,12,10],0x3f8e4a,[0,0.42,0],null,[1.2,0.85,0.9]);part(g,'s',[0.3,12,10],0x5fb062,[0,0.42,0],null,[1.21,0.3,0.91])},
 tomato:g=>{for(let i=0;i<6;i++){part(g,'s',[0.09,8,6],0xe8392f,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2],null,[1,0.85,1]);part(g,'s',[0.03,6,4],C.green,[-0.22+(i%3)*0.22,0.38,-0.1+Math.floor(i/3)*0.2])}},
 carrot:g=>{for(let i=0;i<5;i++)part(g,'k',[0.05,0.3,8],C.orange,[-0.24+i*0.12,0.3,0],[PI/2,0,0])},
 lettuce:g=>{for(let i=0;i<3;i++)part(g,'s',[0.14,10,8],0x8fd36a,[-0.2+i*0.2,0.33,0])},
 potato:g=>{for(let i=0;i<7;i++)part(g,'s',[0.08,6,5],0xc49a5a,[-0.24+(i%4)*0.16,0.29,-0.08+Math.floor(i/4)*0.16],null,[1.2,0.8,1])},
 onion:g=>{for(let i=0;i<6;i++){part(g,'s',[0.09,8,6],0xd8a0c8,[-0.22+(i%3)*0.22,0.3,-0.1+Math.floor(i/3)*0.2]);part(g,'k',[0.02,0.06,4],0xd8a0c8,[-0.22+(i%3)*0.22,0.4,-0.1+Math.floor(i/3)*0.2])}},
 pepper:g=>{for(let i=0;i<6;i++)part(g,'s',[0.08,8,6],i%2?0xe8392f:0x5fb062,[-0.22+(i%3)*0.22,0.31,-0.1+Math.floor(i/3)*0.2],null,[1,1.3,1])},
};

// ===== Welt: Regionen, Zonen, Objekte, Figuren =====
MD.none=()=>grp();
MD.post=o=>{const g=grp();part(g,'c',[0.06,0.06,2.2,6],C.woodD,[0,1.1,0]);sign(g,o.t,Math.max(1.4,o.t.length*0.32),0.6,o.bg||'#fffaf0',o.fg||'#5a3e2b',[0,2.0,0.07],null,0.55);return g};
MD.passenger=o=>{const g=grp();const c=chibi(o.look||{});g.add(c);const R=c.userData.rig;R.legL.rotation.x=R.legR.rotation.x=-1.4;R.body.position.y=-0.12;c.position.y=0.3;return g};
MD.muzzle=()=>{const g=grp();part(g,'c',[0.05,0.05,1.2,6],C.white,[0,0.6,0]);part(g,'t',[0.12,0.02,6,12],0x8a5a3b,[0,1.1,0.08]);part(g,'c',[0.12,0.08,0.18,8],0x8a5a3b,[0,0.95,0.08],null,null,{wireframe:false});part(g,'b',[0.02,0.5,0.02],0x6b4a3a,[0.1,0.85,0.08]);return g};
MD.nightstand=()=>{const g=grp();part(g,'b',[0.5,0.55,0.45],C.wood,[0,0.275,0]);part(g,'s',[0.03],C.gold,[0,0.35,0.23]);return g};
MD.planet=o=>{const g=grp();part(g,'s',[o.R,40,28],o.c||0xd8c49a,[0,-o.R,0]);return g};
MD.cap=o=>{const g=grp();const m=part(g,'h',[o.R+0.04,Math.asin(o.r/o.R)],o.c,[0,-o.R,0]);m.castShadow=false;return g};
const REGIONS=[
 {id:'pueblo',es:'el pueblo',env:'out',b:[-62,62,-58,44],ground:C.grass},
 {id:'campo',es:'el campo',env:'out',b:[240,360,-58,44],ground:0xa6d873},
 {id:'desierto',es:'el desierto',env:'desert',b:[-352,-248,-58,44],ground:0xe6c48c},
 {id:'casa',es:'mi casa',env:'in',b:[-9.6,9.6,294.4,305.8]},
 {id:'panaderia',es:'la panadería',env:'in',b:[54.4,65.6,296.4,303.8]},
 {id:'farmacia',es:'la farmacia',env:'in',b:[114.4,125.6,296.4,303.8]},
 {id:'biblioteca',es:'la biblioteca',env:'in',b:[172.4,187.6,295.4,304.8]},
 {id:'bus',es:'el autobús',env:'bus',b:[-0.35,0.35,415.3,425]},
 {id:'b612',es:'el asteroide B 612',env:'space',disc:[0,-400,8.2],R:12,c:0x8a5a48},
 {id:'rey',es:'el planeta del rey',env:'space',disc:[60,-400,6.3],R:9,c:0xc9b6e6},
 {id:'vanidoso',es:'el planeta del vanidoso',env:'space',disc:[120,-400,6.3],R:9,c:0xf2b8c6},
 {id:'bebedor',es:'el planeta del bebedor',env:'space',disc:[180,-400,6.3],R:9,c:0x9fc6d9},
 {id:'negocios',es:'el planeta del hombre de negocios',env:'space',disc:[240,-400,6.3],R:9,c:0xd9d0a6},
 {id:'farolero',es:'el planeta del farolero',env:'space',disc:[300,-400,5.2],R:7,c:0xb8d99a},
 {id:'geografo',es:'el planeta del geógrafo',env:'space',disc:[360,-400,7],R:10,c:0xe6c79a},
];
const ZONES={};let CURZ=null;
function Z(id,es,de,region){ZONES[id]=ZONES[id]||{id,es,de,region,words:new Set(),objs:[]};CURZ=id}
const NPCS=[];
// Dialog-Markup: [Anzeige=Schlüssel] oder [Schlüssel]
const NPCDEF=[
 {id:'bruno',name:'Bruno',role:'el panadero',zone:'panaderia',at:[60,297.7,0],look:{ears:'bear',skin:0xc48a5a,shirt:0xffffff,pants:0x8a6a44,apron:0xfff6e6,hat:'flat',hatc:0xffffff},lines:[
  ['¡Buenos días! [Soy=ser] Bruno, el [panadero]. ¿Qué [quieres=querer]?','Guten Morgen! Ich bin Bruno, der Bäcker. Was möchtest du?'],
  ['Esta mañana he [horneado=hornear] [pan=el pan] y [cruasanes=el cruasán]. ¡Todavía [están=estar] [calientes=caliente]!','Heute Morgen habe ich Brot und Croissants gebacken. Sie sind noch warm!'],
  ['Para [pedir] algo, di: «[Quisiera...] una [barra de pan=la barra de pan], por favor».','Um etwas zu bestellen, sag: „Ich hätte gern ein Baguette, bitte."'],
  ['Y para saber el precio: «[¿Cuánto cuesta?]». Una barra [cuesta=costar] un euro.','Und um den Preis zu erfahren: „Wie viel kostet das?" Ein Baguette kostet einen Euro.'],
  ['[Pagas=pagar] en la [caja registradora] y te lo pongo en una [bolsa].','Du bezahlst an der Kasse, und ich packe es dir in eine Tüte.'],
  ['¿[Sabes=saber]? Mi [harina] viene del [molino] del campo. ¡Allí el [trigo] es [dorado]!','Weißt du was? Mein Mehl kommt von der Mühle auf dem Land. Dort ist der Weizen golden!']]},
 {id:'rosa',name:'Rosa',role:'la vendedora',zone:'mercado',at:[-13.6,-18.1,0.6],look:{ears:'rabbit',skin:0xf6f0ea,shirt:0xff9fc9,pants:0x5ab0ea,apron:0x8fd36a},lines:[
  ['¡Hola! Soy Rosa, la [vendedora]. ¡[Fruta=la fruta] y [verdura=la verdura] [fresca=fresco] del día!','Hallo! Ich bin Rosa, die Verkäuferin. Frisches Obst und Gemüse vom Tag!'],
  ['Las [fresas=la fresa] están [maduras=maduro] y las [naranjas=la naranja] hoy están muy [baratas=barato].','Die Erdbeeren sind reif, und die Orangen sind heute sehr billig.'],
  ['La [sandía] es un poco [cara=caro], pero es enorme. ¿Quieres [probar] una [uva]?','Die Wassermelone ist etwas teuer, aber riesig. Willst du eine Traube probieren?'],
  ['Puedes [elegir] lo que quieras y lo peso en la [balanza]. Se dice: «¿Me pone un [kilo] de [tomates=el tomate]?»','Du kannst aussuchen, was du willst, und ich wiege es auf der Waage. Man sagt: „Geben Sie mir ein Kilo Tomaten?"'],
  ['Antes la gente [compraba=comprar] todo en el [mercado]. Ahora va a las [tiendas=la tienda] grandes... ¡pero mi fruta es mejor!','Früher kauften die Leute alles auf dem Markt. Heute gehen sie in große Läden … aber mein Obst ist besser!']]},
 {id:'tomas',name:'Tomás',role:'el camarero',zone:'cafe',at:[21.5,-13.5,-0.6],look:{ears:'dog',skin:0xe9c08f,shirt:0xffffff,pants:0x2e3440,apron:0x2e3440},lines:[
  ['¡Bienvenido a la [cafetería]! Siéntate en la [terraza]. [¿Qué vas a tomar?]','Willkommen im Café! Setz dich auf die Terrasse. Was nimmst du?'],
  ['Te recomiendo un [café con leche] con un [bocadillo]. O un [zumo de naranja] natural.','Ich empfehle dir einen Milchkaffee mit einem belegten Brötchen. Oder einen frisch gepressten Orangensaft.'],
  ['¿[Tomas=tomar] el café con [azúcar]? Aquí tienes una [cuchara].','Trinkst du den Kaffee mit Zucker? Hier hast du einen Löffel.'],
  ['Cuando termines, di: «[¿Me trae la cuenta, por favor?]». ¡Y la [propina] siempre es bienvenida!','Wenn du fertig bist, sag: „Bringen Sie mir bitte die Rechnung?" Und Trinkgeld ist immer willkommen!']]},
 {id:'gomez',name:'Señor Gómez',role:'el vecino',zone:'plaza',at:[-4.5,9.5,0.3],look:{ears:'duck',skin:0xffffff,shirt:0x6fa8e0,pants:0x8a6a44,hat:'flat',hatc:0x8a6a44},lines:[
  ['¡Hola, [vecino]! [Soy=ser] el señor Gómez. Cada tarde [paseo=pasear] por la [plaza] con mi [perro].','Hallo, Nachbar! Ich bin Herr Gómez. Jeden Nachmittag gehe ich mit meinem Hund über den Platz spazieren.'],
  ['En este [pueblo] todo el mundo se [saluda=saludar]. ¡Me encanta!','In diesem Dorf grüßt jeder jeden. Ich liebe das!'],
  ['¿Ves las [farolas=la farola]? Por la noche se [encienden=encender] solas. Antes había un [farolero] que las encendía una a una.','Siehst du die Laternen? Nachts gehen sie von allein an. Früher gab es einen Laternenanzünder, der sie eine nach der anderen anzündete.'],
  ['Si te pierdes, mira el [mapa] del [cartel]. El [autobús] [sale=salir] de la parada, junto a la calle.','Wenn du dich verläufst, schau auf die Karte am Schild. Der Bus fährt an der Haltestelle an der Straße ab.'],
  ['Mañana [voy=ir] al [campo] en autobús. ¿[Vienes=venir] conmigo? Dicen que allí vive un [zorro] muy sabio.','Morgen fahre ich mit dem Bus aufs Land. Kommst du mit? Man sagt, dort lebt ein sehr weiser Fuchs.']]},
 {id:'flora',name:'Flora',role:'la jardinera',zone:'parque',at:[-43,-40,0.4],look:{ears:'mouse',skin:0xc9a27a,shirt:0x8fd36a,pants:0x8a6a44,hat:'flat',hatc:0xf3e1b5},lines:[
  ['¡Chss! Estoy hablando con mis [rosas=la rosa]. Soy Flora, la [jardinera].','Psst! Ich rede gerade mit meinen Rosen. Ich bin Flora, die Gärtnerin.'],
  ['Cada mañana las [riego=regar] con mi [regadera]. Si no, se ponen [tristes=triste].','Jeden Morgen gieße ich sie mit meiner Gießkanne. Sonst werden sie traurig.'],
  ['¿Ves las [espinas=la espina]? Las rosas creen que las [protegen=proteger]. ¡Son un poco [ingenuas=ingenuo]!','Siehst du die Dornen? Die Rosen glauben, dass sie sie schützen. Sie sind ein bisschen naiv!'],
  ['En esta [rosaleda] hay miles de rosas. Pero para quien la [cuida=cuidar], cada rosa es [única=único].','In diesem Rosengarten gibt es tausende Rosen. Aber für den, der sich kümmert, ist jede Rose einzigartig.'],
  ['Mira esa [oruga]. Con un poco de [paciencia], un día será una [mariposa].','Schau dir die Raupe an. Mit etwas Geduld wird sie eines Tages ein Schmetterling.'],
  ['Esta [semilla] es muy pequeña. Si la [plantas=plantar] hoy, [crecerá=crecer] muchísimo.','Dieser Samen ist sehr klein. Wenn du ihn heute pflanzt, wird er riesig wachsen.']]},
 {id:'olga',name:'Olga',role:'la bibliotecaria',zone:'biblioteca',at:[180,301.5,0],look:{ears:'owl',skin:0xb89a7a,shirt:0x6a6fd6,pants:0x4a4a6a,glasses:true},lines:[
  ['Bienvenido a la [biblioteca]. Aquí hay que [callarse]... ¡pero bajito podemos hablar!','Willkommen in der Bibliothek. Hier muss man still sein … aber leise können wir reden!'],
  ['¿[Conoces=conocer] «El principito»? Está en esa [estantería]. Quien lo [lee=leer] en español [aprende=aprender] y [comprende=comprender] muchísimo.','Kennst du „Der kleine Prinz"? Er steht in dem Regal dort. Wer ihn auf Spanisch liest, lernt und versteht enorm viel.'],
  ['Un [astrónomo] vio un [asteroide] con su [telescopio]. Nadie le creyó... porque llevaba ropa rara. ¡Qué tontería!','Ein Astronom sah einen Asteroiden mit seinem Teleskop. Niemand glaubte ihm … weil er komische Kleidung trug. Wie albern!'],
  ['A las [personas mayores=la persona mayor] les encantan las [cifras=la cifra]. No preguntan si tu amigo colecciona mariposas: preguntan cuánto gana.','Erwachsene lieben Zahlen. Sie fragen nicht, ob dein Freund Schmetterlinge sammelt, sondern wie viel er verdient.'],
  ['Si tienes una [pregunta], [pregúntame=preguntar]. Siempre te [respondo=responder]. ¿Quieres que te lo [explique=explicar]?','Wenn du eine Frage hast, frag mich. Ich antworte dir immer. Soll ich es dir erklären?'],
  ['Yo [escribo=escribir] las palabras nuevas en mi [cuaderno], con [pluma=la pluma] y [tinta=la tinta]. ¡Así no las olvido!','Ich schreibe die neuen Wörter in mein Heft, mit Feder und Tinte. So vergesse ich sie nicht!']]},
 {id:'pio',name:'Don Pío',role:'el comerciante',zone:'farmacia',at:[120,297.7,0],look:{ears:'cat',skin:0x9aa0ae,shirt:0xffffff,pants:0x3d3d4c,apron:0xdff6ff,glasses:true},lines:[
  ['Buenas tardes. Soy Don Pío, [comerciante=el comerciante]. ¿Tienes [sed=la sed]?','Guten Tag. Ich bin Don Pío, Händler. Hast du Durst?'],
  ['Tengo algo mejor que el [agua]: mis [píldoras=la píldora] [calman=calmar] la sed.','Ich habe etwas Besseres als Wasser: Meine Pillen stillen den Durst.'],
  ['Tomas una a la [semana] y ya no necesitas [beber]. ¡Muy moderno!','Du nimmst eine pro Woche und musst nicht mehr trinken. Sehr modern!'],
  ['Los expertos lo han calculado: [ahorras=ahorrar] [tiempo=el tiempo], cincuenta y tres [minutos=el minuto] cada semana.','Die Experten haben es berechnet: Du sparst Zeit, dreiundfünfzig Minuten pro Woche.'],
  ['¿Y qué [harías=hacer] tú con esos minutos? ¿Caminar despacio hacia una [fuente]? Mmm... quizás no es mala idea.','Und was würdest du mit diesen Minuten machen? Langsam zu einem Brunnen gehen? Hm … vielleicht keine schlechte Idee.'],
  ['Para la [tos] tengo [jarabe=el jarabe]. Si te [duele=doler] algo: una [tirita] o la [medicina] con [receta].','Gegen Husten habe ich Saft. Wenn dir etwas wehtut: ein Pflaster oder das Medikament mit Rezept.']]},
 {id:'paco',name:'Paco',role:'el conductor',zone:'bus',at:[-0.55,415.7,PI],look:{ears:'dog',skin:0x8a6a44,shirt:0x3cb4a8,pants:0x2e3440,hat:'cap',hatc:0x3cb4a8},lines:[
  ['¡Hola! Sube, sube. ¿Tienes [billete=el billete]? Si no, la [máquina de billetes] está ahí.','Hallo! Steig ein, steig ein. Hast du eine Fahrkarte? Sonst ist der Automat dort.'],
  ['Busca un [asiento] junto a la [ventanilla]. Desde ahí se ve todo el paisaje.','Such dir einen Platz am Fenster. Von dort sieht man die ganze Landschaft.'],
  ['Cuando quieras [bajar], pulsa el [timbre] y [paro=parar] en la [próxima parada].','Wenn du aussteigen willst, drück die Klingel, und ich halte an der nächsten Haltestelle.'],
  ['Y agárrate a la [barra], ¡que [conduzco=conducir] un poco rápido!','Und halt dich an der Stange fest, ich fahre ein bisschen schnell!']]},
 {id:'zorro',name:'El zorro',role:'el zorro',zone:'zorro',at:[302,-5.6,-0.3],look:{ears:'fox',skin:0xf08a3a,shirt:0xf08a3a,pants:0xf08a3a,shoe:0x3a2a2a,tail:'fox',sleeve:0xf08a3a},lines:[
  ['Buenos días. No, no me busques allí... ¡aquí, debajo del [manzano]! Soy un [zorro].','Guten Tag. Nein, such mich nicht dort … hier, unter dem Apfelbaum! Ich bin ein Fuchs.'],
  ['¿Jugar contigo? No [puedo=poder]. Todavía no me has [domesticado=domesticar].','Mit dir spielen? Ich kann nicht. Du hast mich noch nicht gezähmt.'],
  ['¿Qué significa? [Domesticar] es [crear lazos]. Hoy no nos necesitamos. Pero si me domesticas, seremos [únicos=único] el uno para el otro.','Was das heißt? Zähmen bedeutet, Bande zu knüpfen. Heute brauchen wir einander nicht. Aber wenn du mich zähmst, werden wir füreinander einzigartig sein.'],
  ['Mi vida es monótona: yo [cazo=cazar] [gallinas=la gallina] y los [cazadores=el cazador] me cazan a mí. Me [aburro=aburrirse] un poco.','Mein Leben ist eintönig: Ich jage Hühner, und die Jäger jagen mich. Ich langweile mich ein bisschen.'],
  ['Si me domesticas, [conoceré=conocer] el [ruido] de tus [pasos=el paso] entre todos los demás.','Wenn du mich zähmst, werde ich das Geräusch deiner Schritte unter allen anderen erkennen.'],
  ['¿Ves el [campo de trigo]? Yo no como [pan=el pan]. Pero tu pelo es [dorado]... y cuando vea el [trigo], pensaré en ti.','Siehst du das Weizenfeld? Ich esse kein Brot. Aber dein Haar ist golden … und wenn ich den Weizen sehe, werde ich an dich denken.'],
  ['Hace falta mucha [paciencia]. Ven cada día a la misma hora: eso es un [rito].','Man braucht viel Geduld. Komm jeden Tag zur selben Stunde: Das ist ein Ritual.'],
  ['Te regalo mi [secreto]: lo importante no se ve con los [ojos=el ojo], se ve con el [corazón]. [Lo esencial] es [invisible].','Ich schenke dir mein Geheimnis: Das Wichtige sieht man nicht mit den Augen, man sieht es mit dem Herzen. Das Wesentliche ist unsichtbar.'],
  ['Ahora entre tú y yo hay un [lazo=el lazo]. Eres [responsable] de nuestra [amistad]. Somos [amigos=el amigo].','Jetzt gibt es ein Band zwischen dir und mir. Du bist verantwortlich für unsere Freundschaft. Wir sind Freunde.']]},
 {id:'lupe',name:'Lupe',role:'la granjera',zone:'granja',at:[275,15.5,0.5],look:{ears:'sheep',skin:0xf2e6dc,shirt:0xff9a5a,pants:0x4f6fa8,hat:'flat',hatc:0xe8c070},lines:[
  ['¡Hola! Bienvenido a mi [granja]. Soy Lupe, la [granjera].','Hallo! Willkommen auf meinem Bauernhof. Ich bin Lupe, die Bäuerin.'],
  ['Tengo una [vaca], muchas [ovejas=la oveja] y un [cordero] pequeñito. ¿Y ese? ¡Es un [carnero]: tiene [cuernos=el cuerno]!','Ich habe eine Kuh, viele Schafe und ein kleines Lamm. Und der da? Das ist ein Widder: Er hat Hörner!'],
  ['Por la noche [ato=atar] el cordero a una [estaca] con una [cuerda]. Si no, [se pierde=perderse].','Nachts binde ich das Lamm mit einem Seil an einen Pflock. Sonst verläuft es sich.'],
  ['Cuando vamos al pueblo, le pongo al perro un [bozal] y una [correa].','Wenn wir ins Dorf gehen, lege ich dem Hund einen Maulkorb und eine Leine an.'],
  ['Mis [gallinas=la gallina] duermen en el [gallinero]. ¡Cuidado con el zorro!','Meine Hühner schlafen im Hühnerstall. Vorsicht vor dem Fuchs!'],
  ['El [molino] gira con el [viento]. Por ese [camino] llegas al [río] y al [puente].','Die Mühle dreht sich mit dem Wind. Über diesen Weg kommst du zum Fluss und zur Brücke.'],
  ['Los [jueves=el jueves] hay [baile=el baile] en el pueblo. Los [cazadores=el cazador] van a [bailar] y dejan la [escopeta] en casa. Ese día el zorro pasea tranquilo hasta la [viña].','Donnerstags wird im Dorf getanzt. Die Jäger gehen tanzen und lassen das Gewehr zu Hause. An dem Tag spaziert der Fuchs in Ruhe bis zum Weinberg.']]},
 {id:'vias',name:'Señor Vías',role:'el guardagujas',zone:'estacion',at:[322,-44.6,0],look:{ears:'mouse',skin:0xb8bcc6,shirt:0x4f6fa8,pants:0x2e3440,hat:'cap',hatc:0x2e3440},lines:[
  ['Hola. Soy el [guardagujas]. Mando los [trenes=el tren] a la derecha o a la izquierda.','Hallo. Ich bin der Weichensteller. Ich schicke die Züge nach rechts oder nach links.'],
  ['¿[Oyes=oír] ese [ruido]? Viene un tren [rápido]... ¡como un [trueno]!','Hörst du dieses Geräusch? Ein Schnellzug kommt … wie Donner!'],
  ['Los [viajeros=el viajero] nunca están [contentos=contento] donde están. Siempre quieren [viajar] a otro sitio.','Die Reisenden sind nie zufrieden, wo sie sind. Immer wollen sie woandershin reisen.'],
  ['Solo los niños miran por la [ventanilla]. [Aplastan=aplastar] la [nariz] contra el [cristal].','Nur die Kinder schauen aus dem Fenster. Sie drücken die Nase an die Scheibe.'],
  ['Una niña perdió su [muñeca de trapo] en el [andén]. ¿La ves, junto a la [maleta]?','Ein Mädchen hat ihre Stoffpuppe auf dem Bahnsteig verloren. Siehst du sie, neben dem Koffer?'],
  ['Tu [billete] lo compras en la [taquilla]. Yo trabajo en esta [cabina] desde hace veinte años.','Deine Fahrkarte kaufst du am Schalter. Ich arbeite seit zwanzig Jahren in diesem Häuschen.']]},
 {id:'luna',name:'Dra. Luna',role:'la astrónoma',zone:'observatorio',at:[-329,-31.5,-0.4],look:{ears:'cat',skin:0x3d3d4c,shirt:0xffffff,pants:0x4a4a6a,glasses:true,muzzle:0x6a6a7a},lines:[
  ['¡Hola! Soy [astrónoma=la astrónoma]. Desde este [observatorio] [veo=ver] las [estrellas=la estrella] cada [noche=la noche].','Hallo! Ich bin Astronomin. Von dieser Sternwarte aus sehe ich jede Nacht die Sterne.'],
  ['Mira el [cielo]: allí hay un [asteroide] muy pequeño, el B 612. Tiene tres [volcanes=el volcán] y una sola [rosa].','Schau in den Himmel: Dort gibt es einen winzigen Asteroiden, B 612. Er hat drei Vulkane und eine einzige Rose.'],
  ['Mi [telescopio] es especial. Si miras por él... ¡puedes [viajar] hasta allí!','Mein Teleskop ist besonders. Wenn du hindurchschaust … kannst du dorthin reisen!'],
  ['Esta noche hay [luna] llena. Desde la [colina] se ve preciosa.','Heute Nacht ist Vollmond. Vom Hügel aus sieht er wunderschön aus.']]},
 {id:'aviador',name:'El aviador',role:'el aviador',zone:'avion',at:[-297.6,-1.2,0.5],look:{skin:0xffd9b8,hair:0x5a3e2b,shirt:0x8a6a44,pants:0x6b5a3a,hat:'cap',hatc:0x6b4a3a,scarf:0xffffff},lines:[
  ['¡Hola! ¿Tú aquí, en medio del [desierto]? ¿También [caíste=caer] del cielo? Mi [avión] tuvo una [avería] en el [motor].','Hallo! Du hier, mitten in der Wüste? Bist du auch vom Himmel gefallen? Mein Flugzeug hatte eine Panne am Motor.'],
  ['[Tengo=tener] [agua=el agua] para ocho días. Tengo que [reparar] el motor rápido. Pásame el [martillo], por favor.','Ich habe Wasser für acht Tage. Ich muss den Motor schnell reparieren. Gib mir bitte den Hammer.'],
  ['Este [perno] no se mueve... y me falta un [tornillo]. ¿Dónde están mis [herramientas=la herramienta]?','Dieser Bolzen bewegt sich nicht … und mir fehlt eine Schraube. Wo ist mein Werkzeug?'],
  ['La primera noche me sentí más [solo] que un [náufrago] en el [océano].','In der ersten Nacht fühlte ich mich einsamer als ein Schiffbrüchiger auf dem Ozean.'],
  ['De [niño=el niño] dibujé una [boa] que se comía un [elefante]. Las personas mayores vieron un [sombrero]. Por eso me hice [piloto=el piloto].','Als Kind zeichnete ich eine Boa, die einen Elefanten fraß. Die Erwachsenen sahen einen Hut. Deshalb wurde ich Pilot.'],
  ['Ahora tengo una [sed] terrible. Me queda la última [gota]. Si no encontramos un [pozo], vamos a [morir de sed].','Jetzt habe ich schrecklichen Durst. Mir bleibt der letzte Tropfen. Wenn wir keinen Brunnen finden, verdursten wir.'],
  ['Estoy [cansado]: caminamos toda la noche y al [amanecer] encontramos el pozo. ¡Cómo [brilla=brillar] la arena! El desierto es bonito porque [esconde=esconder] un [tesoro].','Ich bin müde: Wir sind die ganze Nacht gelaufen und haben bei Tagesanbruch den Brunnen gefunden. Wie der Sand glänzt! Die Wüste ist schön, weil sie einen Schatz verbirgt.'],
  ['Por la noche miro las [estrellas=la estrella] y oigo [reír] a un amigo, como un [cascabel]. Esa [risa] es mi [regalo].','Nachts schaue ich die Sterne an und höre einen Freund lachen, wie ein Glöckchen. Dieses Lachen ist mein Geschenk.']]},
 {id:'serpiente',name:'La serpiente',role:'la serpiente',zone:'pozo',at:[-322,-25.2,0],model:'snake',y:1.62,lines:[
  ['Psss... Buenas noches. Soy una [serpiente]. Aquí, en la [arena], no hay nadie.','Psss … Guten Abend. Ich bin eine Schlange. Hier im Sand ist niemand.'],
  ['[Parezco=parecer] [débil], ¿verdad? Pero soy más fuerte de lo que crees.','Ich sehe schwach aus, nicht wahr? Aber ich bin stärker, als du denkst.'],
  ['Puedo enrollarme en tu [tobillo] como un [anillo] de oro. Tranquilo, no te voy a [morder].','Ich kann mich um deinen Knöchel wickeln wie ein goldener Ring. Keine Sorge, ich werde dich nicht beißen.'],
  ['Hablo con [enigmas=el enigma]... y los resuelvo todos. Mi [veneno] es un [misterio].','Ich spreche in Rätseln … und ich löse sie alle. Mein Gift ist ein Geheimnis.'],
  ['En el desierto uno está [solo]. Pero también hay [soledad] entre la gente, ¿sabes?','In der Wüste ist man allein. Aber auch unter Menschen gibt es Einsamkeit, weißt du?'],
  ['Si un día quieres [volver] a tu planeta, búscame junto al [muro] de [piedra]. Allí arriba no necesitas tu [cuerpo]: es demasiado [pesado], como una [corteza] vieja.','Wenn du eines Tages auf deinen Planeten zurückwillst, such mich an der Steinmauer. Dort oben brauchst du deinen Körper nicht: Er ist zu schwer, wie eine alte Rinde.']]},
 {id:'flor',name:'La rosa',role:'la rosa',zone:'b612',at:[-2,-402.6,0.2],model:'rose',mo:{face:true},scale:2.2,lines:[
  ['¡Ah! Me acabo de [despertar=despertarse]. No me mires: todavía no estoy [bonita=bonito].','Ah! Ich bin gerade aufgewacht. Schau mich nicht an: Ich bin noch nicht hübsch.'],
  ['¿Me [traes=traer] agua fresca? Gracias. Tú me [riegas=regar] y yo te [doy=dar] mi [perfume].','Bringst du mir frisches Wasser? Danke. Du gießt mich, und ich gebe dir meinen Duft.'],
  ['No me dan miedo los [tigres=el tigre] con sus [garras=la garra]. ¡Tengo cuatro [espinas=la espina]!','Ich habe keine Angst vor Tigern mit ihren Krallen. Ich habe vier Dornen!'],
  ['Por la noche hace frío. ¿Me [pones=poner] bajo la [campana de cristal]? Y pon el [biombo] contra la [corriente de aire].','Nachts ist es kalt. Stellst du mich unter die Glasglocke? Und stell den Wandschirm gegen den Luftzug.'],
  ['[Toso=toser] un poco... no es nada. A veces [miento=mentir], ¿sabes? Es que soy muy [orgullosa=orgulloso].','Ich huste ein bisschen … das ist nichts. Manchmal lüge ich, weißt du? Ich bin eben sehr stolz.'],
  ['Mi [belleza] es [frágil]. Trátame con [ternura] y nunca tendrás [remordimiento].','Meine Schönheit ist zerbrechlich. Behandle mich zärtlich, und du wirst nie Reue haben.'],
  ['Siempre te he querido, aunque nunca te lo [dije=decir]. Las flores no [mueren=morir] del todo si alguien las recuerda.','Ich habe dich immer geliebt, auch wenn ich es dir nie gesagt habe. Blumen sterben nicht ganz, wenn sich jemand an sie erinnert.'],
  ['Dime [adiós=el adiós] y [despídete=despedirse] rápido. No quiero [llorar] ni que veas mis [lágrimas=la lágrima]. Sé [feliz]... y [perdóname=perdonar].','Sag Lebewohl und verabschiede dich schnell. Ich will nicht weinen, und du sollst meine Tränen nicht sehen. Sei glücklich … und verzeih mir.']]},
 {id:'rey',name:'El rey',role:'el rey',zone:'rey',at:[60,-402.4,0],y:0.45,look:{ears:'lion',skin:0xf2c46a,shirt:0x8a3fb8,pants:0x8a3fb8,hat:'crown',cape:0x8a3fb8},lines:[
  ['¡Por fin un [súbdito]! Acércate. Soy el [rey] y [reino=reinar] sobre todo el [universo].','Endlich ein Untertan! Komm näher. Ich bin der König und herrsche über das ganze Universum.'],
  ['¿Quieres [bostezar]? Está prohibido delante del rey... Bueno, entonces te [ordeno=ordenar] que bosteces.','Du willst gähnen? Das ist vor dem König verboten … Na gut, dann befehle ich dir zu gähnen.'],
  ['Todas las estrellas me [obedecen=obedecer]. Pero mi [autoridad] es [razonable]: solo doy [órdenes=la orden] posibles.','Alle Sterne gehorchen mir. Aber meine Autorität ist vernünftig: Ich gebe nur mögliche Befehle.'],
  ['Siéntate en el suelo: mi [manto] de [armiño] ocupa todo el planeta. Y no toques mi [corona].','Setz dich auf den Boden: Mein Hermelinmantel bedeckt den ganzen Planeten. Und fass meine Krone nicht an.'],
  ['Te nombro [ministro] de Justicia. Puedes [juzgar] a la vieja [rata]... y después perdonarla.','Ich ernenne dich zum Justizminister. Du kannst die alte Ratte verurteilen … und ihr danach verzeihen.'],
  ['¿Ya te vas? Entonces serás mi [embajador]. ¡Buen viaje!','Du gehst schon? Dann wirst du mein Botschafter. Gute Reise!']]},
 {id:'vanidoso',name:'El vanidoso',role:'el vanidoso',zone:'vanidoso',at:[120,-401.8,0],look:{ears:'none',skin:0xffd9b8,hair:0xe0a030,shirt:0xff6fa8,pants:0x7a3fb0,hat:'top',hatc:0x7a3fb0,cape:0xff9fc9},lines:[
  ['¡Ah, un [admirador]! Por fin una visita. Soy el [vanidoso=el vanidoso]... aunque prefiero «el famoso».','Ah, ein Bewunderer! Endlich Besuch. Ich bin der Eitle … obwohl ich „der Berühmte" bevorzuge.'],
  ['Este [sombrero] es para [saludar] cuando la gente me aplaude. ¡Venga, [aplaude=aplaudir]!','Dieser Hut ist zum Grüßen, wenn die Leute mir applaudieren. Los, klatsch!'],
  ['¡Otra vez! Gracias, gracias... ¿De verdad me [admiras=admirar]?','Noch einmal! Danke, danke … Bewunderst du mich wirklich?'],
  ['Dime que soy el más [guapo], el más [rico] y el más [inteligente] del planeta. Sí, ya sé que vivo solo. ¡Pero dímelo!','Sag mir, dass ich der Schönste, Reichste und Klügste auf dem Planeten bin. Ja, ich weiß, ich lebe allein. Aber sag es mir!'],
  ['¿Que soy [vanidoso]? ¡Qué va! Solo soy... maravilloso.','Ich soll eitel sein? Ach was! Ich bin nur … wunderbar.']]},
 {id:'bebedor',name:'El bebedor',role:'el bebedor',zone:'bebedor',at:[180,-402.2,0],look:{ears:'walrus',skin:0x9a7a6a,shirt:0x5a6d8e,pants:0x3d3d4c},lines:[
  ['¿Qué hago? ...[Bebo=beber]. Soy el [bebedor].','Was ich mache? … Ich trinke. Ich bin der Trinker.'],
  ['¿Por qué bebo? Para [olvidar].','Warum ich trinke? Um zu vergessen.'],
  ['¿Olvidar qué? Que tengo [vergüenza]. Me [avergüenzo=avergonzarse]... de beber.','Was vergessen? Dass ich mich schäme. Ich schäme mich … fürs Trinken.'],
  ['Mira mis [botellas=la botella]: unas [llenas=lleno], otras [vacías=vacío]. Y ahora déjame en [silencio].','Schau meine Flaschen: manche voll, andere leer. Und jetzt lass mich in Ruhe.']]},
 {id:'negocios',name:'El hombre de negocios',role:'el hombre de negocios',zone:'negocios',at:[240,-402.4,0],look:{ears:'penguin',skin:0x2e3440,shirt:0x2e3440,pants:0x2e3440,glasses:true},lines:[
  ['Tres y dos, cinco. Cinco y siete, doce... ¡No me molestes! Estoy muy [ocupado]. Soy un [hombre de negocios].','Drei und zwei, fünf. Fünf und sieben, zwölf … Stör mich nicht! Ich bin sehr beschäftigt. Ich bin ein Geschäftsmann.'],
  ['Soy un hombre [serio]. Yo [sumo=sumar] [estrellas=la estrella]. ¿[Moscas=la mosca]? No, no son moscas: son estrellas.','Ich bin ein ernsthafter Mann. Ich zähle Sterne zusammen. Fliegen? Nein, das sind keine Fliegen: Das sind Sterne.'],
  ['Tengo quinientos [millones=el millón] de estrellas. Las [cuento=contar] y las [poseo=poseer].','Ich habe fünfhundert Millionen Sterne. Ich zähle sie und besitze sie.'],
  ['Apunto el número en un [papel] y lo guardo en el [cajón]. Es como tener dinero en el [banco].','Ich schreibe die Zahl auf einen Zettel und lege ihn in die Schublade. Das ist wie Geld auf der Bank.'],
  ['¿Para qué? Para ser [rico]. Y si soy rico, compro más estrellas. ¡Es una [cosa] seria!','Wozu? Um reich zu sein. Und wenn ich reich bin, kaufe ich mehr Sterne. Das ist eine ernste Sache!'],
  ['¿Que soy [inútil] para las estrellas? ¿Y eso qué [importa=importar]? Ser [útil]... ¡qué idea tan rara!','Ich sei den Sternen nutzlos? Und was macht das schon? Nützlich sein … was für eine seltsame Idee!']]},
 {id:'farolero',name:'El farolero',role:'el farolero',zone:'farolero',at:[299,-400.4,0.2],look:{ears:'giraffe',skin:0xffd36a,shirt:0x4f6fa8,pants:0x3d3d4c,hat:'cap',hatc:0x4f6fa8},lines:[
  ['¡[Buenos días]! ...¡[Buenas noches]! Perdona, soy el [farolero] y no tengo tiempo.','Guten Morgen! … Gute Nacht! Entschuldige, ich bin der Laternenanzünder und habe keine Zeit.'],
  ['Es la [consigna]: por la mañana [apago=apagar] el [farol], por la noche lo [enciendo=encender].','So lautet die Anweisung: Morgens lösche ich die Laterne, abends zünde ich sie an.'],
  ['Antes tenía tiempo para [descansar] y [dormir]. Pero el planeta gira cada vez más rápido: ¡ahora un [día] dura un [minuto]!','Früher hatte ich Zeit, mich auszuruhen und zu schlafen. Aber der Planet dreht sich immer schneller: Jetzt dauert ein Tag eine Minute!'],
  ['Me seco la [frente] con un [pañuelo]. ¡Qué [oficio] tan [cansado]!','Ich wische mir die Stirn mit einem Taschentuch. Was für ein ermüdender Beruf!'],
  ['Pero soy [fiel] a la consigna. Y mi [luz] hace el planeta más bonito, ¿no crees?','Aber ich bin der Anweisung treu. Und mein Licht macht den Planeten schöner, findest du nicht?']]},
 {id:'geografo',name:'El geógrafo',role:'el geógrafo',zone:'geografo',at:[360,-402.2,0],look:{ears:'turtle',skin:0x9fc27a,shirt:0xe8d2a0,pants:0x6b5a3a,glasses:true},lines:[
  ['¡Ah! ¡Un [explorador]! Siéntate y cuéntame. Soy [geógrafo=el geógrafo].','Ah! Ein Entdecker! Setz dich und erzähl mir. Ich bin Geograph.'],
  ['Sé dónde están los [océanos=el océano], los [ríos=el río], las [ciudades=la ciudad], las [montañas=la montaña] y los [desiertos=el desierto].','Ich weiß, wo die Ozeane, Flüsse, Städte, Berge und Wüsten sind.'],
  ['Pero yo no [exploro=explorar]: estoy demasiado ocupado. Yo [apunto=apuntar] lo que cuentan los exploradores.','Aber ich erkunde nicht selbst: Ich bin zu beschäftigt. Ich notiere, was die Entdecker erzählen.'],
  ['Primero escribo a [lápiz]. Con [tinta=la tinta], solo cuando hay [pruebas=la prueba]. ¡Un explorador que dice una [mentira] es una catástrofe!','Zuerst schreibe ich mit Bleistift. Mit Tinte nur, wenn es Beweise gibt. Ein Entdecker, der lügt, ist eine Katastrophe!'],
  ['No apuntamos las flores: son [efímeras=efímero]. Efímero quiere decir que un día [desaparecen=desaparecer]. Las montañas, en cambio, son casi [eternas=eterno].','Blumen notieren wir nicht: Sie sind vergänglich. Vergänglich heißt, dass sie eines Tages verschwinden. Berge dagegen sind fast ewig.'],
  ['Te [aconsejo=aconsejar] visitar la [Tierra]. Tiene muy buena fama.','Ich rate dir, die Erde zu besuchen. Sie hat einen sehr guten Ruf.']]},
];
function resolveKey(k){const lc=k.charAt(0).toLowerCase()+k.slice(1);for(const c of [k,lc,'el '+k,'la '+k,'el '+lc,'la '+lc,'lo '+lc,'los '+lc,'las '+lc])if(DICT[c])return c;return k}
function parseLine(s){const out=[];const re=/\[([^\]=]+)(?:=([^\]]+))?\]/g;let m,last=0;while(m=re.exec(s)){if(m.index>last)out.push({t:s.slice(last,m.index)});out.push({t:m[1],k:resolveKey(m[2]||m[1])});last=re.lastIndex}if(last<s.length)out.push({t:s.slice(last)});return out}
// rel(): lokale Koordinate in Weltkoordinate
function rel(x,z,ry,lx,lz){return [x+lx*Math.cos(ry)+lz*Math.sin(ry),z-lx*Math.sin(ry)+lz*Math.cos(ry)]}
const faceTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
function buildWorld(){
 const W=window;
 // ---------- PUEBLO ----------
 ground(0,-7,130,110,C.grass);disc(0,0,13.5,C.stone,0.03);disc(0,0,12.2,0xe8e2d2,0.035);
 [[-17,-4,8,3.2,0],[17,-4,8,3.2,0],[0,-16,3.2,7,0],[0,21,3.4,16,0],[-14,12,3,13,-0.9],[15,12,3,13,0.9],[-26,-24,3,26,0.85],[13,-14,3,6,0.5]].forEach(p=>rect(p[0],p[1],p[2],p[3],C.path,0.025,p[4]));
 rect(0,33,124,7,0x7a7f8c,0.03);rect(0,28.9,124,1.3,0xe9e4da,0.04);rect(0,37.1,124,1.3,0xe9e4da,0.04);for(let x=-58;x<60;x+=5)rect(x,33,2.2,0.22,C.white,0.035);
 Z('plaza','La plaza','Der Platz','pueblo');
 O('fountain',0,0,'la fuente,el agua,beber,fresco',{act:'beber',r:2.9,h:3.2,say:'Bebo un poco de agua fresca de la fuente.'});
 for(let i=0;i<6;i++){const a=i/6*PI*2+0.5,x=Math.cos(a)*11,z=Math.sin(a)*11;if(i%2===0)O('farola',x,z,'la farola,la luz,encender,apagar',{act:'encender',r:0.3,h:4.3,lamp:true});else D('farola',x,z,{r:0.3,lamp:true})}
 O('bench',-6.8,4.2,'el banco,sentarse,descansar',{act:'sentarse',face:[0,0],rect:[1.8,0.6],h:1.4,front:true});D('bench',6.8,4.2,{face:[0,0],rect:[1.8,0.6]});D('bench',-6.8,-4.2,{face:[0,0],rect:[1.8,0.6]});D('bench',6.8,-4.2,{face:[0,0],rect:[1.8,0.6]});
 O('statue',0,-9.2,'la estatua',{r:1.1,h:4.4,front:true});
 O('townhall',0,-22,'el ayuntamiento,la torre,el reloj,la hora',{rect:[12,8],h:13,front:true});
 O('tree',-10,-10,'el naranjo,el árbol,la sombra,la rama,la hoja',{r:0.5,h:4.2,tree:true,mo:{fruit:0xffa020,c:0x4fae5b}});[[-12.5,-4],[12.5,-4],[12,6],[-12,6],[7,-12]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{fruit:0xffa020,c:0x4fae5b}}));O('pots',-11.6,9.6,'la maceta,el geranio',{ry:0.8,r:0.4,h:1});
 [[-15,-14],[10,-9],[-16,9],[15,9],[-11,14],[11,15],[-30,0],[30,2],[-36,14],[36,22],[-48,10],[48,-6],[42,-30],[52,8],[-55,26],[55,26],[-8,-32],[8,-36],[22,-38],[-20,-50],[30,-48]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:[C.leaf,0x7ccf6e,0x5fb87a][Math.abs(x*z)%3|0]}}));
 O('paloma',2.6,4.6,'la paloma,el pájaro,volar',{act:'volar',r:0.25,solid:false,h:0.8,pigeon:true});D('paloma',3.4,4.0,{pigeon:true,ry:2});D('paloma',-2.8,-4.4,{pigeon:true,ry:4});
 O('papelera',5.2,-8.2,'la papelera,tirar',{act:'tirar',r:0.35,h:1.3});
 O('buzon',-9.5,8,'el buzón,la carta,el sello,mandar',{act:'mandar',r:0.45,h:2,face:[0,0]});
 O('kiosk',9.6,8.4,'el quiosco,el periódico,la revista,leer',{act:'leer',r:1.4,h:3.5,face:[0,0]});
 O('cartel',-5.5,-11.5,'el cartel,el mapa',{face:[0,0],rect:[2,0.3],h:2.6});
 O('dog',-3.4,10.6,'el perro,pasear',{act:'pasear',r:0.5,h:1.3,ry:1,dog:true});
 O('flowerbed',6.5,-12.2,'la flor,el suelo',{mo:{w:3,d:1.2},rect:[3,1.2],h:1});
 O('post',4,13,'la plaza,el pueblo',{mo:{t:'PLAZA MAYOR'},r:0.2,h:2.6,face:[0,30]});
 Z('cafe','La cafetería','Das Café','pueblo');
 O('building',18,-24,'la cafetería',{mo:{w:9,d:6,h:4.5,wall:0xfdf9f2,roof:0xd9774f,sign:'CAFETERÍA',awning:0x2f6fd6},rect:[9,6],h:6.5,front:true});
 O('table',14.5,-15,'la mesa,la terraza,la cuenta',{r:0.6,h:1.6});D('table',20,-15.5,{r:0.6});D('table',17,-11.5,{r:0.6});
 O('chair',13.6,-15.6,'la silla',{act:'sentarse',face:[14.5,-15],r:0.3,h:1.3});D('chair',15.4,-14.4,{face:[14.5,-15],r:0.3});D('chair',19.1,-16,{face:[20,-15.5],r:0.3});D('chair',20.9,-15,{face:[20,-15.5],r:0.3});D('chair',16.2,-11,{face:[17,-11.5],r:0.3});
 O('sombrilla',20,-15.5,'la sombrilla',{r:0.1,h:2.9,solid:false});D('sombrilla',17,-11.5,{mo:{c:0x8fc7ff}});
 O('cup',14.3,-15.1,'la taza,el café con leche',{y:0.79,r:0.1,solid:false,h:1.2});O('glass',14.75,-14.85,'el vaso,el zumo de naranja',{y:0.79,mo:{fill:0xffa733},r:0.1,solid:false,h:1.2});
 O('sugar',14.55,-15.3,'el azúcar',{y:0.79,r:0.1,solid:false,h:1.1});O('spoon',14.2,-14.8,'la cuchara',{y:0.79,r:0.1,solid:false,h:1});
 O('sandwich',20.1,-15.4,'el bocadillo',{y:0.79,r:0.1,solid:false,h:1.2});
 Z('mercado','El mercado','Der Markt','pueblo');
 const stalls=[[-13,-17,0.6,'el mercado,el puesto,vender,comprar',['apple','orange','lemon'],C.red],[-9.6,-21.6,0.25,'la fruta',['banana','grape','strawberry'],0xffa040],[-19,-12.6,1.0,'la verdura',['tomato','carrot','lettuce'],0x5fb062],[-21.5,-19.5,0.8,'el puesto',['potato','onion','pepper'],0x5f93dc]];
 const FW={apple:'la manzana',orange:'la naranja,barato',lemon:'el limón',banana:'el plátano',grape:'la uva',strawberry:'la fresa,maduro',watermelon:'la sandía,caro',tomato:'el tomate',carrot:'la zanahoria',lettuce:'la lechuga',potato:'la patata',onion:'la cebolla',pepper:'el pimiento'};
 stalls.forEach(([x,z,ry,w,fr,c])=>{O('stall',x,z,w,{ry,mo:{c},rect:[2.6,1.2],h:2.8});fr.forEach((f,i)=>{const p=rel(x,z,ry,-0.85+i*0.85,0);O('crate',p[0],p[1],FW[f],{ry,mo:{f},y:0.96,r:0.2,solid:false,h:1.5})})});
 {const p=rel(-9.6,-21.6,0.25,0,1.4);O('crate',p[0],p[1],FW.watermelon,{ry:0.25,mo:{f:'watermelon'},r:0.5,h:1.2})}
 {const p=rel(-13,-17,0.6,1.6,0.5);O('balanza',p[0],p[1],'la balanza,el kilo',{y:0,r:0.3,h:0.8,mo:{}})}
 O('basket',-10.4,-14.6,'la cesta',{r:0.3,h:0.9});
 Z('calle','La calle','Die Straße','pueblo');
 O('busstop',14,28.6,'la parada de autobús,el autobús,esperar,el horario,subir',{travel:'bus',act:'esperar',rect:[3.6,1.5],h:3.6,front:true});
 O('semaforo',3.9,29.3,'el semáforo,cruzar,la esquina',{act:'cruzar',r:0.25,h:3.9,semaforo:true});
 O('crosswalk',0,33,'el paso de peatones,la calle',{r:2.6,solid:false,h:0.6});
 O('car',-16,31.2,'el coche,aparcar,conducir',{ry:PI/2,rect:[1.9,3.5],h:2});
 O('bike',8,28.5,'la bicicleta',{ry:PI/2,r:0.5,h:1.4});
 O('senal',-10,28.6,'la señal',{r:0.2,h:3});
 D('car',30,35,{ry:-PI/2,mo:{c:0x7fb2ff},drive:true});
 Z('casa','Mi casa','Mein Zuhause','casa');
 O('building',-24,17,'la casa,el tejado,la chimenea,el ladrillo',{ry:PI/2,mo:{w:9,d:8,h:4.5,wall:0xffd9c9,roof:C.roofR,chimney:true,sign:'MI CASA'},rect:[9,8],h:7.4,front:true});
 O('none',-19.5,17,'la puerta,abrir,entrar',{door:{to:[0,304.6,PI]},r:0.6,solid:false,h:2.6,tag:'door-casa'});
 O('none',-19.6,14.3,'la ventana',{r:0.5,solid:false,h:2.4});
 Z('panaderia','La panadería','Die Bäckerei','panaderia');
 O('building',-22,-4,'la panadería',{ry:PI/2,mo:{w:9,d:8,h:4.6,wall:C.wallY,roof:0xd9894a,sign:'PANADERÍA',awning:0xd9894a},rect:[9,8],h:6.8,front:true});
 O('none',-17.5,-4,'la puerta,entrar',{door:{to:[60,302.6,PI]},r:0.6,solid:false,h:2.6,tag:'door-panaderia'});
 Z('farmacia','La farmacia','Die Apotheke','farmacia');
 O('building',22,-4,'la farmacia',{ry:-PI/2,mo:{w:9,d:8,h:4.6,wall:C.wallG,roof:0x4fae5b,sign:'FARMACIA',cross:true},rect:[9,8],h:6.8,front:true});
 O('none',17.5,-4,'la puerta,entrar',{door:{to:[120,302.6,PI]},r:0.6,solid:false,h:2.6,tag:'door-farmacia'});
 Z('biblioteca','La biblioteca','Die Bibliothek','biblioteca');
 O('building',24,17,'la biblioteca',{ry:-PI/2,mo:{w:10,d:8,h:7,wall:C.wallB,roof:C.roofB,sign:'BIBLIOTECA'},rect:[10,8],h:9,front:true});
 O('none',19.5,17,'la puerta,entrar',{door:{to:[180,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-biblioteca'});
 Z('parque','El parque','Der Park','pueblo');
 O('post',-30,-28,'el parque,el jardín',{mo:{t:'PARQUE',bg:'#62c16a',fg:'#ffffff'},r:0.2,h:2.6,face:[0,0]});
 O('pond',-48,-30,'el estanque',{r:3.4,h:1});O('duck',-47,-29.6,'el pato',{r:0.1,solid:false,h:0.8,duck:true});D('duck',-49,-31,{duck:true});
 O('swing',-35,-49,'el columpio,jugar',{act:'jugar',rect:[2.6,1],h:3});O('slide',-28,-47,'el tobogán',{rect:[1,4],h:2.4});
 O('post',-44,-36,'la rosaleda',{mo:{t:'ROSALEDA',bg:'#e23b52',fg:'#ffffff'},r:0.2,h:2.6,face:[-30,-28]});
 for(let i=0;i<22;i++){if(i>=4&&i<=6)continue;const a=i/22*PI*2,r=4.5+(i%2)*1.6;D('rosebush',-44+Math.cos(a)*r,-45+Math.sin(a)*r*0.7,{r:0.6,mo:{c:[0xe8475f,0xff8fb1,0xffffff,0xffd54f][i%4]}})}
 O('rosebush',-46.5,-44,'el rosal,la espina,oler',{act:'oler',r:0.6,h:1.6});
 O('rose',-42,-46,'la rosa,el pétalo,el capullo,el perfume,orgulloso,frágil,único',{mo:{},s:1.8,r:0.2,h:1.9});
 O('wateringcan',-41,-44.8,'la regadera,regar,cuidar',{act:'regar',r:0.25,h:0.9});
 O('dome',-43.3,-46.6,'la campana de cristal,proteger',{r:0.4,h:1.2});D('rose',-43.3,-46.6,{s:0.9,mo:{c:0xff6f8a}});
 O('screen',-41.5,-48,'el biombo,la corriente de aire',{r:0.6,h:1.6});
 O('caterpillar',-38,-40,'la oruga',{r:0.2,solid:false,h:0.6});O('butterfly',-37.5,-40.5,'la mariposa',{y:1.2,r:0.2,solid:false,h:1.8,fly:true});
 O('bee',-45.6,-43,'la abeja',{y:1.1,r:0.1,solid:false,h:1.6,bee:true});
 O('seedbag',-36.5,-35,'la semilla,plantar,crecer',{act:'plantar',r:0.25,h:0.9});O('shovel',-35.8,-35.4,'la pala,la tierra',{r:0.2,h:1.4});
 O('flowerbed',-38,-36,'bonito,la belleza',{mo:{w:2.4,d:1.2},rect:[2.4,1.2],h:1});
 O('none',-33,-33,'la hierba,tumbarse',{act:'tumbarse',r:1.2,solid:false,h:0.8});
 [[-56,-44],[-52,-52],[-24,-54],[-56,-20],[-36,-24]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true}));
 for(let i=0;i<40;i++)D('bush',(Math.random()-0.5)*118,-56+Math.random()*4,{r:0.7,mo:{f:i%3?null:0xff8fb1}});
 // ---------- INNEN: Casa ----------
 D('room',0,300,{mo:{w:20,d:12,wall:0xfff0dc,floor:0xe2bf92}});
 D('wall',-3.5,296,{mo:{w:0.2,h:2.2,d:4,c:0xfff0dc},rect:[0.2,4]});D('wall',6.75,300.3,{mo:{w:6.5,h:2.2,d:0.2,c:0xdff3ff},rect:[6.5,0.2]});D('wall',3.5,302.4,{mo:{w:0.2,h:2.2,d:4.2,c:0xdff3ff},rect:[0.2,4.2]});
 Z('casa','Mi casa','Mein Zuhause','casa');
 O('none',-6.8,297.4,'la cocina',{r:0.4,solid:false,h:2.6});O('none',0,298.6,'el salón',{r:0.4,solid:false,h:2.6});O('none',6.5,297.6,'el dormitorio',{r:0.4,solid:false,h:2.6});O('none',6.8,303.5,'el baño',{r:0.4,solid:false,h:2.6});
 O('fridge',-9,295.1,'la nevera,la leche,el queso',{rect:[0.85,0.7],h:2.3});
 O('stove',-7.8,295.1,'la cocina,cocinar,calentar',{act:'cocinar',rect:[0.85,0.7],h:1.5});
 O('pan',-7.95,295.0,'la sartén',{y:0.95,r:0.15,solid:false,h:1.3});O('pot',-7.6,295.3,'la olla',{y:0.95,r:0.15,solid:false,h:1.4});
 O('counter',-6.1,295.1,'el fregadero,lavar',{act:'lavar',mo:{sink:true,w:1.6},rect:[1.6,0.7],h:1.5});
 D('counter',-4.4,295.1,{mo:{w:1.6},rect:[1.6,0.7]});O('microwave',-4.4,295.0,'el microondas',{y:0.96,r:0.2,solid:false,h:1.6});
 O('table',-7,299.3,'la mesa,el desayuno,desayunar',{act:'desayunar',mo:{sq:true,w:1.6,d:1},rect:[1.6,1],h:1.4});D('chair',-7.6,300.2,{ry:PI,r:0.25});D('chair',-6.4,300.2,{ry:PI,r:0.25});D('chair',-7,298.4,{r:0.25});
 O('plate',-7.3,299.2,'el plato',{y:0.8,mo:{food:0xffd75e},r:0.1,solid:false,h:1.2});O('knife',-7.05,299.15,'el cuchillo,cortar',{act:'cortar',y:0.8,r:0.1,solid:false,h:1.05});O('fork',-7.55,299.15,'el tenedor',{y:0.8,r:0.1,solid:false,h:1.05});
 O('egg',-6.5,299,'el huevo',{y:0.8,r:0.1,solid:false,h:1.15});O('milk',-6.3,299.5,'la leche',{y:0.8,r:0.1,solid:false,h:1.3});O('cheese',-7.8,299.5,'el queso',{y:0.8,r:0.1,solid:false,h:1.1});
 O('sofa',0,297.2,'el sofá,sentarse',{act:'sentarse',rect:[2.4,0.9],h:1.3});O('book',0.5,297.3,'el libro,leer',{act:'leer',y:0.53,mo:{c:0xffc94d},r:0.15,solid:false,h:1});
 O('tv',0,301.8,'la tele,apagar',{ry:PI,rect:[1.6,0.4],h:1.6});O('armchair',-2.5,299.4,'el sillón',{ry:PI/2,rect:[0.85,0.9],h:1.3});
 O('lamp',2.8,295.6,'la lámpara,encender',{act:'encender',r:0.2,h:2});O('rug',0,299.4,'la alfombra',{r:0.1,solid:false,h:0.5,mo:{r:1.4}});
 D('shelf',1.6,294.5,{mo:{w:2,h:2.2},rect:[2,0.4]});O('plant',-2.9,295.3,'la planta',{r:0.25,h:1.2});
 O('painting',-1.2,294.15,'el cuadro,la boa,el elefante,el sombrero,la obra maestra,el miedo',{y:1.9,r:0.1,solid:false,h:2.6,mo:{draw:(x,W,H)=>{x.fillStyle='#fff8e8';x.fillRect(0,0,W,H);x.fillStyle='#8a5a3b';x.beginPath();x.moveTo(20,H*0.72);x.bezierCurveTo(60,H*0.7,80,H*0.25,W*0.5,H*0.22);x.bezierCurveTo(W*0.7,H*0.2,W*0.75,H*0.6,W-20,H*0.72);x.closePath();x.fill();x.fillStyle='#5a3e2b';x.font='italic 14px Nunito';x.fillText('Dibujo n.º 1',W-100,H-10)}}});
 O('bed',8.6,296.2,'la cama,dormir,acostarse,soñar,el sueño',{act:'dormir',rect:[1.3,2.1],h:1.4});O('pillow',8.6,295.4,'la almohada',{y:0.6,r:0.2,solid:false,h:1.1});O('blanket',8.6,296.7,'la manta',{y:0.6,mo:{c:0x8fd0b0},r:0.2,solid:false,h:0.9});
 D('nightstand',7.3,294.9,{rect:[0.5,0.45]});O('alarm',7.3,294.9,'el despertador,despertarse,levantarse',{act:'despertarse',y:0.55,r:0.1,solid:false,h:1.2});
 O('wardrobe',4.9,294.7,'el armario,la ropa,vestirse',{act:'vestirse',rect:[1.4,0.6],h:2.6});D('chair',4.6,298.4,{ry:0.6,r:0.25});O('clothes',4.6,298.4,'la ropa',{y:0.5,r:0.1,solid:false,h:1});
 O('scarfhook',9.75,298.8,'la bufanda',{ry:-PI/2,r:0.1,solid:false,h:2.1});
 O('shower',4.3,301.3,'la ducha,ducharse',{act:'ducharse',rect:[1,1],h:2.4});O('bathtub',8.7,301.5,'la bañera',{rect:[1.7,0.8],h:1.1});
 O('sink',6.5,300.85,'el lavabo,lavarse',{act:'lavarse',r:0.3,h:1.3});O('mirror',6.5,300.47,'el espejo',{y:1.7,r:0.1,solid:false,h:2.3});
 O('soap',6.75,300.85,'el jabón',{y:0.97,r:0.05,solid:false,h:1.3});O('toothbrush',6.25,300.85,'el cepillo de dientes',{y:0.97,r:0.05,solid:false,h:1.35});
 O('towel',9.75,303.6,'la toalla',{ry:-PI/2,r:0.1,solid:false,h:1.7});O('toilet',9.1,305,'el inodoro',{ry:-PI/2,r:0.35,h:1.1});
 O('desk',-1.6,304,'el escritorio',{ry:0,rect:[1.4,0.75],h:1.4});
 O('drawing',-1.9,304,'el dibujo,dibujar',{act:'dibujar',y:0.8,r:0.1,solid:false,h:1.2,mo:{draw:(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.strokeStyle='#333';x.lineWidth=3;x.strokeRect(W*0.25,H*0.3,W*0.5,H*0.45);[0.38,0.5,0.62].forEach(f=>{x.beginPath();x.arc(W*f,H*0.52,6,0,7);x.fill()})}}});
 O('letter',-2.1,303.8,'la carta',{y:0.8,ry:0.3,r:0.08,solid:false,h:1.2});O('key',1.3,305.75,'la llave',{y:1.4,r:0.1,solid:false,h:1.9});O('pencil',-1.3,304.1,'el lápiz',{y:0.8,r:0.05,solid:false,h:1.1});O('paper',-1.0,303.9,'el papel',{y:0.8,r:0.05,solid:false,h:1.05});
 O('sheepbox',-3.1,304.2,'la caja,el agujero',{r:0.3,h:0.9});
 O('none',0,305.6,'la puerta,cerrar',{door:{to:[-18.4,17,PI/2]},r:0.6,solid:false,h:2.4});
 // ---------- INNEN: Panadería ----------
 Z('panaderia','La panadería','Die Bäckerei','panaderia');
 D('room',60,300,{mo:{w:12,d:8,wall:0xfff0c8,floor:0xd9b48a}});
 O('shopcounter',60,299.5,'el mostrador',{mo:{w:4.6},rect:[4.6,0.9],h:1.9});
 O('oven',64.2,297.1,'el horno,hornear,caliente',{act:'hornear',rect:[2,1.3],h:2.8});
 O('shelf',56.6,296.5,'la estantería',{mo:{w:2.6,h:2.2,books:false},rect:[2.6,0.4],h:2.6});
 for(let r=0;r<3;r++)for(let i=0;i<4;i++)D(['baguette','croissant','muffin','cookies'][(i+r)%4],55.6+i*0.65,296.55,{y:r*0.55+0.6});
 O('baguette',58.1,299.4,'la barra de pan,el pan,crujiente',{y:1.08,r:0.1,solid:false,h:1.6});O('croissant',58.9,299.6,'el cruasán',{y:1.08,r:0.1,solid:false,h:1.5});
 O('muffin',59.6,299.5,'la magdalena',{y:1.08,r:0.1,solid:false,h:1.5});O('cookies',60.3,299.5,'la galleta',{y:1.08,r:0.1,solid:false,h:1.5});
 O('cake',61.1,299.4,'la tarta',{y:1.08,r:0.1,solid:false,h:1.7});O('register',61.9,299.4,'la caja registradora,pagar,el dinero',{act:'pagar',y:1.08,r:0.1,solid:false,h:1.8});
 O('coins',61.5,299.85,'la moneda',{y:1.08,r:0.05,solid:false,h:1.4});O('bag',56.9,300.6,'la bolsa',{r:0.2,h:0.9});O('flour',65,301.6,'la harina',{r:0.35,h:1.2});
 O('none',60,303.4,'la puerta',{door:{to:[-16.2,-4,PI/2]},r:0.6,solid:false,h:2.4});
 // ---------- INNEN: Farmacia ----------
 Z('farmacia','La farmacia','Die Apotheke','farmacia');
 D('room',120,300,{mo:{w:12,d:8,wall:0xeafbe8,floor:0xe8eef2}});
 O('shopcounter',120,299.4,'el mostrador',{mo:{w:4.4,c:0xdff3d2},rect:[4.4,0.9],h:1.9});
 O('shelf',116.8,296.5,'la medicina',{mo:{w:2.8,h:2.2,books:false,c:0xf4f8fb},rect:[2.8,0.4],h:2.6});D('shelf',123.2,296.5,{mo:{w:2.8,h:2.2,books:false,c:0xf4f8fb},rect:[2.8,0.4]});
 for(let r=0;r<3;r++)for(let i=0;i<3;i++){D('boxes',115.9+i*0.9,296.55,{y:r*0.55+0.58});D('boxes',122.3+i*0.9,296.55,{y:r*0.55+0.58})}
 O('pills',118.5,299.4,'la píldora,la sed,tener sed,calmar',{y:1.08,r:0.1,solid:false,h:1.7});O('syrup',119.4,299.5,'el jarabe,la tos,toser',{y:1.08,r:0.1,solid:false,h:1.6});
 O('thermo',120.4,299.5,'el termómetro,enfermo',{y:1.08,r:0.1,solid:false,h:1.4});O('plasters',121.2,299.5,'la tirita,doler',{y:1.08,r:0.1,solid:false,h:1.4});
 O('paper',121.9,299.6,'la receta,sano',{y:1.08,r:0.05,solid:false,h:1.35});
 O('glass',118.9,299.9,'el agua',{y:1.08,r:0.05,solid:false,h:1.5});
 O('none',120,303.4,'la puerta',{door:{to:[16.2,-4,-PI/2]},r:0.6,solid:false,h:2.4});
 // ---------- INNEN: Biblioteca ----------
 Z('biblioteca','La biblioteca','Die Bibliothek','biblioteca');
 D('room',180,300,{mo:{w:16,d:10,wall:0xe8f2ff,floor:0xc9a27a}});
 O('shelf',175,295.4,'la estantería,el libro',{mo:{w:4,h:2.3},rect:[4,0.4],h:2.7});D('shelf',185,295.4,{mo:{w:4,h:2.3},rect:[4,0.4]});
 O('poster',180,295.2,'el silencio,callarse',{y:1.6,r:0.1,solid:false,h:2.5,mo:{w:1.6,h:0.8,draw:(x,W,H)=>{x.fillStyle='#3f5e9e';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='800 44px "Baloo 2", Nunito';x.textAlign='center';x.fillText('SILENCIO',W/2,H*0.62)}}});
 O('table',178,300,'la mesa',{mo:{sq:true,w:2.2,d:1.1},rect:[2.2,1.1],h:1.3});D('chair',177.4,301,{ry:PI,r:0.25});D('chair',178.6,301,{ry:PI,r:0.25});
 O('notebook',177.4,300,'el cuaderno,escribir,aprender',{act:'escribir',y:0.8,r:0.1,solid:false,h:1.15});O('quill',178.1,299.8,'la pluma,la tinta',{y:0.8,r:0.1,solid:false,h:1.3});
 O('book',178.7,300.1,'el libro,leer,comprender',{act:'leer',y:0.8,mo:{c:0x3f6fd6},r:0.1,solid:false,h:1.15});
 O('desk',184,300.5,'el ordenador',{rect:[1.4,0.75],h:1.6});D('computer',183.9,300.4,{y:0.8});
 O('globe',186.6,303,'el globo terráqueo',{r:0.3,h:1.2});
 O('telescope',174,302.8,'el telescopio,el astrónomo,el asteroide',{r:0.4,h:2.0});
 O('poster',172.25,299.5,'el planeta,la cifra,el número',{ry:PI/2,y:1.7,r:0.1,solid:false,h:2.6,mo:{w:1.4,h:1.6,draw:(x,W,H)=>{x.fillStyle='#14204a';x.fillRect(0,0,W,H);x.fillStyle='#ffe680';for(let i=0;i<30;i++){x.fillRect((i*53)%W,(i*91)%H,2,2)}x.fillStyle='#d9c79e';x.beginPath();x.arc(W/2,H*0.5,50,0,7);x.fill();x.fillStyle='#e23b52';x.beginPath();x.arc(W/2+8,H*0.5-52,7,0,7);x.fill();x.fillStyle='#fff';x.font='800 30px "Baloo 2", Nunito';x.textAlign='center';x.fillText('B 612',W/2,H*0.88);x.font='16px Nunito';x.fillText('Asteroide · 1909',W/2,H*0.14)}}});
 D('lamp',187,296,{});D('plant',172.9,304.3,{});
 O('none',180,304.6,'la puerta',{door:{to:[18.6,17,-PI/2]},r:0.6,solid:false,h:2.4});
 // ---------- BUS innen ----------
 Z('bus','El autobús','Der Bus','bus');
 rect(0,420,3,12,0x5a6070,0.0,0,true);
 for(let i=0;i<6;i++){const z=416.8+i*1.4;D('bseat',-0.85,z,{ry:0,rect:[0.9,0.5]});D('bseat',0.85,z,{ry:0,rect:[0.9,0.5]})}
 O('bseat',0.85,423.8,'el asiento,sentarse',{act:'sentarse',rect:[0.9,0.5],h:1.5});
 O('pole',0.4,419.4,'la barra',{r:0.05,h:2.6});O('bell',-0.4,421.5,'el timbre,parar,bajar,la próxima parada,llegar',{act:'parar',r:0.05,h:2.2,tag:'bell'});
 O('ticketm',0.85,415.6,'la máquina de billetes,el billete',{rect:[0.5,0.4],h:1.7});
 O('none',-1.2,418.2,'la ventanilla,el viaje,viajar',{r:0.4,solid:false,h:1.9});
 O('passenger',-0.85,419.6,'el pasajero',{look:{ears:'cat',skin:0xffb76b,shirt:0x8fd36a,pants:0x4f6fa8},r:0.3,h:1.6,mo:{look:{ears:'cat',skin:0xffb76b,shirt:0x8fd36a,pants:0x4f6fa8}}});
 D('passenger',0.85,418.2,{mo:{look:{ears:'bear',skin:0xd9a066,shirt:0xff9fc9,pants:0x3d3d4c}}});
 O('backpack',-0.85,422.4,'la mochila',{y:0.55,r:0.1,solid:false,h:1.2});D('wheel',-0.6,415.05,{});
 // ---------- CAMPO ----------
 ground(300,-7,130,110,0xa6d873);rect(300,33,124,7,0x7a7f8c,0.03);rect(300,28.9,124,1.3,0xe9e4da,0.04);rect(300,37.1,124,1.3,0xe9e4da,0.04);for(let x=242;x<360;x+=5)rect(x,33,2.2,0.22,C.white,0.035);
 [[306,14,3,28,0],[290,-20,3,46,0.9],[300,-41.5,50,2.5,0],[330,-8,3,40,-0.6]].forEach(p=>rect(p[0],p[1],p[2],p[3],0xe9d3a0,0.025,p[4]));
 Z('calle','La calle','Die Straße','campo');
 O('busstop',314,28.6,'la parada de autobús,el autobús,esperar',{travel:'bus',act:'esperar',rect:[3.6,1.5],h:3.6,front:true});
 O('post',306,27.5,'el campo',{mo:{t:'EL CAMPO',bg:'#62c16a',fg:'#ffffff'},r:0.2,h:2.6});
 Z('zorro','El zorro y el trigo','Der Fuchs und der Weizen','campo');
 O('tree',300,-8,'el manzano,la manzana',{mo:{fruit:C.red},r:0.5,h:4.2,tree:true});O('den',304.5,-4,'la madriguera',{r:1.3,h:1.4});
 O('none',302.2,-2.4,'la hierba,sentarse',{act:'sentarse',r:0.6,solid:false,h:0.7});O('wheatsign',309,-4,'el campo de trigo,el trigo,dorado,el pan',{r:0.4,h:1.9});
 wheat(311,338,-22,-3);
 O('none',318,4,'el camino',{r:1,solid:false,h:1});
 Z('granja','La granja','Der Bauernhof','campo');
 O('building',270,-14,'la granja',{mo:{w:8,d:7,h:4,wall:C.wallY,roof:0xb0644a,sign:'GRANJA'},rect:[8,7],h:6.4,front:true});
 O('barn',258,4,'el granero',{ry:PI/2,rect:[5,6],h:6.4});O('henhouse',282,7,'el gallinero',{rect:[1.8,2.6],h:2.6});
 O('hen',280.5,10,'la gallina,el huevo',{r:0.25,h:1,hen:true,ry:1});D('hen',283,11,{hen:true,ry:2});D('hen',281.5,12.2,{hen:true,ry:-1,mo:{c:0xd98a4a}});
 O('cow',262,22,'la vaca,la leche',{ry:0.6,rect:[1,1.8],h:2.3});O('sheep',272,23,'la oveja',{ry:-0.4,r:0.5,h:1.5});D('sheep',269.5,21,{ry:1,r:0.5});
 O('sheep',277,21.5,'el cordero',{mo:{s:0.6},r:0.35,h:1});O('sheep',267,26.5,'el carnero,el cuerno',{mo:{horns:true},ry:0.8,r:0.5,h:1.6});
 O('fence',271,18,'la valla',{mo:{l:14},rect:[14,0.2],h:1.4});D('fence',264,18,{mo:{l:0}});D('fence',258,23,{ry:PI/2,mo:{l:10},rect:[10,0.2]});D('fence',284,23,{ry:PI/2,mo:{l:10},rect:[10,0.2]});D('fence',271,28,{mo:{l:26},rect:[26,0.2]});
 O('stake',279.5,19.6,'la estaca,la cuerda,atar',{act:'atar',r:0.15,h:1.1});
 O('muzzle',285.5,17.5,'el bozal,la correa',{r:0.15,h:1.5});
 D('hill',318,-84,{mo:{r:26,c:0xc9b77a,f:0.42}});[[296,-66],[306,-68.5],[316,-70],[326,-69],[336,-67]].forEach(([x,z])=>{const m=D('windmill',x,z,{ry:0});m.position.y=1.2});O('tractor',290,13,'el tractor',{ry:-0.4,rect:[1.6,2.4],h:2.8});O('windmill',336,18,'el molino,el viento',{r:1.7,h:8});
 O('river',352,-8,'el río',{mo:{w:4,l:104},r:0,solid:false,h:0.6,water:true});O('bridge',352,10,'el puente',{solid:false,h:1.8,r:3});O('fish',351.5,-4,'el pez',{y:0.02,r:0.1,solid:false,h:0.6,fish:true});
 O('vines',262,-30,'la viña',{rect:[4,6],h:1.8});
 Z('estacion','La estación','Der Bahnhof','campo');
 D('rails',300,-52,{mo:{l:200}});O('none',300,-52,'la vía,el tren,el ruido',{r:2,solid:false,h:1});
 O('platform',294,-46,'el andén',{mo:{w:44},solid:false,r:0,h:1.2,pad:[44,4,0.3]});
 O('station',290,-38,'la estación,el viajero',{ry:0,rect:[14,6],h:6});
 O('ticketoffice',298,-44.6,'la taquilla,el billete',{travel:'train',ry:PI,rect:[2,0.8],h:2.8,y:0.3});
 O('stationclock',284,-45,'el reloj,la hora',{r:0.2,h:3.9,y:0.3});O('bench',292,-44.8,'el banco',{rect:[1.8,0.6],h:1.4,y:0.3,ry:PI});
 O('ragdoll',292.4,-44.75,'la muñeca de trapo',{y:0.82,r:0.1,solid:false,h:1.3});O('suitcase',300,-45.5,'la maleta,viajar',{r:0.35,h:1.1,y:0.3});
 O('cabin',322,-47.2,'la cabina',{rect:[2.2,2.2],h:3.2});
 [[248,-48],[252,30],[358,30],[246,10],[334,-56],[258,-56],[318,22],[296,22]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:[C.leaf,0x7ccf6e][Math.abs(x)%2]}}));
 [[230,-30,14],[372,0,16],[300,-75,18],[250,60,12]].forEach(([x,z,r])=>D('hill',x,z,{mo:{r}}));
 // ---------- DESIERTO ----------
 ground(-300,-7,130,110,0xe6c48c);rect(-300,33,124,7,0xd9b77a,0.03);
 Z('avion','El avión','Das Flugzeug','desierto');
 O('busstop',-286,28.6,'la parada de autobús,el autobús,esperar',{travel:'bus',act:'esperar',rect:[3.6,1.5],h:3.6,front:true});
 O('plane',-300,-6.5,'el avión,el ala,la hélice,la avería,despegar',{rect:[8,5.5],h:3.4});
 O('engine',-295.5,-2.4,'el motor,reparar,arrancar',{act:'reparar',r:0.6,h:1.5});
 O('toolbox',-303.6,-2,'la herramienta,la caja',{r:0.45,h:1});O('hammer',-304.4,-1.0,'el martillo',{r:0.1,solid:false,h:0.7});
 O('bolt',-302.6,-1.2,'el perno',{r:0.1,solid:false,h:0.6});O('screw',-302,-2.6,'el tornillo',{r:0.1,solid:false,h:0.6});
 O('dune',-316,12,'la duna,la arena,el desierto',{mo:{r:4},r:3.6,h:2.8});
 [[-330,-45,7],[-270,30,6],[-260,-45,8],[-345,0,6],[-280,40,5],[-310,40,7]].forEach(([x,z,r])=>D('dune',x,z,{mo:{r},r:r*0.85}));
 O('rock',-289,-18,'la roca',{r:0.8,h:1.4});[[-275,-8],[-318,-6],[-300,18],[-262,14],[-340,-30]].forEach(([x,z],i)=>D('rock',x,z,{r:0.7,mo:{r:0.5+i%3*0.3}}));
 O('cactus',-282,5,'el cactus',{r:0.5,h:2.9});[[-312,-30],[-268,-20],[-335,-12]].forEach(([x,z])=>D('cactus',x,z,{r:0.5}));
 O('flower3',-287,14,'la flor,el pétalo,la raíz',{r:0.1,solid:false,h:0.9});
 O('camel',-268,17,'el camello,la caravana',{ry:-PI/2,r:1,h:3.3});D('camel',-264,17.5,{ry:-PI/2,r:1});D('camel',-260,18,{ry:-PI/2,r:1});
 O('mountain',-334,22,'la montaña,el eco,repetir',{act:'repetir',r:11,h:6,echo:true});
 Z('pozo','El pozo y la serpiente','Der Brunnen und die Schlange','desierto');
 O('well',-276,-26,'el pozo,la polea,el cubo,sacar,la canción',{act:'sacar',r:1.3,h:3.8});
 O('stonewall',-322,-26,'el muro,la piedra',{rect:[6,0.8],h:2.2});
 O('birds',-262,-4,'la bandada de pájaros,volar',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('observatorio','El observatorio','Die Sternwarte','desierto');
 D('mountain',-344,-50,{mo:{r:14,h:12,c:0x9a8a78},r:12});
 O('observatory',-336,-38,'el observatorio,la noche,la luna',{r:3.3,h:6.6});D('observatory',-326,-46,{r:3.3});
 O('telescope',-331,-33,'el telescopio,el cielo,ver',{mo:{big:true},travel:'space',act:'ver',r:0.7,h:4.2});
 // ---------- PLANETEN ----------
 for(const R of REGIONS)if(R.disc){const [x,z]=R.disc;D('planet',x,z,{mo:{R:R.R,c:R.c},raw:true});}
 Z('b612','El asteroide B 612','Der Asteroid B 612','b612');
 O('volcano',-3.2,-397.2,'el volcán,activo,deshollinar,la erupción',{act:'deshollinar',r:0.8,h:2});
 O('volcano',-5,-400.6,'calentar,el desayuno',{r:0.8,h:2});O('volcano',3.8,-397.6,'apagado',{mo:{off:true},r:0.8,h:1.8});
 O('sprout',2,-403,'el brote,arrancar',{act:'arrancar',r:0.1,solid:false,h:0.8,sprout:true});D('sprout',3.3,-402,{sprout:true});D('sprout',-0.6,-405,{sprout:true});
 O('baobab',5.6,-403.4,'el baobab,la catástrofe,el perezoso,la disciplina',{r:0.6,h:3});
 O('dome',-3.3,-403.6,'la campana de cristal',{r:0.4,h:1.2});O('screen',-0.6,-404.2,'el biombo,la corriente de aire',{r:0.5,h:1.5});
 O('chair',1.6,-399.2,'la silla,mover,la puesta de sol,triste,la tristeza,la melancolía',{act:'mover',r:0.3,h:1.4,sunset:true});
 O('wateringcan',-0.9,-401.4,'la regadera,regar',{act:'regar',r:0.2,h:0.8});
 O('asteroidsign',0,-395.6,'el asteroide,el planeta,el principito',{r:0.1,h:1.8});
 O('birds',5.2,-397.2,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('rey','El rey','Der König','rey');
 D('cap',60,-400,{mo:{R:9,r:4.6,c:0x8a3fb8},raw:true});O('none',58.2,-399,'el manto,el armiño',{r:0.6,solid:false,h:0.8});
 O('throne',60,-402.7,'el trono',{rect:[1.2,1],h:2.4});O('crown',62.6,-398.6,'la corona',{r:0.3,h:1.4});O('rat',57.2,-398.2,'la rata',{r:0.2,solid:false,h:0.7});
 O('birds',63.8,-402.4,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('vanidoso','El vanidoso','Der Eitle','vanidoso');
 O('hatstand',122.6,-400.8,'el sombrero,saludar',{act:'saludar',r:0.25,h:2.3});
 O('birds',117,-398,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('bebedor','El bebedor','Der Trinker','bebedor');
 O('table',180,-400.8,'la mesa',{mo:{sq:true,w:1.6,d:1},rect:[1.6,1],h:1.3});
 O('bottles',179.6,-400.8,'la botella,lleno,beber',{mo:{full:true,n:3},y:0.8,r:0.1,solid:false,h:1.5});O('bottles',180.6,-400.7,'vacío',{mo:{full:false,n:3},y:0.8,r:0.1,solid:false,h:1.5});
 O('birds',183.6,-398,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('negocios','El hombre de negocios','Der Geschäftsmann','negocios');
 O('desk',240,-401.2,'el escritorio',{rect:[1.4,0.75],h:1.5});O('papers',239.8,-401.2,'el papel,sumar,contar',{act:'contar',y:0.8,r:0.1,solid:false,h:1.2});
 O('cigarette',239.4,-401.35,'el cigarrillo,apagado',{y:0.8,r:0.05,solid:false,h:1.1});O('pencil',240.1,-400.95,'el lápiz',{y:0.8,r:0.05,solid:false,h:1.05});
 O('drawer',241.4,-399.9,'el cajón',{r:0.3,h:0.7});
 [[237,-398],[243,-397.5],[236.5,-402.5],[243.5,-402.8]].forEach(([x,z],i)=>i?D('star',x,z,{mo:{r:0.3,y:1.6+i*0.3},spin:true}):O('star',x,z,'la estrella,el millón,poseer',{mo:{r:0.35,y:1.8},r:0.3,solid:false,h:2.6,spin:true}));
 O('birds',244,-400,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('farolero','El farolero','Der Laternenanzünder','farolero');
 O('lamppost',300.9,-400.4,'el farol,encender,apagar,la luz',{act:'encender',r:0.2,h:3.6,farol:true});
 O('hourglass',302.4,-398.6,'el minuto,el día',{r:0.25,h:1});
 O('birds',297,-397.5,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 Z('geografo','El geógrafo','Der Geograph','geografo');
 O('desk',360,-400.9,'el escritorio',{rect:[1.4,0.75],h:1.5});O('bigbook',359.8,-400.9,'el libro,apuntar,la prueba',{act:'apuntar',y:0.8,r:0.1,solid:false,h:1.3});
 O('quill',360.6,-400.7,'la pluma,la tinta',{y:0.8,r:0.05,solid:false,h:1.3});O('mapstand',362.6,-399,'el mapa',{ry:-0.6,r:0.4,h:2.2});
 O('globe',357.4,-399,'el globo terráqueo',{r:0.3,h:1.2});
 O('birds',356,-402,'la bandada de pájaros',{travel:'space',r:0.3,h:4.2,flock:true});
 // Figuren
 for(const n of NPCDEF)addNPC(n);
}

// ===== Erweiterung: Küste, Feria, Sierra Nevada, Schule, Tapas-Bar, Zug =====
// ---------- Modelle ----------
Object.assign(MD,{
 sea:o=>{const g=grp();const m=part(g,'p',[o.w||320,o.d||220],0x3fa9e0,[0,0.02,0],[-PI/2,0,0]);m.castShadow=false;
  const f=grp();f.name='wave';g.add(f);const fm=part(f,'p',[o.w||320,1.2],0xeaf8ff,[0,0.04,(o.d||220)/2-0.6],[-PI/2,0,0],null,{transparent:true,opacity:0.8});fm.castShadow=false;return g},
 lifeguard:()=>{const g=grp();[[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5],[0.5,0.5]].forEach(([x,z])=>part(g,'b',[0.1,2.2,0.1],C.white,[x,1.1,z]));part(g,'b',[1.3,0.12,1.3],0xe85a4a,[0,2.2,0]);
  part(g,'b',[1.1,0.6,0.1],0xe85a4a,[0,2.55,-0.6]);for(let i=0;i<5;i++)part(g,'b',[0.8,0.06,0.08],C.white,[0,0.4+i*0.4,0.62]);return g},
 flag:o=>{const g=grp();part(g,'c',[0.04,0.04,3,6],C.white,[0,1.5,0]);const f=part(g,'b',[0.9,0.55,0.03],o.c||0xe8394a,[0.47,2.7,0]);f.name='flagcloth';return g},
 shell:o=>{const g=grp();part(g,'h',[0.16,PI/2],o.c||0xffd9c9,[0,0,0],null,[1,0.35,0.8]);for(let i=0;i<5;i++)part(g,'b',[0.012,0.05,0.25],0xf2b8a0,[-0.1+i*0.05,0.03,0],[0,(i-2)*0.15,0]);return g},
 sandcastle:()=>{const g=grp();part(g,'c',[0.7,0.8,0.35,10],0xe9cf96,[0,0.17,0]);[[-0.45,-0.45],[0.45,-0.45],[-0.45,0.45],[0.45,0.45]].forEach(([x,z])=>{part(g,'c',[0.16,0.2,0.55,8],0xe9cf96,[x,0.55,z]);part(g,'k',[0.18,0.2,8],0xe2c07f,[x,0.92,z])});
  part(g,'c',[0.25,0.3,0.7,8],0xe9cf96,[0,0.7,0]);part(g,'k',[0.28,0.3,8],0xe2c07f,[0,1.2,0]);part(g,'c',[0.01,0.01,0.4,4],C.woodD,[0,1.5,0]);part(g,'b',[0.18,0.1,0.01],0xe8394a,[0.09,1.65,0]);return g},
 gull:()=>{const g=grp();part(g,'c',[0.08,0.1,1.1,6],C.woodD,[0,0.55,0]);part(g,'s',[0.17,10,8],C.white,[0,1.25,0],null,[0.8,0.8,1.4]);part(g,'s',[0.11,10,8],C.white,[0,1.42,0.18]);
  part(g,'k',[0.03,0.12,6],0xffc23d,[0,1.41,0.33],[PI/2,0,0]);[-1,1].forEach(s=>part(g,'b',[0.08,0.08,0.35],0x9aa4b4,[s*0.15,1.28,-0.02],[0,0,s*0.3]));part(g,'s',[0.02],C.black,[0.06,1.46,0.25]);return g},
 beachtowel:o=>{const g=grp();for(let i=0;i<4;i++){const m=part(g,'b',[0.9,0.02,0.45],i%2?C.white:(o.c||0x5ab0ea),[0,0.01,-0.67+i*0.45]);m.castShadow=false}
  part(g,'b',[0.35,0.06,0.25],0xff6f8a,[0.15,0.04,-0.3]);return g},
 palm:o=>{const g=grp();for(let i=0;i<7;i++)part(g,'c',[0.17-i*0.01,0.2-i*0.01,0.75,8],0x9a7a5a,[Math.sin(i*0.2)*0.4,0.37+i*0.72,0],[0,0,-0.05]);
  for(let i=0;i<7;i++){const a=i/7*PI*2;part(g,'s',[0.6,8,6],0x4fae5b,[0.6+Math.cos(a)*0.9,5.1,Math.sin(a)*0.9],[0,-a,0.5],[1.6,0.12,0.4])}
  for(let i=0;i<3;i++)part(g,'s',[0.13,8,6],0x7a5a3a,[0.6+Math.cos(i*2)*0.25,4.8,Math.sin(i*2)*0.25]);return g},
 chiringuito:()=>{const g=grp();part(g,'b',[4,2.2,3],0xf6e7c8,[0,1.1,0]);part(g,'k',[3.4,1.6,4],0xd9b56a,[0,3.0,0],[0,PI/4,0]);part(g,'b',[4.2,1.0,0.7],0xc99a5a,[0,1.0,1.8]);
  sign(g,'CHIRINGUITO',2.6,0.5,'#2f6fd6','#ffffff',[0,2.0,1.52],null,0.6);return g},
 balcony:()=>{const g=grp();part(g,'c',[4.5,4.8,0.5,28],0xd9cfbf,[0,0.25,0]);for(let i=0;i<20;i++){const a=-PI*0.1+i/19*PI*1.2;part(g,'c',[0.07,0.07,1,6],C.white,[Math.cos(a)*4.3,0.95,-Math.sin(a)*4.3])}
  part(g,'t',[4.3,0.06,6,40,PI*1.2],C.white,[0,1.45,0],[PI/2,0,-PI*0.1]);return g},
 pier:o=>{const g=grp();const L=o.l||14;for(let i=0;i<L/0.6;i++)part(g,'b',[3,0.12,0.5],0xa87a50,[0,0.15,-L/2+i*0.6+0.3]);[-1.45,1.45].forEach(x=>{for(let i=0;i<=L/3;i++)part(g,'c',[0.12,0.12,1.2,8],0x7a5a3a,[x,0,-L/2+i*3])});return g},
 boat:o=>{const g=grp();const c=o.c||0x2f6fd6,s=o.s||1;part(g,'b',[1.3*s,0.55*s,3.2*s],c,[0,0.35*s,0]);part(g,'k',[0.75*s,1.2*s,4],c,[0,0.35*s,2.1*s],[PI/2,PI/4,0],[1,1,0.7]);
  part(g,'b',[1.36*s,0.12*s,3.3*s],C.white,[0,0.62*s,0]);part(g,'b',[1.1*s,0.08*s,2.9*s],C.wood,[0,0.5*s,0]);
  if(o.big){part(g,'b',[1.1*s,0.9*s,1.1*s],C.white,[0,1.1*s,-0.5*s]);part(g,'b',[1.12*s,0.3*s,0.9*s],0xbfe6ff,[0,1.2*s,-0.5*s]);part(g,'c',[0.05*s,0.05*s,2.8*s,6],C.white,[0,1.9*s,0.6*s]);part(g,'b',[0.9*s,0.4*s,0.02],0xe8394a,[0.45*s,3.0*s,0.6*s])}return g},
 net:()=>{const g=grp();for(let i=0;i<6;i++)part(g,'t',[0.35+i*0.05,0.035,5,14],0x3f8e6a,[Math.sin(i)*0.15,0.05+i*0.05,Math.cos(i)*0.12],[PI/2,0,i]);for(let i=0;i<4;i++)part(g,'s',[0.06,6,4],0xffa040,[Math.cos(i*1.6)*0.45,0.08,Math.sin(i*1.6)*0.45]);return g},
 anchor:()=>{const g=grp();part(g,'c',[0.06,0.06,1.2,8],0x5a6070,[0,0.15,0],[0,0,PI/2]);part(g,'t',[0.14,0.04,6,14],0x5a6070,[0.7,0.15,0],[PI/2,0,0]);
  part(g,'t',[0.4,0.06,6,16,PI],0x5a6070,[-0.45,0.15,0],[PI/2,0,PI/2]);part(g,'b',[0.6,0.08,0.08],0x5a6070,[0.45,0.15,0],[0,PI/2,0]);return g},
 raft:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'c',[0.16,0.16,2.2,8],0xa8845a,[-0.64+i*0.32,0.16,0],[PI/2,0,0]);[-0.7,0.7].forEach(z=>part(g,'t',[0.8,0.03,4,12],0xd9c08a,[0,0.2,z],[0,PI/2,0],[1,0.25,1]));
  part(g,'c',[0.04,0.04,1.6,6],C.woodD,[0,1,0]);part(g,'b',[0.02,0.8,0.7],0xf2ead8,[0.03,1.2,0.3]);return g},
 island:()=>{const g=grp();part(g,'s',[16,18,10],0xe9cf96,[0,-11,0],null,[1.4,1,1]);part(g,'s',[9,14,8],0x6fae5b,[2,-4.5,-2],null,[1.4,1,1]);return g},
 lighthouse:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'c',[1.55-i*0.13,1.68-i*0.13,1.6,20],i%2?0xe8394a:C.white,[0,0.8+i*1.6,0]);
  part(g,'c',[1.4,1.4,0.15,20],C.dark,[0,8.1,0]);part(g,'t',[1.35,0.05,6,24],C.dark,[0,8.6,0],[PI/2,0,0]);part(g,'c',[0.9,0.9,1.2,16],0xfff4b0,[0,8.8,0],null,null,{transparent:true,opacity:0.75,emissive:0x665a10});
  const b=grp();b.name='beam';b.position.y=8.8;g.add(b);const bm=new THREE.Mesh(new THREE.ConeGeometry(1.6,14,16,1,true),new THREE.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide}));bm.rotation.z=PI/2;bm.position.x=7;b.add(bm);
  part(g,'k',[1.1,1.1,16],0xe8394a,[0,9.95,0]);part(g,'b',[0.9,1.8,0.12],C.woodD,[0,0.9,1.6]);
  for(let i=0;i<8;i++){const a=i/8*PI*2;part(g,'d',[0.9+(i%3)*0.3],0x8f8a80,[Math.cos(a)*2.6,0.3,Math.sin(a)*2.6],[i,i*2,0])}return g},
 steps:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'b',[1.2,0.18,0.4],0xd9d2c4,[0,0.09+i*0.18,-i*0.38]);return g},
 compass:()=>{const g=grp();part(g,'c',[0.4,0.4,0.05,14],C.wood,[0,0.75,0]);part(g,'c',[0.05,0.05,0.75,6],C.woodD,[0,0.37,0]);part(g,'c',[0.14,0.14,0.04,18],C.gold,[0,0.8,0]);part(g,'c',[0.12,0.12,0.01,18],C.white,[0,0.825,0]);
  part(g,'b',[0.02,0.01,0.2],0xe8394a,[0,0.835,0.04],[0,0.4,0]);return g},
 coinscope:()=>{const g=grp();part(g,'c',[0.08,0.12,1.1,8],0x3f8e6a,[0,0.55,0]);part(g,'c',[0.14,0.14,0.45,10],0x3f8e6a,[0,1.25,0.05],[PI/2-0.3,0,0]);[-0.08,0.08].forEach(x=>part(g,'c',[0.06,0.06,0.1,8],C.dark,[x,1.32,-0.18],[PI/2-0.3,0,0]));return g},
 // Feria
 portada:o=>{const g=grp();const s=o.s||1;[-1,1].forEach(x=>{part(g,'b',[1.6*s,7*s,1.6*s],0xfff6e6,[x*5*s,3.5*s,0]);part(g,'k',[1.3*s,1.6*s,4],0xe8a33a,[x*5*s,7.8*s,0],[0,PI/4,0])});
  part(g,'b',[11.6*s,1.6*s,1.2*s],0xfff6e6,[0,6.4*s,0]);part(g,'t',[4.2*s,0.35*s,8,24,PI],0xe8394a,[0,5.6*s,0]);
  const cols=[0xffe066,0xff6f8a,0x7fd3ff,0x9fe6a0];for(let i=0;i<28;i++){const a=i/27*PI;part(g,'s',[0.11*s,6,4],cols[i%4],[Math.cos(a)*4.6*s,5.6*s+Math.sin(a)*4.6*s,0.65*s],null,null,{emissive:cols[i%4]})}
  for(let i=0;i<14;i++)part(g,'s',[0.1*s,6,4],cols[(i+1)%4],[-5.4*s+i*0.83*s,7.3*s,0.62*s],null,null,{emissive:cols[(i+1)%4]});
  if(o.t)sign(g,o.t,5*s,0.8*s,'#e8394a','#ffffff',[0,6.4*s,0.62*s],null,0.6);return g},
 caseta:o=>{const g=grp();const c=o.c||0xe8394a;part(g,'b',[5,2.6,6],0xfffaf0,[0,1.3,0]);
  for(let i=0;i<8;i++)part(g,'b',[5/8,0.12,6.4],i%2?C.white:c,[-2.5+5/16+i*5/8,2.68,0]);part(g,'k',[3.6,1.1,4],c,[0,3.3,0],[0,PI/4,0],[1,1,1.25]);
  part(g,'b',[5.2,0.7,0.1],c,[0,2.3,3.06]);part(g,'b',[3.6,1.7,0.05],0x6a3a2a,[0,1.05,3.02]);for(let i=0;i<9;i++)part(g,'s',[0.12,6,4],C.white,[-2.4+i*0.6,1.95,3.12]);
  [-1.9,1.9].forEach(x=>part(g,'s',[0.2,8,6],0xff9fc9,[x,2.3,3.2],null,null,{emissive:0x803050}));[-1.2,1.2].forEach(x=>part(g,'c',[0.25,0.25,0.75,10],0xfff0d0,[x,0.37,3.7]));return g},
 schoolbell:()=>{const g=grp();part(g,'c',[0.06,0.06,0.3,6],C.dark,[0,0,0.15],[PI/2,0,0]);part(g,'h',[0.22,PI/2],0xe8394a,[0,-0.05,0.3],[PI,0,0]);part(g,'s',[0.05],C.gold,[0,-0.2,0.3]);return g},
 tunnel:()=>{const g=grp();[-1,1].forEach(s=>{part(g,'b',[2.4,5,10],0x5a5650,[s*2.9,2.5,0]);part(g,'s',[4,10,8],0x86bb66,[s*5.2,3.5,0],null,[1,1,1.5])});part(g,'t',[2.6,0.35,6,20,PI],0x8f8a80,[0,3.2,4.9]);return g},
 olive:o=>{const g=grp();part(g,'c',[0.12,0.2,1,6],0x7a6a5a,[0,0.5,0]);part(g,'s',[0.9,8,6],0x8aa060,[0,1.45,0],null,[1,0.7,1]);part(g,'s',[0.6,8,6],0x9ab070,[0.4,1.65,0.2],null,[1,0.7,1]);return g},
 lanterns:o=>{const g=grp();const L=o.l||28;[-L/2,L/2].forEach(x=>part(g,'c',[0.07,0.07,5,6],C.dark,[x,2.5,0]));part(g,'c',[0.012,0.012,L,4],C.dark,[0,4.7,0],[0,0,PI/2]);
  const cols=[0xff6f8a,0xffe066,0x7fd3ff,0x9fe6a0,0xffffff];for(let i=0;i<L/1.1;i++){part(g,'s',[0.2,10,8],cols[i%5],[-L/2+0.6+i*1.1,4.45,0],null,[1,1.15,1],{emissive:cols[i%5]})}return g},
 noria:()=>{const g=grp();[-1,1].forEach(z=>{part(g,'b',[0.25,7,0.25],0x5a6d8e,[-1.6,3.3,z*1.2],[0,0,-0.25]);part(g,'b',[0.25,7,0.25],0x5a6d8e,[1.6,3.3,z*1.2],[0,0,0.25])});
  const w=grp();w.name='rotz';w.position.y=6.6;g.add(w);[-0.9,0.9].forEach(z=>part(w,'t',[5,0.1,6,40],0xffd54f,[0,0,z],null,null,{emissive:0x806010}));
  for(let i=0;i<12;i++){const a=i/12*PI*2;const sp=part(w,'b',[0.08,5,0.08],0xffffff,[Math.cos(a)*2.5,Math.sin(a)*2.5,0],[0,0,a+PI/2]);const cab=part(w,'b',[0.9,0.8,1.2],[0xe8394a,0x5ab0ea,0x8fd36a,0xffa040][i%4],[Math.cos(a)*5,Math.sin(a)*5-0.4,0])}
  part(w,'s',[0.4,10,8],C.white);return g},
 churreria:()=>{const g=grp();part(g,'b',[3,1.1,1.6],0xffe0a8,[0,0.55,0]);part(g,'b',[3.2,0.1,1.8],C.white,[0,1.12,0]);[-1.4,1.4].forEach(x=>part(g,'c',[0.05,0.05,2.2,6],C.white,[x,2.2,0.7]));
  for(let i=0;i<6;i++)part(g,'b',[3.4/6,0.1,2],i%2?C.white:0xe8a33a,[-1.7+3.4/12+i*3.4/6,3.2,0.2],[0.2,0,0]);sign(g,'CHURROS',2,0.45,'#e8a33a','#ffffff',[0,2.7,0.85],null,0.6);
  for(let i=0;i<5;i++)part(g,'c',[0.04,0.04,0.45,6],0xd9963a,[-0.8+i*0.15,1.2,0.3],[0,0,PI/2]);part(g,'c',[0.09,0.07,0.12,10],0x6a3a1a,[0.6,1.2,0.3]);return g},
 tablao:()=>{const g=grp();part(g,'b',[8,0.4,5],0x9a6a44,[0,0.2,0]);for(let i=0;i<8;i++)part(g,'b',[0.02,0.01,5],0x7a5034,[-3.5+i,0.41,0]);part(g,'b',[8,3,0.2],0xe8394a,[0,1.9,-2.5]);
  for(let i=0;i<10;i++)part(g,'s',[0.09,6,4],0xfff3a0,[-3.6+i*0.8,3.3,-2.4],null,null,{emissive:0x806010});return g},
 guitar:()=>{const g=grp();part(g,'s',[0.2,10,8],0xd9963a,[0,0.75,0],null,[1,1,0.4]);part(g,'s',[0.16,10,8],0xd9963a,[0,1.02,0],null,[1,1,0.4]);part(g,'c',[0.05,0.05,0.02,10],C.dark,[0,0.85,0.08],[PI/2,0,0]);
  part(g,'b',[0.06,0.55,0.04],0x5a3a22,[0,1.38,0]);part(g,'b',[0.09,0.14,0.05],0x5a3a22,[0,1.7,0]);return g},
 // Schule & Bar
 blackboard:o=>{const g=grp();part(g,'b',[4.2,1.8,0.08],C.woodD,[0,0,0]);picture(g,4,1.6,(x,W,H)=>{x.fillStyle='#2f5a46';x.fillRect(0,0,W,H);x.strokeStyle='#f6f6f0';x.lineWidth=3;
   x.beginPath();x.moveTo(W*0.08,H*0.75);x.bezierCurveTo(W*0.16,H*0.72,W*0.18,H*0.25,W*0.26,H*0.24);x.bezierCurveTo(W*0.34,H*0.25,W*0.36,H*0.72,W*0.44,H*0.75);x.closePath();x.stroke();
   x.fillStyle='#f6f6f0';x.font='28px Caveat, cursive';x.fillText('¿Qué es?',W*0.55,H*0.35);x.fillText('a, e, i, o, u',W*0.55,H*0.7)},[0,0,0.05]);part(g,'b',[4,0.06,0.15],C.woodD,[0,-0.92,0.08]);return g},
 chalk:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'c',[0.02,0.02,0.12,6],[C.white,0xfff3a0,0xffc9d9,C.white][i],[-0.1+i*0.07,0.02,0],[0,0,PI/2]);part(g,'b',[0.14,0.06,0.08],0x9aa0ae,[0.25,0.03,0]);return g},
 schooldesk:()=>{const g=grp();part(g,'b',[0.9,0.06,0.55],0xc99a5a,[0,0.72,0]);part(g,'b',[0.85,0.25,0.5],0x5a8fc4,[0,0.55,0]);[[-0.4,-0.22],[0.4,-0.22],[-0.4,0.22],[0.4,0.22]].forEach(([x,z])=>part(g,'b',[0.04,0.7,0.04],C.dark,[x,0.35,z]));
  part(g,'b',[0.45,0.05,0.42],0xc99a5a,[0,0.42,0.55]);part(g,'b',[0.45,0.4,0.05],0xc99a5a,[0,0.66,0.76]);[[-0.2,0.38],[0.2,0.38],[-0.2,0.72],[0.2,0.72]].forEach(([x,z])=>part(g,'b',[0.04,0.42,0.04],C.dark,[x,0.21,z]));return g},
 tapasbar:o=>{const g=grp();const w=o.w||9;part(g,'b',[w,1.05,0.8],0x8a4f2a,[0,0.52,0]);part(g,'b',[w+0.1,0.08,0.95],0xe9e2d2,[0,1.08,0]);for(let i=0;i<w;i++)part(g,'b',[0.9,0.5,0.02],i%2?0x2f6fd6:C.white,[-w/2+0.5+i,0.5,0.41]);return g},
 stool:()=>{const g=grp();part(g,'c',[0.22,0.22,0.08,12],0xc94f4f,[0,0.8,0]);part(g,'c',[0.04,0.04,0.8,6],C.metal,[0,0.4,0]);part(g,'t',[0.16,0.02,4,12],C.metal,[0,0.3,0],[PI/2,0,0]);return g},
 tortilla:()=>{const g=grp();part(g,'c',[0.2,0.15,0.03,18],C.white,[0,0.015,0]);part(g,'c',[0.15,0.15,0.08,3],0xf2c24a,[0,0.07,0]);part(g,'s',[0.04,6,4],0xd9963a,[0.03,0.12,0]);return g},
 gazpacho:()=>{const g=grp();part(g,'c',[0.07,0.06,0.16,12],0xdff6ff,[0,0.08,0],null,null,{transparent:true,opacity:0.5});part(g,'c',[0.06,0.055,0.13,12],0xe0503a,[0,0.07,0]);part(g,'c',[0.12,0.12,0.01,14],C.white,[0,0.002,0]);return g},
 olives:()=>{const g=grp();part(g,'c',[0.12,0.08,0.07,14],0xd9774f,[0,0.035,0]);for(let i=0;i<7;i++)part(g,'s',[0.035,6,4],0x7a9a3a,[Math.cos(i*0.9)*0.06,0.08,Math.sin(i*0.9)*0.06],null,[1,1,1.3]);return g},
 ham:()=>{const g=grp();part(g,'b',[0.4,0.1,0.25],C.wood,[0,0.05,0]);part(g,'k',[0.13,0.6,10],0x8a3a2a,[0,0.25,0],[0,0,PI/2.2]);part(g,'c',[0.03,0.03,0.25,6],C.white,[-0.35,0.32,0],[0,0,PI/2.6]);return g},
 croquetas:()=>{const g=grp();part(g,'c',[0.2,0.15,0.03,18],C.white,[0,0.015,0]);for(let i=0;i<5;i++)part(g,'s',[0.05,8,6],0xc9883a,[Math.cos(i*1.25)*0.09,0.05,Math.sin(i*1.25)*0.09],[0,i,0],[1.6,1,1]);return g},
 napkin:()=>{const g=grp();part(g,'b',[0.14,0.12,0.08],C.metal,[0,0.06,0]);part(g,'b',[0.12,0.12,0.005],C.white,[0,0.15,0.01],[-0.2,0,0]);return g},
 tiles:o=>{const g=grp();picture(g,o.w||2.4,o.h||1.2,(x,W,H)=>{const n=8;const s=W/n;for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(H/s);j++){x.fillStyle=(i+j)%2?'#2f6fd6':'#ffffff';x.fillRect(i*s,j*s,s,s);x.fillStyle=(i+j)%2?'#ffffff':'#e8a33a';x.beginPath();x.arc(i*s+s/2,j*s+s/2,s*0.22,0,7);x.fill()}},[0,0,0]);return g},
 // Zug & Berge
 rack:()=>{const g=grp();part(g,'b',[0.5,0.05,3.2],C.metal,[0,0,0]);for(let i=0;i<3;i++)part(g,'b',[0.4,0.35,0.6],[0x6a8fd6,0xe85a4a,0x8fd36a][i],[0,0.2,-1+i*1]);return g},
 peak:o=>{const g=grp();const r=o.r||18,h=o.h||30;part(g,'k',[r,h,7],0x8a8f9a,[0,h/2,0]);part(g,'k',[r*0.38,h*0.38,7],C.white,[0,h*0.81,0]);return g},
 cliff:()=>{const g=grp();part(g,'b',[6,5,2.5],0x8f8a80,[0,2.5,-1.2]);for(let i=0;i<5;i++)part(g,'d',[0.9],0x9a958a,[-2.5+i*1.2,4.6,-0.3],[i,i,0]);
  const wf=part(g,'p',[1.4,4.6],0xbfeaff,[0,2.4,0.06],null,null,{transparent:true,opacity:0.85});wf.castShadow=false;const w=grp();w.name='wave';g.add(w);
  part(w,'c',[1.6,1.6,0.08,20],0x7fd3ff,[0,0.05,1.2]);for(let i=0;i<5;i++)part(w,'s',[0.25,8,6],C.white,[-0.5+i*0.25,0.15,0.6],null,null,{transparent:true,opacity:0.8});return g},
 goat:o=>{const g=grp();const c=o.c||0x9a7a5a;part(g,'s',[0.3,10,8],c,[0,0.65,0],null,[0.85,0.8,1.4]);part(g,'s',[0.18,10,8],c,[0,0.95,0.42]);part(g,'s',[0.06],0xf2ead8,[0,0.75,0.56],null,[1,1.6,0.8]);
  [-1,1].forEach(s=>{part(g,'t',[0.14,0.035,6,10,PI],0x5a4a3a,[s*0.08,1.12,0.32],[0,PI/2,0]);part(g,'s',[0.025],C.black,[s*0.08,1.0,0.57])});
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b2])=>part(g,'c',[0.05,0.04,0.45,6],c,[a*0.15,0.22,b2*0.25]));return g},
 logcabin:()=>{const g=grp();part(g,'b',[5,3,4],0x9a6a44,[0,1.5,0]);for(let i=0;i<8;i++)part(g,'c',[0.12,0.12,5.1,6],0x7a5034,[0,0.25+i*0.37,2.02],[0,0,PI/2]);
  const r=2.8/1.732*1.6;part(g,'c',[r,r,5.6,3],0x5a3a22,[0,3+r*0.5,0],[-PI/2,0,PI/2]);part(g,'b',[1,1.9,0.1],0x5a3a22,[0,0.95,2.08]);part(g,'b',[0.8,0.7,0.1],0xbfe6ff,[1.5,1.8,2.07]);part(g,'b',[0.5,1.2,0.5],0x8f8a80,[1.6,4.2,-0.6]);return g},
 snow:o=>{const g=grp();const m=part(g,'s',[o.r||3,14,8],C.white,[0,-((o.r||3)*0.75),0],null,[1.4,1,1]);return g},
 viewpoint:()=>{const g=grp();part(g,'b',[4,0.3,2.5],0xb9a98a,[0,0.15,0]);for(let i=0;i<7;i++)part(g,'c',[0.05,0.05,1,6],C.woodD,[-1.9+i*0.63,0.8,-1.2]);part(g,'b',[4,0.08,0.08],C.woodD,[0,1.3,-1.2]);
  part(g,'c',[0.05,0.05,1.2,6],C.woodD,[1.6,0.9,0.9]);sign(g,'MIRADOR',1.4,0.4,'#3f8e6a','#ffffff',[1.6,1.6,0.95],null,0.6);return g},
 rockface:()=>{const g=grp();part(g,'d',[2.4],0x8f8a80,[0,1.8,0],[0.3,0.6,0.2],[1,1.5,0.8]);part(g,'c',[0.02,0.02,3.4,4],0xffa040,[0.6,1.9,1.2],[0.2,0,0.1]);for(let i=0;i<5;i++)part(g,'s',[0.08,6,4],[0xe8394a,0x5ab0ea,0xffd54f][i%3],[-0.6+i*0.3,0.8+i*0.55,1.5]);return g},
 cairn:()=>{const g=grp();for(let i=0;i<5;i++)part(g,'d',[0.55-i*0.08],0x9a958a,[Math.sin(i)*0.1,0.3+i*0.42,0],[i,i,0]);part(g,'c',[0.03,0.03,1.6,6],C.dark,[0,2.6,0]);part(g,'b',[0.6,0.4,0.02],0xe8394a,[0.3,3.1,0]);return g},
 eagle:()=>{const g=grp();part(g,'d',[0.9],0x8f8a80,[0,0.45,0]);part(g,'s',[0.28,10,8],0x6a4a2a,[0,1.25,0],null,[1,1.3,0.9]);part(g,'s',[0.16,10,8],0xf2ead8,[0,1.65,0.05]);
  part(g,'k',[0.05,0.14,6],0xffc23d,[0,1.62,0.22],[PI/2+0.3,0,0]);[-1,1].forEach(s=>part(g,'s',[0.22,8,6],0x5a3a22,[s*0.25,1.25,-0.05],[0,0,s*0.3],[0.4,1.2,0.8]));part(g,'s',[0.02],C.black,[0.07,1.7,0.15]);return g},
 skyeagle:()=>{const g=grp();const f=grp();f.name='flock';g.add(f);const b=grp();b.position.set(9,6,0);f.add(b);part(b,'s',[0.3,8,6],0x6a4a2a,[0,0,0],null,[1,0.7,1.6]);[-1,1].forEach(s=>{const w=part(b,'b',[1.3,0.05,0.45],0x5a3a22,[s*0.75,0,0]);w.name='bw'});return g},
 halt:o=>{const g=grp();part(g,'b',[10,0.35,3],0xd6d1c6,[0,0.17,0]);part(g,'b',[10,0.05,0.3],0xffd24a,[0,0.36,1.3]);part(g,'c',[0.05,0.05,2.6,6],C.dark,[3.5,1.3,-0.8]);sign(g,o.t||'APEADERO',3,0.6,'#3f5e9e','#ffffff',[3.5,2.5,-0.75],null,0.55);
  part(g,'b',[1.8,0.1,0.5],C.wood,[-2,0.75,-0.9]);[-2.8,-1.2].forEach(x=>part(g,'b',[0.08,0.4,0.4],C.dark,[x,0.55,-0.9]));return g},
});
// ---------- Regionen ----------
REGIONS.push(
 {id:'costa',es:'la costa',env:'out',b:[540,660,-24,44]},
 {id:'montana',es:'la sierra',env:'out',b:[840,960,-58,44]},
 {id:'feria',es:'la feria',env:'out',b:[-660,-540,-58,44]},
 {id:'colegio',es:'el colegio',env:'in',b:[233.4,246.6,295.4,304.6]},
 {id:'bar',es:'el bar',env:'in',b:[293.4,306.6,296.4,303.6]},
 {id:'tren',es:'el tren',env:'bus',b:[-0.35,0.35,515.3,525]});
// Zonen vorab, damit Figuren ihnen zugeordnet werden
[['colegio','El colegio','Die Schule','colegio'],['bar','El bar de tapas','Die Tapas-Bar','bar'],['feria','La feria','Das Volksfest','feria'],['playa','La playa','Der Strand','costa'],['puerto','El puerto','Der Hafen','costa'],['faro','El faro','Der Leuchtturm','costa'],['tren','El tren','Der Zug','tren'],['montana','La sierra','Das Gebirge','montana'],['cima','La cima','Der Gipfel','montana']].forEach(a=>Z(...a));
// ---------- Neue Figuren ----------
NPCDEF.push(
 {id:'ines',name:'Doña Inés',role:'la maestra',zone:'colegio',at:[238.4,297.4,0],look:{ears:'cat',skin:0xd9c4a8,shirt:0x8a5ad6,pants:0x4a4a6a,glasses:true},lines:[['Bienvenido a mi clase.','Willkommen in meiner Klasse.']]},
 {id:'manolo',name:'Manolo',role:'el camarero',zone:'bar',at:[301,296.95,0],look:{ears:'bear',skin:0x8a5a3a,shirt:0xffffff,pants:0x2e3440,apron:0x2e3440},lines:[['¡Buenas noches!','Guten Abend!']]},
 {id:'lola',name:'Lola',role:'la bailaora',zone:'feria',at:[-596.5,-38.6,0],y:0.4,look:{skin:0xe8b88f,hair:0x1a1420,long:true,shirt:0xe8394a,pants:0xe8394a,skirt:0xe8394a,sleeve:0xe8394a},lines:[['¡Olé!','Olé!']]},
 {id:'pablo',name:'Pablo',role:'el socorrista',zone:'playa',at:[584.5,-5.2,PI],look:{ears:'dog',skin:0xd9a066,shirt:0xe8394a,pants:0xffd54f,hat:'cap',hatc:0xe8394a},lines:[['¡Cuidado con las olas!','Vorsicht mit den Wellen!']]},
 {id:'ramon',name:'Tío Ramón',role:'el pescador',zone:'puerto',at:[645.5,-20.6,PI],look:{ears:'bear',skin:0xb8bcc6,shirt:0x3f5e9e,pants:0xffd54f,hat:'cap',hatc:0xffd54f},lines:[['Hoy el mar está tranquilo.','Heute ist das Meer ruhig.']]},
 {id:'faustino',name:'Faustino',role:'el farero',zone:'faro',at:[555.6,-10.4,0.3],look:{ears:'mouse',skin:0xf2ead8,shirt:0x2e3a6a,pants:0x2e3440,hat:'cap',hatc:0x2e3a6a},lines:[['La luz del faro nunca duerme.','Das Licht des Leuchtturms schläft nie.']]},
 {id:'ernesto',name:'Don Ernesto',role:'el revisor',zone:'tren',at:[-0.95,516.6,0],look:{ears:'walrus',skin:0x9a7a5a,shirt:0x7a2a5a,pants:0x2e3440,hat:'cap',hatc:0x7a2a5a},lines:[['¿Su billete, por favor?','Ihre Fahrkarte, bitte?']]},
 {id:'nuria',name:'Nuria',role:'la guía',zone:'montana',at:[904.5,19.5,0.3],look:{ears:'rabbit',skin:0xf6f0ea,shirt:0x3f8e6a,pants:0x8a6a44,hat:'cap',hatc:0xe8a33a,scarf:0xe8394a},lines:[['¡Buen camino!','Gute Wanderung!']]},
 {id:'andres',name:'Andrés',role:'el montañero',zone:'cima',at:[895.5,-47.5,0.6],look:{ears:'bear',skin:0xc48a5a,shirt:0xe8a33a,pants:0x4a4a6a,hat:'cap',hatc:0x3f5e9e},lines:[['¡Qué vista!','Was für eine Aussicht!']]});
// ---------- Platzierung ----------
function buildWorld2(){
 // Böden
 // --- Im Dorf: Schule, Bar, Tor zur Feria ---
 Z('colegio','El colegio','Die Schule','colegio');
 O('building',40,-12,'el colegio',{ry:-PI/2,mo:{w:10,d:8,h:5,wall:0xfdf9f2,roof:0xd9774f,sign:'COLEGIO',door:0x2f8a6a},rect:[10,8],h:7.2,front:true});
 O('none',35.4,-12,'la puerta,entrar',{door:{to:[240,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-colegio'});
 Z('bar','El bar de tapas','Die Tapas-Bar','bar');
 O('building',-40,-6,'el bar',{ry:PI/2,mo:{w:9,d:8,h:4.6,wall:0xfdf9f2,roof:0xd9774f,sign:'BAR · TAPAS',awning:0x3f8e6a,door:0x8a4f2a},rect:[9,8],h:6.8,front:true});
 O('none',-35.4,-6,'la puerta,entrar',{door:{to:[300,302.6,PI]},r:0.6,solid:false,h:2.6,tag:'door-bar'});
 Z('feria','La feria','Das Volksfest','feria');
 O('portada',54,20,'la feria',{ry:-PI/2,mo:{s:0.42,t:'FERIA'},door:{to:[-551,20,-PI/2]},r:1.2,solid:false,h:3.8,tag:'door-feria'});
 // --- Innen: Schule ---
 Z('colegio','El colegio','Die Schule','colegio');
 D('room',240,300,{mo:{w:14,d:10,wall:0xf2f6e8,floor:0xd9b48a}});
 O('blackboard',240,295.25,'la pizarra',{y:1.7,r:0.2,solid:false,h:2.8});
 O('chalk',240.8,295.42,'la tiza,dibujar',{act:'dibujar',y:0.85,r:0.1,solid:false,h:1.3});
 D('desk',240,297.6,{ry:PI,rect:[1.4,0.75]});
 O('schooldesk',236,299.6,'el pupitre',{rect:[0.9,1.2],h:1.4});[[240,299.6],[244,299.6],[236,301.8],[240,301.8],[244,301.8]].forEach(([x,z])=>D('schooldesk',x,z,{rect:[0.9,1.2]}));
 O('passenger',244,300.2,'el alumno',{mo:{look:{ears:'rabbit',skin:0xffe0c8,shirt:0xffd54f,pants:0x4f6fa8}},r:0.1,solid:false,h:1.5,s:0.8});D('passenger',240,302.4,{s:0.8,mo:{look:{ears:'none',skin:0xe8b88f,hair:0x2a2230,shirt:0xff9fc9,pants:0x3d3d4c}}});
 O('none',238,298.6,'la clase',{r:0.4,solid:false,h:2.4});O('schoolbell',246.8,298.6,'el recreo',{ry:-PI/2,y:2.2,r:0.3,solid:false,h:2.6});
 O('poster',233.65,300,'el dibujo',{ry:PI/2,y:1.7,r:0.1,solid:false,h:2.6,mo:{w:2,h:1,draw:(x,W,H)=>{x.fillStyle='#fffdf6';x.fillRect(0,0,W,H);const cs=['#e8394a','#5ab0ea','#ffd54f','#3fa66b'];for(let i=0;i<4;i++){x.fillStyle=cs[i];x.beginPath();x.arc(30+i*62,H/2,20,0,7);x.fill()}}}});
 D('globe',245.6,296,{});D('shelf',235,295.4,{mo:{w:2.2,h:2},rect:[2.2,0.4]});
 O('none',240,304.5,'la puerta',{door:{to:[34.2,-12,-PI/2]},r:0.6,solid:false,h:2.4});
 // --- Innen: Bar ---
 Z('bar','El bar de tapas','Die Tapas-Bar','bar');
 D('room',300,300,{mo:{w:14,d:8,wall:0xfdf6e6,floor:0xa86a3a}});
 O('tapasbar',300,297.8,'el bar,la tapa',{mo:{w:9},rect:[9,0.9],h:1.9});
 D('shelf',300,296.25,{mo:{w:5,h:1.8,books:false,c:0x8a4f2a},rect:[5,0.4]});for(let i=0;i<4;i++)D('bottles',298+i*1.3,296.3,{y:0.48+(i%2)*0.45,mo:{full:true,n:3}});
 O('tortilla',297,297.75,'la tortilla',{y:1.12,r:0.1,solid:false,h:1.7});O('gazpacho',298.2,297.75,'el gazpacho',{y:1.12,r:0.1,solid:false,h:1.7});
 O('olives',299.4,297.8,'la aceituna',{y:1.12,r:0.1,solid:false,h:1.6});O('croquetas',300.6,297.75,'la croqueta',{y:1.12,r:0.1,solid:false,h:1.6});
 O('napkin',301.7,297.85,'la servilleta',{y:1.12,r:0.1,solid:false,h:1.6});O('ham',303.6,297.8,'el jamón',{y:1.12,r:0.15,solid:false,h:1.8});
 [296,297.5,299,300.5,302,303.5].forEach(x=>D('stool',x,298.9,{r:0.2}));
 O('table',297,301.6,'compartir',{mo:{sq:true,w:1.4,d:1},rect:[1.4,1],h:1.4});D('plate',296.8,301.5,{y:0.8,mo:{food:0xf2c24a}});D('plate',297.3,301.7,{y:0.8,mo:{food:0x7a9a3a}});
 D('chair',296.6,302.4,{ry:PI,r:0.25});D('chair',297.4,302.4,{ry:PI,r:0.25});D('table',303,301.6,{mo:{sq:true,w:1.4,d:1},rect:[1.4,1]});
 O('tiles',293.55,300,'¡Que aproveche!',{ry:PI/2,y:1.4,r:0.1,solid:false,h:2.3,mo:{w:2.8,h:1.4}});
 O('none',300,303.4,'la puerta',{door:{to:[-34.2,-6,PI/2]},r:0.6,solid:false,h:2.4});
 // --- Feria (Nacht, Albero) ---
 Z('feria','La feria','Das Volksfest','feria');
 ground(-600,-7,130,110,0xe9c46a);rect(-600,-5,10,90,0xf0d27e,0.03);
 O('portada',-546,20,'la portada,la feria',{ry:PI/2,mo:{s:1,t:'FERIA DE ABRIL'},r:0.5,solid:false,h:7.6});
 O('none',-542,20,'la puerta',{door:{to:[51,20,-PI/2]},r:1.2,solid:false,h:2.6});
 const cc=[0xe8394a,0x2f8a6a,0x2f6fd6,0xe8a33a,0x8a5ad6];
 for(let i=0;i<6;i++){const z=24-i*11;D('caseta',-586,z,{ry:-PI/2,mo:{c:cc[i%5]},rect:[5,6]});if(i!==1)D('caseta',-614,z,{ry:PI/2,mo:{c:cc[(i+2)%5]},rect:[5,6]})}
 O('caseta',-614,13,'la caseta',{ry:PI/2,mo:{c:cc[3]},rect:[5,6],h:3.6,front:true});
 for(let i=0;i<4;i++){const z=30-i*16.5;D('lanterns',-600,z,{mo:{l:20}})}
 O('none',-600,13.5,'el farolillo',{r:1,solid:false,h:4.9});
 O('noria',-634,-38,'la noria',{r:3,h:12});
 O('churreria',-572,-30,'el churro,el chocolate',{ry:-PI/2,rect:[3,1.6],h:3.4});
 O('tablao',-600,-40,'bailar',{act:'bailar',solid:false,r:2.5,h:1.4,pad:[8,5,0.4]});
 O('guitar',-603.6,-40.6,'la guitarra',{y:0.4,r:0.2,solid:false,h:2});D('chair',-603.6,-41,{y:0.4,ry:0});
 O('post',-593,-35,'el flamenco',{mo:{t:'TABLAO FLAMENCO',bg:'#e8394a',fg:'#ffffff'},r:0.2,h:2.6});
 [[-560,32],[-560,-10],[-640,20],[-645,0],[-556,-45]].forEach(([x,z])=>D('farola',x,z,{r:0.3,lamp:true}));
 // --- Küste (Vorbild Nerja) ---
 Z('playa','La playa','Der Strand','costa');
 ground(600,30,130,28,C.grass);ground(600,-7,130,34,0xf0d9a0);rect(600,15,124,12,0xe6ddd0,0.03);
 rect(600,33,124,7,0x7a7f8c,0.03);rect(600,28.9,124,1.3,0xe9e4da,0.04);rect(600,37.1,124,1.3,0xe9e4da,0.04);
 D('sea',600,-134,{mo:{w:400,d:220},raw:true});
 O('busstop',614,28.6,'la parada de autobús,el autobús,esperar',{travel:'bus',act:'esperar',rect:[3.6,1.5],h:3.6,front:true});
 O('post',600,8,'la playa,el mar,el sol',{mo:{t:'PLAYA',bg:'#2f6fd6',fg:'#ffffff'},r:0.2,h:2.6});
 O('none',600,-22.6,'la ola,nadar',{r:3,solid:false,h:1});
 O('shell',592,-16,'la concha',{s:2,r:0.3,solid:false,h:0.8});D('shell',607,-19,{s:2,mo:{c:0xfff3e0}});D('shell',586,-20,{s:2,mo:{c:0xffc9a0}});
 O('sandcastle',612,-12,'el castillo de arena',{r:0.8,h:2});
 O('lifeguard',582,-8,'el socorrista',{rect:[1.3,1.3],h:3.2});O('flag',579.4,-6.5,'la bandera',{mo:{c:0x3fae5b},r:0.1,h:3.3});
 O('gull',622,-20,'la gaviota',{r:0.2,h:1.9});
 O('beachtowel',596,-9,'el bañador,la toalla',{r:0.4,solid:false,h:0.8});D('beachtowel',603,-6,{mo:{c:0xff9fc9}});D('sombrilla',597.5,-9.5,{mo:{c:0x5ab0ea}});D('sombrilla',604.5,-6.5,{mo:{c:0xffd54f}});
 O('palm',588,14,'la palmera',{r:0.4,h:6});[[572,14],[604,14],[620,14],[636,14],[556,22]].forEach(([x,z])=>D('palm',x,z,{r:0.4}));
 O('chiringuito',640,2,'el chiringuito',{rect:[4,3],h:3.8});
 O('balcony',562,6,'el balcón',{solid:false,r:4.5,h:1.8});[[566,18],[580,18],[596,18],[612,18]].forEach(([x,z])=>D('bench',x,z,{ry:PI,rect:[1.8,0.6]}));
 [[552,40],[566,41],[580,40],[630,41],[646,40]].forEach(([x,z],i)=>D('building',x,z,{ry:PI,mo:{w:8,d:6,h:4+i%2,wall:0xfdf9f2,roof:0xd9774f},rect:[8,6]}));
 D('island',640,-95,{raw:true});
 Z('puerto','El puerto','Der Hafen','costa');
 O('post',638,-4,'el puerto',{mo:{t:'PUERTO',bg:'#3f5e9e',fg:'#ffffff'},r:0.2,h:2.6});
 D('pier',646,-24,{mo:{l:16},pad:[3,16,0.21]});
 O('net',637.5,-11,'la red',{r:0.5,h:0.9});O('anchor',651,-9,'el ancla',{r:0.6,h:0.8});
 O('boat',632,-17,'la barca',{ry:0.4,mo:{c:0xe8a33a},rect:[1.4,3.4],h:1.6});O('raft',625,-20.5,'la balsa,el náufrago',{ry:-0.3,rect:[1.6,2.2],h:1.5});
 O('none',646,-23.4,'pescar',{act:'pescar',r:0.6,solid:false,h:1.2});
 O('boat',655,-27.5,'el barco',{ry:0.1,mo:{c:0x3f5e9e,big:true,s:1.4},r:2,solid:false,h:4.4});D('boat',668,-34,{mo:{c:0xe8394a,s:0.9}});
 O('coinscope',652.5,-22.8,'la isla',{r:0.2,h:1.9});
 Z('faro','El faro','Der Leuchtturm','costa');
 O('lighthouse',549,-16,'el faro,iluminar',{r:2.2,h:10.8,beam:true});
 O('steps',552.4,-13.2,'la escalera,subir',{act:'subir',ry:-0.6,r:0.6,solid:false,h:1.2});
 O('compass',558.6,-13.4,'la brújula',{r:0.4,h:1.3});
 O('none',546,-22.4,'el horizonte,la niebla',{r:0.8,solid:false,h:1.5});
 // --- Zug (Waggon innen) ---
 Z('tren','El tren','Der Zug','tren');
 for(let i=0;i<5;i++){const z=518.4+i*1.4;D('bseat',-0.85,z,{ry:0,rect:[0.9,0.5]});D('bseat',0.85,z,{ry:0,rect:[0.9,0.5]})}
 O('rack',-1.05,520.5,'el equipaje',{y:1.95,r:0.1,solid:false,h:2.5});D('rack',1.05,520.5,{y:1.95});
 O('none',-1.2,518.2,'el paisaje',{r:0.4,solid:false,h:1.9});O('none',1.2,522.2,'el túnel',{r:0.4,solid:false,h:1.9});
 O('none',0,522.8,'el pasillo',{r:0.3,solid:false,h:1.2});O('none',0,525.2,'el vagón',{r:0.4,solid:false,h:2.3});
 O('none',-0.3,515.4,'la puerta,bajar',{travel:'train',r:0.4,solid:false,h:2.2,tag:'door-tren'});
 // --- Sierra Nevada ---
 Z('montana','La sierra','Das Gebirge','montana');
 ground(900,-7,130,110,0x86bb66);
 [[860,-82,24,40],[900,-92,30,52],[945,-80,22,36],[818,-62,18,26],[985,-55,20,30],[878,-70,12,20]].forEach(([x,z,r,h])=>D('peak',x,z,{mo:{r,h},raw:true}));
 D('rails',900,40,{mo:{l:160}});O('halt',900,35.5,'la estación',{travel:'train',tag:'train-montana',mo:{t:'SIERRA NEVADA'},rect:[10,1],solid:false,h:2.6,pad:[10,3,0.35]});
 [[900,14,3,22,0],[896,-8,3,24,0.25],[902,-32,3,26,-0.2]].forEach(p=>rect(p[0],p[1],p[2],p[3],0xd9c09a,0.03,p[4]));
 O('post',899,24,'el sendero,la sierra',{mo:{t:'SENDERO → CIMA',bg:'#3f8e6a',fg:'#ffffff'},r:0.2,h:2.6});
 O('pine',885,6,'el pino',{r:0.5,h:3.6});const keep=[[868,-8],[924,-4],[934,16],[941,-26],[916,-31],[894,-41],[910,-48],[884,-52],[900,-51],[889,-49],[904.5,19.5],[885,6],[907,-44],[896,-47]];for(let i=0;i<40;i++){const x=848+((i*37)%104),z=-50+((i*53)%78);if(Math.abs(x-900)<7||z>26||keep.some(([a,b])=>Math.hypot(a-x,b-z)<6))continue;D('pine',x,z,{r:0.5,s:0.8+(i%4)*0.2})}
 O('cliff',868,-8,'la cascada',{rect:[6,2.5],h:5.4});
 O('goat',924,-2,'la cabra',{ry:-1,r:0.4,h:1.4});D('goat',928,-6,{ry:2,mo:{c:0x7a6a5a}});D('goat',920,-9,{ry:0.5,mo:{c:0xb8a888}});
 O('logcabin',934,16,'la cabaña',{ry:-PI/2,rect:[5,4],h:5.6});
 O('viewpoint',941,-26,'el mirador',{ry:-PI/2,rect:[4,2.5],h:2.2,solid:false,pad:[2.5,4,0.3]});
 O('rockface',916,-31,'escalar',{act:'escalar',r:1.8,h:4.4});
 O('snow',894,-41,'la nieve',{mo:{r:3},solid:false,r:2.5,h:0.9});D('snow',910,-48,{mo:{r:4}});D('snow',884,-52,{mo:{r:3.5}});
 O('post',907,-44,'el pico',{mo:{t:'MULHACÉN · 3479 m',bg:'#ffffff',fg:'#3f5e9e'},r:0.2,h:2.6});
 Z('cima','La cima','Der Gipfel','montana');
 O('cairn',900,-51,'la cima,gritar,el eco,repetir',{act:'gritar',say:'¡Buenos días!',r:0.7,h:3.6,echo:true});
 O('eagle',889,-49,'el águila',{r:0.9,h:2.1});D('skyeagle',900,-40,{y:5});
 Z('montana','La sierra','Das Gebirge','montana');
 O('none',944,-29.5,'el valle',{r:1,solid:false,h:1.6});
 // --- Haltepunkt in der Wüste ---
 Z('avion','El avión','Das Flugzeug','desierto');
 D('rails',-300,42.6,{mo:{l:104}});O('halt',-258,38,'la estación',{travel:'train',mo:{t:'TABERNAS'},rect:[10,1],solid:false,h:2.6,pad:[10,3,0.35]});
 // --- Waggon-Hülle + Landschaft ---
 const sh=grp();sh.position.set(0,0,520);scene.add(sh);sh.userData.reg='tren';const TC=0x7a2a5a;
 [-1,1].forEach(s=>{part(sh,'b',[0.15,1.0,12],0xf2ede4,[s*1.45,0.5,0]);part(sh,'b',[0.16,0.18,12],TC,[s*1.45,1.05,0]);part(sh,'b',[0.15,0.35,12],0xf2ede4,[s*1.45,2.3,0]);for(let i=0;i<6;i++)part(sh,'b',[0.12,1.1,0.25],0xf2ede4,[s*1.45,1.6,-6+i*2.4]);
  const gl=part(sh,'b',[0.05,1.1,12],0xcdefff,[s*1.45,1.6,0],null,null,{transparent:true,opacity:0.22});gl.castShadow=false});
 part(sh,'b',[3,2.5,0.15],0xf2ede4,[-0,1.25,-6.05]);part(sh,'b',[0.9,2.0,0.06],0x9aa4b4,[-0.3,1.0,-5.96]);part(sh,'b',[0.4,0.5,0.03],0xcdefff,[-0.3,1.55,-5.92]);
 part(sh,'b',[3,2.5,0.15],0xf2ede4,[0,1.25,6.05]);sign(sh,'RENFE · 612',1.6,0.35,'#7a2a5a','#ffffff',[0.3,2.15,-5.95],null,0.6);
 const fl=part(sh,'b',[2.9,0.06,12],0x5a5f6e,[0,0.01,0]);fl.castShadow=false;
 trainScenery=grp();scene.add(trainScenery);trainScenery.userData.reg='tren';
 // ruhig vorbeiziehend: wenige Dinge, weit weg vom Fenster, langsam (weniger als 1 pro Sekunde je Seite – kein Flackern)
 for(let i=0;i<12;i++){const s=i%2?1:-1;let t;if(i===5)t=MD.tunnel({});else if(i%4===0)t=MD.building({w:5,d:4,h:3.6,wall:C.white,roof:0xd9774f});else t=MD.olive({});
  t.position.set(i===5?0:s*(9+(i%3)*2.5),0,495+i*4.4);if(i%4===0)t.rotation.y=s>0?-PI/2:PI/2;trainScenery.add(t)}
 [[-26,488,22,30],[24,470,18,26],[-10,455,26,40]].forEach(([x,z,r,h])=>{const m=MD.peak({r,h});m.position.set(x,0,z);trainScenery.add(m);m.userData.fixed=true});
 ground(0,520,80,80,0xc9b37a,'tren');rect(0,520,3,80,0x8a7a6a,0.01).userData.reg='tren';
}
let trainScenery=null;
function animate2(t,dt){if(curReg.id==='tren'&&trainScenery)trainScenery.children.forEach(o=>{if(o.userData.fixed)return;o.position.z+=dt*5;if(o.position.z>548)o.position.z-=52.8})}

// ===== Staffel 2: Die Stadt am Fluss + 12 Innenräume =====
const TXT=(lines,bg,fg,fs)=>(x,W,H)=>{lines=lines.map(l=>typeof SG==='function'?SG(l):l);if(typeof SIGNLOG!=='undefined')lines.forEach(l=>SIGNLOG.add(l));x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const n=lines.length;
 lines.forEach((l,i)=>{x.font=`700 ${Math.round((fs||0.3)*H/Math.max(1,n*0.6))}px Nunito, sans-serif`;x.fillText(l,W/2,H*(i+0.5)/n)})};
Object.assign(MD,{
 standing:o=>{const g=grp();g.add(chibi(o.look||{}));return g},
 liftdoor:()=>{const g=grp();part(g,'b',[1.6,2.5,0.12],0x9aa0ae,[0,1.25,0]);part(g,'b',[1.3,2.2,0.04],0xc9ced8,[0,1.1,0.07]);part(g,'b',[0.02,2.2,0.05],0x7a808e,[0,1.1,0.1]);
  part(g,'b',[0.3,0.12,0.04],C.dark,[0,2.38,0.08]);part(g,'s',[0.04],0x3ddc7b,[0,2.38,0.1],null,null,{emissive:0x1a6a3a});return g},
 radiator:()=>{const g=grp();for(let i=0;i<8;i++)part(g,'b',[0.1,0.6,0.12],C.white,[-0.42+i*0.12,0.45,0]);part(g,'b',[1,0.06,0.1],0xdfe7ee,[0,0.15,0]);part(g,'c',[0.03,0.03,0.12,6],C.metal,[0.5,0.3,0.06],[PI/2,0,0]);return g},
 door2:o=>{const g=grp();part(g,'b',[1,2.1,0.08],0xd9b48a,[0,1.05,0]);part(g,'s',[0.04],C.gold,[0.38,1.05,0.06]);sign(g,o.t||'LEO',0.6,0.22,'#fffaf0','#5a3e2b',[0,1.6,0.05],null,0.7);return g},
 window:o=>{const g=grp();part(g,'b',[1.6,1.3,0.06],C.white,[0,0,0]);picture(g,1.45,1.15,(x,W,H)=>{const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#8fd0ff');gr.addColorStop(1,'#fff4c0');x.fillStyle=gr;x.fillRect(0,0,W,H);
   x.fillStyle='#ffd23f';x.beginPath();x.arc(W*0.75,H*0.3,H*0.12,0,7);x.fill();x.fillStyle='#d9cfbf';for(let i=0;i<5;i++)x.fillRect(i*W/5+4,H*0.6-(i%3)*12,W/5-8,H);x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke()},[0,0,0.04]);return g},
 cardbox:o=>{const g=grp();const s=o.s||1;part(g,'b',[0.7*s,0.5*s,0.5*s],0xc9a26a,[0,0.25*s,0]);part(g,'b',[0.72*s,0.04*s,0.12*s],0xe8d8b0,[0,0.5*s,0]);if(o.books)for(let i=0;i<4;i++)part(g,'b',[0.12,0.3,0.36],[C.red,C.blue,C.yellow,0x8bd36a][i],[-0.2+i*0.13,0.6,0]);return g},
 flatpack:()=>{const g=grp();for(let i=0;i<4;i++)part(g,'b',[1.6,0.04,0.45],0xe8d2a8,[0,0.02+i*0.045,0],[0,i*0.04,0]);part(g,'b',[0.3,0.005,0.4],C.white,[0.4,0.2,0.05],[0,0.3,0]);part(g,'b',[0.1,0.002,0.1],0x5a6d8e,[0.42,0.205,0.02]);return g},
 screwdriver:()=>{const g=grp();part(g,'c',[0.03,0.035,0.12,8],0xe8394a,[0,0.03,0],[0,0,PI/2]);part(g,'c',[0.008,0.008,0.14,6],C.metal,[0.13,0.03,0],[0,0,PI/2]);return g},
 socket:()=>{const g=grp();part(g,'b',[0.16,0.16,0.03],C.white,[0,0,0]);[-0.03,0.03].forEach(x=>part(g,'c',[0.012,0.012,0.02,6],C.dark,[x,0,0.02],[PI/2,0,0]));return g},
 frame:o=>{const g=grp();part(g,'b',[0.4,0.32,0.04],C.gold,[0,0.16,0],[-0.15,0,0]);picture(g,0.34,0.26,(x,W,H)=>{x.fillStyle='#ffe9c8';x.fillRect(0,0,W,H);x.fillStyle='#e8394a';x.beginPath();x.arc(W*0.4,H*0.55,H*0.25,0,7);x.fill();x.fillStyle='#8a5a3a';x.fillRect(W*0.62,H*0.3,W*0.12,H*0.5)},[0,0.16,0.025],[-0.15,0,0]);return g},
 goods:o=>{const g=grp();part(g,'b',[3,1.8,0.6],0xf2f2f2,[0,0.9,0]);const cols=o.cols||[0xe8394a,0xffd54f,0x5ab0ea,0x8fd36a,0xff9f40,0x8a5ad6];
  for(let r=0;r<3;r++)for(let i=0;i<10;i++)part(g,'b',[0.24,0.36,0.22],cols[(i+r*3)%cols.length],[-1.3+i*0.29,0.3+r*0.55,0.22]);if(o.t)sign(g,o.t,2,0.4,o.bg||'#3f8e6a','#ffffff',[0,2.25,0.1],null,0.6);return g},
 freezer:()=>{const g=grp();part(g,'b',[2.2,0.9,0.9],C.white,[0,0.45,0]);part(g,'b',[2.1,0.05,0.8],0xbfe6ff,[0,0.92,0],null,null,{transparent:true,opacity:0.6});for(let i=0;i<6;i++)part(g,'b',[0.25,0.08,0.3],[0xe8394a,0xffd54f,0x5ab0ea][i%3],[-0.8+i*0.32,0.82,0]);sign(g,'CONGELADOS',1.6,0.35,'#5ab0ea','#ffffff',[0,1.35,0],null,0.6);return g},
 cart:()=>{const g=grp();part(g,'b',[0.6,0.45,0.9],0xb8bcc6,[0,0.75,0],null,null,{transparent:true,opacity:0.7});part(g,'b',[0.6,0.04,0.9],C.metal,[0,0.53,0]);part(g,'c',[0.02,0.02,0.6,6],0xe8394a,[0,1.05,-0.5],[0,0,PI/2]);
  [[-0.25,-0.35],[0.25,-0.35],[-0.25,0.35],[0.25,0.35]].forEach(([x,z])=>{part(g,'c',[0.02,0.02,0.5,4],C.metal,[x,0.27,z]);part(g,'c',[0.05,0.05,0.04,8],C.dark,[x,0.04,z],[0,0,PI/2])});return g},
 passport:()=>{const g=grp();part(g,'b',[0.14,0.015,0.2],0x8a2a3a,[0,0.008,0]);part(g,'c',[0.03,0.03,0.003,10],C.gold,[0,0.017,0]);return g},
 certificate:()=>{const g=grp();part(g,'b',[0.22,0.005,0.3],C.white,[0,0.003,0]);part(g,'c',[0.035,0.035,0.004,12],0xe8394a,[0.06,0.007,0.09]);return g},
 folders:()=>{const g=grp();for(let i=0;i<9;i++)part(g,'b',[0.5,0.18,0.35],[0x5ab0ea,0xffd54f,0xe8394a,0x8fd36a][i%4],[Math.sin(i)*0.05,0.09+i*0.19,Math.cos(i*2)*0.04],[0,i*0.2,0]);return g},
 keypad:()=>{const g=grp();part(g,'b',[0.12,0.03,0.16],C.dark,[0,0.015,0]);for(let i=0;i<9;i++)part(g,'b',[0.025,0.01,0.025],C.white,[-0.03+(i%3)*0.03,0.033,-0.03+Math.floor(i/3)*0.035]);return g},
 card:o=>{const g=grp();part(g,'b',[0.14,0.006,0.09],o.c||0x2f6fd6,[0,0.004,0]);part(g,'b',[0.03,0.007,0.025],C.gold,[-0.03,0.005,0]);return g},
 atm:()=>{const g=grp();part(g,'b',[0.9,2,0.7],0x3f5e9e,[0,1,0]);part(g,'b',[0.5,0.35,0.05],0x9fd8ff,[0,1.45,0.36],null,null,{emissive:0x1a3a5a});part(g,'b',[0.4,0.2,0.1],0x2a2e3a,[0,1.05,0.38]);part(g,'b',[0.3,0.03,0.05],C.dark,[0,0.75,0.37]);sign(g,'24 H',0.6,0.2,'#ffd54f','#2a2e3a',[0,1.85,0.36],null,0.7);return g},
 piggy:()=>{const g=grp();part(g,'s',[0.12,10,8],0xff9fc9,[0,0.12,0],null,[1.2,1,1]);part(g,'c',[0.04,0.04,0.04,8],0xff8ab8,[0.15,0.12,0],[0,0,PI/2]);[-1,1].forEach(z=>part(g,'k',[0.03,0.05,6],0xff8ab8,[0.07,0.23,z*0.05]));part(g,'b',[0.06,0.005,0.01],C.dark,[0,0.24,0]);return g},
 bookstack:()=>{const g=grp();for(let i=0;i<6;i++)part(g,'b',[0.3,0.05,0.42],[C.red,C.blue,C.yellow,0x8bd36a,C.purple,C.orange][i],[(i%2)*0.04,0.025+i*0.05,0],[0,i*0.15,0]);return g},
 calc:()=>{const g=grp();part(g,'b',[0.12,0.02,0.18],0x2a2e3a,[0,0.01,0]);part(g,'b',[0.09,0.005,0.04],0x9fe6a0,[0,0.022,-0.05]);return g},
 metrocar:()=>{const g=grp();part(g,'b',[13,2.6,1.4],0xf2f2f2,[0,1.4,0]);part(g,'b',[13.02,0.35,1.42],0xe8394a,[0,0.6,0]);for(let i=0;i<6;i++)part(g,'b',[1.3,0.8,0.02],0x9fd8ff,[-5.4+i*2.16,1.9,0.71]);
  [-3.3,0,3.3].forEach(x=>{part(g,'b',[1.1,2.1,0.03],0xbfc6d2,[x,1.15,0.72]);part(g,'b',[0.02,2.1,0.04],C.dark,[x,1.15,0.74])});sign(g,'L1 · RÍO',1.4,0.32,'#e8394a','#ffffff',[5.6,2.45,0.72],null,0.6);return g},
 turnstile:()=>{const g=grp();part(g,'b',[0.3,1,0.6],0xb8bcc6,[0,0.5,0]);part(g,'b',[0.2,0.05,0.2],0x3ddc7b,[0,1.02,0.15],null,null,{emissive:0x1a6a3a});[0,2.1,4.2].forEach(a=>part(g,'c',[0.02,0.02,0.5,6],C.metal,[0.35,0.8,0],[0,a,PI/2]));return g},
 escalator:()=>{const g=grp();const s=part(g,'b',[1.2,0.15,3.4],0x5a6070,[0,0.9,0],[-0.5,0,0]);[-0.65,0.65].forEach(x=>{part(g,'b',[0.1,0.9,3.4],0xdfe7ee,[x,1.35,0],[-0.5,0,0]);part(g,'b',[0.1,0.08,3.5],C.dark,[x,1.85,0],[-0.5,0,0])});return g},
 rail:o=>{const g=grp();[-1.1,1.1].forEach(x=>part(g,'c',[0.03,0.03,1.9,6],C.metal,[x,0.95,0]));part(g,'c',[0.025,0.025,2.2,6],C.metal,[0,1.85,0],[0,0,PI/2]);
  const cs=o.cols||[0x5a4a3a,0x2f3e5a,0x8a3a3a,0x3f5e3e];for(let i=0;i<7;i++)part(g,'b',[0.2,1.1,0.55],cs[i%cs.length],[-0.9+i*0.3,1.25,0]);return g},
 foldtable:o=>{const g=grp();part(g,'b',[1.6,0.8,0.9],0xe8dcc8,[0,0.4,0]);const cs=o.cols||[0xe87878,0x6fa8e0,0xf2f2f2];for(let i=0;i<4;i++)for(let j=0;j<3;j++)part(g,'b',[0.32,0.07,0.3],cs[(i+j)%cs.length],[-0.55+i*0.37,0.84+j*0.07,0]);return g},
 fitting:()=>{const g=grp();part(g,'b',[1.4,2.3,0.08],0xf6e7d8,[0,1.15,-0.7]);[-0.7,0.7].forEach(x=>part(g,'b',[0.08,2.3,1.4],0xf6e7d8,[x,1.15,0]));part(g,'c',[0.02,0.02,1.4,6],C.metal,[0,2.25,0.7],[0,0,PI/2]);
  for(let i=0;i<6;i++)part(g,'b',[0.24,2,0.06],0xb85a8a,[-0.6+i*0.24,1.2,0.7+(i%2)*0.04]);sign(g,'PROBADOR',1,0.22,'#b85a8a','#ffffff',[0,2.45,0.72],null,0.7);return g},
 treadmill:()=>{const g=grp();part(g,'b',[0.8,0.15,1.8],C.dark,[0,0.12,0]);part(g,'b',[0.7,0.02,1.6],0x2a2e3a,[0,0.21,0.05]);[-0.35,0.35].forEach(x=>part(g,'c',[0.03,0.03,1.1,6],C.metal,[x,0.7,-0.8]));part(g,'b',[0.8,0.25,0.15],0x3f5e9e,[0,1.25,-0.8]);part(g,'b',[0.3,0.15,0.02],0x9fe6a0,[0,1.3,-0.72],null,null,{emissive:0x1a5a3a});return g},
 weights:()=>{const g=grp();part(g,'b',[1.4,0.5,0.4],C.dark,[0,0.25,0]);for(let i=0;i<4;i++){part(g,'c',[0.025,0.025,0.4,6],C.metal,[-0.5+i*0.33,0.55,0],[PI/2,0,0]);[-0.15,0.15].forEach(z=>part(g,'c',[0.07+i*0.01,0.07+i*0.01,0.06,12],0xe8394a,[-0.5+i*0.33,0.55,z],[PI/2,0,0]))}return g},
 wallet:()=>{const g=grp();part(g,'b',[0.18,0.04,0.12],0x7a4a2a,[0,0.02,0]);part(g,'b',[0.1,0.005,0.06],0xd9b48a,[0.02,0.042,0]);return g},
 onair:()=>{const g=grp();part(g,'b',[1.4,0.4,0.08],C.dark,[0,0,0]);sign(g,'EN EL AIRE',1.3,0.32,'#e8394a','#ffffff',[0,0,0.05],null,0.7);return g},
 mic:()=>{const g=grp();part(g,'c',[0.08,0.08,0.02,10],C.dark,[0,0.01,0]);part(g,'c',[0.01,0.01,0.3,6],C.metal,[0,0.16,0]);part(g,'c',[0.04,0.04,0.12,10],0x2a2e3a,[0,0.35,0.03],[0.4,0,0]);return g},
 phone:()=>{const g=grp();part(g,'b',[0.2,0.06,0.15],0xe8394a,[0,0.03,0]);part(g,'c',[0.025,0.025,0.22,8],0xe8394a,[0,0.08,0],[0,0,PI/2]);return g},
 board2:()=>{const g=grp();part(g,'b',[3.4,1.6,0.08],C.white,[0,0,0]);picture(g,3.2,1.4,TXT(['VENTAJAS  |  INCONVENIENTES','el barrio se une  |  mucho trabajo','vendemos libros  |  ¿y si llueve?'],'#fdfdf8','#2a3a5a',0.32),[0,0,0.05]);return g},
 ballot:()=>{const g=grp();part(g,'b',[0.6,0.6,0.6],0xdff6ff,[0,0.9,0],null,null,{transparent:true,opacity:0.55});part(g,'b',[0.2,0.01,0.04],C.dark,[0,1.21,0]);part(g,'b',[0.7,0.6,0.7],0x8e6040,[0,0.3,0]);for(let i=0;i<5;i++)part(g,'b',[0.1,0.005,0.14],C.white,[Math.sin(i)*0.15,0.62+i*0.02,Math.cos(i)*0.12],[0,i,0]);return g},
 container:o=>{const g=grp();const c=o.c||0xffd54f;part(g,'b',[1.6,1.3,1.1],c,[0,0.75,0]);part(g,'b',[1.65,0.12,1.15],C.dark,[0,1.45,0]);[[-0.6,-0.4],[0.6,-0.4],[-0.6,0.4],[0.6,0.4]].forEach(([x,z])=>part(g,'c',[0.07,0.07,0.06,8],C.dark,[x,0.07,z],[0,0,PI/2]));
  if(o.t)sign(g,o.t,1.2,0.3,'#ffffff','#2a2e3a',[0,1.0,0.56],null,0.65);return g},
 solarlamp:()=>{const g=grp();part(g,'c',[0.07,0.09,3.4,8],0x5a6070,[0,1.7,0]);part(g,'b',[1,0.05,0.7],0x2f3e6a,[0,3.6,0],[0.35,0,0]);part(g,'b',[0.95,0.02,0.65],0x5a8fd6,[0,3.63,0],[0.35,0,0],null,{emissive:0x1a2a4a});const b=part(g,'s',[0.16,10,8],0xfff1a8,[0.3,3.25,0.2],null,null,{emissive:0x000000});b.name='bulb';return g},
 metroent:()=>{const g=grp();part(g,'b',[3,0.3,4],0x8a8f9a,[0,0.15,0]);part(g,'b',[2.2,0.05,3.4],0x3a3f4a,[0,0.31,0]);[-1.3,1.3].forEach(x=>{part(g,'b',[0.08,1,3.6],0xdfe7ee,[x,0.8,0]);part(g,'c',[0.04,0.04,3.6,6],C.metal,[x,1.32,0],[PI/2,0,0])});
  part(g,'c',[0.06,0.06,3.2,8],C.dark,[1.6,1.6,1.8]);const s=part(g,'b',[0.9,0.9,0.1],0xe8394a,[1.6,3.3,1.8]);sign(g,'M',0.7,0.7,'#e8394a','#ffffff',[1.6,3.3,1.86],null,0.8);sign(g,'METRO',2.2,0.4,'#2a2e3a','#ffffff',[0,1.6,1.82],null,0.6);return g},
 display:()=>{const g=grp();part(g,'b',[2,0.7,0.6],0x2f6fd6,[0,0.35,0]);part(g,'b',[2.1,1.6,0.05],0xdff6ff,[0,1.2,0.32],null,null,{transparent:true,opacity:0.35});for(let i=0;i<5;i++)part(g,'b',[0.3,0.4,0.05],[C.yellow,C.red,0x8bd36a,C.white,C.blue][i],[-0.75+i*0.38,0.92,0.05],[-0.2,0,0]);return g},
});
// ---------- Regionen ----------
const IN3=[['piso',360],['super',420],['ayto',480],['banco',540],['libreria',600],['salud',660],['ropa',720],['gym',780],['comisaria',840],['radio',900],['metro',960],['civico',1020]];
const IN3ES={piso:'mi piso',super:'el supermercado',ayto:'el ayuntamiento',banco:'el banco',libreria:'la librería',salud:'el centro de salud',ropa:'la tienda de ropa',gym:'el gimnasio',comisaria:'la comisaría',radio:'la radio',metro:'el metro',civico:'el centro cívico'};
REGIONS.push({id:'ciudad',es:'la ciudad',env:'out',b:[1140,1260,-58,44]});
IN3.forEach(([id,x])=>REGIONS.push({id,es:IN3ES[id],env:'in',b:[x-6.6,x+6.6,295.4,304.8]}));
[['ciudad','La ciudad','Die Stadt','ciudad'],['piso','Mi piso','Meine Wohnung','piso'],['mudanza','La mudanza','Der Umzug','piso'],['cena','La cena','Das Abendessen','piso'],['super','El supermercado','Der Supermarkt','super'],
 ['ayto','El ayuntamiento','Das Rathaus','ayto'],['banco','El banco','Die Bank','banco'],['libreria','La librería','Die Buchhandlung','libreria'],['trabajo','El primer día','Der erste Arbeitstag','libreria'],['noticias','Malas noticias','Schlechte Nachrichten','libreria'],
 ['metro','El metro','Die U-Bahn','metro'],['salud','El centro de salud','Das Gesundheitszentrum','salud'],['ropa','La tienda de ropa','Das Kleidungsgeschäft','ropa'],['gym','El gimnasio','Das Fitnessstudio','gym'],['radio','La radio','Das Radio','radio'],
 ['rio','El parque del río','Der Flusspark','ciudad'],['comisaria','La comisaría','Die Polizeiwache','comisaria'],['civico','El centro cívico','Das Bürgerzentrum','civico'],['fiesta','La fiesta del libro','Das Bücherfest','ciudad'],['barrio','Mi barrio','Mein Viertel','ciudad']].forEach(a=>Z(...a));
// ---------- Figuren ----------
const LEO={ears:'fox',skin:0xf08a3a,hair:0xc8603a,shirt:0x3f8e6a,pants:0x4a4a6a,tail:'fox'};
NPCDEF.push(
 {id:'leo',name:'Leo',role:'el compañero de piso',zone:'ciudad',at:[1204,30.5,PI],look:LEO,lines:[['¡Hola!','Hallo!']]},
 {id:'leo2',name:'Leo',role:'el compañero de piso',zone:'mudanza',at:[358.4,300.8,0],look:LEO,lines:[['¡Hola!','Hallo!']]},
 {id:'leo3',name:'Leo',role:'el compañero de piso',zone:'barrio',at:[1246.2,-39.4,-PI/2],look:LEO,lines:[['¡Hola!','Hallo!']]},
 {id:'pilar',name:'Doña Pilar',role:'la casera',zone:'piso',at:[356.6,297.8,0],look:{ears:'cat',skin:0xd9c4a8,hair:0xdddddd,shirt:0x8a5ad6,pants:0x4a4a6a,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'sam',name:'Sam',role:'la cajera',zone:'super',at:[424,300.3,0],look:{ears:'mouse',skin:0xf6f0ea,shirt:0x3f8e6a,pants:0x2e3440,apron:0x3f8e6a},lines:[['¡Hola!','Hallo!']]},
 {id:'ruiz',name:'Señor Ruiz',role:'el funcionario',zone:'ayto',at:[480,297.2,0],look:{ears:'dog',skin:0xb8bcc6,shirt:0xdfe7ee,pants:0x4a4a6a,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'ana',name:'Ana',role:'la empleada',zone:'banco',at:[538,297.2,0],look:{ears:'rabbit',skin:0xffe0c8,shirt:0x3f5e9e,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'marta',name:'Marta',role:'la librera',zone:'libreria',at:[597.6,297.7,0],look:{ears:'cat',skin:0xc48a5a,hair:0x8a8a8a,long:true,shirt:0xe8a33a,pants:0x5a3a2a,glasses:true,scarf:0xe8394a},lines:[['¡Hola!','Hallo!']]},
 {id:'dani',name:'Dani',role:'el compañero de trabajo',zone:'trabajo',at:[604.6,297.9,0],look:{ears:'none',skin:0xe8b88f,hair:0x2a2230,shirt:0x7cc6f0,pants:0x3d3d4c},lines:[['¡Hola!','Hallo!']]},
 {id:'cliente',name:'Don Ernesto',role:'el cliente',zone:'trabajo',at:[596.8,301.8,0.4],look:{ears:'bear',skin:0xb8bcc6,shirt:0x8a6a44,pants:0x4a4a6a,hat:'flat',hatc:0x5a4a3a},lines:[['¡Hola!','Hallo!']]},
 {id:'rocio',name:'Rocío',role:'el metro',zone:'metro',at:[955.2,300.4,0.3],look:{ears:'dog',skin:0x9a7a5a,shirt:0xe8394a,pants:0x2e3440,hat:'cap',hatc:0xe8394a},lines:[['¡Hola!','Hallo!']]},
 {id:'molina',name:'Dra. Molina',role:'la médica',zone:'salud',at:[664.6,297.3,0],look:{ears:'none',skin:0xf6d6c0,hair:0x2a2230,long:true,shirt:0xffffff,pants:0x5ab0ea,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'iker',name:'Iker',role:'el dependiente',zone:'ropa',at:[715.6,297.3,0],look:{ears:'none',skin:0xe8b88f,hair:0xf0c75a,shirt:0xff9fc9,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'carla',name:'Carla',role:'la entrenadora',zone:'gym',at:[783.6,299,0],look:{ears:'rabbit',skin:0xc48a5a,shirt:0xe8394a,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'torres',name:'Agente Torres',role:'la agente',zone:'comisaria',at:[840,297.3,0],look:{ears:'dog',skin:0xd9a066,shirt:0x2f3e6a,pants:0x2e3440,hat:'cap',hatc:0x2f3e6a},lines:[['¡Hola!','Hallo!']]},
 {id:'testigo',name:'Paquita',role:'el testigo',zone:'comisaria',at:[835,301.4,0.4],look:{ears:'sheep',skin:0xf6f0ea,shirt:0x8fd36a,pants:0x4a4a6a},lines:[['¡Hola!','Hallo!']]},
 {id:'sofia',name:'Sofía',role:'la periodista',zone:'radio',at:[902.8,297.6,0],look:{ears:'fox',skin:0xffe0c8,hair:0x1a1420,long:true,shirt:0xffd54f,pants:0x2e3440},lines:[['¡Hola!','Hallo!']]},
 {id:'nico',name:'Nico',role:'el voluntario',zone:'rio',at:[1236,-30,0.6],look:{ears:'bear',skin:0x8d5a3b,shirt:0x8fd36a,pants:0x5a4a3a,hat:'cap',hatc:0x3f8e6a},lines:[['¡Hola!','Hallo!']]},
 {id:'julian',name:'Don Julián',role:'el vecino',zone:'civico',at:[1020,296.6,0],look:{ears:'walrus',skin:0xb8bcc6,shirt:0x5a6d8e,pants:0x4a4a6a,glasses:true},lines:[['¡Hola!','Hallo!']]},
 {id:'elena',name:'Elena Sol',role:'la autora',zone:'fiesta',at:[1186,-9.6,0],look:{ears:'cat',skin:0xf6d6c0,hair:0x8a3a2a,long:true,shirt:0x8a5ad6,pants:0x2e3440,scarf:0xffd23f},lines:[['¡Hola!','Hallo!']]},
 {id:'marta2',name:'Marta',role:'la librera',zone:'fiesta',at:[1194,-6,0],look:{ears:'cat',skin:0xc48a5a,hair:0x8a8a8a,long:true,shirt:0xe8a33a,pants:0x5a3a2a,glasses:true,scarf:0xe8394a},lines:[['¡Hola!','Hallo!']]});
// ---------- Platzierung ----------
function buildWorld3(){
 ground(700,300,760,40,0xe8dcc8,'__in').position.y=-0.08;
 const P=(lines,bg,fg)=>({draw:TXT(lines,bg||'#fffaf0',fg||'#2a3a5a',0.34)});
 const doors=(id,bx,fz,tag)=>{const ix=IN3.find(a=>a[0]===id)[1];O('none',bx,fz+0.6,'la puerta,entrar',{door:{to:[ix,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-'+id});O('none',ix,304.5,'la puerta',{door:{to:[bx,fz+1.8,0]},r:0.6,solid:false,h:2.4})};
 const room=(id,wall,floor)=>{const ix=IN3.find(a=>a[0]===id)[1];D('room',ix,300,{mo:{w:14,d:10,wall,floor}});return ix};
 // ===== Stadt =====
 Z('ciudad','La ciudad','Die Stadt','ciudad');
 ground(1200,-7,130,110,0xdcd6c8);rect(1200,22,124,7,0x7a7f8c,0.03);for(let x=1142;x<1260;x+=5)rect(x,22,2.2,0.22,C.white,0.035);
 rect(1200,14.2,124,8,0xece6da,0.025);rect(1200,28.1,124,2.6,0xece6da,0.025);
 D('rails',1200,40.6,{mo:{l:124}});O('halt',1200,35.5,'la estación',{travel:'train',mo:{t:'ESTACIÓN CENTRAL'},rect:[10,1],solid:false,h:2.6,pad:[10,3,0.35]});
 O('cartel',1192,31,'el plano,el mapa',{rect:[2,0.3],h:2.6});
 O('car',1182,20.6,'el atasco,el tráfico',{ry:PI/2,rect:[1.9,3.5],h:2,mo:{c:0xe8394a}});
 [[1146,20.6],[1154,20.6],[1162,20.6],[1170,20.6],[1214,20.6],[1222,20.6],[1238,20.6],[1150,23.6],[1158,23.6],[1174,23.6],[1186,23.6],[1218,23.6],[1230,23.6],[1246,23.6]].forEach(([x,z],i)=>D('car',x,z,{ry:z<22?PI/2:-PI/2,rect:[1.9,3.5],mo:{c:[0x7fb2ff,0xffd54f,0x8fd36a,0xffffff,0xff9f40][i%5]}}));
 O('crosswalk',1200,22,'el peatón,el paso de peatones',{r:2.6,solid:false,h:0.6});
 O('semaforo',1203.8,18.4,'el cruce,el semáforo',{r:0.25,h:3.9,semaforo:true});D('semaforo',1196.2,25.7,{r:0.25,semaforo:true,ry:PI});
 O('post',1212,17.4,'la avenida',{mo:{t:'AVENIDA DEL RÍO',bg:'#3f5e9e',fg:'#ffffff'},r:0.2,h:2.6});
 O('post',1186,16.8,'el barrio',{mo:{t:'BARRIO DEL RÍO',bg:'#e8a33a',fg:'#ffffff'},r:0.2,h:2.6});
 O('none',1224,14.2,'la acera',{r:1,solid:false,h:0.8});
 [[1144,17],[1160,17],[1228,17],[1252,17],[1170,-24],[1230,-4]].forEach(([x,z])=>D('farola',x,z,{r:0.3,lamp:true}));
 [[1156,16.6],[1236,16.6],[1244,16.6]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:0x5fb87a}}));
 // Häuserzeile Süd (Eingänge zur Allee)
 O('building',1148,6,'el edificio',{mo:{w:10,d:8,h:10,wall:0xf3e6d0,roof:0xb0644a,sign:'Nº 12',door:0x2f8a6a},rect:[10,8],h:11,front:true});doors('piso',1148,10);
 Z('super','El supermercado','Der Supermarkt','super');
 O('building',1162,6,'el supermercado',{mo:{w:11,d:8,h:5,wall:0xfdfdf8,roof:0x8a8f9a,sign:'SUPERMERCADO',awning:0x3f8e6a,pots:false},rect:[11,8],h:6.6,front:true});doors('super',1162,10);
 Z('banco','El banco','Die Bank','banco');
 O('building',1176,6,'el banco',{mo:{w:9,d:8,h:6,wall:0xdfe7ee,roof:0x5a6d8e,sign:'BANCO DEL RÍO',door:0x3f5e9e,pots:false},rect:[9,8],h:7.4,front:true});doors('banco',1176,10);
 Z('ayto','El ayuntamiento','Das Rathaus','ayto');
 O('townhall',1196,3,'el ayuntamiento',{rect:[12,8],h:13,front:true});doors('ayto',1196,7);
 Z('libreria','La librería','Die Buchhandlung','libreria');
 O('building',1216,6,'la librería',{mo:{w:10,d:8,h:5,wall:0xfff4e0,roof:0xd9774f,sign:'LIBRERÍA EL ASTEROIDE',awning:0x2f6fd6},rect:[10,8],h:6.6,front:true});doors('libreria',1216,10);
 O('display',1212.4,10.7,'el escaparate',{r:0.6,solid:false,h:1.9});
 Z('ropa','La tienda de ropa','Das Kleidungsgeschäft','ropa');
 O('building',1231,6,'la tienda de ropa',{mo:{w:9,d:8,h:5,wall:0xfdf0f4,roof:0xb85a8a,sign:'MODA',awning:0xff9fc9,pots:false},rect:[9,8],h:6.6,front:true});doors('ropa',1231,10);
 Z('salud','El centro de salud','Das Gesundheitszentrum','salud');
 O('building',1246,6,'el centro de salud',{mo:{w:10,d:8,h:6,wall:0xe8f4ee,roof:0x3f8e6a,sign:'CENTRO DE SALUD',cross:true,pots:false},rect:[10,8],h:7.4,front:true});doors('salud',1246,10);
 // Häuserzeile Nord (zum Platz)
 Z('gym','El gimnasio','Das Fitnessstudio','gym');
 O('building',1150,-30,'el gimnasio',{mo:{w:10,d:8,h:5,wall:0xf0f2f6,roof:0x5a6070,sign:'GIMNASIO',awning:0xe8394a,pots:false},rect:[10,8],h:6.6,front:true});doors('gym',1150,-26);
 Z('comisaria','La comisaría','Die Polizeiwache','comisaria');
 O('building',1166,-30,'la comisaría,la policía',{mo:{w:10,d:8,h:6,wall:0xe6ecf4,roof:0x2f3e6a,sign:'POLICÍA',signbg:'#2f3e6a',signfg:'#ffffff',door:0x2f3e6a,pots:false},rect:[10,8],h:7.4,front:true});doors('comisaria',1166,-26);
 Z('radio','La radio','Das Radio','radio');
 O('building',1182,-30,'la emisora',{mo:{w:9,d:8,h:5,wall:0xfff0d8,roof:0xe8a33a,sign:'RADIO BARRIO',awning:0xe8394a,pots:false},rect:[9,8],h:6.6,front:true});doors('radio',1182,-26);
 Z('metro','El metro','Die U-Bahn','metro');
 O('metroent',1199,-23,'el metro',{rect:[3,4],solid:false,h:3.8});doors('metro',1199,-21);
 Z('civico','El centro cívico','Das Bürgerzentrum','civico');
 O('building',1214,-30,'el centro cívico',{mo:{w:10,d:8,h:5,wall:0xf4efe2,roof:0x8a6a44,sign:'CENTRO CÍVICO',pots:true},rect:[10,8],h:6.6,front:true});doors('civico',1214,-26);
 // Platz + Bücherfest
 Z('fiesta','La fiesta del libro','Das Bücherfest','ciudad');
 O('portada',1185,2,'la entrada',{mo:{s:0.42,t:'FIESTA DEL LIBRO'},r:0.6,solid:false,h:3.4});
 O('post',1182,-2,'organizar,el evento',{mo:{t:'FIESTA DEL LIBRO · SÁBADO',bg:'#2f6fd6',fg:'#ffffff'},r:0.2,h:2.6});
 O('tablao',1166,-15,'el escenario',{solid:false,r:2.5,h:1.4,pad:[8,5,0.4]});
 for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=1162+i*2,z=-8.6+r*1.6;D('chair',x,z,{ry:PI,r:0.25});if((i+r)%2===0)D('passenger',x,z,{ry:PI,y:0.12,mo:{look:{ears:['cat','dog','bear','rabbit','none'][i],skin:[0xffe0c8,0xc48a5a,0xb8bcc6,0xf6f0ea,0xe8b88f][(i+r)%5],shirt:[0xe8394a,0x5ab0ea,0xffd54f,0x8fd36a][(i+r)%4],pants:0x4a4a6a}}})}
 O('none',1166,-6,'el público',{r:1.2,solid:false,h:1.6});
 O('stall',1196,-14,'el evento,el libro',{mo:{c:0x2f6fd6},rect:[2.6,1.2],h:2.8});D('stall',1206,-14,{mo:{c:0xe8394a},rect:[2.6,1.2]});D('bookstack',1196.3,-14,{y:0.96});D('bookstack',1205.6,-14,{y:0.96});
 D('table',1186,-8.6,{mo:{sq:true,w:1.6,d:0.8},rect:[1.6,0.8]});D('bookstack',1185.6,-8.6,{y:0.8});D('bookstack',1186.4,-8.5,{y:0.8});
 D('lanterns',1186,-3,{mo:{l:20}});
 // Flusspark (Vorbild Jardín del Turia)
 Z('rio','El parque del río','Der Flusspark','ciudad');
 rect(1240,-33,38,50,0x9fd07a,0.02);rect(1251,-33,7,50,0x5ab0ea,0.04);rect(1247.2,-33,0.6,50,0xd9d2c4,0.05);rect(1254.8,-33,0.6,50,0xd9d2c4,0.05);rect(1243,-34,2,44,0xc9584a,0.03);
 O('post',1230,-11.5,'el medio ambiente,el río',{mo:{t:'PARQUE DEL RÍO',bg:'#3f8e6a',fg:'#ffffff'},r:0.2,h:2.6});
 O('bottles',1250.5,-24,'la contaminación',{y:0.04,r:0.6,solid:false,h:0.9,mo:{n:4}});
 O('container',1230.5,-20,'el contenedor,el plástico',{mo:{c:0xffd54f,t:'PLÁSTICO'},rect:[1.6,1.1],h:1.9});
 O('container',1232.4,-20,'el vidrio',{mo:{c:0x3f8e6a,t:'VIDRIO'},rect:[1.6,1.1],h:1.9});
 O('container',1234.3,-20,'reciclar,el cartón,el papel',{mo:{c:0x2f6fd6,t:'PAPEL'},rect:[1.6,1.1],h:1.9});
 O('container',1236.2,-20,'la basura',{mo:{c:0x8a8f9a,t:'RESTO'},rect:[1.6,1.1],h:1.9});
 O('solarlamp',1239.6,-26,'la energía,sostenible',{r:0.3,h:3.9,lamp:true});
 O('bike',1243,-36,'el carril bici,la bicicleta',{r:0.5,h:1.4});
 O('post',1229,-36,'el cambio climático',{mo:{t:'¡ACTÚA POR EL CLIMA!',bg:'#3f8e6a',fg:'#ffffff'},r:0.2,h:2.6});
 [[1229,-16],[1229,-44],[1236,-50],[1232,-26],[1238,-40],[1257,-20],[1257,-46],[1237,-14],[1229,-54]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:[C.leaf,0x7ccf6e,0x5fb87a][Math.abs(Math.round(x+z))%3]}}));
 [[1234,-44],[1234,-32]].forEach(([x,z])=>D('bench',x,z,{ry:PI/2,rect:[0.6,1.8]}));
 Z('barrio','Mi barrio','Mein Viertel','ciudad');
 D('bridge',1251,-40,{});O('none',1251,-41.2,'el hogar',{r:0.8,solid:false,h:1.8});
 // ===== Innenräume =====
 // Wohnung (auch Umzug und Abendessen)
 Z('piso','Mi piso','Meine Wohnung','piso');let x=room('piso',0xfff4e6,0xc99a6a);
 O('liftdoor',x-6.85,298.6,'el ascensor',{ry:PI/2,r:0.6,solid:false,h:2.7});
 O('radiator',x+6.8,298.8,'la calefacción',{ry:-PI/2,r:0.3,solid:false,h:1.1});
 O('door2',x-2.4,295.12,'el compañero de piso',{mo:{t:'LEO'},r:0.5,solid:false,h:2.4});
 O('window',x+4.4,295.22,'luminoso',{y:1.7,r:0.6,solid:false,h:2.6});
 O('wardrobe',x+6,296,'amueblado,el armario',{rect:[1.4,0.6],h:2.4});
 O('sofa',x-4,301.8,'el salón,el piso',{rect:[2.2,0.9],h:1.2});
 D('table',x+2,299.4,{mo:{sq:true,w:1.6,d:1},rect:[1.6,1]});[[x+1.4,300.2],[x+2.6,300.2]].forEach(([a,b])=>D('chair',a,b,{ry:PI,r:0.25}));
 O('papers',x+1.5,299.25,'el contrato',{y:0.8,r:0.12,solid:false,h:1.3});O('pencil',x+2.1,299.5,'firmar',{y:0.82,r:0.1,solid:false,h:1.2});O('letter',x+2.6,299.2,'la fianza,el alquiler',{y:0.8,r:0.12,solid:false,h:1.2});
 Z('mudanza','La mudanza','Der Umzug','piso');
 O('cardbox',x-4.8,297.4,'la caja de cartón,la mudanza',{r:0.45,h:1.1});D('cardbox',x-5.4,298.4,{r:0.35,mo:{s:0.8}});D('cardbox',x-4.8,297.4,{y:0.5,mo:{s:0.8}});
 O('cardbox',x+3.6,303.2,'pesado',{mo:{books:true},r:0.45,h:1.2});
 O('flatpack',x-0.8,302.6,'el mueble,montar,las instrucciones',{r:0.7,h:0.8});
 O('screwdriver',x+0.5,303.3,'el destornillador',{r:0.12,solid:false,h:0.6});
 O('painting',x,295.25,'colgar,el cuadro',{y:1.8,mo:{draw:(c,W,H)=>{c.fillStyle='#fffdf6';c.fillRect(0,0,W,H);c.strokeStyle='#4a3a2c';c.lineWidth=5;c.beginPath();c.moveTo(W*0.1,H*0.75);c.bezierCurveTo(W*0.3,H*0.72,W*0.32,H*0.25,W*0.5,H*0.24);c.bezierCurveTo(W*0.68,H*0.25,W*0.7,H*0.72,W*0.9,H*0.75);c.closePath();c.fillStyle='#b98a5a';c.fill();c.stroke()}},r:0.5,solid:false,h:2.6});
 O('lamp',x-5.6,296.6,'la bombilla,la lámpara',{r:0.25,h:2.1});
 O('socket',x+5.8,295.17,'el enchufe',{y:0.35,r:0.15,solid:false,h:0.7});
 Z('cena','La cena','Das Abendessen','piso');
 O('tortilla',x+1.7,299.65,'la cena',{y:0.8,r:0.12,solid:false,h:1.2});O('glass',x+2.4,299.75,'el brindis,¡Salud!',{y:0.8,mo:{fill:0xb83a5a},r:0.1,solid:false,h:1.2});
 O('fridge',x+6.3,302.6,'invitar,la nevera',{ry:-PI/2,rect:[0.85,0.7],h:2.2});
 O('passenger',x+3.1,300.5,'el invitado',{ry:PI*0.85,mo:{look:{ears:'dog',skin:0xd9a066,shirt:0xffd54f,pants:0x3d3d4c}},r:0.1,solid:false,h:1.5});D('passenger',x+0.9,300.5,{ry:-PI*0.85,mo:{look:{ears:'none',skin:0xe8b88f,hair:0x1a1420,long:true,shirt:0xff9fc9,pants:0x4f6fa8}}});
 D('shelf',x-5.2,295.4,{mo:{w:2,h:1.6},rect:[2,0.4]});O('frame',x-5.2,295.55,'el recuerdo',{y:1.2,r:0.15,solid:false,h:1.8});
 // Supermarkt
 Z('super','El supermercado','Der Supermarkt','super');x=room('super',0xf6f8f2,0xd9dcd2);
 O('goods',x-4,295.8,'la sección,la fruta',{mo:{t:'FRUTA Y VERDURA',cols:[0xe8394a,0xffa040,0x8fd36a,0xffd54f]},rect:[3,0.6],h:2.6});
 O('goods',x,295.8,'la marca,el café',{mo:{t:'CAFÉ',bg:'#8a5a3a',cols:[0x8a5a3a,0xe8a33a,0x2a2e3a,0xc9a26a]},rect:[3,0.6],h:2.6});
 O('goods',x+3.6,295.8,'el producto',{mo:{t:'DESAYUNO',bg:'#e8a33a'},rect:[3,0.6],h:2.6});
 O('poster',x-0.2,295.25,'la oferta',{y:2.9,mo:{w:2,h:0.6,...P(['¡OFERTA 2×1!'],'#e8394a','#ffffff')},r:0.4,solid:false,h:3.4});
 D('counter',x-6.1,299.4,{ry:PI/2,mo:{w:1.6},rect:[1.6,0.7]});O('milk',x-6.1,299.2,'la fecha de caducidad,la leche',{y:0.96,r:0.12,solid:false,h:1.4});
 O('freezer',x+5.6,298.6,'congelado',{ry:-PI/2,rect:[2.2,0.9],h:1.8});
 O('cart',x-3,302.4,'el carro',{ry:0.3,r:0.5,h:1.4});
 D('shopcounter',x+4,301.2,{mo:{w:2.2,c:0x3f8e6a},rect:[2.2,0.8]});O('register',x+4.6,301.2,'el tique,pagar',{y:1.08,r:0.2,solid:false,h:1.6});O('bag',x+3.3,301.25,'la bolsa',{y:1.08,r:0.15,solid:false,h:1.6});
 O('standing',x+2,302.6,'la cola',{ry:PI*0.6,mo:{look:{ears:'bear',skin:0xb8bcc6,shirt:0x8a5ad6,pants:0x4a4a6a}},r:0.35,h:1.9});D('standing',x+1.2,303.3,{ry:PI*0.6,mo:{look:{ears:'cat',skin:0xffe0c8,shirt:0x5ab0ea,pants:0x3d3d4c}},r:0.35});
 // Rathaus
 Z('ayto','El ayuntamiento','Das Rathaus','ayto');x=room('ayto',0xf2efe6,0xb8a98a);
 D('desk',x,298.2,{rect:[1.4,0.75]});D('computer',x-0.3,298.0,{y:0.8});
 O('passport',x+0.15,298.55,'el pasaporte,el documento',{y:0.8,r:0.1,solid:false,h:1.3});O('pencil',x-0.35,298.6,'la firma',{y:0.81,r:0.1,solid:false,h:1.2});O('certificate',x+0.5,298.45,'el certificado',{y:0.8,r:0.1,solid:false,h:1.3});
 O('ticketm',x+5.8,302.4,'la cita previa',{r:0.35,h:1.7});
 O('post',x-5,302.6,'el trámite',{mo:{t:'TRÁMITES →',bg:'#3f5e9e',fg:'#ffffff'},r:0.2,h:2.6});
 D('table',x-3.5,299.6,{mo:{sq:true,w:1.2,d:0.7},rect:[1.2,0.7]});O('papers',x-3.7,299.6,'el formulario',{y:0.8,r:0.12,solid:false,h:1.3});O('pencil',x-3.2,299.7,'rellenar',{y:0.81,r:0.1,solid:false,h:1.2});
 O('poster',x+3.5,295.25,'el plazo',{y:1.8,mo:{w:1.6,h:0.9,...P(['PLAZO:','3 MESES'],'#fffaf0','#b83a3a')},r:0.4,solid:false,h:2.6});
 O('folders',x-6,296.2,'la burocracia',{r:0.4,h:2.1});
 [[x-1.5,302.2],[x-0.7,302.2],[x+0.1,302.2],[x+0.9,302.2]].forEach(([a,b])=>D('chair',a,b,{ry:PI,r:0.25}));
 // Bank
 Z('banco','El banco','Die Bank','banco');x=room('banco',0xe8eef6,0xcfd6de);
 D('desk',x-2,298.2,{rect:[1.4,0.75]});O('computer',x-2.3,298.0,'la transferencia',{y:0.8,r:0.2,solid:false,h:1.5});
 O('keypad',x-1.55,298.6,'la contraseña',{y:0.8,r:0.1,solid:false,h:1.2});O('card',x-2.5,298.6,'la tarjeta',{y:0.8,r:0.1,solid:false,h:1.2});
 O('atm',x+6.6,298.2,'el cajero automático,sacar dinero,ingresar',{ry:-PI/2,rect:[0.9,0.7],h:2.3});
 D('table',x-5.4,299.8,{mo:{sq:true,w:1.2,d:0.7},rect:[1.2,0.7]});O('piggy',x-5.7,299.8,'ahorrar,el sueldo',{y:0.8,r:0.15,solid:false,h:1.3});O('papers',x-5.1,299.8,'gastar',{y:0.8,r:0.12,solid:false,h:1.2});
 O('poster',x+1.5,295.25,'la cuenta bancaria',{y:1.8,mo:{w:2,h:0.9,...P(['CUENTA JOVEN','0 € comisiones'],'#3f5e9e','#ffffff')},r:0.5,solid:false,h:2.6});
 O('poster',x+4.2,295.25,'el préstamo,la comisión',{y:1.8,mo:{w:1.6,h:0.9,...P(['PRÉSTAMOS','para tu piso'],'#fffaf0','#3f5e9e')},r:0.4,solid:false,h:2.6});
 // Buchhandlung (auch erster Arbeitstag + schlechte Nachrichten)
 Z('libreria','La librería','Die Buchhandlung','libreria');x=room('libreria',0xfff4e0,0xb98a5a);
 D('shelf',x-5,295.4,{mo:{w:2.6,h:2.4},rect:[2.6,0.4]});D('shelf',x-1,295.4,{mo:{w:2.6,h:2.4},rect:[2.6,0.4]});O('shelf',x+2.8,295.4,'la estantería,el libro',{mo:{w:2.6,h:2.4},rect:[2.6,0.4],h:2.6});
 D('shopcounter',x+4.6,298.8,{mo:{w:2.4,c:0xb98a5a},rect:[2.4,0.8]});D('register',x+5.2,298.8,{y:1.04});
 O('papers',x+3.8,298.85,'el currículum',{y:1.08,r:0.12,solid:false,h:1.6});
 O('poster',x-6.8,302,'el puesto de trabajo,a tiempo parcial',{ry:PI/2,y:1.6,mo:{w:1,h:1.3,...P(['SE BUSCA','LIBRERO/A','tiempo parcial'],'#fffaf0','#2f6fd6')},r:0.4,solid:false,h:2.4});
 O('poster',x+6.8,301.6,'la jornada,el horario',{ry:-PI/2,y:1.6,mo:{w:1,h:0.8,...P(['HORARIO','10 – 14 h'],'#2f6fd6','#ffffff')},r:0.4,solid:false,h:2.4});
 Z('trabajo','El primer día','Der erste Arbeitstag','libreria');
 D('table',x-0.5,300.4,{mo:{sq:true,w:1.8,d:1},rect:[1.8,1]});O('bookstack',x-0.9,300.4,'la novedad',{y:0.8,r:0.2,solid:false,h:1.4});
 O('cardbox',x+5.9,302.4,'el pedido',{mo:{books:true},r:0.45,h:1.2});
 O('book',x-1,295.7,'equivocarse',{y:1.22,mo:{c:0xe8394a},r:0.3,solid:false,h:1.8});
 D('table',x-5.2,299.6,{mo:{sq:true,w:0.8,d:0.6},rect:[0.8,0.6]});D('chair',x-5.9,299.6,{ry:PI/2,r:0.25});O('cup',x-5.2,299.6,'el descanso',{y:0.8,r:0.1,solid:false,h:1.3});
 Z('noticias','Malas noticias','Schlechte Nachrichten','libreria');
 O('letter',x+4.4,298.85,'el aumento',{y:1.06,r:0.12,solid:false,h:1.6});
 D('desk',x+5.6,296.4,{rect:[1.4,0.75]});O('papers',x+5.2,296.55,'los gastos,los ingresos,la deuda',{y:0.8,r:0.12,solid:false,h:1.3});O('calc',x+5.9,296.55,'el presupuesto,el beneficio',{y:0.8,r:0.1,solid:false,h:1.3});
 O('papers',x-0.1,300.45,'la crisis,el periódico',{y:0.8,r:0.12,solid:false,h:1.3});
 O('post',x+2.6,302.8,'el cierre',{mo:{t:'¿CIERRE?',bg:'#b83a3a',fg:'#ffffff'},r:0.2,h:2.6});
 // Metro
 Z('metro','El metro','Die U-Bahn','metro');x=room('metro',0xdfe7ee,0x9aa0ae);
 O('metrocar',x,295.6,'el vagón',{rect:[13,1.4],h:3});rect(x,296.75,14,0.35,0xffd24a,0.01);
 O('none',x,296.9,'la puerta,subir',{door:{to:[1236,-16,PI]},r:0.6,solid:false,h:2.3,tag:'metro-tren'});
 [x-2,x,x+2].forEach((a,i)=>i===1?O('turnstile',a,300.6,'el torno',{r:0.3,h:1.4}):D('turnstile',a,300.6,{r:0.3}));
 O('ticketm',x-5.6,302.6,'la máquina,el abono,recargar',{r:0.35,h:1.7});
 O('escalator',x+5.6,302,'la escalera mecánica',{rect:[1.4,3.4],h:2.2});
 O('poster',x-6.8,298.8,'la línea,la dirección,el transbordo',{ry:PI/2,y:1.6,mo:{w:1.8,h:1.1,draw:(c,W,H)=>{c.fillStyle='#ffffff';c.fillRect(0,0,W,H);[['#e8394a',0.3],['#2f6fd6',0.65]].forEach(([col,y])=>{c.strokeStyle=col;c.lineWidth=10;c.beginPath();c.moveTo(W*0.08,H*y);c.lineTo(W*0.92,H*(1-y));c.stroke()});
   [[0.2,0.38],[0.5,0.5],[0.8,0.62]].forEach(([a,b])=>{c.fillStyle='#fff';c.strokeStyle='#2a2e3a';c.lineWidth=4;c.beginPath();c.arc(W*a,H*b,9,0,7);c.fill();c.stroke()});c.fillStyle='#2a2e3a';c.font='700 18px Nunito, sans-serif';c.fillText('L1 → RÍO',12,22)}},r:0.4,solid:false,h:2.4});
 O('standing',x+2.6,298.2,'la hora punta,empujar',{mo:{look:{ears:'bear',skin:0xb8bcc6,shirt:0x2f3e6a,pants:0x4a4a6a}},r:0.35,h:1.9});
 [[x+3.5,298.5,'cat',0xe8394a],[x-1.5,298.2,'none',0xffd54f],[x-3.3,298.4,'rabbit',0x8fd36a],[x+0.9,297.9,'dog',0xff9fc9]].forEach(([a,b,e,s])=>D('standing',a,b,{ry:PI,mo:{look:{ears:e,skin:0xffe0c8,shirt:s,pants:0x3d3d4c}},r:0.35}));
 // Gesundheitszentrum
 Z('salud','El centro de salud','Das Gesundheitszentrum','salud');x=room('salud',0xeef6f2,0xdde6e2);
 D('shopcounter',x-5,298.6,{mo:{w:2,c:0xdfe7ee},rect:[2,0.8]});O('card',x-4.6,298.6,'la tarjeta sanitaria',{y:1.08,mo:{c:0x3f8e6a},r:0.12,solid:false,h:1.6});
 O('poster',x-1.5,295.25,'la cita,la consulta',{y:2.2,mo:{w:1.8,h:0.7,...P(['CONSULTA 3 · 9:15'],'#2a2e3a','#9fe6a0')},r:0.4,solid:false,h:2.8});
 O('chair',x-5,302.2,'la sala de espera',{ry:PI,r:0.25,h:1.3});[x-4.2,x-3.4,x-2.6].forEach(a=>D('chair',a,302.2,{ry:PI,r:0.25}));D('plant',x-6.2,302.4,{r:0.25});
 D('desk',x+4.5,298.4,{rect:[1.4,0.75]});O('thermo',x+4,298.8,'la fiebre,el termómetro',{y:0.8,r:0.1,solid:false,h:1.2});O('papers',x+4.9,298.8,'recetar,la receta',{y:0.8,r:0.12,solid:false,h:1.2});O('syrup',x+5.4,298.6,'el jarabe',{y:0.8,r:0.1,solid:false,h:1.3});
 O('poster',x+6.8,301,'el síntoma',{ry:-PI/2,y:1.6,mo:{w:1.1,h:1.3,draw:(c,W,H)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,W,H);c.strokeStyle='#3f8e6a';c.lineWidth=5;c.beginPath();c.arc(W/2,H*0.2,H*0.09,0,7);c.stroke();c.beginPath();c.moveTo(W/2,H*0.3);c.lineTo(W/2,H*0.62);c.moveTo(W*0.3,H*0.4);c.lineTo(W*0.7,H*0.4);c.moveTo(W/2,H*0.62);c.lineTo(W*0.35,H*0.88);c.moveTo(W/2,H*0.62);c.lineTo(W*0.65,H*0.88);c.stroke();c.fillStyle='#e8394a';c.fillText('SÍNTOMAS',W*0.27,H*0.97)}},r:0.4,solid:false,h:2.4});
 // Kleidung
 Z('ropa','La tienda de ropa','Das Kleidungsgeschäft','ropa');x=room('ropa',0xfdf0f4,0xe6d6c6);
 D('shopcounter',x-4.4,298.2,{mo:{w:2,c:0xff9fc9},rect:[2,0.8]});O('bag',x-3.9,298.2,'devolver',{y:1.08,r:0.15,solid:false,h:1.7});
 O('rail',x+0.8,296.4,'el abrigo',{mo:{cols:[0x5a4a3a,0x2f3e5a,0x8a3a3a,0x3f5e3e]},rect:[2.4,0.6],h:2.2});
 O('rail',x+4.2,296.4,'la chaqueta',{mo:{cols:[0xe8a33a,0x5ab0ea,0x2a2e3a]},rect:[2.4,0.6],h:2.2});
 O('foldtable',x+0.4,300.4,'el jersey',{rect:[1.6,0.9],h:1.3});O('foldtable',x+3.4,300.4,'los vaqueros',{mo:{cols:[0x3f5e9e,0x2f3e6a,0x6fa8e0]},rect:[1.6,0.9],h:1.3});
 O('fitting',x+5.8,302.6,'el probador,probarse',{ry:-PI/2,rect:[1.4,1.4],h:2.6});
 O('mirror',x-6.85,301,'quedar bien,el espejo',{ry:PI/2,y:1.4,r:0.4,solid:false,h:2.2});
 O('poster',x-2,295.25,'las rebajas,el descuento',{y:2,mo:{w:2,h:0.8,...P(['REBAJAS','-30 %'],'#e8394a','#ffffff')},r:0.4,solid:false,h:2.6});
 O('poster',x-6.85,298,'la talla',{ry:PI/2,y:1.7,mo:{w:0.9,h:0.5,...P(['S · M · L · XL'],'#fffaf0','#b85a8a')},r:0.3,solid:false,h:2.3});
 // Fitnessstudio
 Z('gym','El gimnasio','Das Fitnessstudio','gym');x=room('gym',0xf0f2f6,0x5a6070);
 O('treadmill',x-4,297,'entrenar,correr',{rect:[0.8,1.8],h:1.7});D('treadmill',x-2.6,297,{rect:[0.8,1.8]});
 O('weights',x+5.4,297,'el esfuerzo',{rect:[1.4,0.4],h:1.2});
 O('rug',x-1.6,301.6,'estirar',{mo:{c:0x5ab0ea,r:0.9},r:0.7,solid:false,h:0.6});
 O('standing',x+1.2,296.6,'la espalda,el hombro,la rodilla,la pierna,el cuerpo',{mo:{look:{ears:'none',skin:0xd9cfbf,hair:0xd9cfbf,shirt:0xd9cfbf,pants:0xd9cfbf}},r:0.35,h:2.1});
 O('bottles',x-5.8,300.6,'sudar,el agua',{mo:{n:2,full:true},r:0.2,solid:false,h:0.9});
 O('poster',x+3.2,295.25,'la salud,estar en forma',{y:1.8,mo:{w:1.8,h:0.9,...P(['EN FORMA','SALUD = VIDA'],'#e8394a','#ffffff')},r:0.4,solid:false,h:2.6});
 // Polizeiwache
 Z('comisaria','La comisaría','Die Polizeiwache','comisaria');x=room('comisaria',0xe6ecf4,0xa8b0bc);
 D('shopcounter',x,298.2,{mo:{w:3,c:0x3f5e9e},rect:[3,0.8]});O('papers',x-0.7,298.2,'la denuncia',{y:1.08,r:0.12,solid:false,h:1.6});O('wallet',x+0.8,298.2,'la cartera',{y:1.08,r:0.12,solid:false,h:1.6});
 O('poster',x-4,295.25,'el ladrón,describir',{y:1.8,mo:{w:1,h:1.2,draw:(c,W,H)=>{c.fillStyle='#fff6e0';c.fillRect(0,0,W,H);c.fillStyle='#e8394a';c.fillRect(W*0.3,H*0.18,W*0.4,H*0.1);c.fillStyle='#4a3a2c';c.beginPath();c.arc(W/2,H*0.42,H*0.14,0,7);c.fill();c.fillRect(W*0.32,H*0.58,W*0.36,H*0.28);c.font='700 20px Nunito, sans-serif';c.textAlign='center';c.fillText('¿LO HAS VISTO?',W/2,H*0.96)}},r:0.4,solid:false,h:2.6});
 O('poster',x,295.25,'la policía',{y:2.6,mo:{w:2.4,h:0.5,...P(['POLICÍA'],'#2f3e6a','#ffffff')},r:0.4,solid:false,h:3.2});
 D('desk',x+4.6,298,{rect:[1.4,0.75]});O('computer',x+4.4,297.8,'la pista,sospechar',{y:0.8,r:0.2,solid:false,h:1.5});D('chair',x-4.2,302.4,{ry:PI,r:0.25});
 // Radio
 Z('radio','La radio','Das Radio','radio');x=room('radio',0x4a4f66,0x5a5f6e);
 D('table',x+1,298.6,{mo:{sq:true,w:2.6,d:1,c:0x2a2e3a},rect:[2.6,1]});O('mic',x+0.3,298.8,'el micrófono',{y:0.8,r:0.12,solid:false,h:1.4});D('mic',x+1.8,298.6,{y:0.8});
 O('phone',x-0.1,298.5,'el oyente,el teléfono',{y:0.8,r:0.12,solid:false,h:1.3});
 O('onair',x,295.25,'la emisora',{y:2.4,r:0.5,solid:false,h:2.9});
 O('poster',x+4.6,295.25,'la campaña',{y:1.7,mo:{w:1.8,h:1,...P(['SALVEMOS','EL ASTEROIDE'],'#ffd54f','#2a2e3a')},r:0.4,solid:false,h:2.5});
 D('table',x-4.5,299.4,{mo:{sq:true,w:1,d:0.7},rect:[1,0.7]});O('computer',x-4.5,299.3,'las redes sociales',{y:0.8,r:0.2,solid:false,h:1.5});
 D('table',x+5.2,301,{mo:{sq:true,w:1,d:0.7},rect:[1,0.7]});O('papers',x+5.2,301,'el artículo,el titular,publicar,el periódico',{y:0.8,r:0.12,solid:false,h:1.3});
 O('poster',x-6.85,301.8,'el anuncio',{ry:PI/2,y:1.6,mo:{w:1,h:0.7,...P(['ANUNCIO','GRATIS'],'#fffaf0','#e8394a')},r:0.3,solid:false,h:2.3});
 // Bürgerzentrum
 Z('civico','El centro cívico','Das Bürgerzentrum','civico');x=room('civico',0xf4efe2,0xc9b48a);
 D('table',x,297.6,{mo:{sq:true,w:2.4,d:0.9},rect:[2.4,0.9]});O('papers',x-0.6,297.7,'la propuesta',{y:0.8,r:0.12,solid:false,h:1.3});
 O('board2',x-4.2,295.3,'la ventaja,el inconveniente',{y:1.7,r:0.6,solid:false,h:2.7});
 O('ballot',x+4.6,298.4,'votar',{r:0.45,h:1.5});
 O('poster',x+4.2,295.25,'la mayoría',{y:2.1,mo:{w:1.6,h:0.8,...P(['SÍ 42','NO 9'],'#fffaf0','#3f8e6a')},r:0.4,solid:false,h:2.7});
 for(let r=0;r<2;r++)for(let i=0;i<5;i++){const a=x-2.4+i*1.2,b=300.6+r*1.5;D('chair',a,b,{ry:PI,r:0.25});if((i*3+r)%3!==0)D('passenger',a,b,{ry:PI,y:0.12,mo:{look:{ears:['cat','dog','bear','rabbit','sheep'][i],skin:[0xffe0c8,0xc48a5a,0xb8bcc6,0xf6f0ea,0xe8b88f][(i+r)%5],shirt:[0xe8394a,0x5ab0ea,0xffd54f,0x8fd36a][(i+r)%4],pants:0x4a4a6a}}})}
 O('standing',x-5.6,301,'discutir',{ry:PI/2,mo:{look:{ears:'dog',skin:0xd9a066,shirt:0xe8394a,pants:0x4a4a6a}},r:0.35,h:1.9});D('standing',x-4.6,301.3,{ry:-PI/2,mo:{look:{ears:'cat',skin:0xf6f0ea,shirt:0x5ab0ea,pants:0x3d3d4c}},r:0.35});
}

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

// ===== Staffel 3: Valparaíso, Haus der Tante, Atacama-Wüste (nur wenn man Spanisch lernt) =====
if(CL_ON){
Object.assign(MD,{
 // Schrägaufzug von Valparaíso: Schienen den Hügel hinauf, Kabine fährt auf und ab
 funicular:()=>{const g=grp();const L=16,a=0.62;const rail=grp();rail.rotation.x=a;g.add(rail);
  [-0.6,0.6].forEach(x=>part(rail,'b',[0.12,0.12,L],0x6a6f7a,[x,0.1,-L/2]));for(let i=0;i<14;i++)part(rail,'b',[1.6,0.08,0.18],C.woodD,[0,0.02,-0.6-i*1.1]);
  const cab=grp();cab.position.z=-3.5;rail.add(cab);part(cab,'b',[1.5,1.6,2.2],0xd8282f,[0,1,0],[-a,0,0]);part(cab,'b',[1.52,0.5,1.6],0xfff3c0,[0,1.35,0],[-a,0,0]);part(cab,'b',[1.6,0.12,2.3],C.white,[0,1.85,0],[-a,0,0]);
  part(g,'b',[3.2,2.6,2.6],0xf4e6c8,[0,1.3,1.2]);part(g,'b',[3.4,0.25,2.8],0x8a5a3a,[0,2.7,1.2]);sign(g,'ASCENSOR',2.4,0.5,'#2f3e6a','#ffffff',[0,2.2,2.52],null,0.62);return g},
 // Wandbild: Fuchs unter Sternen, in bunten Farben
 mural:o=>{const g=grp();part(g,'b',[9,4.6,0.5],0xf2e6d4,[0,2.3,0]);picture(g,8.6,4.2,(x,W,H)=>{const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2a3a8a');gr.addColorStop(0.55,'#7a3aa8');gr.addColorStop(1,'#e8394a');x.fillStyle=gr;x.fillRect(0,0,W,H);
   x.fillStyle='#ffd23f';for(let i=0;i<24;i++){const sx=(i*53)%W,sy=(i*37)%(H*0.6);x.beginPath();x.arc(sx,sy,2+(i%3),0,7);x.fill()}
   x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(W*0.5,H*0.95);x.quadraticCurveTo(W*0.3,H*0.6,W*0.42,H*0.45);x.lineTo(W*0.38,H*0.28);x.lineTo(W*0.47,H*0.38);x.lineTo(W*0.53,H*0.38);x.lineTo(W*0.62,H*0.28);x.lineTo(W*0.58,H*0.45);x.quadraticCurveTo(W*0.7,H*0.6,W*0.5,H*0.95);x.fill();
   x.fillStyle='#fff';x.beginPath();x.moveTo(W*0.46,H*0.55);x.lineTo(W*0.5,H*0.62);x.lineTo(W*0.54,H*0.55);x.fill();x.fillStyle='#26262e';[0.46,0.54].forEach(e=>{x.beginPath();x.arc(W*e,H*0.48,3,0,7);x.fill()});
   x.fillStyle='#3fd0a8';x.beginPath();x.moveTo(W*0.62,H*0.9);x.quadraticCurveTo(W*0.9,H*0.95,W*0.85,H*0.6);x.quadraticCurveTo(W*0.78,H*0.85,W*0.6,H*0.82);x.fill();
   x.fillStyle='#ffd23f';x.font='bold '+Math.round(H*0.09)+'px Nunito, sans-serif';x.textAlign='left';x.fillText('VALPO',W*0.05,H*0.92)},[0,2.3,0.26]);return g},
 sealion:()=>{const g=grp();const c=0x5a4a3e;part(g,'s',[0.45,12,10],c,[0,0.35,0],null,[0.8,0.65,1.5]);part(g,'s',[0.25,10,8],c,[0,0.75,0.55]);part(g,'s',[0.1,8,6],0x3a2e26,[0,0.72,0.8],null,[1.2,0.8,1]);
  [-1,1].forEach(s=>{part(g,'b',[0.35,0.05,0.2],c,[s*0.38,0.1,0.25],[0,s*0.5,0]);part(g,'s',[0.035],C.black,[s*0.09,0.82,0.74])});part(g,'b',[0.5,0.05,0.18],c,[0,0.06,-0.65]);return g},
 micro:()=>{const g=grp();part(g,'b',[2.5,2.3,8.6],0xf2e6b0,[0,1.5,0]);part(g,'b',[2.54,0.5,8.62],0x2f8a5a,[0,0.6,0]);part(g,'b',[2.56,0.75,7.6],0xbfe6ff,[0,2.05,-0.2]);part(g,'b',[2.2,0.9,0.06],0xbfe6ff,[0,2,4.31]);
  [[-1.1,-2.8],[1.1,-2.8],[-1.1,2.8],[1.1,2.8]].forEach(([x,z])=>part(g,'c',[0.45,0.45,0.3,14],C.dark,[x,0.45,z],[0,0,PI/2]));sign(g,'612 · PLAN',1.6,0.32,'#26262e','#ffd23f',[0,2.75,4.32],null,0.7);return g},
 clflag:o=>{const g=grp();part(g,'c',[0.04,0.04,3.4,6],C.white,[0,1.7,0]);const f=grp();f.name='flagcloth';f.position.set(0.55,3,0);g.add(f);
  part(f,'b',[1.1,0.36,0.02],C.white,[0,0.18,0]);part(f,'b',[1.1,0.36,0.02],0xd8282f,[0,-0.18,0]);part(f,'b',[0.37,0.36,0.03],0x2f4fb8,[-0.37,0.18,0]);
  picture(f,0.2,0.2,(x,W,H)=>{x.fillStyle='#2f4fb8';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const r=i%2?W*0.18:W*0.45,a=-PI/2+i*PI/5;x.lineTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r)}x.fill()},[-0.37,0.18,0.02]);return g},
 kite:o=>{const g=grp();const c=o.c||0xe8394a;part(g,'c',[0.01,0.01,6,4],0x666666,[0,3,0.8],[0.25,0,0]);const k=part(g,'b',[0.9,0.9,0.02],c,[0,6.2,2.3],[0,0,PI/4]);part(g,'b',[0.5,0.5,0.03],C.yellow,[0,6.2,2.32],[0,0,PI/4]);
  part(g,'c',[0.01,0.01,1.2,4],c,[0,5.3,2.3]);k.name='bob2';return g},
 crib:()=>{const g=grp();part(g,'b',[1,0.5,0.6],C.white,[0,0.55,0]);part(g,'b',[0.9,0.1,0.5],0xffe0ec,[0,0.82,0]);part(g,'s',[0.12,10,8],0xf6d6c0,[-0.25,0.88,0]);part(g,'b',[0.5,0.1,0.42],0xbfe0ff,[0.1,0.86,0]);
  [[-0.45,-0.25],[0.45,-0.25],[-0.45,0.25],[0.45,0.25]].forEach(([x,z])=>part(g,'c',[0.03,0.03,0.6,6],C.white,[x,0.3,z]));return g},
 kettle:()=>{const g=grp();part(g,'c',[0.11,0.13,0.22,14],0xe8394a,[0,0.11,0]);part(g,'c',[0.05,0.05,0.03,10],C.dark,[0,0.235,0]);part(g,'t',[0.08,0.015,6,12,PI],C.dark,[-0.12,0.15,0],[0,0,PI/2]);part(g,'c',[0.02,0.03,0.12,6],0xe8394a,[0.14,0.16,0],[0,0,-0.9]);return g},
 bowl:o=>{const g=grp();part(g,'h',[0.18,PI/2],o.b||C.white,[0,0.18,0],[PI,0,0]);for(let i=0;i<(o.n||5);i++)part(g,'s',[o.r||0.07,8,6],o.c||C.red,[Math.cos(i*1.3)*0.08,0.15+(i%2)*0.04,Math.sin(i*1.3)*0.08],null,o.sc||null);return g},
 breadbasket:()=>{const g=grp();part(g,'c',[0.25,0.2,0.12,14],0xc9965a,[0,0.06,0]);for(let i=0;i<3;i++)part(g,'s',[0.09,10,8],0xe0b066,[-0.1+i*0.1,0.14,0],[0,i,0],[1.4,0.8,1]);return g},
 corn:()=>{const g=grp();part(g,'c',[0.4,0.35,0.35,14],0xc9965a,[0,0.17,0]);for(let i=0;i<6;i++){part(g,'c',[0.06,0.05,0.42,8],0xf6d04a,[Math.cos(i)*0.2,0.42,Math.sin(i)*0.2],[0.3*Math.cos(i*2),0,0.3*Math.sin(i*2)]);part(g,'k',[0.07,0.2,6],0x8fc05a,[Math.cos(i)*0.2,0.25,Math.sin(i)*0.2])}return g},
 crabbox:()=>{const g=grp();part(g,'b',[0.75,0.25,0.55],0x5ab0ea,[0,0.12,0]);const c=grp();c.name='rotz';c.position.set(0,0.3,0);g.add(c);part(c,'s',[0.14,10,8],0xd8402a,[0,0,0],null,[1.3,0.6,1]);
  [-1,1].forEach(s=>{part(c,'s',[0.06,8,6],0xd8402a,[s*0.2,0.02,0.12]);for(let i=0;i<3;i++)part(c,'c',[0.012,0.012,0.14,4],0xd8402a,[s*0.17,-0.02,-0.06+i*0.06],[0,0,s*1.2])});return g},
 mobile:()=>{const g=grp();part(g,'b',[0.08,0.012,0.16],0x26262e,[0,0.006,0]);part(g,'b',[0.07,0.002,0.14],0x5ab0ea,[0,0.013,0],null,null,{emissive:0x1a3a5a});return g},
 sunscreen:()=>{const g=grp();part(g,'c',[0.05,0.05,0.2,10],0xffd54f,[0,0.1,0]);part(g,'c',[0.03,0.03,0.05,10],0xff8a3a,[0,0.22,0]);return g},
 tees:()=>{const g=grp();part(g,'c',[0.03,0.03,1.8,6],C.metal,[0,0.9,0]);part(g,'c',[0.02,0.02,1.8,6],C.metal,[0,1.75,0],[0,0,PI/2]);
  [0xe8394a,0x2f6fd6,0xffd54f,0x3fae5b].forEach((c,i)=>{part(g,'b',[0.36,0.46,0.04],c,[-0.6+i*0.4,1.45,0]);part(g,'b',[0.56,0.12,0.04],c,[-0.6+i*0.4,1.62,0])});return g},
 antenna:()=>{const g=grp();part(g,'c',[0.35,0.5,2.2,10],C.white,[0,1.1,0]);part(g,'b',[0.9,0.5,0.9],0xe6e9ef,[0,2.4,0]);part(g,'s',[1.9,18,10],C.white,[0,3.9,0.35],[-0.9,0,0],[1,0.28,1]);part(g,'s',[1.5,16,8],0xdfe4ec,[0,4.05,0.5],[-0.9,0,0],[1,0.12,1]);
  part(g,'c',[0.04,0.04,1.4,6],C.metal,[0,4,1.1],[-1.1,0,0]);return g},
 vicuna:o=>{const g=grp();const c=o.c||0xc98a4a,b=o.b||0xfff3e0;part(g,'s',[0.4,10,8],c,[0,0.8,0],null,[0.8,0.72,1.35]);part(g,'s',[0.3,10,8],b,[0,0.68,0],null,[0.75,0.5,1.2]);
  part(g,'c',[0.1,0.12,0.7,8],c,[0,1.2,0.42],[0.4,0,0]);part(g,'s',[0.16,10,8],c,[0,1.56,0.6],null,[0.8,0.8,1.3]);[-1,1].forEach(s=>{part(g,'k',[0.05,0.18,6],c,[s*0.08,1.74,0.55]);part(g,'s',[0.03],C.black,[s*0.08,1.6,0.73])});
  [[-0.16,-0.32],[0.16,-0.32],[-0.16,0.32],[0.16,0.32]].forEach(([x,z])=>part(g,'c',[0.05,0.04,0.55,6],c,[x,0.28,z]));if(o.wool)part(g,'s',[0.45,10,8],b,[0,0.86,-0.05],null,[0.82,0.75,1.3]);if(o.ribbon)part(g,'b',[0.24,0.08,0.05],0xe8394a,[0,1.76,0.6]);return g},
 geyser:()=>{const g=grp();part(g,'c',[1.2,1.5,0.35,12],0xb8a48a,[0,0.17,0]);part(g,'c',[0.6,0.6,0.37,12],0x7ab8c8,[0,0.18,0]);const sg=grp();sg.scale.setScalar(2.4);sg.position.y=-2.4;g.add(sg);
  for(let i=0;i<3;i++){const p=part(sg,'s',[0.22,10,8],C.white,[0,1.3+i*0.4,0],null,null,{transparent:true,opacity:0.8});p.name='smoke';p.userData.i=i}return g},
 snowpeak:o=>{const g=grp();const r=o.r||14,h=o.h||22;part(g,'k',[r,h,10],o.c||0x8a6a5a,[0,h/2,0]);part(g,'k',[r*0.34,h*0.34,10],C.white,[0,h*0.83,0]);return g},
 talksign:()=>{const g=grp();[-0.85,0.85].forEach(x=>part(g,'c',[0.06,0.06,2.2,8],C.woodD,[x,1.1,0]));part(g,'b',[2,1.4,0.1],C.white,[0,1.6,0]);
  picture(g,1.8,1.2,TXT(['CHARLA','Historia de','los impuestos','19:00 h'],'#f4f1ea','#5a6070',0.3),[0,1.6,0.06]);return g},
 saltflat:o=>{const g=grp();part(g,'c',[o.r||14,o.r||14,0.04,28],0xf6f3ec,[0,0.03,0],null,[1,1,0.6]);part(g,'c',[(o.r||14)*0.35,(o.r||14)*0.35,0.05,24],0x9fd8e8,[3,0.05,-1],null,[1.4,1,0.7]);return g}
});
REGIONS.push({id:'valpo',es:'Valparaíso',env:'out',b:[1440,1560,-58,44]},
 {id:'casamer',es:'la casa de la tía',env:'in',b:[1073.4,1086.6,295.4,304.8]},
 {id:'atacama',es:'el desierto de Atacama',env:'desert',b:[1740,1860,-58,44],ground:0xd9a074});
[['valpo','Valparaíso','Valparaíso','valpo'],['once','La once','Die „Once“','casamer'],['caleta','La caleta','Der Fischerhafen','valpo'],['fonda','Fiestas Patrias','Die Nationalfeiertage','valpo'],
 ['atacama','El desierto de Atacama','Die Atacama-Wüste','atacama'],['cielo','Las estrellas del sur','Die Sterne des Südens','atacama']].forEach(a=>Z(...a));
const JAVI={ears:'dog',skin:0xc48a5a,hair:0x2a2230,shirt:0x2f6fd6,pants:0x4a4a6a,hat:'cap',hatc:0xe8394a};
NPCDEF.push(
 {id:'javi',name:'Javi',role:'el vecino',zone:'valpo',at:[1532,26,-PI/2],look:JAVI,lines:[['¡Hola!','Hallo!']]},
 {id:'mercedes',name:'Tía Mercedes',role:'la tía',zone:'once',at:[1083.6,297.6,0],look:{ears:'cat',skin:0xf2dcc8,hair:0xeeeeee,long:true,shirt:0x2f6fd6,pants:0x5a3a2a,glasses:true,scarf:0xffd23f},lines:[['¡Hola!','Hallo!']]},
 {id:'lucho',name:'Don Lucho',role:'el cocinero',zone:'caleta',at:[1488,31.4,PI],look:{ears:'bear',skin:0xa8784e,shirt:0xffffff,pants:0x2e3440,apron:0x2f6fd6,hat:'cap',hatc:0x2f6fd6},lines:[['¡Hola!','Hallo!']]},
 {id:'cata',name:'Cata',role:'la bailarina',zone:'fonda',at:[1536,-21.5,-PI/2],look:{ears:'rabbit',skin:0xe8b88f,hair:0x3a2020,long:true,shirt:0xffffff,pants:0xd8282f,skirt:0xd8282f,sleeve:0xffffff,scarf:0xd8282f},lines:[['¡Hola!','Hallo!']]},
 {id:'javi2',name:'Javi',role:'el vecino',zone:'fonda',at:[1530,-8,PI/2],look:JAVI,lines:[['¡Hola!','Hallo!']]},
 {id:'amaru',name:'Amaru',role:'el guía',zone:'atacama',at:[1838,26,-PI/2],look:{ears:'none',skin:0xa8724a,hair:0x1a1420,shirt:0xe8a33a,pants:0x5a4a3a,hat:'flat',hatc:0x8a5a3a,scarf:0xe8394a},lines:[['¡Hola!','Hallo!']]},
 {id:'carolina',name:'Carolina',role:'la astrónoma',zone:'cielo',at:[1792,-26,0],look:{ears:'fox',skin:0xa8724a,hair:0x1a1420,long:true,shirt:0x3f5e9e,pants:0x2e3440,glasses:true},lines:[['¡Hola!','Hallo!']]});
// Flugziele (nach der Geschichte frei wählbar)
var FLY={ciudad:{x:1250,z:28,r:PI,k:'la ciudad'},valpo:{x:1552,z:31,r:-PI/2,k:'Valparaíso'},atacama:{x:1850,z:26,r:-PI/2,k:'el desierto de Atacama'}};
function buildWorld4(){
 const P=(t,bg,fg)=>({t,bg:bg||'#2f3e6a',fg:fg||'#ffffff'});
 // Flughafen-Schild in der Stadt
 Z('ciudad','La ciudad','Die Stadt','ciudad');
 O('post',1252,31.5,'el avión',{travel:'plane',mo:P('AEROPUERTO ✈','#2f6fd6'),r:0.25,h:2.6});
 // ===== Valparaíso =====
 Z('valpo','Valparaíso','Valparaíso','valpo');
 ground(1500,-7,130,110,0xd6cfc2);rect(1500,22,124,7,0x7a7f8c,0.03);rect(1500,17.6,124,1.6,0xece6da,0.035);rect(1500,26.4,124,1.6,0xece6da,0.035);
 rect(1500,37,124,13,0xbfc2c8,0.025);D('sea',1500,150,{mo:{w:420,d:210},raw:true});
 // Hügel mit bunten Häusern
 const HC=[0xffd23f,0xe8394a,0x5ab0ea,0x8fd36a,0xff9f40,0xb07ad8,0x3fc0b0,0xff8ab8,0xfdfdf8];
 for(let r=0;r<7;r++)for(let i=0;i<16;i++){const x=1438+i*8.2+(r%2)*4,z=-52-r*8.5,y=r*3.4,h=4+((i*7+r*3)%3);if(r===0&&(i===3||i===4))continue;
  D('building',x,z,{y,ry:0,mo:{w:6.6,d:6,h,wall:HC[(i*5+r*3)%HC.length],roof:[0xd9774f,0x8a8f9a,0x5f93dc][(i+r)%3],pots:false},rect:r===0?[6.6,6]:null,solid:r===0})}
 D('hill',1500,-120,{mo:{r:90,c:0x9a8a6a,f:0.5},raw:true});
 O('funicular',1466,-46,'el ascensor',{act:'subir',rect:[3.2,2.6],h:3,tag:'funicular'});
 O('post',1478,-42,'el cerro',{mo:P('CERRO ALEGRE','#e8394a'),r:0.2,h:2.6});
 O('mural',1500,-36,'el mural',{rect:[9,0.6],h:4.8});D('mural',1530,-40,{ry:-0.3,rect:[9,0.6]});
 // Straße + Bus
 O('micro',1548,22,'la micro,el pasaje',{ry:PI/2,rect:[8.6,2.5],h:3});D('micro',1472,22.6,{ry:-PI/2,rect:[8.6,2.5]});
 O('post',1556,28.5,'el avión',{travel:'plane',mo:P('AEROPUERTO ✈','#2f6fd6'),r:0.25,h:2.6});
 [[1448,16.6],[1490,16.6],[1520,16.6],[1458,-28],[1540,-30]].forEach(([x,z])=>D('farola',x,z,{r:0.3,lamp:true}));
 [[1510,15.6],[1462,15.6]].forEach(([x,z])=>D('tree',x,z,{r:0.5,tree:true,mo:{c:0x5fb87a}}));
 // Platz
 D('fountain',1500,-14,{r:2.9});[[1492,-6],[1508,-6]].forEach(([x,z])=>D('bench',x,z,{ry:PI,rect:[1.8,0.6]}));
 O('mobile',1508,-6.1,'el celular',{y:0.5,r:0.15,solid:false,h:1.2});
 O('tees',1486,6,'la polera',{rect:[1.8,0.4],h:2.2});D('foldtable',1486,7.4,{mo:{cols:[0xe8394a,0x2f6fd6,0xffd54f]},rect:[1.6,0.9]});O('post',1481.5,7,'',{mo:P('POLERAS','#3fae5b'),r:0.2,h:2.6});
 // Haus der Tante (blau) + Hund
 Z('once','La once','Die „Once“','casamer');
 O('building',1452,-20,'la casa',{mo:{w:9,d:7,h:6,wall:0x5ab0ea,roof:0xd9774f,door:0xffd23f,pots:true},rect:[9,7],h:7,front:true});
 O('none',1452,-15.9,'la puerta,entrar',{door:{to:[1080,303.8,PI]},r:0.6,solid:false,h:2.6,tag:'door-casamer'});
 O('dog',1455.6,-14.6,'el quiltro',{ry:-0.6,mo:{c:0x9a7a5a},r:0.4,h:1.2});
 // Fischerhafen
 Z('caleta','La caleta','Der Fischerhafen','valpo');
 O('post',1462,32,'la caleta',{mo:P('CALETA PORTALES','#3f5e9e'),r:0.2,h:2.6});
 D('pier',1456,44,{mo:{l:14},pad:[3,14,0.21]});
 [[1466,52,0xe8394a],[1474,55,0xffd54f],[1448,56,0x3fae5b],[1482,51,0x2f6fd6],[1440,51,0xff9f40]].forEach(([x,z,c],i)=>D('boat',x,z,{ry:0.3*i,mo:{c},raw:true}));
 D('rock',1478,41.6,{mo:{r:1.3,c:0x6a6460},r:1});O('sealion',1478,41.4,'el lobo marino',{y:0.75,ry:-0.4,r:0.2,solid:false,h:1.7});D('sealion',1471,42.4,{ry:0.6});
 O('stall',1490,30,'la cocinería',{ry:PI,rect:[2.6,1.2],h:2.8});O('post',1494.2,29.6,'',{mo:P('COCINERÍA DON LUCHO','#d8282f'),r:0.2,h:2.6});
 O('plate',1489.1,30.05,'la empanada de pino',{y:0.96,mo:{food:0xd9a35a},r:0.15,solid:false,h:1.3});
 O('plate',1489.9,30.05,'la sopaipilla',{y:0.96,mo:{food:0xe8a33a},r:0.15,solid:false,h:1.3});
 O('bowl',1490.6,30.05,'el pebre',{y:0.96,mo:{c:0xd8402a,n:6,r:0.05},r:0.15,solid:false,h:1.3});
 O('glass',1491.2,30.1,'el mote con huesillo',{y:0.96,mo:{fill:0xe8b060},r:0.12,solid:false,h:1.3});
 O('coins',1488.4,30.1,'la luca,pagar',{y:0.96,r:0.12,solid:false,h:1.2});
 O('corn',1484.6,29.6,'el choclo',{r:0.4,h:1});O('crabbox',1495.8,32.8,'la jaiba',{r:0.4,h:0.9});
 for(let i=0;i<3;i++){D('table',1486+i*3,26.4,{mo:{sq:true,w:1.2,d:0.8},rect:[1.2,0.8]});D('chair',1486+i*3,25.6,{r:0.2})}
 // Fiestas Patrias
 Z('fonda','Fiestas Patrias','Die Nationalfeiertage','valpo');
 O('clflag',1524,-2,'las fiestas patrias',{r:0.15,h:3.6});[[1532,-2],[1540,-2],[1548,-2],[1556,-30],[1520,-30]].forEach(([x,z])=>D('clflag',x,z,{r:0.15}));
 O('caseta',1551,-12,'la fonda',{ry:-PI/2,mo:{c:0xd8282f},rect:[5,6],h:3.6,front:true});D('caseta',1551,-22,{ry:-PI/2,mo:{c:0x2f4fb8},rect:[5,6]});D('caseta',1551,-2,{ry:-PI/2,mo:{c:0xfdfdf8},rect:[5,6]});
 D('lanterns',1538,-12,{ry:PI/2,mo:{l:22}});
 O('tablao',1532,-30,'la cueca,bailar',{act:'bailar',solid:false,r:2.5,h:1.4,pad:[8,5,0.4]});
 O('basket',1539.4,-24.6,'el pañuelo',{y:0,mo:{},r:0.3,h:0.9});
 O('standing',1544,-6,'el huaso',{ry:PI/2,mo:{look:{ears:'none',skin:0xd9a066,hair:0x2a2230,shirt:0xd8282f,pants:0x2e3440,hat:'flat',hatc:0xe8c88a,scarf:0xffffff}},r:0.4,h:2});
 O('hatstand',1546,-3.6,'la chupalla',{r:0.3,h:2.2});
 O('talksign',1520,-12,'fome',{rect:[2,0.3],h:2.6,ry:PI/2});
 [[1490,-50,0xe8394a],[1510,-56,0x2f6fd6],[1526,-48,0xffd54f],[1470,-58,0x3fae5b]].forEach(([x,z,c],i)=>{if(i===0)O('kite',x,z,'el volantín',{y:6,mo:{c},r:0.2,solid:false,h:12});else D('kite',x,z,{y:6+i*2,mo:{c}})});
 // ===== Haus der Tante (innen) =====
 Z('once','La once','Die „Once“','casamer');
 D('room',1080,300,{mo:{w:14,d:10,wall:0xe6f2ff,floor:0xc89a6a}});
 O('none',1080,304.5,'la puerta',{door:{to:[1452,-14.2,0]},r:0.6,solid:false,h:2.4});
 O('sofa',1075,297.4,'el living',{act:'sentarse',mo:{c:0x8a5ad6},rect:[2.2,0.9],h:1.3,face:[1075,300]});D('rug',1075,299.2,{});
 O('crib',1074.6,301.8,'la guagua',{ry:PI/2,rect:[0.6,1],h:1.1});
 O('fridge',1086,296.4,'el refrigerador',{rect:[0.85,0.7],h:2.1});
 D('table',1081,300.6,{mo:{sq:true,w:1.6,d:1},rect:[1.6,1]});[[1080.3,299.7],[1081.7,299.7]].forEach(([x,z])=>D('chair',x,z,{r:0.2}));
 O('kettle',1080.4,300.5,'el hervidor',{y:0.8,r:0.15,solid:false,h:1.2});
 O('bowl',1081.4,300.4,'la frutilla',{y:0.8,mo:{c:0xe8394a,n:6,r:0.05},r:0.15,solid:false,h:1.2});
 O('breadbasket',1080.9,301,'la marraqueta',{y:0.8,r:0.15,solid:false,h:1.2});
 O('bowl',1081.6,300.95,'la palta',{y:0.8,mo:{c:0x7ab84a,n:3,r:0.08,sc:[1,0.8,1.3]},r:0.15,solid:false,h:1.2});
 O('bowl',1080.2,301.1,'el durazno',{y:0.8,mo:{c:0xffa050,n:3,r:0.08},r:0.15,solid:false,h:1.2});
 O('none',1081,300.6,'la once',{r:0.8,solid:false,h:1.4});
 O('letter',1084,297.6,'la postal',{y:0.78,r:0.12,solid:false,h:1.2});D('table',1084,297.6,{mo:{w:0.7,d:0.5},r:0.3});
 D('window',1079,295.6,{y:1.8});D('lamp',1086.4,302.8,{});D('plant',1073.6,296,{});
 // ===== Atacama =====
 Z('atacama','El desierto de Atacama','Die Atacama-Wüste','atacama');
 ground(1800,-7,130,110,0xd9a074);rect(1800,32,124,5,0xc89a6a,0.03);
 O('post',1846,29,'',{mo:P('SAN PEDRO DE ATACAMA','#8a5a3a'),r:0.2,h:2.6});
 O('post',1855,30,'el avión',{travel:'plane',mo:P('AEROPUERTO ✈','#2f6fd6'),r:0.25,h:2.6});
 D('snowpeak',1800,-110,{mo:{r:26,h:34},raw:true});
 [[1752,-100,18,26,0x9a6a5a],[1850,-104,22,30,0x8a5a4a],[1772,-130,30,42,0x7a5a4e],[1830,-140,26,36,0x8a6a5a]].forEach(([x,z,r,h,c])=>D('snowpeak',x,z,{mo:{r,h,c},raw:true}));
 O('none',1800,-54,'la cordillera',{r:1,solid:false,h:2});
 O('sunscreen',1832,27.4,'el bloqueador',{y:0.02,r:0.12,solid:false,h:0.8});D('backpack',1832.6,27.8,{});
 O('saltflat',1770,-14,'el salar',{mo:{r:16},solid:false,r:0,h:0.6});
 O('vicuna',1786,6,'la vicuña',{ry:0.8,r:0.5,h:2.1});D('vicuna',1790,9,{ry:2.2,s:0.8});
 O('vicuna',1812,14,'la llama',{ry:-1.2,mo:{c:0xf2ead8,b:0xffffff,wool:true,ribbon:true},r:0.5,h:2.2});
 O('geyser',1760,-34,'el géiser',{r:1.4,h:4.2});D('geyser',1752,-26,{s:0.7,r:1});
 O('rock',1806,-12,'el temblor',{mo:{r:1.2,c:0xa8704a},r:1,h:1.6});
 for(let i=0;i<6;i++){D('cliff',1846+(i%2)*3,-40+i*6,{ry:-PI/2+(i%2)*0.2,rect:[6,2.5]})}O('none',1838,-22,'la quebrada',{r:1.5,solid:false,h:1.6});
 [[1764,20],[1822,-2],[1778,30],[1840,8],[1760,0]].forEach(([x,z],i)=>D(i%2?'rock':'cactus',x,z,{r:0.5,mo:{r:0.9}}));
 // Sternwarte
 Z('cielo','Las estrellas del sur','Die Sterne des Südens','atacama');
 O('antenna',1800,-36,'la antena',{r:1,h:4.8});[[1810,-40],[1790,-42],[1820,-30],[1780,-32],[1830,-44]].forEach(([x,z])=>D('antenna',x,z,{r:1,ry:0.3}));
 D('observatory',1770,-46,{r:3.2});
 O('viewpoint',1790,-16,'la Vía Láctea,el hemisferio,austral,despejado',{rect:[4,2.5],h:1.6,pad:[4,2.5,0.3]});
 O('telescope',1796,-22,'la Cruz del Sur,la constelación',{r:0.4,h:1.8});
 O('letter',1786.4,-19.6,'la postal',{y:0.32,r:0.12,solid:false,h:1});
}
}

// ===== Staffel 2: „La ciudad del río“ – Alltagswortschatz B1/B2 =====
// Neue Schrittart: {talk:'npc',lines:[…],ask:{q:[es,de],opts:[[es,de],…],re:[es,de]}} – nach dem Gespräch wählst du eine Antwort.
const STORY2=[
 {id:'s2llegada',season:2,num:'',t:'La gran ciudad',de:'Die große Stadt',time:10,start:[1200,35.5,PI],zones:['ciudad'],
  insp:'Staffel 2 – Vorbild: eine spanische Großstadt am Fluss, etwa Valencia mit seinem Flusspark im alten Turia-Bett, dazu Madrider Altbauten und Alleen.',
  intro:[['Han pasado tres meses. Olga te ha conseguido una entrevista de trabajo en la ciudad, en la librería de su hermana Marta.','Drei Monate sind vergangen. Olga hat dir ein Vorstellungsgespräch in der Stadt besorgt, in der Buchhandlung ihrer Schwester Marta.'],['Bajas del tren con tu maleta. Todo es grande, rápido y ruidoso.','Du steigst mit deinem Koffer aus dem Zug. Alles ist groß, schnell und laut.']],
  words:['el barrio','la avenida','el edificio','la acera','el tráfico','el atasco','el cruce','el peatón','el plano','acostumbrarse','el ruido'],
  steps:[{f:'el plano',es:'Mira el plano de la ciudad.',de:'Schau dir den Stadtplan an.',say:'Barrio del Río… mi calle está cerca de la avenida.'},
   {talk:'leo',es:'Alguien te saluda: habla con él.',de:'Jemand winkt dir: Sprich mit ihm.',lines:[
    ['¡Hola! Soy Leo, el primo de Lola. Me ha dicho que necesitas un piso… ¡y yo busco compañero!','Hallo! Ich bin Leo, Lolas Cousin. Sie sagt, du brauchst eine Wohnung … und ich suche einen Mitbewohner!'],
    ['Bienvenido a nuestro [barrio]. Esta es la [avenida] principal: mucho [tráfico=el tráfico] y mucho [ruido=el ruido].','Willkommen in unserem Viertel. Das ist die Hauptallee: viel Verkehr und viel Lärm.'],
    ['A las ocho siempre hay un [atasco] enorme. Tranquilo: te vas a [acostumbrar=acostumbrarse].','Um acht gibt es immer einen riesigen Stau. Keine Sorge: Du gewöhnst dich daran.']]},
   {f:'el atasco',es:'Mira el atasco de la avenida.',de:'Schau dir den Stau auf der Allee an.',say:'¡Pi, pi! Nadie se mueve.'},
   {f:'el cruce',es:'Espera en el cruce a que el semáforo se ponga verde.',de:'Warte an der Kreuzung, bis die Ampel grün wird.'},
   {f:'el peatón',es:'Cruza por el paso de peatones.',de:'Geh über den Zebrastreifen.',say:'Primero miro a la izquierda… y luego a la derecha.'},
   {f:'la acera',es:'Sigue por la acera.',de:'Geh auf dem Bürgersteig weiter.'},
   {f:'el edificio',es:'Busca tu edificio nuevo.',de:'Such dein neues Gebäude.',say:'Número 12. ¡Aquí es!'}],
  diary:['Hoy he llegado a la gran ciudad. Leo, el primo de Lola, me esperaba en la estación. Nuestro barrio está junto a una avenida con mucho tráfico y mucho ruido: a las ocho siempre hay atasco. Crucé por el paso de peatones, seguí la acera y encontré mi edificio. Me voy a acostumbrar.','Heute bin ich in der großen Stadt angekommen. Leo, Lolas Cousin, hat am Bahnhof auf mich gewartet. Unser Viertel liegt an einer Allee mit viel Verkehr und Lärm: Um acht ist immer Stau. Ich bin über den Zebrastreifen gegangen, dem Bürgersteig gefolgt und habe mein Gebäude gefunden. Ich werde mich daran gewöhnen.']},
 {id:'s2piso',season:2,num:'',t:'El piso',de:'Die Wohnung',time:11,zones:['piso'],
  insp:'Vorbild: typische spanische Altbauwohnungen – hohe Decken, Balkon, ein alter Aufzug und eine Vermieterin, die alles weiß.',
  intro:[['La casera, doña Pilar, te espera en el tercer piso.','Die Vermieterin, Doña Pilar, wartet im dritten Stock auf dich.'],['Hoy vas a firmar tu primer contrato de alquiler.','Heute unterschreibst du deinen ersten Mietvertrag.']],
  words:['el piso','la casera','el alquiler','la fianza','el contrato','firmar','amueblado','luminoso','el ascensor','la calefacción','el compañero de piso'],
  steps:[{go:'piso',at:'#door-piso',es:'Entra en tu edificio.',de:'Geh in dein Gebäude.'},
   {f:'el ascensor',es:'Sube en el ascensor.',de:'Fahr mit dem Aufzug hinauf.',say:'¡Qué ascensor tan viejo! Hace ruido.'},
   {talk:'pilar',es:'Habla con doña Pilar, la casera.',de:'Sprich mit Doña Pilar, der Vermieterin.',lines:[
    ['¡Bienvenido! Soy Pilar, la [casera]. Este es el [piso]: dos habitaciones, salón y cocina.','Willkommen! Ich bin Pilar, die Vermieterin. Das ist die Wohnung: zwei Zimmer, Wohnzimmer und Küche.'],
    ['Está [amueblado], ¿ves? Y es muy [luminoso]: entra el sol toda la mañana.','Sie ist möbliert, siehst du? Und sehr hell: Den ganzen Vormittag scheint die Sonne herein.'],
    ['El [alquiler] son 400 euros al mes para ti. Y la [fianza] es de un mes.','Die Miete beträgt für dich 400 Euro im Monat. Und die Kaution ist eine Monatsmiete.']],
    ask:{q:['¿Qué te parece el piso?','Wie findest du die Wohnung?'],opts:[['Me encanta: es [luminoso] y está [amueblado].','Ich liebe sie: Sie ist hell und möbliert.'],['Es bonito, pero el [alquiler] es un poco caro.','Sie ist schön, aber die Miete ist etwas teuer.'],['¿Funciona bien la [calefacción=la calefacción]? En invierno hace frío.','Funktioniert die Heizung gut? Im Winter ist es kalt.']],re:['Te va a gustar vivir aquí, ya verás. Y la calefacción funciona… casi siempre.','Du wirst hier gern wohnen, wirst sehen. Und die Heizung funktioniert … fast immer.']}},
   {f:'la calefacción',es:'Mira la calefacción.',de:'Schau dir die Heizung an.',say:'Un radiador antiguo. Está caliente.'},
   {f:'el compañero de piso',es:'Mira la puerta de la habitación de Leo.',de:'Schau dir die Zimmertür von Leo an.',say:'«LEO». Mi compañero de piso.'},
   {f:'el contrato',es:'Lee el contrato.',de:'Lies den Vertrag.',say:'Un año de contrato. Todo parece correcto.'},
   {f:'firmar',es:'Firma el contrato.',de:'Unterschreib den Vertrag.',say:'Ya está. ¡Tengo piso!'}],
  diary:['Doña Pilar, la casera, me enseñó el piso: está amueblado y es muy luminoso. El ascensor es viejo y la calefacción también, pero me gusta. Leí el contrato, firmé y pagué la fianza. Leo será mi compañero de piso.','Doña Pilar, die Vermieterin, hat mir die Wohnung gezeigt: Sie ist möbliert und sehr hell. Der Aufzug ist alt und die Heizung auch, aber sie gefällt mir. Ich habe den Vertrag gelesen, unterschrieben und die Kaution bezahlt. Leo wird mein Mitbewohner.']},
 {id:'s2mudanza',season:2,num:'',t:'La mudanza',de:'Der Umzug',time:16,zones:['mudanza'],start:[361.6,302.4,PI],
  insp:'Ein Umzug in Spanien: Kartons, Möbel zum Selbstaufbauen – und ein Mitbewohner mit Schraubenzieher.',
  intro:[['Por la tarde llegan tus cosas. Hay cajas por todas partes.','Am Nachmittag kommen deine Sachen. Überall stehen Kartons.'],['Leo te ayuda con la mudanza.','Leo hilft dir beim Umzug.']],
  words:['la mudanza','la caja de cartón','pesado','el mueble','montar','las instrucciones','el destornillador','colgar','el enchufe','la bombilla','instalarse'],
  steps:[{talk:'leo2',es:'Habla con Leo.',de:'Sprich mit Leo.',lines:[
    ['¡Qué [mudanza=la mudanza]! ¿Cuántas [cajas de cartón=la caja de cartón] tienes?','Was für ein Umzug! Wie viele Kartons hast du?'],
    ['Primero hay que [montar] el [mueble] para los libros. Aquí están las [instrucciones].','Zuerst müssen wir das Regal für die Bücher aufbauen. Hier ist die Anleitung.'],
    ['Necesitamos un [destornillador]. Creo que está en una caja.','Wir brauchen einen Schraubenzieher. Ich glaube, er ist in einem Karton.']]},
   {f:'pesado',es:'Abre la caja más pesada.',de:'Öffne den schwersten Karton.',say:'¡Cuánto pesa! Son… todos mis libros.'},
   {f:'el destornillador',es:'Busca el destornillador.',de:'Such den Schraubenzieher.'},
   {f:'las instrucciones',es:'Lee las instrucciones.',de:'Lies die Anleitung.',say:'Paso uno, paso dos… ¿por qué sobra un tornillo?'},
   {f:'montar',es:'Monta el mueble.',de:'Bau das Möbelstück auf.',say:'¡Listo! Un poco torcido, pero listo.'},
   {f:'colgar',es:'Cuelga el cuadro en la pared.',de:'Häng das Bild an die Wand.',say:'El dibujo del sombrero… ahora vive aquí.'},
   {f:'la bombilla',es:'Cambia la bombilla de la lámpara.',de:'Wechsle die Glühbirne der Lampe.'},
   {f:'el enchufe',es:'Busca un enchufe para el móvil.',de:'Such eine Steckdose für das Handy.'},
   {talk:'leo2',es:'Habla otra vez con Leo.',de:'Sprich noch einmal mit Leo.',lines:[
    ['Bueno, ya te has [instalado=instalarse]. ¡Bienvenido a casa!','So, jetzt bist du eingezogen. Willkommen zu Hause!'],
    ['Mañana vamos al supermercado: la nevera está vacía.','Morgen gehen wir in den Supermarkt: Der Kühlschrank ist leer.']]}],
  diary:['Hoy fue el día de la mudanza. Tenía muchas cajas de cartón, algunas muy pesadas. Con Leo monté un mueble siguiendo las instrucciones (sobró un tornillo). Colgué el cuadro del sombrero, cambié una bombilla y busqué un enchufe. Ya me he instalado.','Heute war Umzugstag. Ich hatte viele Kartons, einige sehr schwer. Mit Leo habe ich nach Anleitung ein Möbelstück aufgebaut (eine Schraube blieb übrig). Ich habe das Hut-Bild aufgehängt, eine Glühbirne gewechselt und eine Steckdose gesucht. Jetzt bin ich eingezogen.']},
 {id:'s2super',season:2,num:'',t:'El supermercado',de:'Der Supermarkt',time:10,zones:['super'],
  insp:'Vorbild: spanische Nachbarschafts-Supermärkte – Angebote, Eigenmarken, Tiefkühltruhen und die Schlange an der Kasse.',
  intro:[['La nevera está vacía. El supermercado está en la misma calle.','Der Kühlschrank ist leer. Der Supermarkt ist in derselben Straße.']],
  words:['el supermercado','el carro','la sección','la oferta','la marca','el producto','la fecha de caducidad','congelado','la cola','la cajera','el tique','la bolsa'],
  steps:[{go:'super',at:'#door-super',es:'Entra en el supermercado.',de:'Geh in den Supermarkt.'},
   {f:'el carro',es:'Coge un carro.',de:'Nimm einen Einkaufswagen.'},
   {f:'la sección',es:'Busca la sección de fruta.',de:'Such die Obstabteilung.'},
   {f:'la oferta',es:'¿Hay ofertas hoy?',de:'Gibt es heute Angebote?',say:'¡Dos por uno en aceite!'},
   {f:'la marca',es:'Compara dos marcas de café.',de:'Vergleich zwei Kaffeemarken.',say:'La marca del supermercado es más barata… y huele igual.'},
   {f:'la fecha de caducidad',es:'Mira la fecha de caducidad de la leche.',de:'Schau aufs Haltbarkeitsdatum der Milch.',say:'Caduca mañana. Mejor cojo otra.'},
   {f:'congelado',es:'Coge una pizza congelada.',de:'Nimm eine Tiefkühlpizza.'},
   {f:'la cola',es:'Ponte en la cola de la caja.',de:'Stell dich an der Kasse an.',say:'Hay mucha cola… paciencia.'},
   {talk:'sam',es:'Paga con la cajera.',de:'Bezahl bei der Kassiererin.',lines:[
    ['¡Hola! ¿Necesitas [bolsa=la bolsa]? Son diez céntimos.','Hallo! Brauchst du eine Tüte? Die kostet zehn Cent.'],
    ['Son veintitrés euros. Aquí tienes el [tique].','Das macht dreiundzwanzig Euro. Hier ist dein Kassenbon.'],
    ['Soy Sam, la [cajera] de las mañanas. ¡Hasta la próxima!','Ich bin Sam, die Kassiererin vom Vormittag. Bis zum nächsten Mal!']]}],
  diary:['En el supermercado cogí un carro y recorrí las secciones. Había ofertas y comparé marcas: el producto del supermercado era más barato. Miré la fecha de caducidad de la leche, cogí algo congelado e hice cola. La cajera me dio el tique y una bolsa.','Im Supermarkt habe ich einen Wagen genommen und bin durch die Abteilungen gegangen. Es gab Angebote, und ich habe Marken verglichen: Das Produkt des Supermarkts war billiger. Ich habe aufs Haltbarkeitsdatum der Milch geschaut, etwas Tiefgekühltes genommen und mich angestellt. Die Kassiererin gab mir den Bon und eine Tüte.']},
 {id:'s2ayto',season:2,num:'',t:'El ayuntamiento',de:'Das Rathaus',time:9,zones:['ayto'],
  insp:'Vorbild: das „Empadronamiento“ – wer in Spanien umzieht, meldet sich im Rathaus seiner Gemeinde an, meist mit Termin.',
  intro:[['Para trabajar y abrir una cuenta necesitas empadronarte.','Um zu arbeiten und ein Konto zu eröffnen, musst du dich anmelden.'],['Prepárate: hoy toca burocracia.','Mach dich bereit: Heute ist Bürokratie dran.']],
  words:['empadronarse','la cita previa','el trámite','el funcionario','el formulario','rellenar','el documento','el pasaporte','la firma','el certificado','el plazo','la burocracia'],
  steps:[{go:'ayto',at:'#door-ayto',es:'Entra en el ayuntamiento.',de:'Geh ins Rathaus.'},
   {f:'la cita previa',es:'Coge número con tu cita previa.',de:'Zieh eine Nummer mit deinem Termin.',say:'Número 47. Van por el 31…'},
   {f:'el trámite',es:'Busca el cartel de trámites.',de:'Such das Schild für Behördengänge.'},
   {f:'el formulario',es:'Coge un formulario.',de:'Nimm ein Formular.'},
   {f:'rellenar',es:'Rellena el formulario.',de:'Füll das Formular aus.',say:'Nombre, dirección, fecha de nacimiento…'},
   {talk:'ruiz',es:'Habla con el funcionario.',de:'Sprich mit dem Beamten.',lines:[
    ['Número 47, ¡por fin! Soy el señor Ruiz, [funcionario=el funcionario]. ¿Qué [trámite=el trámite] necesita?','Nummer 47, endlich! Ich bin Herr Ruiz, Beamter. Welchen Behördengang brauchen Sie?'],
    ['Para [empadronarse] necesito un [documento] de identidad: su [pasaporte], por ejemplo. Y el contrato del piso.','Für die Anmeldung brauche ich einen Ausweis: zum Beispiel Ihren Reisepass. Und den Mietvertrag.'],
    ['Falta su [firma] aquí abajo. Y recuerde: el [plazo] para estos papeles es de tres meses.','Hier unten fehlt Ihre Unterschrift. Und denken Sie dran: Die Frist für diese Papiere beträgt drei Monate.']],
    ask:{q:['¿Qué le dices al funcionario?','Was sagst du dem Beamten?'],opts:[['Perdone, ¿me puede explicar otra vez el [plazo]?','Entschuldigung, können Sie mir die Frist noch einmal erklären?'],['Aquí tiene mi [pasaporte] y el contrato.','Hier sind mein Pass und der Vertrag.'],['¡Cuánta [burocracia]! Pero gracias por su paciencia.','Wie viel Bürokratie! Aber danke für Ihre Geduld.']],re:['Tranquilo, es normal. Firme aquí… y ya está todo.','Keine Sorge, das ist normal. Unterschreiben Sie hier … und alles ist erledigt.']}},
   {f:'el pasaporte',es:'Enséñale tu pasaporte.',de:'Zeig ihm deinen Pass.'},
   {f:'la firma',es:'Pon tu firma.',de:'Unterschreib.'},
   {f:'el certificado',es:'Recoge el certificado.',de:'Hol die Bescheinigung ab.',say:'«Certificado de empadronamiento». ¡Ya soy vecino oficial!'}],
  diary:['Hoy fui al ayuntamiento para empadronarme. Tenía cita previa, pero esperé mucho. Rellené un formulario y el señor Ruiz, el funcionario, me pidió un documento: mi pasaporte. Puse mi firma y me dio el certificado. El plazo es de tres meses. ¡Cuánta burocracia!','Heute war ich im Rathaus, um mich anzumelden. Ich hatte einen Termin, habe aber lange gewartet. Ich habe ein Formular ausgefüllt, und Herr Ruiz, der Beamte, wollte ein Dokument sehen: meinen Pass. Ich habe unterschrieben, und er gab mir die Bescheinigung. Die Frist beträgt drei Monate. Wie viel Bürokratie!']},
 {id:'s2banco',season:2,num:'',t:'El banco',de:'Die Bank',time:12,zones:['banco'],
  insp:'Ein Konto eröffnen: Karte, PIN, Gebühren – die Wörter, die man für jedes Bankgespräch braucht.',
  intro:[['Con el certificado ya puedes abrir una cuenta.','Mit der Bescheinigung kannst du jetzt ein Konto eröffnen.']],
  words:['la cuenta bancaria','la empleada','la tarjeta','la contraseña','la comisión','el sueldo','ingresar','la transferencia','el cajero automático','sacar dinero','ahorrar','gastar','el préstamo'],
  steps:[{go:'banco',at:'#door-banco',es:'Entra en el banco.',de:'Geh in die Bank.'},
   {talk:'ana',es:'Habla con la empleada.',de:'Sprich mit der Angestellten.',lines:[
    ['Buenos días, soy Ana. ¿Quiere abrir una [cuenta bancaria]?','Guten Tag, ich bin Ana. Möchten Sie ein Bankkonto eröffnen?'],
    ['Con esta cuenta no paga [comisiones=la comisión] si [ingresa=ingresar] su [sueldo=el sueldo] aquí.','Mit diesem Konto zahlen Sie keine Gebühren, wenn Sie Ihr Gehalt hier eingehen lassen.'],
    ['Su [tarjeta] llega en una semana. Y elija una [contraseña] segura.','Ihre Karte kommt in einer Woche. Und wählen Sie ein sicheres Passwort.']],
    ask:{q:['¿Qué más quieres saber?','Was möchtest du noch wissen?'],opts:[['¿Puedo hacer una [transferencia] desde el móvil?','Kann ich eine Überweisung vom Handy aus machen?'],['¿Hay un [cajero automático] cerca?','Gibt es einen Geldautomaten in der Nähe?'],['¿Y si un día necesito un [préstamo=el préstamo]?','Und wenn ich eines Tages einen Kredit brauche?']],re:['Sí a todo: hay una aplicación, el cajero está ahí mismo… y del préstamo hablamos otro día.','Ja zu allem: Es gibt eine App, der Automat ist gleich da drüben … und über den Kredit reden wir ein andermal.']}},
   {f:'la contraseña',es:'Escribe tu contraseña.',de:'Gib dein Passwort ein.',say:'Cuatro números. No se la digo a nadie.'},
   {f:'la tarjeta',es:'Coge la tarjeta provisional.',de:'Nimm die vorläufige Karte.'},
   {f:'el cajero automático',es:'Saca dinero en el cajero automático.',de:'Heb Geld am Automaten ab.',say:'Cincuenta euros… sin comisión.'},
   {f:'ahorrar',es:'Mira la hucha del mostrador.',de:'Schau dir das Sparschwein auf dem Tresen an.',say:'«Ahorra hoy, sueña mañana».'},
   {f:'gastar',es:'Mira el folleto de gastos.',de:'Schau dir den Ausgaben-Flyer an.',say:'Si gasto menos de lo que gano, puedo ahorrar.'}],
  diary:['En el banco, Ana, la empleada, me abrió una cuenta bancaria. No pago comisión si ingreso mi sueldo allí. Elegí una contraseña, me dieron una tarjeta y saqué dinero del cajero automático. Puedo hacer transferencias desde el móvil. Quiero gastar menos y ahorrar un poco cada mes.','In der Bank hat mir Ana, die Angestellte, ein Konto eröffnet. Ich zahle keine Gebühr, wenn mein Gehalt dort eingeht. Ich habe ein Passwort gewählt, eine Karte bekommen und Geld am Automaten abgehoben. Überweisungen kann ich vom Handy aus machen. Ich will weniger ausgeben und jeden Monat etwas sparen.']},
 {id:'s2entrevista',season:2,num:'',t:'La entrevista',de:'Das Vorstellungsgespräch',time:10,zones:['libreria'],
  insp:'Vorbild: die kleinen unabhängigen Buchhandlungen spanischer Altstädte, mit Schaufenster, Lesetisch und Empfehlungszetteln.',
  intro:[['Hoy es el gran día: tu entrevista en la librería El Asteroide.','Heute ist der große Tag: dein Vorstellungsgespräch in der Buchhandlung El Asteroide.'],['Respira. Todo va a salir bien.','Atme durch. Alles wird gut.']],
  words:['la librería','el escaparate','el puesto de trabajo','a tiempo parcial','el currículum','la librera','la jefa','la entrevista','la experiencia','la jornada','contratar','ponerse nervioso'],
  steps:[{f:'el escaparate',es:'Mira el escaparate de la librería.',de:'Schau dir das Schaufenster der Buchhandlung an.',say:'¡«El principito» en el centro del escaparate!'},
   {go:'libreria',at:'#door-libreria',es:'Entra en la librería.',de:'Geh in die Buchhandlung.'},
   {f:'el puesto de trabajo',es:'Lee el anuncio de la puerta.',de:'Lies den Aushang an der Tür.',say:'«Se busca librero/a. Puesto de trabajo a tiempo parcial».'},
   {f:'el currículum',es:'Deja tu currículum en el mostrador.',de:'Leg deinen Lebenslauf auf den Tresen.'},
   {talk:'marta',es:'Habla con Marta, la librera.',de:'Sprich mit Marta, der Buchhändlerin.',lines:[
    ['¡Hola! Soy Marta, la [librera]… y la [jefa=la jefa] de esta pequeña [librería].','Hallo! Ich bin Marta, die Buchhändlerin … und die Chefin dieser kleinen Buchhandlung.'],
    ['Vamos a empezar la [entrevista]. No te [pongas nervioso=ponerse nervioso], ¿eh?','Fangen wir mit dem Gespräch an. Werd nicht nervös, ja?'],
    ['¿Tienes [experiencia=la experiencia] con libros o con clientes?','Hast du Erfahrung mit Büchern oder mit Kunden?']],
    ask:{q:['¿Qué respondes?','Was antwortest du?'],opts:[['Tengo poca [experiencia], pero aprendo rápido y me encantan los libros.','Ich habe wenig Erfahrung, aber ich lerne schnell und liebe Bücher.'],['Trabajé en una cafetería: sé tratar con clientes.','Ich habe in einem Café gearbeitet: Ich kann mit Kunden umgehen.'],['Sinceramente, me [pongo nervioso=ponerse nervioso]… pero este [puesto de trabajo=el puesto de trabajo] es mi sueño.','Ehrlich gesagt bin ich nervös … aber diese Stelle ist mein Traum.']],re:['Me gusta tu respuesta. Tu abuela Carmen era clienta mía, ¿sabes?','Deine Antwort gefällt mir. Deine Oma Carmen war meine Kundin, weißt du?']}},
   {talk:'marta',es:'Escucha la decisión de Marta.',de:'Hör dir Martas Entscheidung an.',lines:[
    ['La [jornada] es de cuatro horas, por las mañanas. [A tiempo parcial].','Der Arbeitstag hat vier Stunden, vormittags. In Teilzeit.'],
    ['Así que… ¡te [contrato=contratar]! Empiezas el lunes.','Also … ich stelle dich ein! Du fängst am Montag an.']]}],
  diary:['Hoy tuve la entrevista en la librería El Asteroide. En el escaparate estaba «El principito». Dejé mi currículum y Marta, la librera y jefa, me preguntó por mi experiencia. Me puse nervioso, pero salió bien: es un puesto de trabajo a tiempo parcial, una jornada de cuatro horas. ¡Me ha contratado!','Heute hatte ich das Vorstellungsgespräch in der Buchhandlung El Asteroide. Im Schaufenster lag „Der kleine Prinz“. Ich habe meinen Lebenslauf abgegeben, und Marta, die Buchhändlerin und Chefin, hat nach meiner Erfahrung gefragt. Ich war nervös, aber es lief gut: Es ist eine Teilzeitstelle, ein Arbeitstag von vier Stunden. Sie hat mich eingestellt!']},
 {id:'s2trabajo',season:2,num:'',t:'El primer día',de:'Der erste Arbeitstag',time:10,zones:['trabajo'],start:[600,303.4,PI],
  insp:'Der erste Tag im Job: Aufgaben, Kollegen, Kunden – und der erste Fehler.',
  intro:[['Lunes, diez de la mañana. Tu primer día de trabajo.','Montag, zehn Uhr morgens. Dein erster Arbeitstag.']],
  words:['el compañero de trabajo','la tarea','encargarse de','el pedido','la novedad','el cliente','atender','recomendar','equivocarse','darse cuenta de','el descanso'],
  steps:[{talk:'dani',es:'Conoce a tu compañero de trabajo.',de:'Lern deinen Kollegen kennen.',lines:[
    ['¡Hola! Soy Dani, tu [compañero de trabajo]. Yo me [encargo=encargarse de] de la caja.','Hallo! Ich bin Dani, dein Kollege. Ich bin für die Kasse zuständig.'],
    ['Tu primera [tarea]: abrir el [pedido] de hoy y poner las [novedades=la novedad] en la mesa.','Deine erste Aufgabe: die heutige Lieferung auspacken und die Neuerscheinungen auf den Tisch legen.']]},
   {f:'el pedido',es:'Abre las cajas del pedido.',de:'Pack die Kartons der Lieferung aus.'},
   {f:'la novedad',es:'Pon las novedades en la mesa.',de:'Leg die Neuerscheinungen auf den Tisch.'},
   {f:'equivocarse',es:'¿Ese libro está en su sitio?',de:'Steht das Buch da richtig?',say:'¡Ay! Me he equivocado: es poesía, no cocina.'},
   {talk:'cliente',es:'Atiende al cliente.',de:'Bediene den Kunden.',lines:[
    ['Perdone, ¿me puede [atender]? Busco un regalo para mi nieta.','Entschuldigung, können Sie mich bedienen? Ich suche ein Geschenk für meine Enkelin.'],
    ['¿Qué libro me [recomienda=recomendar]? Tiene ocho años y le gustan las estrellas.','Welches Buch empfehlen Sie mir? Sie ist acht und mag Sterne.']],
    ask:{q:['¿Qué le recomiendas?','Was empfiehlst du ihm?'],opts:[['Le [recomiendo=recomendar] «El principito». ¡Es perfecto!','Ich empfehle Ihnen „Der kleine Prinz“. Er ist perfekt!'],['Mire las [novedades=la novedad]: hay un libro de planetas precioso.','Schauen Sie sich die Neuerscheinungen an: Es gibt ein wunderschönes Planetenbuch.'],['Un momento, por favor: pregunto a mi [compañero de trabajo].','Einen Moment bitte, ich frage meinen Kollegen.']],re:['¡Muy bien! Me lo llevo. Es usted muy amable.','Sehr gut! Ich nehme es. Sie sind sehr freundlich.']}},
   {f:'el descanso',es:'Tómate un descanso.',de:'Mach eine Pause.',say:'Un café de cinco minutos.'},
   {talk:'dani',es:'Habla otra vez con Dani.',de:'Sprich noch einmal mit Dani.',lines:[
    ['¿Te has [dado cuenta de=darse cuenta de] una cosa? Hoy vino poca gente…','Ist dir etwas aufgefallen? Heute kamen wenige Leute …'],
    ['Bueno, mañana te explico más. Vete en metro: es más rápido que el bus.','Na ja, morgen erkläre ich dir mehr. Fahr mit der U-Bahn: Das geht schneller als mit dem Bus.']]}],
  diary:['Primer día de trabajo. Dani, mi compañero de trabajo, se encarga de la caja. Mi tarea era abrir el pedido y poner las novedades en la mesa. Me equivoqué de estantería, pero atendí a mi primer cliente y le recomendé un libro. En el descanso me di cuenta de que vino poca gente.','Erster Arbeitstag. Dani, mein Kollege, kümmert sich um die Kasse. Meine Aufgabe war, die Lieferung auszupacken und die Neuerscheinungen auf den Tisch zu legen. Ich habe mich im Regal geirrt, aber ich habe meinen ersten Kunden bedient und ihm ein Buch empfohlen. In der Pause ist mir aufgefallen, dass wenige Leute kamen.']},
 {id:'s2metro',season:2,num:'',t:'El metro',de:'Die U-Bahn',time:8.5,zones:['metro'],
  insp:'Vorbild: die Metro von Madrid und Valencia – Automaten, Drehkreuze, Rolltreppen, Linienpläne und volle Züge zur Stoßzeit.',
  intro:[['Son las ocho y media: hora punta.','Es ist halb neun: Stoßzeit.'],['Hoy vas al trabajo en metro por primera vez.','Heute fährst du zum ersten Mal mit der U-Bahn zur Arbeit.']],
  words:['el metro','la máquina','el abono','recargar','el torno','la escalera mecánica','la línea','la dirección','el transbordo','la hora punta','empujar'],
  steps:[{go:'metro',at:'#door-metro',es:'Baja a la estación de metro.',de:'Geh hinunter zur U-Bahn-Station.'},
   {f:'la máquina',es:'Ve a la máquina de billetes.',de:'Geh zum Fahrkartenautomaten.'},
   {f:'el abono',es:'Compra un abono mensual.',de:'Kauf eine Monatskarte.',say:'Un mes entero por veinte euros.'},
   {f:'el torno',es:'Pasa el torno con la tarjeta.',de:'Geh mit der Karte durchs Drehkreuz.',say:'¡Pip! Ya estoy dentro.'},
   {f:'la línea',es:'Mira el plano de las líneas.',de:'Schau dir den Linienplan an.'},
   {talk:'rocio',es:'Pregunta a la empleada del metro.',de:'Frag die U-Bahn-Angestellte.',lines:[
    ['Para el centro, coge la [línea] 1, [dirección=la dirección] Río.','Ins Zentrum nimmst du die Linie 1, Richtung Río.'],
    ['En la segunda parada haces [transbordo=el transbordo]… o bajas y sigues a pie por el parque.','An der zweiten Haltestelle steigst du um … oder du steigst aus und gehst zu Fuß durch den Park.'],
    ['Y cuando se termine tu tarjeta, la puedes [recargar] en la máquina.','Und wenn deine Karte leer ist, kannst du sie am Automaten aufladen.']]},
   {f:'la hora punta',es:'Espera en el andén.',de:'Warte auf dem Bahnsteig.',say:'¡Cuánta gente! Es la hora punta.'},
   {f:'empujar',es:'Sube al metro sin empujar.',de:'Steig in die U-Bahn, ohne zu drängeln.',say:'Perdón… perdón… ¡no empuje, señora!'},
   {go:'ciudad',at:'#metro-tren',es:'Baja en la parada del parque.',de:'Steig an der Haltestelle am Park aus.'}],
  diary:['Hoy fui en metro por primera vez. Compré un abono en la máquina (luego lo puedo recargar), pasé el torno y bajé por la escalera mecánica. Una empleada me explicó la línea y la dirección: en la segunda parada se puede hacer transbordo. Era hora punta: todo el mundo empujaba.','Heute bin ich zum ersten Mal U-Bahn gefahren. Ich habe am Automaten eine Monatskarte gekauft (später kann ich sie aufladen), bin durchs Drehkreuz gegangen und mit der Rolltreppe hinuntergefahren. Eine Angestellte hat mir die Linie und die Richtung erklärt: An der zweiten Haltestelle kann man umsteigen. Es war Stoßzeit: Alle haben gedrängelt.']},
 {id:'s2salud',season:2,num:'',t:'El centro de salud',de:'Beim Arzt',time:9,zones:['salud'],
  insp:'Vorbild: das spanische „Centro de Salud“ – die Hausarztpraxis im Viertel, mit Versichertenkarte, Wartezimmer und Rezept.',
  intro:[['Te despiertas fatal: te duele todo.','Du wachst furchtbar auf: Dir tut alles weh.'],['Hoy no vas a trabajar. Vas al médico.','Heute gehst du nicht arbeiten. Du gehst zum Arzt.']],
  words:['el centro de salud','la tarjeta sanitaria','la cita','la sala de espera','la médica','el síntoma','la fiebre','la tos','el dolor de cabeza','doler','el resfriado','recetar','¡Que te mejores!'],
  steps:[{go:'salud',at:'#door-salud',es:'Ve al centro de salud.',de:'Geh ins Gesundheitszentrum.'},
   {f:'la tarjeta sanitaria',es:'Enseña tu tarjeta sanitaria en recepción.',de:'Zeig am Empfang deine Versichertenkarte.'},
   {f:'la cita',es:'Mira la pantalla: ¿cuándo es tu cita?',de:'Schau auf den Bildschirm: Wann ist dein Termin?',say:'Consulta 3, a las nueve y cuarto.'},
   {f:'la sala de espera',es:'Siéntate en la sala de espera.',de:'Setz dich ins Wartezimmer.'},
   {talk:'molina',es:'Habla con la médica.',de:'Sprich mit der Ärztin.',lines:[
    ['Buenos días, soy la doctora Molina, tu [médica=la médica] de familia. ¿Qué [síntomas=el síntoma] tienes?','Guten Morgen, ich bin Doktor Molina, deine Hausärztin. Welche Symptome hast du?']],
    ask:{q:['¿Qué le cuentas a la médica?','Was erzählst du der Ärztin?'],opts:[['Tengo [tos=la tos] y un poco de [fiebre=la fiebre].','Ich habe Husten und etwas Fieber.'],['Me [duele=doler] mucho la cabeza: tengo un [dolor de cabeza=el dolor de cabeza] horrible.','Mir tut der Kopf sehr weh: Ich habe schreckliche Kopfschmerzen.'],['Creo que es un [resfriado]: estornudo todo el día.','Ich glaube, es ist eine Erkältung: Ich niese den ganzen Tag.']],re:['A ver… Tienes un resfriado fuerte. Nada grave.','Mal sehen … Du hast eine starke Erkältung. Nichts Schlimmes.']}},
   {f:'la fiebre',es:'Ponte el termómetro.',de:'Miss Fieber.',say:'Treinta y siete con ocho.'},
   {talk:'molina',es:'Escucha a la médica.',de:'Hör der Ärztin zu.',lines:[
    ['Te voy a [recetar] un jarabe para la tos. Aquí tienes la receta.','Ich verschreibe dir einen Hustensaft. Hier ist das Rezept.'],
    ['Bebe mucha agua y descansa dos días. [¡Que te mejores!]','Trink viel Wasser und ruh dich zwei Tage aus. Gute Besserung!']]}],
  diary:['Hoy fui al centro de salud. Enseñé mi tarjeta sanitaria y esperé mi cita en la sala de espera. Le conté a la médica mis síntomas: tos, fiebre y dolor de cabeza; me dolía todo. Es un resfriado. Me recetó un jarabe y me dijo: «¡Que te mejores!»','Heute war ich im Gesundheitszentrum. Ich habe meine Versichertenkarte gezeigt und im Wartezimmer auf meinen Termin gewartet. Ich habe der Ärztin meine Symptome erzählt: Husten, Fieber und Kopfschmerzen; mir tat alles weh. Es ist eine Erkältung. Sie hat mir einen Saft verschrieben und gesagt: „Gute Besserung!“']},
 {id:'s2ropa',season:2,num:'',t:'La tienda de ropa',de:'Im Kleidungsgeschäft',time:17,zones:['ropa'],
  insp:'Vorbild: die Modegeschäfte spanischer Einkaufsstraßen – Größen, Umkleiden, Schlussverkauf im Januar und Juli.',
  intro:[['Ya estás mejor. Pero llega el frío y no tienes abrigo.','Es geht dir wieder besser. Aber die Kälte kommt, und du hast keinen Mantel.'],['¡Y hay rebajas!','Und es ist Schlussverkauf!']],
  words:['la tienda de ropa','las rebajas','el abrigo','la chaqueta','el jersey','los vaqueros','la talla','el dependiente','el probador','probarse','quedar bien','devolver'],
  steps:[{go:'ropa',at:'#door-ropa',es:'Entra en la tienda de ropa.',de:'Geh ins Kleidungsgeschäft.'},
   {f:'las rebajas',es:'Mira el cartel de las rebajas.',de:'Schau dir das Schild zum Schlussverkauf an.',say:'¡Treinta por ciento de descuento!'},
   {f:'el abrigo',es:'Busca un abrigo.',de:'Such einen Mantel.'},
   {f:'el jersey',es:'Mira los jerséis.',de:'Schau dir die Pullover an.'},
   {talk:'iker',es:'Pregunta al dependiente.',de:'Frag den Verkäufer.',lines:[
    ['¡Hola! Soy Iker, el [dependiente]. ¿Qué [talla=la talla] usas?','Hallo! Ich bin Iker, der Verkäufer. Welche Größe trägst du?'],
    ['Este [abrigo] en tu talla… ¡sí, queda uno! El [probador] está al fondo.','Diesen Mantel in deiner Größe … ja, einer ist noch da! Die Umkleide ist hinten.']]},
   {f:'probarse',es:'Pruébate el abrigo en el probador.',de:'Probier den Mantel in der Umkleide an.'},
   {f:'quedar bien',es:'Mírate en el espejo.',de:'Schau in den Spiegel.',say:'Me queda bien… ¡muy bien!'},
   {talk:'iker',es:'Habla otra vez con Iker.',de:'Sprich noch einmal mit Iker.',lines:[
    ['¡Te [queda=quedar bien] genial! ¿Algo más? ¿Unos [vaqueros=los vaqueros], una [chaqueta=la chaqueta]?','Er steht dir super! Sonst noch etwas? Eine Jeans, eine Jacke?']],
    ask:{q:['¿Qué le contestas?','Was antwortest du?'],opts:[['No, gracias. Solo el abrigo: tengo que [ahorrar].','Nein danke. Nur den Mantel: Ich muss sparen.'],['Sí, me llevo también la [chaqueta]: está en [rebajas=las rebajas].','Ja, ich nehme auch die Jacke: Sie ist im Schlussverkauf.'],['¿Y si no me gusta en casa? ¿Lo puedo [devolver]?','Und wenn er mir zu Hause nicht gefällt? Kann ich ihn zurückgeben?']],re:['Perfecto. Y si quieres devolver algo, tienes treinta días con el tique.','Perfekt. Und wenn du etwas zurückgeben willst, hast du mit Kassenbon dreißig Tage Zeit.']}}],
  diary:['En la tienda de ropa había rebajas. Busqué un abrigo y miré jerséis, chaquetas y vaqueros. Iker, el dependiente, me preguntó mi talla. Me probé el abrigo en el probador y me quedaba muy bien. Si no me gusta, lo puedo devolver en treinta días.','Im Kleidungsgeschäft war Schlussverkauf. Ich habe einen Mantel gesucht und mir Pullover, Jacken und Jeans angeschaut. Iker, der Verkäufer, hat nach meiner Größe gefragt. Ich habe den Mantel in der Umkleide anprobiert, und er stand mir sehr gut. Wenn er mir nicht gefällt, kann ich ihn innerhalb von dreißig Tagen zurückgeben.']},
 {id:'s2gym',season:2,num:'',t:'El gimnasio',de:'Im Fitnessstudio',time:19,zones:['gym'],
  insp:'Der Körper auf Spanisch: Rücken, Knie, Schultern – gelernt im Fitnessstudio des Viertels.',
  intro:[['Después de tantas horas en la librería, te duele la espalda.','Nach so vielen Stunden in der Buchhandlung tut dir der Rücken weh.'],['Leo te convence: vais al gimnasio.','Leo überredet dich: Ihr geht ins Fitnessstudio.']],
  words:['el gimnasio','la entrenadora','entrenar','la salud','la espalda','el hombro','la rodilla','la pierna','estirar','sudar','el esfuerzo','estar en forma'],
  steps:[{go:'gym',at:'#door-gym',es:'Entra en el gimnasio.',de:'Geh ins Fitnessstudio.'},
   {talk:'carla',es:'Habla con la entrenadora.',de:'Sprich mit der Trainerin.',lines:[
    ['¡Hola! Soy Carla, la [entrenadora]. ¿Qué te pasa?','Hallo! Ich bin Carla, die Trainerin. Was ist los?'],
    ['¿Te duele la [espalda]? Normal: pasas muchas horas de pie. Vamos a [entrenar=entrenar] un poco.','Dir tut der Rücken weh? Normal: Du stehst viele Stunden. Lass uns ein bisschen trainieren.'],
    ['Primero, mira el muñeco: [espalda=la espalda], [hombros=el hombro], [rodillas=la rodilla], [piernas=la pierna]. ¡Todo cuenta!','Schau zuerst die Puppe an: Rücken, Schultern, Knie, Beine. Alles zählt!']]},
   {f:'el hombro',es:'Toca el hombro del muñeco.',de:'Berühr die Schulter der Puppe.'},
   {f:'la rodilla',es:'Ahora, la rodilla.',de:'Jetzt das Knie.'},
   {f:'estirar',es:'Estira en la colchoneta.',de:'Dehn dich auf der Matte.',say:'Las piernas, la espalda… ¡ay!'},
   {f:'entrenar',es:'Corre diez minutos en la cinta.',de:'Lauf zehn Minuten auf dem Laufband.'},
   {f:'sudar',es:'Bebe agua.',de:'Trink Wasser.',say:'¡Cómo sudo!'},
   {f:'el esfuerzo',es:'Levanta las pesas.',de:'Heb die Hanteln.',say:'¡Uf! Cuánto esfuerzo…'},
   {talk:'carla',es:'Habla otra vez con Carla.',de:'Sprich noch einmal mit Carla.',lines:[
    ['¡Muy bien! Si vienes dos veces por semana, pronto vas a [estar en forma].','Sehr gut! Wenn du zweimal pro Woche kommst, bist du bald fit.']],
    ask:{q:['¿Qué le dices a Carla?','Was sagst du zu Carla?'],opts:[['Lo intento: la [salud] es lo primero.','Ich versuche es: Gesundheit geht vor.'],['Me gusta, pero el [esfuerzo] es enorme…','Es gefällt mir, aber die Anstrengung ist riesig …'],['¿Me das ejercicios para la [espalda]?','Gibst du mir Übungen für den Rücken?']],re:['Claro. Poco a poco: el cuerpo se acostumbra.','Klar. Nach und nach: Der Körper gewöhnt sich daran.']}}],
  diary:['Me dolía la espalda, así que fui al gimnasio. Carla, la entrenadora, me enseñó las partes del cuerpo: los hombros, las rodillas, las piernas. Estiré, entrené en la cinta y levanté pesas. ¡Cuánto esfuerzo! Sudé muchísimo. Quiero estar en forma: la salud es lo primero.','Mir tat der Rücken weh, also bin ich ins Fitnessstudio gegangen. Carla, die Trainerin, hat mir die Körperteile gezeigt: die Schultern, die Knie, die Beine. Ich habe mich gedehnt, auf dem Laufband trainiert und Hanteln gehoben. Was für eine Anstrengung! Ich habe wahnsinnig geschwitzt. Ich will fit sein: Gesundheit geht vor.']},
 {id:'s2cena',season:2,num:'',t:'La cena',de:'Das Abendessen',time:21,zones:['cena'],start:[361.6,302.4,PI],
  insp:'Abendessen mit Freunden in Spanien: spät, laut, herzlich – und mit vielen Gefühlswörtern.',
  intro:[['Es sábado. Leo y tú habéis invitado a unos amigos a cenar.','Es ist Samstag. Leo und du habt Freunde zum Abendessen eingeladen.'],['Es tu primera cena en el piso nuevo.','Es ist dein erstes Abendessen in der neuen Wohnung.']],
  words:['invitar','el invitado','la cena','el brindis','¡Salud!','el recuerdo','echar de menos','llevarse bien','la confianza','tener ganas de','sincero','agradecer'],
  steps:[{f:'invitar',es:'Lee la invitación de la nevera.',de:'Lies die Einladung am Kühlschrank.',say:'«Te invito a cenar el sábado – Leo».'},
   {f:'la cena',es:'Pon la cena en la mesa.',de:'Stell das Abendessen auf den Tisch.',say:'Tortilla, ensalada y pan. ¡Como en el pueblo!'},
   {f:'el invitado',es:'Saluda a los invitados.',de:'Begrüße die Gäste.'},
   {talk:'leo2',es:'Habla con Leo.',de:'Sprich mit Leo.',lines:[
    ['¡Qué buena [cena=la cena]! Oye, ¿[echas de menos=echar de menos] el pueblo?','Was für ein gutes Abendessen! Sag mal, vermisst du das Dorf?']],
    ask:{q:['¿Qué le contestas a Leo?','Was antwortest du Leo?'],opts:[['Sí, [echo de menos=echar de menos] a Gómez, a Rosa… y el olor de los naranjos.','Ja, ich vermisse Gómez, Rosa … und den Duft der Orangenbäume.'],['Un poco. Pero aquí me [llevo bien=llevarse bien] con todos.','Ein bisschen. Aber hier verstehe ich mich mit allen gut.'],['Para ser [sincero], ¡[tengo ganas de=tener ganas de] volver en verano!','Um ehrlich zu sein: Ich freue mich darauf, im Sommer zurückzufahren!']],re:['Te entiendo. Yo también siento eso cuando pienso en mi casa.','Ich verstehe dich. Mir geht es auch so, wenn ich an mein Zuhause denke.']}},
   {f:'el recuerdo',es:'Mira la foto de la estantería.',de:'Schau dir das Foto im Regal an.',say:'La abuela Carmen en la feria. Un recuerdo precioso.'},
   {talk:'leo2',es:'Escucha a Leo.',de:'Hör Leo zu.',lines:[
    ['Te cuento algo con [confianza=la confianza]: Marta está preocupada por la librería. No sé por qué.','Ich erzähle dir etwas im Vertrauen: Marta macht sich Sorgen um die Buchhandlung. Ich weiß nicht, warum.'],
    ['Pero hoy no. Hoy te quiero [agradecer] algo: eres un compañero de piso genial.','Aber nicht heute. Heute möchte ich dir für etwas danken: Du bist ein toller Mitbewohner.']]},
   {f:'el brindis',es:'Haz un brindis.',de:'Bring einen Trinkspruch aus.',say:'¡Por los amigos nuevos… y por los viejos! ¡Salud!'}],
  diary:['El sábado invitamos a unos amigos a cenar. Los invitados trajeron vino y la cena fue genial. Leo me preguntó si echo de menos el pueblo; le fui sincero: sí, pero aquí me llevo bien con todos. Vi un recuerdo de la abuela en una foto. Al final hicimos un brindis: ¡Salud!','Am Samstag haben wir Freunde zum Abendessen eingeladen. Die Gäste haben Wein mitgebracht, und das Abendessen war großartig. Leo hat mich gefragt, ob ich das Dorf vermisse; ich war ehrlich: ja, aber hier verstehe ich mich mit allen gut. Auf einem Foto habe ich eine Erinnerung an Oma gesehen. Am Ende haben wir angestoßen: Prost!']},
 {id:'s2noticias',season:2,num:'',t:'Malas noticias',de:'Schlechte Nachrichten',time:18,zones:['noticias'],start:[600,303.4,PI],
  insp:'Ein typisches Großstadtproblem: steigende Mieten bedrohen kleine Läden in den Altstadtvierteln.',
  intro:[['Al llegar a la librería, Marta está muy seria.','Als du in die Buchhandlung kommst, ist Marta sehr ernst.'],['Encima del mostrador hay una carta.','Auf dem Tresen liegt ein Brief.']],
  words:['preocupado','el aumento','el cierre','los gastos','los ingresos','el beneficio','la deuda','el presupuesto','la crisis','la solución','proponer','rendirse'],
  steps:[{talk:'marta',es:'Habla con Marta.',de:'Sprich mit Marta.',lines:[
    ['Perdona, estoy muy [preocupada=preocupado]. Mira esta carta.','Entschuldige, ich mache mir große Sorgen. Schau dir diesen Brief an.']]},
   {f:'el aumento',es:'Lee la carta del mostrador.',de:'Lies den Brief auf dem Tresen.',say:'«Aumento del alquiler: un cincuenta por ciento más desde enero».'},
   {f:'los gastos',es:'Mira el cuaderno de cuentas.',de:'Schau ins Rechnungsbuch.',say:'Gastos: muchos. Ingresos: pocos.'},
   {f:'el presupuesto',es:'Mira la calculadora y el presupuesto.',de:'Schau dir den Taschenrechner und das Budget an.',say:'Con este presupuesto no llegamos.'},
   {f:'la crisis',es:'Mira el periódico.',de:'Schau in die Zeitung.',say:'«Crisis de las tiendas de barrio».'},
   {talk:'marta',es:'Habla otra vez con Marta.',de:'Sprich noch einmal mit Marta.',lines:[
    ['Con este [aumento], los [gastos=los gastos] son más altos que los [ingresos=los ingresos]. No hay [beneficio=el beneficio].','Mit dieser Erhöhung sind die Ausgaben höher als die Einnahmen. Es gibt keinen Gewinn.'],
    ['No quiero tener [deudas=la deuda]. Creo que la única [solución] es el [cierre].','Ich will keine Schulden haben. Ich glaube, die einzige Lösung ist die Schließung.']],
    ask:{q:['¿Qué le dices a Marta?','Was sagst du zu Marta?'],opts:[['¡No te puedes [rendir=rendirse]! Seguro que hay otra [solución].','Du darfst nicht aufgeben! Es gibt bestimmt eine andere Lösung.'],['[Propongo=proponer] hablar con los vecinos: ellos quieren la librería.','Ich schlage vor, mit den Nachbarn zu reden: Sie wollen die Buchhandlung.'],['¿Y si contamos la historia en la radio del barrio?','Und wenn wir die Geschichte im Viertelradio erzählen?']],re:['… Tienes razón. Vamos a intentarlo. Mañana llamo a Sofía, de la radio.','… Du hast recht. Wir versuchen es. Morgen rufe ich Sofía vom Radio an.']}},
   {f:'el cierre',es:'Quita el cartel de «cierre» del escaparate.',de:'Nimm das Schild „Schließung“ aus dem Schaufenster.',say:'Todavía no. Todavía no.'}],
  diary:['Malas noticias: el casero de la librería anuncia un aumento del alquiler. Ahora los gastos son más altos que los ingresos y no hay beneficio. Marta está preocupada: no quiere deudas y piensa en el cierre. Pero no nos vamos a rendir. Propuse hablar con los vecinos y con la radio. Tiene que haber una solución.','Schlechte Nachrichten: Der Vermieter der Buchhandlung kündigt eine Mieterhöhung an. Jetzt sind die Ausgaben höher als die Einnahmen, und es gibt keinen Gewinn. Marta macht sich Sorgen: Sie will keine Schulden und denkt an eine Schließung. Aber wir geben nicht auf. Ich habe vorgeschlagen, mit den Nachbarn und dem Radio zu reden. Es muss eine Lösung geben.']},
 {id:'s2radio',season:2,num:'',t:'La radio del barrio',de:'Das Viertelradio',time:11,zones:['radio'],
  insp:'Vorbild: spanische Lokalradios und Viertelzeitungen, die Nachbarschaftskampagnen eine Stimme geben.',
  intro:[['Sofía, la periodista de Radio Barrio, os invita a su programa.','Sofía, die Journalistin von Radio Barrio, lädt euch in ihre Sendung ein.']],
  words:['la emisora','la periodista','el micrófono','la noticia','informar','el oyente','la campaña','las redes sociales','el anuncio','el artículo','el titular','publicar'],
  steps:[{go:'radio',at:'#door-radio',es:'Ve a la emisora de radio.',de:'Geh zum Radiosender.'},
   {f:'la emisora',es:'Mira el cartel de «En el aire».',de:'Schau dir das „On Air“-Schild an.',say:'Cuando está rojo, ¡silencio!'},
   {talk:'sofia',es:'Habla con la periodista.',de:'Sprich mit der Journalistin.',lines:[
    ['¡Bienvenido a Radio Barrio! Soy Sofía, [periodista=la periodista]. Siéntate delante del [micrófono].','Willkommen bei Radio Barrio! Ich bin Sofía, Journalistin. Setz dich vors Mikrofon.'],
    ['Hoy vamos a [informar] a los [oyentes=el oyente] de una [noticia] triste: la librería El Asteroide puede cerrar.','Heute informieren wir die Hörer über eine traurige Nachricht: Die Buchhandlung El Asteroide könnte schließen.']],
    ask:{q:['Sofía te pregunta en directo: «¿Por qué es importante la librería?»','Sofía fragt dich live: „Warum ist die Buchhandlung wichtig?“'],opts:[['Porque es el corazón del barrio: allí nos conocemos todos.','Weil sie das Herz des Viertels ist: Dort kennen wir uns alle.'],['Porque los libros nos ayudan a entender el mundo… y a nosotros mismos.','Weil Bücher uns helfen, die Welt zu verstehen … und uns selbst.'],['Porque sin tiendas pequeñas, el barrio pierde su alma.','Weil das Viertel ohne kleine Läden seine Seele verliert.']],re:['¡Precioso! Queridos oyentes, ya lo habéis oído.','Wunderschön! Liebe Hörer, ihr habt es gehört.']}},
   {f:'el micrófono',es:'Habla al micrófono.',de:'Sprich ins Mikrofon.',say:'Hola a todos los oyentes…'},
   {f:'el oyente',es:'¡Suena el teléfono! Es un oyente.',de:'Das Telefon klingelt! Ein Hörer.',say:'«¡Yo compro todos mis libros allí! ¡Hay que salvarla!»'},
   {f:'la campaña',es:'Mira el cartel de la campaña.',de:'Schau dir das Kampagnenplakat an.',say:'«Salvemos El Asteroide».'},
   {f:'las redes sociales',es:'Comparte la campaña en las redes sociales.',de:'Teil die Kampagne in den sozialen Netzwerken.',say:'Cien «me gusta» en diez minutos.'},
   {talk:'sofia',es:'Despídete de Sofía.',de:'Verabschiede dich von Sofía.',lines:[
    ['Mañana [publico=publicar] un [artículo] en el periódico del barrio. El [titular=el titular]: «El barrio lucha por su librería».','Morgen veröffentliche ich einen Artikel in der Viertelzeitung. Die Schlagzeile: „Das Viertel kämpft für seine Buchhandlung.“'],
    ['Y pondremos un [anuncio] gratis en la radio. ¡Ánimo!','Und wir schalten eine kostenlose Anzeige im Radio. Nur Mut!']]}],
  diary:['Hoy hablé en Radio Barrio, una emisora pequeña. Sofía, la periodista, informó a los oyentes de la noticia y yo hablé al micrófono. Un oyente llamó para apoyarnos. Compartimos la campaña en las redes sociales, y mañana Sofía publica un artículo con el titular «El barrio lucha por su librería».','Heute habe ich bei Radio Barrio gesprochen, einem kleinen Sender. Sofía, die Journalistin, hat die Hörer über die Nachricht informiert, und ich habe ins Mikrofon gesprochen. Ein Hörer hat angerufen, um uns zu unterstützen. Wir haben die Kampagne in den sozialen Netzwerken geteilt, und morgen veröffentlicht Sofía einen Artikel mit der Schlagzeile „Das Viertel kämpft für seine Buchhandlung“.']},
 {id:'s2rio',season:2,num:'',t:'El parque del río',de:'Der Flusspark',time:10.5,zones:['rio'],
  insp:'Vorbild: der Jardín del Turia in Valencia – ein Park im ehemaligen Flussbett, mit Radwegen, Bäumen und Brücken.',
  intro:[['Domingo por la mañana. Los voluntarios del barrio limpian el parque del río.','Sonntagmorgen. Die Freiwilligen des Viertels säubern den Flusspark.'],['También recogen firmas para la librería.','Sie sammeln auch Unterschriften für die Buchhandlung.']],
  words:['el medio ambiente','el voluntario','la contaminación','la basura','reciclar','el contenedor','el plástico','el vidrio','la energía','sostenible','el carril bici','el cambio climático'],
  steps:[{f:'el medio ambiente',es:'Ve al parque del río.',de:'Geh in den Flusspark.'},
   {talk:'nico',es:'Habla con el voluntario.',de:'Sprich mit dem Freiwilligen.',lines:[
    ['¡Hola! Soy Nico, [voluntario=el voluntario]. Cuidamos el [medio ambiente] del barrio.','Hallo! Ich bin Nico, Freiwilliger. Wir kümmern uns um die Umwelt im Viertel.'],
    ['Mira el agua: hay mucha [contaminación=la contaminación]. ¿Nos ayudas a recoger la [basura]?','Schau aufs Wasser: Es ist sehr verschmutzt. Hilfst du uns, den Müll einzusammeln?']]},
   {f:'la contaminación',es:'Saca las botellas del río.',de:'Hol die Flaschen aus dem Fluss.',say:'Botellas, latas… ¡qué pena!'},
   {f:'el plástico',es:'Tira el plástico al contenedor amarillo.',de:'Wirf das Plastik in den gelben Container.'},
   {f:'el vidrio',es:'Las botellas de vidrio, al verde.',de:'Die Glasflaschen in den grünen.'},
   {f:'reciclar',es:'El papel y el cartón, al azul.',de:'Papier und Pappe in den blauen.',say:'Reciclar es fácil cuando sabes los colores.'},
   {f:'la energía',es:'Mira la farola solar.',de:'Schau dir die Solarlaterne an.',say:'Funciona con energía del sol.'},
   {f:'el carril bici',es:'Sigue el carril bici.',de:'Folge dem Radweg.'},
   {talk:'nico',es:'Habla otra vez con Nico.',de:'Sprich noch einmal mit Nico.',lines:[
    ['Gracias. El [cambio climático] nos afecta a todos. Queremos un barrio más [sostenible].','Danke. Der Klimawandel betrifft uns alle. Wir wollen ein nachhaltigeres Viertel.']],
    ask:{q:['Nico pregunta: «¿Qué haces tú por el medio ambiente?»','Nico fragt: „Was tust du für die Umwelt?“'],opts:[['Voy al trabajo por el [carril bici] o en metro.','Ich fahre über den Radweg oder mit der U-Bahn zur Arbeit.'],['[Reciclo=reciclar] todo y uso menos [plástico=el plástico].','Ich recycle alles und benutze weniger Plastik.'],['Ahorro [energía=la energía]: apago las luces y la calefacción.','Ich spare Energie: Ich schalte Licht und Heizung aus.']],re:['¡Genial! Y firma aquí por la librería: ya tenemos quinientas firmas.','Super! Und unterschreib hier für die Buchhandlung: Wir haben schon fünfhundert Unterschriften.']}}],
  diary:['El domingo ayudé a los voluntarios en el parque del río. Hay mucha contaminación: recogimos basura y la reciclamos en los contenedores: el plástico al amarillo, el vidrio al verde. Vi una farola de energía solar y paseé por el carril bici. Contra el cambio climático, un barrio más sostenible.','Am Sonntag habe ich den Freiwilligen im Flusspark geholfen. Es gibt viel Verschmutzung: Wir haben Müll gesammelt und in den Containern recycelt: Plastik in den gelben, Glas in den grünen. Ich habe eine Solarlaterne gesehen und bin den Radweg entlanggegangen. Gegen den Klimawandel: ein nachhaltigeres Viertel.']},
 {id:'s2comisaria',season:2,num:'',t:'La comisaría',de:'Die Polizeiwache',time:13,zones:['comisaria'],
  insp:'Etwas, das man hoffentlich nie braucht, aber verstehen sollte: eine Anzeige bei der Polizei.',
  intro:[['Al volver del parque, buscas tu cartera… ¡no está!','Als du aus dem Park zurückkommst, suchst du deinen Geldbeutel … er ist weg!'],['Dentro estaban tu tarjeta y las firmas para la librería.','Darin waren deine Karte und die Unterschriften für die Buchhandlung.']],
  words:['la cartera','robar','el robo','la policía','la comisaría','la agente','la denuncia','describir','el ladrón','el testigo','sospechar','la pista'],
  steps:[{go:'comisaria',at:'#door-comisaria',es:'Ve a la comisaría.',de:'Geh zur Polizeiwache.'},
   {talk:'torres',es:'Habla con la agente.',de:'Sprich mit der Polizistin.',lines:[
    ['Buenas. Soy la [agente] Torres, de la [policía=la policía]. ¿Qué ha pasado?','Guten Tag. Ich bin Polizistin Torres. Was ist passiert?'],
    ['¿Le han [robado=robar] la [cartera]? Vamos a poner una [denuncia] por [robo=el robo].','Man hat Ihnen den Geldbeutel gestohlen? Wir erstatten Anzeige wegen Diebstahls.']],
    ask:{q:['La agente pregunta: «¿Dónde la perdió?»','Die Polizistin fragt: „Wo haben Sie ihn verloren?“'],opts:[['[Sospecho=sospechar] que fue en el metro: había mucha gente.','Ich vermute, es war in der U-Bahn: Da waren viele Leute.'],['No lo sé. Quizás en el parque del río.','Ich weiß es nicht. Vielleicht im Flusspark.'],['Un chico chocó conmigo. Creo que fue el [ladrón].','Ein Junge ist mit mir zusammengestoßen. Ich glaube, er war der Dieb.']],re:['Entendido. Lo apunto todo en la denuncia.','Verstanden. Ich schreibe alles in die Anzeige.']}},
   {f:'la denuncia',es:'Firma la denuncia.',de:'Unterschreib die Anzeige.'},
   {f:'describir',es:'Describe al chico para el retrato.',de:'Beschreib den Jungen für das Phantombild.',say:'Alto, gorra roja, mochila verde…'},
   {talk:'testigo',es:'Habla con el testigo.',de:'Sprich mit dem Zeugen.',lines:[
    ['Yo soy [testigo=el testigo]: vi a un chico con gorra roja en el puente del río.','Ich bin Zeuge: Ich habe einen Jungen mit roter Mütze auf der Brücke am Fluss gesehen.'],
    ['Tiró algo a una papelera y se fue corriendo. ¡Es una [pista=la pista]!','Er hat etwas in einen Papierkorb geworfen und ist weggerannt. Das ist eine Spur!']]},
   {f:'la pista',es:'Mira las imágenes de la cámara.',de:'Schau dir die Kamerabilder an.',say:'¡La papelera del puente!'},
   {talk:'torres',es:'Vuelve con la agente.',de:'Geh zurück zur Polizistin.',lines:[
    ['¡Buenas noticias! Un compañero la encontró en esa papelera. El [ladrón] se llevó el dinero, pero dejó lo demás.','Gute Nachrichten! Ein Kollege hat ihn in dem Papierkorb gefunden. Der Dieb hat das Geld mitgenommen, aber den Rest dagelassen.'],
    ['Su tarjeta… y quinientas firmas. ¡Suerte con la librería!','Ihre Karte … und fünfhundert Unterschriften. Viel Glück mit der Buchhandlung!']]}],
  diary:['Al volver del parque me di cuenta: ¡me habían robado la cartera! En la comisaría, la agente Torres me ayudó a poner una denuncia por robo. Sospecho que fue en el metro. Describí al ladrón y un testigo nos dio una pista: lo vio en el puente. La policía encontró la cartera con mi tarjeta y las firmas.','Als ich aus dem Park zurückkam, merkte ich es: Man hatte mir den Geldbeutel gestohlen! Auf der Wache hat mir Polizistin Torres geholfen, Anzeige wegen Diebstahls zu erstatten. Ich vermute, es war in der U-Bahn. Ich habe den Dieb beschrieben, und ein Zeuge gab uns eine Spur: Er hatte ihn auf der Brücke gesehen. Die Polizei hat den Geldbeutel mit meiner Karte und den Unterschriften gefunden.']},
 {id:'s2reunion',season:2,num:'',t:'La reunión de vecinos',de:'Die Nachbarschaftsversammlung',time:19,zones:['civico'],
  insp:'Vorbild: spanische Nachbarschaftsvereine („asociaciones de vecinos“), die sich im Bürgerzentrum treffen, diskutieren und abstimmen.',
  intro:[['Esta tarde hay reunión de vecinos en el centro cívico.','Heute Abend ist Nachbarschaftsversammlung im Bürgerzentrum.'],['Tienes una propuesta para salvar la librería.','Du hast einen Vorschlag, um die Buchhandlung zu retten.']],
  words:['la reunión','la propuesta','la opinión','discutir','la ventaja','el inconveniente','estar de acuerdo','sin embargo','por lo tanto','convencer','votar','la mayoría'],
  steps:[{go:'civico',at:'#door-civico',es:'Entra en el centro cívico.',de:'Geh ins Bürgerzentrum.'},
   {talk:'julian',es:'Habla con don Julián, el presidente de los vecinos.',de:'Sprich mit Don Julián, dem Vorsitzenden der Nachbarn.',lines:[
    ['Empezamos la [reunión]. Hoy hay una [propuesta] nueva sobre la librería.','Wir beginnen die Versammlung. Heute gibt es einen neuen Vorschlag zur Buchhandlung.'],
    ['La idea: una fiesta del libro en la plaza, para vender libros y pagar el alquiler. ¿Qué [opinión=la opinión] tienen?','Die Idee: ein Bücherfest auf dem Platz, um Bücher zu verkaufen und die Miete zu zahlen. Was meinen Sie dazu?']]},
   {f:'discutir',es:'Escucha a los vecinos que discuten.',de:'Hör den Nachbarn zu, die diskutieren.',say:'«¡Es una idea genial!» – «¡Es demasiado trabajo!»'},
   {f:'la ventaja',es:'Lee la pizarra: ventajas…',de:'Lies die Tafel: Vorteile …',say:'Ventajas: el barrio se une, vendemos libros.'},
   {f:'el inconveniente',es:'…e inconvenientes.',de:'… und Nachteile.',say:'Inconvenientes: mucho trabajo, ¿y si llueve?'},
   {talk:'julian',es:'Defiende tu propuesta.',de:'Verteidige deinen Vorschlag.',lines:[
    ['Usted ha hecho la propuesta. ¿Por qué deberíamos [estar de acuerdo]?','Sie haben den Vorschlag gemacht. Warum sollten wir zustimmen?']],
    ask:{q:['¿Cómo convences a los vecinos?','Wie überzeugst du die Nachbarn?'],opts:[['Es mucho trabajo; [sin embargo], todos ganamos: el barrio se une.','Es ist viel Arbeit; trotzdem gewinnen wir alle: Das Viertel hält zusammen.'],['Somos muchos y tenemos quinientas firmas; [por lo tanto], podemos lograrlo.','Wir sind viele und haben fünfhundert Unterschriften; folglich können wir es schaffen.'],['La [ventaja] es clara: sin librería, el barrio pierde su corazón.','Der Vorteil ist klar: Ohne Buchhandlung verliert das Viertel sein Herz.']],re:['Me ha [convencido=convencer]. ¡Vamos a [votar]!','Sie haben mich überzeugt. Stimmen wir ab!']}},
   {f:'votar',es:'Vota en la urna.',de:'Stimm an der Urne ab.'},
   {f:'la mayoría',es:'Mira el resultado.',de:'Schau dir das Ergebnis an.',say:'¡La mayoría vota sí! Habrá fiesta del libro.'}],
  diary:['En la reunión de vecinos presenté mi propuesta: una fiesta del libro. Los vecinos discutieron mucho; cada uno dio su opinión. En la pizarra escribimos ventajas e inconvenientes. Dije: «Es mucho trabajo; sin embargo, todos ganamos». Los convencí y, al votar, la mayoría estuvo de acuerdo.','Bei der Nachbarschaftsversammlung habe ich meinen Vorschlag vorgestellt: ein Bücherfest. Die Nachbarn haben viel diskutiert; jeder hat seine Meinung gesagt. An die Tafel haben wir Vorteile und Nachteile geschrieben. Ich sagte: „Es ist viel Arbeit; trotzdem gewinnen wir alle.“ Ich habe sie überzeugt, und bei der Abstimmung war die Mehrheit einverstanden.']},
 {id:'s2fiesta',season:2,num:'',t:'La fiesta del libro',de:'Das Bücherfest',time:18,zones:['fiesta'],start:[1185,5.5,PI],
  insp:'Vorbild: die Buchmessen und der Día del Libro am 23. April, an dem in Spanien auf Straßen und Plätzen Bücher verkauft und signiert werden.',
  intro:[['Por fin llega el día. La plaza está llena de puestos de libros.','Endlich ist der Tag da. Der Platz ist voller Bücherstände.'],['Empieza a llover un poco… pero nadie se va.','Es fängt leicht an zu regnen … aber niemand geht.']],
  words:['organizar','el evento','la entrada','el escenario','el público','la autora','el ambiente','a pesar de','celebrar','el éxito','lograr','emocionarse'],
  steps:[{f:'organizar',es:'Mira el cartel que habéis organizado.',de:'Schau dir das Plakat an, das ihr organisiert habt.',say:'«Fiesta del Libro – Barrio del Río».'},
   {f:'la entrada',es:'Pasa por la entrada de la fiesta.',de:'Geh durch den Eingang des Festes.',say:'Entrada gratis. ¡Viene muchísima gente!'},
   {f:'el evento',es:'Mira los puestos del evento.',de:'Schau dir die Stände der Veranstaltung an.'},
   {talk:'elena',es:'Habla con la autora.',de:'Sprich mit der Autorin.',lines:[
    ['Hola, soy Elena Sol, [autora=la autora]. He venido a firmar mis libros. ¡Qué buen [ambiente]!','Hallo, ich bin Elena Sol, Autorin. Ich bin gekommen, um meine Bücher zu signieren. Was für eine tolle Stimmung!'],
    ['[A pesar de] la lluvia, el [público=el público] no se va. Esto es un barrio de verdad.','Trotz des Regens geht das Publikum nicht. Das ist ein echtes Viertel.']]},
   {f:'el escenario',es:'Sube al escenario.',de:'Geh auf die Bühne.',say:'Gracias a todos por venir…'},
   {f:'el público',es:'Mira al público.',de:'Schau ins Publikum.',say:'Aplauden, ríen… ¡están todos aquí!'},
   {talk:'marta2',es:'Habla con Marta.',de:'Sprich mit Marta.',lines:[
    ['¡No me lo puedo creer! Hemos vendido más libros en un día que en tres meses.','Ich kann es nicht glauben! Wir haben an einem Tag mehr Bücher verkauft als in drei Monaten.'],
    ['¡Es un [éxito=el éxito]! Lo hemos [logrado=lograr]: la librería sigue abierta.','Es ist ein Erfolg! Wir haben es geschafft: Die Buchhandlung bleibt offen.'],
    ['Perdona… me [emociono=emocionarse]. Esta noche hay que [celebrarlo=celebrar].','Entschuldige … ich bin gerührt. Heute Abend müssen wir das feiern.']]}],
  diary:['Organizamos la fiesta del libro en la plaza. La entrada era gratis y el evento fue enorme. Una autora firmó libros y yo hablé en el escenario. A pesar de la lluvia, el público no se fue: ¡qué ambiente! Fue un éxito: lo hemos logrado. Marta se emocionó y lo celebramos todos juntos.','Wir haben das Bücherfest auf dem Platz organisiert. Der Eintritt war frei, und die Veranstaltung war riesig. Eine Autorin hat Bücher signiert, und ich habe auf der Bühne gesprochen. Trotz des Regens ist das Publikum nicht gegangen: Was für eine Stimmung! Es war ein Erfolg: Wir haben es geschafft. Marta war gerührt, und wir haben alle zusammen gefeiert.']},
 {id:'s2fin',season:2,num:'',t:'Mi barrio',de:'Mein Viertel',time:19.5,zones:['barrio'],start:[1238,-40,PI/2],
  insp:'Das Ende der zweiten Staffel: Wörter zum Zurückblicken und Nach-vorn-Schauen – die Verbindungswörter, die B2-Sätze zusammenhalten.',
  intro:[['Atardece sobre el parque del río.','Über dem Flusspark geht die Sonne unter.'],['Leo te espera en el puente.','Leo wartet auf der Brücke auf dich.']],
  words:['el hogar','aunque','además','en cambio','sobre todo','de hecho','al fin y al cabo','valer la pena','seguir adelante','el futuro','la meta','conseguir'],
  steps:[{talk:'leo3',es:'Habla con Leo en el puente.',de:'Sprich mit Leo auf der Brücke.',lines:[
    ['¿Te acuerdas de tu primer día? Te perdiste en la avenida.','Erinnerst du dich an deinen ersten Tag? Du hast dich auf der Allee verlaufen.'],
    ['[Aunque] al principio todo era difícil, [de hecho] ahora hablas como un vecino más.','Obwohl am Anfang alles schwierig war, sprichst du jetzt tatsächlich wie jeder andere Nachbar.']],
    ask:{q:['Leo pregunta: «¿Ha [valido la pena=valer la pena]?»','Leo fragt: „Hat es sich gelohnt?“'],opts:[['Sí. [Al fin y al cabo], este barrio ya es mi [hogar].','Ja. Letztendlich ist dieses Viertel schon mein Zuhause.'],['Sí, [sobre todo] por la gente. [Además], ¡ahora entiendo los chistes!','Ja, vor allem wegen der Leute. Außerdem verstehe ich jetzt die Witze!'],['El pueblo es tranquilo; la ciudad, [en cambio], es pura vida. Me gustan los dos.','Das Dorf ist ruhig; die Stadt dagegen ist pures Leben. Ich mag beides.']],re:['Me alegro mucho. ¿Y ahora qué?','Das freut mich sehr. Und was jetzt?']}},
   {talk:'leo3',es:'Habla del futuro con Leo.',de:'Sprich mit Leo über die Zukunft.',lines:[
    ['Yo tengo una [meta=la meta]: abrir un pequeño café en el barrio. ¿Y tú? ¿Cómo ves tu [futuro=el futuro]?','Ich habe ein Ziel: ein kleines Café im Viertel eröffnen. Und du? Wie siehst du deine Zukunft?']],
    ask:{q:['¿Cuál es tu meta?','Was ist dein Ziel?'],opts:[['Quiero [conseguir] el nivel B2… ¡y leer muchos libros más en español!','Ich will das Niveau B2 erreichen … und noch viele Bücher auf Spanisch lesen!'],['Quiero viajar por toda España y hablar con todo el mundo.','Ich will durch ganz Spanien reisen und mit allen reden.'],['Quiero quedarme aquí y [seguir adelante] con la librería.','Ich will hierbleiben und mit der Buchhandlung weitermachen.']],re:['Lo vas a conseguir. Ya lo estás consiguiendo.','Du wirst es schaffen. Du schaffst es schon.']}},
   {f:'el hogar',es:'Mira el barrio desde el puente.',de:'Schau vom Brückengeländer aus auf das Viertel.',say:'Mi barrio. Mi hogar.'}],
  diary:['Al atardecer hablé con Leo en el puente. Aunque al principio todo era difícil, de hecho ahora me siento como un vecino más. Ha valido la pena, sobre todo por la gente. Al fin y al cabo, este barrio es mi hogar. Mi meta para el futuro: conseguir el nivel B2 y seguir adelante. Ya lo estoy consiguiendo.','Bei Sonnenuntergang habe ich mit Leo auf der Brücke gesprochen. Obwohl am Anfang alles schwierig war, fühle ich mich jetzt tatsächlich wie jeder andere Nachbar. Es hat sich gelohnt, vor allem wegen der Leute. Letztendlich ist dieses Viertel mein Zuhause. Mein Ziel für die Zukunft: das Niveau B2 erreichen und weitermachen. Ich bin schon auf dem Weg.']},
];
const IDLE2={leo:['¿Te acostumbras a la ciudad?','Gewöhnst du dich an die Stadt?'],leo2:['¿Cenamos algo?','Essen wir etwas zu Abend?'],leo3:['Qué bonito atardecer.','Was für ein schöner Sonnenuntergang.'],pilar:['El alquiler, a principio de mes, ¿eh?','Die Miete am Monatsanfang, ja?'],
 sam:['¿Tienes tarjeta de cliente?','Hast du eine Kundenkarte?'],ruiz:['Sin cita previa, no puedo atenderle.','Ohne Termin kann ich Sie nicht bedienen.'],ana:['¿Puedo ayudarle en algo más?','Kann ich Ihnen noch bei etwas helfen?'],marta:['Hoy han llegado novedades.','Heute sind Neuerscheinungen gekommen.'],
 dani:['La caja está en orden.','Die Kasse stimmt.'],cliente:['Gracias por la recomendación.','Danke für die Empfehlung.'],rocio:['Línea 1, dirección Río.','Linie 1, Richtung Río.'],molina:['¿Ya estás mejor?','Geht es dir schon besser?'],iker:['¡Hoy hay rebajas!','Heute ist Schlussverkauf!'],
 carla:['¡Un poco más de esfuerzo!','Noch ein bisschen mehr Anstrengung!'],torres:['Cuide bien su cartera.','Passen Sie gut auf Ihren Geldbeutel auf.'],testigo:['Yo lo vi todo.','Ich habe alles gesehen.'],sofia:['¡Estamos en el aire!','Wir sind auf Sendung!'],nico:['¡Recicla!','Recycle!'],
 julian:['La próxima reunión es el jueves.','Die nächste Versammlung ist am Donnerstag.'],elena:['¿Quieres que te firme un libro?','Soll ich dir ein Buch signieren?'],marta2:['¡Gracias por todo!','Danke für alles!']};

// ===== Die Geschichte: „La estrella de la abuela“ =====
// Jede Episode: ~10 neue Wörter, wenige Ziele, ein Tagebucheintrag.
// Ziele: {f:'Wort'} = Ding mit diesem Wort ansehen · {talk:'npc',lines} = sprechen · {go:'region',at:'Wort'} = dorthin gehen/fahren
const LETTER={es:'Querido nieto, querida nieta:\n\nTe dejo mi casa y mi libro favorito, «El principito». Al libro le faltan siete dibujos. Los he escondido en el pueblo… y mucho más lejos.\n\nPregunta a mis amigos: ellos te ayudarán. Cuando tengas los siete, mira el cielo de noche. Una estrella se reirá para ti.\n\nUn beso muy grande,\ntu abuela Carmen',
 de:'Liebes Enkelkind,\n\nich hinterlasse dir mein Haus und mein Lieblingsbuch, „Der kleine Prinz“. Dem Buch fehlen sieben Zeichnungen. Ich habe sie im Dorf versteckt … und noch viel weiter weg.\n\nFrag meine Freunde: Sie werden dir helfen. Wenn du alle sieben hast, schau nachts in den Himmel. Ein Stern wird für dich lachen.\n\nEin dicker Kuss,\ndeine Oma Carmen'};
const DRAWINGS=[null,
 {es:'El sombrero',de:'Der Hut (oder eine Boa, die einen Elefanten verdaut)'},
 {es:'El cordero en la caja',de:'Das Schaf in der Kiste'},
 {es:'La rosa',de:'Die Rose'},
 {es:'El asteroide B 612',de:'Der Asteroid B 612'},
 {es:'El zorro',de:'Der Fuchs'},
 {es:'El pozo',de:'Der Brunnen'},
 {es:'Las estrellas',de:'Die Sterne'}];
const STORY=[
 {id:'prologo',num:'Prólogo',t:'La casa de la abuela',de:'Das Haus der Großmutter',time:8,start:[7.2,298.4,0],zones:['casa'],
  insp:'Vorbild: die weißen Dörfer Andalusiens wie Frigiliana – weiße Häuser, blaue Türen, Blumentöpfe mit Geranien.',
  intro:[['Anoche llegaste a Pueblo Estrella, un pueblo blanco del sur de España.','Gestern Abend bist du in Pueblo Estrella angekommen, einem weißen Dorf im Süden Spaniens.'],['Aquí vivía tu abuela Carmen. Ahora la casa es tuya… y está llena de secretos.','Hier hat deine Großmutter Carmen gelebt. Jetzt gehört das Haus dir … und es steckt voller Geheimnisse.']],
  words:['la cama','el despertador','el armario','la ropa','el escritorio','la carta','el cuadro','el sombrero','la llave','la puerta'],
  steps:[{f:'el despertador',es:'Apaga el despertador.',de:'Mach den Wecker aus.',say:'¡Qué sueño! Son las ocho.'},
   {f:'el armario',es:'Busca tu ropa en el armario.',de:'Such deine Kleidung im Schrank.',say:'Esta camiseta me gusta.'},
   {f:'la carta',es:'Encima del escritorio hay una carta.',de:'Auf dem Schreibtisch liegt ein Brief.',note:true},
   {f:'el cuadro',es:'Mira el cuadro del salón.',de:'Schau dir das Bild im Wohnzimmer an.',say:'¿Un sombrero? No… ¡es una boa que se come un elefante!',draw:1},
   {f:'la llave',es:'Coge la llave. Está junto a la puerta.',de:'Nimm den Schlüssel. Er hängt neben der Tür.'},
   {go:'pueblo',at:'la puerta',es:'Abre la puerta y sal a la calle.',de:'Öffne die Tür und geh hinaus.'}],
  diary:['Hoy me he despertado en la casa de la abuela. Encima del escritorio había una carta: la abuela me deja su libro favorito, pero le faltan siete dibujos. El primero estaba en el salón, en un cuadro. ¿Un sombrero? No: una boa que se come un elefante.','Heute bin ich in Omas Haus aufgewacht. Auf dem Schreibtisch lag ein Brief: Oma hinterlässt mir ihr Lieblingsbuch, aber ihm fehlen sieben Zeichnungen. Die erste war im Wohnzimmer, in einem Bild. Ein Hut? Nein: eine Boa, die einen Elefanten frisst.']},
 {id:'plaza',num:'Episodio 1',t:'La plaza',de:'Der Platz',time:9.5,zones:['plaza'],
  insp:'Vorbild: andalusische Dorfplätze mit Brunnen, Bänken und Orangenbäumen.',
  intro:[['El pueblo es blanco y tranquilo. En la plaza huele a naranjas.','Das Dorf ist weiß und ruhig. Auf dem Platz riecht es nach Orangen.'],['Un señor con un perro te saluda desde lejos.','Ein Herr mit einem Hund grüßt dich von Weitem.']],
  words:['la plaza','el vecino','el perro','la fuente','el agua','beber','el naranjo','el banco','la paloma','el buzón'],
  steps:[{talk:'gomez',es:'Saluda a tu vecino, el señor Gómez.',de:'Begrüße deinen Nachbarn, Herrn Gómez.',lines:[
    ['¡Hola! Tú eres de la familia de Carmen, ¿verdad? Soy Gómez, tu [vecino].','Hallo! Du gehörst zu Carmens Familie, oder? Ich bin Gómez, dein Nachbar.'],
    ['Este es mi [perro], Toby. Cada mañana paseamos por la [plaza].','Das ist mein Hund Toby. Jeden Morgen gehen wir über den Platz spazieren.'],
    ['Tu abuela se sentaba siempre en el [banco], junto a la [fuente], debajo del [naranjo].','Deine Oma saß immer auf der Bank am Brunnen, unter dem Orangenbaum.']]},
   {f:'la fuente',es:'Bebe agua de la fuente.',de:'Trink Wasser aus dem Brunnen.'},
   {f:'el naranjo',es:'Busca el naranjo de la abuela.',de:'Such Omas Orangenbaum.',say:'Huele a naranjas.'},
   {f:'el banco',es:'Siéntate en el banco.',de:'Setz dich auf die Bank.',say:'Desde aquí se ve todo el pueblo.'},
   {f:'la paloma',es:'Una paloma vuela hacia el buzón amarillo.',de:'Eine Taube fliegt zum gelben Briefkasten.'},
   {f:'el buzón',es:'Mira el buzón.',de:'Schau dir den Briefkasten an.',say:'Hay una nota: «Rosa tiene algo para ti. — Mercado».'}],
  diary:['En la plaza conocí a Gómez, mi vecino, y a su perro Toby. La abuela se sentaba en un banco, junto a la fuente, debajo de un naranjo. En el buzón encontré una nota: Rosa, del mercado, tiene algo para mí.','Auf dem Platz habe ich Gómez kennengelernt, meinen Nachbarn, und seinen Hund Toby. Oma saß auf einer Bank am Brunnen, unter einem Orangenbaum. Im Briefkasten habe ich einen Zettel gefunden: Rosa vom Markt hat etwas für mich.']},
 {id:'mercado',num:'Episodio 2',t:'El mercado',de:'Der Markt',time:10,zones:['mercado'],
  insp:'Vorbild: der Mercado Central de Valencia – Obst- und Gemüsestände dicht an dicht.',
  intro:[['Junto a la plaza hay un mercado lleno de colores.','Neben dem Platz gibt es einen bunten Markt.'],['¿Quién será Rosa?','Wer wohl Rosa ist?']],
  words:['el mercado','el puesto','la vendedora','la fruta','la verdura','la naranja','la fresa','la sandía','el tomate','¿Cuánto cuesta?'],
  steps:[{f:'el puesto',es:'Busca los puestos del mercado.',de:'Such die Marktstände.'},
   {talk:'rosa',es:'Habla con Rosa.',de:'Sprich mit Rosa.',lines:[
    ['¡Hola! Soy Rosa, la [vendedora]. Vendo [fruta=la fruta] y [verdura=la verdura] en este [puesto].','Hallo! Ich bin Rosa, die Verkäuferin. Ich verkaufe Obst und Gemüse an diesem Stand.'],
    ['¿Algo de Carmen para ti? Sí… pero antes, ayúdame: ¡he perdido mis gafas!','Etwas von Carmen für dich? Ja … aber hilf mir erst: Ich habe meine Brille verloren!'],
    ['Búscame una [naranja], una [fresa] y la [sandía] más grande.','Such mir eine Orange, eine Erdbeere und die größte Wassermelone.']]},
   {f:'la naranja',es:'Busca una naranja.',de:'Such eine Orange.'},
   {f:'la fresa',es:'Busca una fresa.',de:'Such eine Erdbeere.'},
   {f:'la sandía',es:'Busca la sandía más grande.',de:'Such die größte Wassermelone.'},
   {talk:'rosa',es:'Vuelve con Rosa.',de:'Geh zurück zu Rosa.',lines:[
    ['¡Gracias! Para comprar, pregunta siempre: «[¿Cuánto cuesta?]».','Danke! Beim Einkaufen fragst du immer: „Wie viel kostet das?"'],
    ['Toma, un [tomate] para ti. Gratis.','Hier, eine Tomate für dich. Umsonst.'],
    ['Tu abuela desayunaba cada mañana en la cafetería. Pregunta a Tomás, el camarero.','Deine Oma hat jeden Morgen im Café gefrühstückt. Frag Tomás, den Kellner.']]}],
  diary:['Hoy fui al mercado. Rosa, la vendedora, vende fruta y verdura. La ayudé a buscar una naranja, una fresa y una sandía enorme. Ahora sé preguntar: ¿Cuánto cuesta? La próxima pista está en la cafetería.','Heute war ich auf dem Markt. Rosa, die Verkäuferin, verkauft Obst und Gemüse. Ich habe ihr geholfen, eine Orange, eine Erdbeere und eine riesige Wassermelone zu finden. Jetzt kann ich fragen: Wie viel kostet das? Der nächste Hinweis ist im Café.']},
 {id:'cafe',num:'Episodio 3',t:'La cafetería',de:'Das Café',time:9,zones:['cafe'],
  insp:'Vorbild: Terrassen-Cafés auf andalusischen Dorfplätzen.',
  intro:[['La cafetería tiene una terraza al sol.','Das Café hat eine Terrasse in der Sonne.'],['Allí desayunaba la abuela cada mañana.','Dort hat Oma jeden Morgen gefrühstückt.']],
  words:['la cafetería','la terraza','el camarero','la mesa','la silla','la taza','el café con leche','¿Qué vas a tomar?','la cuenta','la propina'],
  steps:[{f:'la mesa',es:'Busca una mesa libre en la terraza.',de:'Such einen freien Tisch auf der Terrasse.'},
   {f:'la silla',es:'Siéntate en una silla.',de:'Setz dich auf einen Stuhl.'},
   {talk:'tomas',es:'Habla con Tomás, el camarero.',de:'Sprich mit Tomás, dem Kellner.',lines:[
    ['¡Buenos días! Soy Tomás, el [camarero]. [¿Qué vas a tomar?]','Guten Morgen! Ich bin Tomás, der Kellner. Was nimmst du?'],
    ['¿Un [café con leche]? Muy bien. Aquí tienes tu [taza].','Einen Milchkaffee? Sehr gut. Hier ist deine Tasse.'],
    ['¿Carmen? Venía cada mañana a esta [terraza] y leía «El principito».','Carmen? Sie kam jeden Morgen auf diese Terrasse und las „Der kleine Prinz".']]},
   {f:'la taza',es:'Tómate el café con leche.',de:'Trink deinen Milchkaffee.',say:'¡Qué rico!'},
   {talk:'tomas',es:'Pide la cuenta.',de:'Bitte um die Rechnung.',lines:[
    ['¿La [cuenta]? Son dos euros. La [propina] no es obligatoria… ¡pero me encanta!','Die Rechnung? Das macht zwei Euro. Trinkgeld ist kein Muss … aber ich liebe es!'],
    ['Tu abuela compraba el pan en la panadería de Bruno. Creo que él guarda algo para ti.','Deine Oma hat ihr Brot in Brunos Bäckerei gekauft. Ich glaube, er hat etwas für dich.']]}],
  diary:['En la cafetería me senté en la terraza. Tomás, el camarero, me preguntó: ¿Qué vas a tomar? Pedí un café con leche. Al final pedí la cuenta y dejé una propina. Mañana voy a la panadería.','Im Café habe ich mich auf die Terrasse gesetzt. Tomás, der Kellner, fragte mich: Was nimmst du? Ich habe einen Milchkaffee bestellt. Am Ende bat ich um die Rechnung und gab Trinkgeld. Morgen gehe ich in die Bäckerei.']},
 {id:'panaderia',num:'Episodio 4',t:'La panadería',de:'Die Bäckerei',time:8.5,zones:['panaderia','farmacia'],
  insp:'Vorbild: kleine Dorfbäckereien mit Holzofen.',
  intro:[['La panadería huele a pan caliente.','Die Bäckerei riecht nach warmem Brot.'],['Bruno conocía muy bien a tu abuela.','Bruno kannte deine Oma sehr gut.']],
  words:['la panadería','el panadero','el pan','la barra de pan','el cruasán','la tarta','el horno','Quisiera...','pagar','el dinero'],
  steps:[{go:'panaderia',at:'#door-panaderia',es:'Entra en la panadería.',de:'Geh in die Bäckerei.'},
   {talk:'bruno',es:'Habla con Bruno, el panadero.',de:'Sprich mit Bruno, dem Bäcker.',lines:[
    ['¡Buenos días! Soy Bruno, el [panadero]. ¿Hueles el [horno]? ¡Acabo de hacer [pan=el pan]!','Guten Morgen! Ich bin Bruno, der Bäcker. Riechst du den Ofen? Ich habe gerade Brot gebacken!'],
    ['Para pedir algo, di: «[Quisiera...] una [barra de pan=la barra de pan], por favor».','Um etwas zu bestellen, sag: „Ich hätte gern ein Baguette, bitte."']]},
   {f:'la barra de pan',es:'Busca una barra de pan.',de:'Such ein Baguette.'},
   {f:'el cruasán',es:'¿Y un cruasán?',de:'Und ein Croissant?',say:'¡Mmm, todavía está caliente!'},
   {f:'pagar',es:'Paga en la caja.',de:'Bezahl an der Kasse.'},
   {talk:'bruno',es:'Despídete de Bruno.',de:'Verabschiede dich von Bruno.',draw:2,lines:[
    ['Gracias. Aquí tienes el cambio: tu [dinero].','Danke. Hier ist dein Wechselgeld.'],
    ['¡Ah! Carmen me dejó esto para ti: un dibujo de una caja con tres agujeros. Dice que dentro duerme un cordero.','Ah! Carmen hat mir das für dich dagelassen: eine Zeichnung von einer Kiste mit drei Löchern. Sie sagt, darin schläft ein Schaf.'],
    ['Y esta [tarta] es para ti. Ahora ve al parque: allí está la rosa de Carmen.','Und diese Torte ist für dich. Jetzt geh in den Park: Dort ist Carmens Rose.']]}],
  diary:['En la panadería, Bruno me enseñó a pedir: «Quisiera una barra de pan». Pagué con mi dinero y me dio un cruasán y una tarta. ¡Y el segundo dibujo! Una caja con tres agujeros: dentro duerme un cordero.','In der Bäckerei hat Bruno mir beigebracht, zu bestellen: „Ich hätte gern ein Baguette". Ich habe mit meinem Geld bezahlt, und er gab mir ein Croissant und eine Torte. Und die zweite Zeichnung! Eine Kiste mit drei Löchern: Darin schläft ein Schaf.']},
 {id:'parque',num:'Episodio 5',t:'El parque y la rosa',de:'Der Park und die Rose',time:17,zones:['parque'],
  insp:'Vorbild: die Rosaleda im Retiro-Park von Madrid, 1915 vom Gärtner Cecilio Rodríguez angelegt.',
  intro:[['Por la tarde, el parque está lleno de flores.','Am Nachmittag ist der Park voller Blumen.'],['En algún lugar está la rosa de la abuela.','Irgendwo ist Omas Rose.']],
  words:['el parque','el jardín','la jardinera','el rosal','la espina','la regadera','regar','la rosa','la oruga','la mariposa'],
  steps:[{f:'el parque',es:'Ve al parque, al norte de la plaza.',de:'Geh in den Park, nördlich vom Platz.'},
   {talk:'flora',es:'Habla con Flora, la jardinera.',de:'Sprich mit Flora, der Gärtnerin.',lines:[
    ['¡Hola! Soy Flora, la [jardinera]. Cuido este [jardín] desde hace treinta años.','Hallo! Ich bin Flora, die Gärtnerin. Ich pflege diesen Garten seit dreißig Jahren.'],
    ['¿La [rosa] de Carmen? Está entre los rosales. Cuidado con las [espinas=la espina].','Carmens Rose? Sie steht zwischen den Rosensträuchern. Vorsicht mit den Dornen.'],
    ['Pero primero coge la [regadera]. Hay que [regar] las flores.','Aber nimm zuerst die Gießkanne. Die Blumen müssen gegossen werden.']]},
   {f:'la regadera',es:'Coge la regadera y riega las flores.',de:'Nimm die Gießkanne und gieß die Blumen.'},
   {f:'el rosal',es:'Huele el rosal.',de:'Riech am Rosenstrauch.',say:'¡Qué perfume!'},
   {f:'la oruga',es:'Algo se mueve en la hierba…',de:'Im Gras bewegt sich etwas …',say:'Una oruga. Un día será una mariposa.'},
   {f:'la mariposa',es:'Sigue a la mariposa.',de:'Folge dem Schmetterling.'},
   {f:'la rosa',es:'Busca la rosa de la abuela.',de:'Such Omas Rose.',say:'Es diferente de todas las demás. Debajo hay un papel…',draw:3}],
  diary:['En el parque conocí a Flora, la jardinera. Regué las flores con la regadera, vi una oruga y una mariposa. Entre los rosales estaba la rosa de la abuela, con sus espinas. Debajo había el tercer dibujo. Detrás ponía: «Biblioteca».','Im Park habe ich Flora kennengelernt, die Gärtnerin. Ich habe die Blumen mit der Gießkanne gegossen und eine Raupe und einen Schmetterling gesehen. Zwischen den Rosensträuchern stand Omas Rose, mit ihren Dornen. Darunter lag die dritte Zeichnung. Auf der Rückseite stand: „Bibliothek".']},
 {id:'biblioteca',num:'Episodio 6',t:'La biblioteca',de:'Die Bibliothek',time:11,zones:['biblioteca'],
  insp:'Vorbild: kleine Stadtbibliotheken mit Lesesaal.',
  intro:[['La biblioteca es silenciosa y huele a papel viejo.','Die Bibliothek ist still und riecht nach altem Papier.'],['La abuela venía aquí cada jueves.','Oma kam jeden Donnerstag hierher.']],
  words:['la biblioteca','la bibliotecaria','la estantería','el libro','leer','el planeta','el asteroide','el telescopio','la estrella','el cuaderno'],
  steps:[{go:'biblioteca',at:'#door-biblioteca',es:'Entra en la biblioteca.',de:'Geh in die Bibliothek.'},
   {talk:'olga',es:'Habla con Olga, la bibliotecaria.',de:'Sprich mit Olga, der Bibliothekarin.',lines:[
    ['Bienvenido a la [biblioteca]. Soy Olga, la [bibliotecaria]. ¡Habla bajito, por favor!','Willkommen in der Bibliothek. Ich bin Olga, die Bibliothekarin. Bitte sprich leise!'],
    ['Tu abuela venía cada jueves. Siempre pedía el mismo [libro].','Deine Oma kam jeden Donnerstag. Sie wollte immer dasselbe Buch.'],
    ['Lo encontrarás en la [estantería]… o encima de la mesa, si alguien lo está leyendo.','Du findest es im Regal … oder auf dem Tisch, falls es gerade jemand liest.']]},
   {f:'la estantería',es:'Busca en la estantería.',de:'Such im Regal.',say:'Aquí no está…'},
   {f:'leer',es:'Lee el libro de la mesa.',de:'Lies das Buch auf dem Tisch.',say:'Es «El principito». Hay una página marcada: el asteroide B 612.'},
   {f:'el planeta',es:'Mira el póster del planeta.',de:'Schau dir das Planeten-Poster an.',say:'Un planeta muy pequeño… ¡el asteroide B 612!',draw:4},
   {f:'el telescopio',es:'Mira por el telescopio.',de:'Schau durch das Teleskop.'},
   {talk:'olga',es:'Habla otra vez con Olga.',de:'Sprich noch einmal mit Olga.',lines:[
    ['Carmen siempre decía: «Para entender las [estrellas=la estrella], primero hay que conocer a un zorro».','Carmen sagte immer: „Um die Sterne zu verstehen, muss man zuerst einen Fuchs kennenlernen."'],
    ['Antes de irte, visita a doña Inés en el colegio. Fue la maestra de Carmen. Y apunta todo en tu [cuaderno].','Bevor du gehst, besuch Doña Inés in der Schule. Sie war Carmens Lehrerin. Und schreib alles in dein Heft.']]}],
  diary:['En la biblioteca, Olga me dio el libro de la abuela. Había una página marcada con un planeta muy pequeño: el asteroide B 612. Lo vi también por un telescopio. Olga dice que para entender las estrellas hay que conocer a un zorro.','In der Bibliothek hat Olga mir Omas Buch gegeben. Eine Seite war markiert, mit einem winzigen Planeten: dem Asteroiden B 612. Ich habe ihn auch durch ein Teleskop gesehen. Olga sagt, um die Sterne zu verstehen, muss man einen Fuchs kennenlernen.']},
 {id:'colegio',num:'',t:'El colegio',de:'Die Schule',time:10,zones:['colegio'],
  insp:'Vorbild: die kleinen Dorfschulen Andalusiens – Tafel, Holzpulte und eine Glocke für die Pause.',
  intro:[['Olga te ha dado una pista: el colegio del pueblo.','Olga hat dir einen Hinweis gegeben: die Dorfschule.'],['Allí la abuela aprendió a leer… y a dibujar.','Dort hat Oma lesen gelernt … und zeichnen.']],
  words:['el colegio','la maestra','la clase','el alumno','la pizarra','la tiza','dibujar','el dibujo','el pupitre','el recreo'],
  steps:[{go:'colegio',at:'#door-colegio',es:'Entra en el colegio, al este de la plaza.',de:'Geh in die Schule, östlich vom Platz.'},
   {talk:'ines',es:'Habla con doña Inés, la maestra.',de:'Sprich mit Doña Inés, der Lehrerin.',lines:[
    ['¡Hola! Soy doña Inés, la [maestra]. Bienvenido a mi [clase].','Hallo! Ich bin Doña Inés, die Lehrerin. Willkommen in meiner Klasse.'],
    ['Hace muchos años, tu abuela fue mi [alumna=el alumno]. ¡Le encantaba [dibujar]!','Vor vielen Jahren war deine Oma meine Schülerin. Sie hat so gern gezeichnet!'],
    ['Mira la [pizarra]. Mis alumnos han dibujado algo esta mañana.','Schau an die Tafel. Meine Schüler haben heute Morgen etwas gezeichnet.']]},
   {f:'la pizarra',es:'Mira la pizarra.',de:'Schau an die Tafel.',say:'¿Un sombrero? No… ¡es la boa del libro!'},
   {f:'la tiza',es:'Coge la tiza y dibuja algo.',de:'Nimm die Kreide und zeichne etwas.',say:'Dibujo un cordero… dentro de una caja.'},
   {f:'el pupitre',es:'Busca el pupitre de la abuela.',de:'Such Omas Schulpult.',say:'Aquí hay un nombre escrito: «Carmen, 1962».'},
   {f:'el dibujo',es:'Mira el dibujo de la pared.',de:'Schau dir die Zeichnung an der Wand an.',say:'Cuatro planetas de colores. ¡Como en el libro!'},
   {f:'el recreo',es:'Toca la campana del recreo.',de:'Läute die Glocke für die Pause.',say:'¡Ring, ring! Los alumnos salen corriendo.'},
   {talk:'ines',es:'Despídete de doña Inés.',de:'Verabschiede dich von Doña Inés.',lines:[
    ['Las personas mayores nunca entienden nada solas. Los niños siempre tienen que explicárselo todo.','Die Großen verstehen nie etwas von selbst. Die Kinder müssen ihnen immer alles erklären.'],
    ['¿Tienes hambre? Esta noche ve al bar de Manolo, al oeste de la panadería. Allí cenaba tu abuela los viernes.','Hast du Hunger? Geh heute Abend in Manolos Bar, westlich der Bäckerei. Dort hat Oma freitags zu Abend gegessen.']]}],
  diary:['Hoy visité el colegio. Doña Inés, la maestra, me enseñó su clase. En la pizarra había un dibujo de una boa, y en un pupitre viejo encontré el nombre de la abuela. Cogí una tiza y me puse a dibujar. Después sonó la campana del recreo.','Heute habe ich die Schule besucht. Doña Inés, die Lehrerin, hat mir ihre Klasse gezeigt. An der Tafel war eine Zeichnung von einer Boa, und auf einem alten Schulpult habe ich Omas Namen gefunden. Ich habe ein Stück Kreide genommen und angefangen zu zeichnen. Dann läutete die Pausenglocke.']},
 {id:'bar',num:'',t:'El bar de tapas',de:'Die Tapas-Bar',time:20.5,zones:['bar'],
  insp:'Vorbild: die Tapas-Bars von Granada – dort bekommt man zu jedem Getränk eine Tapa gratis dazu.',
  intro:[['Es de noche. El bar de Manolo está lleno de gente.','Es ist Abend. Manolos Bar ist voller Leute.'],['Huele a tortilla y a jamón.','Es riecht nach Tortilla und Schinken.']],
  words:['el bar','la tapa','la tortilla','el gazpacho','la aceituna','la croqueta','el jamón','la servilleta','compartir','¡Que aproveche!'],
  steps:[{go:'bar',at:'#door-bar',es:'Entra en el bar, al oeste de la panadería.',de:'Geh in die Bar, westlich der Bäckerei.'},
   {talk:'manolo',es:'Habla con Manolo.',de:'Sprich mit Manolo.',lines:[
    ['¡Buenas noches! Soy Manolo. Bienvenido a mi [bar].','Guten Abend! Ich bin Manolo. Willkommen in meiner Bar.'],
    ['Aquí, con cada bebida te pongo una [tapa] gratis. Como en Granada.','Hier bekommst du zu jedem Getränk eine Tapa umsonst. Wie in Granada.'],
    ['Hoy hay [tortilla=la tortilla], [gazpacho=el gazpacho], [aceitunas=la aceituna] y [croquetas=la croqueta]. ¿Qué te pongo?','Heute gibt es Tortilla, Gazpacho, Oliven und Kroketten. Was darf es sein?']]},
   {f:'la tortilla',es:'Prueba la tortilla.',de:'Probier die Tortilla.',say:'¡Con cebolla! Como la de la abuela.'},
   {f:'el gazpacho',es:'¿Y el gazpacho?',de:'Und der Gazpacho?',say:'Frío y fresco. ¡Perfecto en verano!'},
   {f:'el jamón',es:'Mira el jamón.',de:'Schau dir den Schinken an.'},
   {f:'compartir',es:'Comparte las tapas en la mesa.',de:'Teil die Tapas am Tisch.',say:'Las tapas son para compartir.'},
   {f:'la servilleta',es:'Coge una servilleta.',de:'Nimm eine Serviette.',say:'Hay algo escrito: «Feria – medianoche».'},
   {talk:'manolo',es:'Enséñale la servilleta a Manolo.',de:'Zeig Manolo die Serviette.',lines:[
    ['¿Esta [servilleta]? Es la letra de Carmen. Siempre escribía en las servilletas.','Diese Serviette? Das ist Carmens Schrift. Sie hat immer auf Servietten geschrieben.'],
    ['Esta noche hay feria. La entrada está al este del pueblo, detrás del colegio.','Heute Nacht ist Feria. Der Eingang ist im Osten des Dorfes, hinter der Schule.'],
    ['Pero primero, cena tranquilo. [¡Que aproveche!]','Aber iss erst in Ruhe. Guten Appetit!']]}],
  diary:['Esta noche cené en el bar de Manolo. Con cada bebida te ponen una tapa: probé la tortilla, el gazpacho, las aceitunas y unas croquetas. Las tapas son para compartir. En una servilleta, la abuela escribió: «Feria – medianoche».','Heute Abend habe ich in Manolos Bar gegessen. Zu jedem Getränk gibt es eine Tapa: Ich habe Tortilla, Gazpacho, Oliven und Kroketten probiert. Tapas sind zum Teilen da. Auf eine Serviette hatte Oma geschrieben: „Feria – Mitternacht".']},
 {id:'feria',num:'',t:'La feria',de:'Das Volksfest',time:23.5,zones:['feria'],
  insp:'Vorbild: die Feria de Abril in Sevilla – ein riesiges Lichtertor, Wege aus gelbem Albero-Sand, Festzelte (Casetas) und tausende Lampions.',
  intro:[['A medianoche se enciende la portada: miles de luces.','Um Mitternacht leuchtet das Tor auf: tausende Lichter.'],['Se oye una guitarra. Alguien baila.','Man hört eine Gitarre. Jemand tanzt.']],
  words:['la feria','la portada','la caseta','el farolillo','la noria','el flamenco','la bailaora','la guitarra','bailar','el churro'],
  steps:[{go:'feria',at:'#door-feria',es:'Ve a la feria: la entrada está al este del pueblo.',de:'Geh zur Feria: Der Eingang ist im Osten des Dorfes.'},
   {f:'la portada',es:'Mira la portada iluminada.',de:'Schau dir das leuchtende Tor an.',say:'¡Qué bonita! Parece hecha de estrellas.'},
   {f:'el farolillo',es:'Mira los farolillos de colores.',de:'Schau dir die bunten Lampions an.'},
   {f:'la caseta',es:'Busca una caseta abierta.',de:'Such ein offenes Festzelt.',say:'Dentro cantan y comen. ¡Qué ambiente!'},
   {talk:'lola',es:'Habla con Lola, la bailaora.',de:'Sprich mit Lola, der Tänzerin.',lines:[
    ['¡Olé! Soy Lola, [bailaora=la bailaora] de [flamenco=el flamenco].','Olé! Ich bin Lola, Flamencotänzerin.'],
    ['Mi tío toca la [guitarra] y yo [bailo=bailar]. ¿Bailas conmigo?','Mein Onkel spielt Gitarre, und ich tanze. Tanzt du mit mir?']]},
   {f:'bailar',es:'Sube al tablao y baila.',de:'Steig auf die Bühne und tanz.',say:'Un, dos, tres… ¡olé!'},
   {f:'el churro',es:'Compra churros con chocolate.',de:'Kauf Churros mit Schokolade.',say:'¡Calentitos!'},
   {f:'la noria',es:'Sube a la noria.',de:'Fahr mit dem Riesenrad.',say:'Desde arriba se ve el pueblo… y a lo lejos, el mar.'},
   {talk:'lola',es:'Habla otra vez con Lola.',de:'Sprich noch einmal mit Lola.',lines:[
    ['Carmen venía cada año a la [feria]. Me contaba historias de un principito.','Carmen kam jedes Jahr zur Feria. Sie hat mir Geschichten von einem kleinen Prinzen erzählt.'],
    ['Decía que el mar se parece al cielo. Mañana toma el autobús a la costa: el tío Ramón, el pescador, la conocía bien.','Sie sagte, das Meer sieht aus wie der Himmel. Nimm morgen den Bus an die Küste: Onkel Ramón, der Fischer, kannte sie gut.']]}],
  diary:['A medianoche se encendió la portada de la feria. Paseé entre las casetas y los farolillos. Lola, una bailaora de flamenco, me enseñó a bailar mientras su tío tocaba la guitarra. Comí churros y subí a la noria: desde arriba se veía el mar.','Um Mitternacht leuchtete das Tor der Feria auf. Ich bin zwischen den Festzelten und Lampions spazieren gegangen. Lola, eine Flamencotänzerin, hat mir das Tanzen gezeigt, während ihr Onkel Gitarre spielte. Ich habe Churros gegessen und bin mit dem Riesenrad gefahren: Von oben sah man das Meer.']},
 {id:'bus',num:'Episodio 7',t:'El autobús 612',de:'Der Bus 612',time:10,zones:['calle','bus'],
  insp:'Vorbild: die Überlandbusse, die Spaniens Dörfer verbinden.',
  intro:[['Es hora de salir del pueblo. El autobús va a la costa.','Es ist Zeit, das Dorf zu verlassen. Der Bus fährt an die Küste.'],['La parada de autobús está junto a la calle grande.','Die Bushaltestelle ist an der großen Straße.']],
  words:['la parada de autobús','el autobús','esperar','el billete','el conductor','el asiento','la ventanilla','el viaje','el timbre','bajar'],
  steps:[{f:'la parada de autobús',es:'Ve a la parada de autobús y espera.',de:'Geh zur Bushaltestelle und warte.'},
   {talk:'paco',es:'Saluda al conductor.',de:'Begrüße den Fahrer.',lines:[
    ['¡Hola! Soy Paco, el [conductor]. ¿Tienes [billete=el billete]? … ¡Perfecto!','Hallo! Ich bin Paco, der Fahrer. Hast du eine Fahrkarte? … Perfekt!'],
    ['Siéntate en un [asiento] junto a la [ventanilla]. El [viaje] dura un ratito.','Setz dich auf einen Platz am Fenster. Die Fahrt dauert ein Weilchen.'],
    ['Cuando quieras [bajar], pulsa el [timbre].','Wenn du aussteigen willst, drück die Klingel.']]},
   {f:'el asiento',es:'Siéntate en un asiento.',de:'Setz dich auf einen Platz.'},
   {f:'la ventanilla',es:'Mira por la ventanilla.',de:'Schau aus dem Fenster.',say:'Olivos, montañas… y al fondo, ¡el mar!'},
   {f:'el timbre',es:'Pulsa el timbre para bajar en la costa.',de:'Drück die Klingel, um an der Küste auszusteigen.'},
   {go:'costa',es:'Baja del autobús en la costa.',de:'Steig an der Küste aus.'}],
  diary:['Hoy tomé el autobús 612. Esperé en la parada y Paco, el conductor, me pidió el billete. Me senté en un asiento junto a la ventanilla. El viaje fue precioso: al final se veía el mar. Pulsé el timbre para bajar en la costa.','Heute habe ich den Bus 612 genommen. Ich habe an der Haltestelle gewartet, und Paco, der Fahrer, wollte meine Fahrkarte sehen. Ich habe mich ans Fenster gesetzt. Die Fahrt war wunderschön: Am Ende sah man das Meer. Ich habe die Klingel gedrückt, um an der Küste auszusteigen.']},
 {id:'playa',num:'',t:'La playa',de:'Der Strand',time:12,zones:['playa'],
  insp:'Vorbild: Nerja an der Costa del Sol – mit dem Balcón de Europa, einem Aussichtsbalkon über dem Mittelmeer, Palmen an der Promenade und kleinen Buchten.',
  intro:[['El autobús para junto al paseo marítimo. Huele a sal.','Der Bus hält an der Strandpromenade. Es riecht nach Salz.'],['Delante de ti: el mar, azul y enorme.','Vor dir: das Meer, blau und riesig.']],
  words:['la playa','el mar','el sol','el socorrista','la bandera','nadar','la ola','la concha','el castillo de arena','la gaviota'],
  steps:[{f:'la playa',es:'Baja a la playa.',de:'Geh hinunter zum Strand.',say:'¡El mar! Nunca lo había visto tan azul.'},
   {talk:'pablo',es:'Habla con el socorrista.',de:'Sprich mit dem Rettungsschwimmer.',lines:[
    ['¡Hola! Soy Pablo, el [socorrista]. Vigilo la [playa] desde mi silla alta.','Hallo! Ich bin Pablo, der Rettungsschwimmer. Ich bewache den Strand von meinem Hochsitz aus.'],
    ['Hoy la [bandera] es verde: puedes [nadar] en el [mar]. Pero cuidado con las [olas=la ola].','Heute ist die Flagge grün: Du darfst im Meer schwimmen. Aber Vorsicht mit den Wellen.'],
    ['Y ponte crema: aquí el [sol] es muy fuerte.','Und creme dich ein: Die Sonne ist hier sehr stark.']]},
   {f:'la bandera',es:'Mira la bandera.',de:'Schau dir die Flagge an.',say:'Verde: ¡se puede nadar!'},
   {f:'nadar',es:'Métete en el agua y nada un poco.',de:'Geh ins Wasser und schwimm ein bisschen.',say:'¡Qué fresquita está!'},
   {f:'la concha',es:'Busca una concha en la arena.',de:'Such eine Muschel im Sand.',say:'Si la escuchas, suena el mar.'},
   {f:'el castillo de arena',es:'Mira el castillo de arena.',de:'Schau dir die Sandburg an.',say:'Tiene cuatro torres y una bandera.'},
   {f:'la gaviota',es:'¿Quién grita así?',de:'Wer schreit denn da so?',say:'Una gaviota. ¡Quiere mi bocadillo!'},
   {talk:'pablo',es:'Habla otra vez con Pablo.',de:'Sprich noch einmal mit Pablo.',lines:[
    ['¿Carmen? Venía cada verano a mirar el mar desde el balcón.','Carmen? Sie kam jeden Sommer, um vom Aussichtsbalkon aufs Meer zu schauen.'],
    ['Pero quien mejor la conocía es el tío Ramón. Está en el puerto, al este de la playa.','Aber am besten kannte sie Onkel Ramón. Er ist im Hafen, östlich vom Strand.']]}],
  diary:['¡Hoy he visto el mar! Pablo, el socorrista, me dijo que con bandera verde se puede nadar, pero hay que tener cuidado con las olas. Encontré una concha, vi un castillo de arena y una gaviota casi me roba el bocadillo. El sol era muy fuerte.','Heute habe ich das Meer gesehen! Pablo, der Rettungsschwimmer, sagte, bei grüner Flagge darf man schwimmen, aber man muss mit den Wellen aufpassen. Ich habe eine Muschel gefunden, eine Sandburg gesehen, und eine Möwe hätte mir fast mein Brötchen geklaut. Die Sonne war sehr stark.']},
 {id:'puerto',num:'',t:'El puerto',de:'Der Hafen',time:18.5,zones:['puerto'],
  insp:'Vorbild: die kleinen Fischerhäfen an Andalusiens Küste – bunte Holzboote, Netze am Steg, Möwen.',
  intro:[['Al final de la playa está el puerto.','Am Ende des Strandes liegt der Hafen.'],['Los pescadores vuelven con sus barcas.','Die Fischer kommen mit ihren Booten zurück.']],
  words:['el puerto','el pescador','la barca','pescar','la red','el ancla','la balsa','el náufrago','la isla','el barco'],
  steps:[{f:'el puerto',es:'Ve al puerto, al este de la playa.',de:'Geh zum Hafen, östlich vom Strand.'},
   {talk:'ramon',es:'Habla con el tío Ramón.',de:'Sprich mit Onkel Ramón.',lines:[
    ['¡Hola, chaval! Soy Ramón. Soy [pescador=el pescador] desde hace cincuenta años.','Hallo, Kleiner! Ich bin Ramón. Ich bin seit fünfzig Jahren Fischer.'],
    ['Esa [barca] naranja es la mía. Cada noche salgo a [pescar].','Das orange Boot da ist meins. Jede Nacht fahre ich zum Fischen raus.'],
    ['Ahora tengo que arreglar la [red]. ¿Me la traes?','Jetzt muss ich das Netz flicken. Bringst du es mir?']]},
   {f:'la red',es:'Busca la red.',de:'Such das Netz.',say:'Pesa mucho… ¡y huele a pescado!'},
   {f:'el ancla',es:'Mira el ancla vieja.',de:'Schau dir den alten Anker an.'},
   {f:'la balsa',es:'¿Qué es eso, junto a la barca?',de:'Was ist das neben dem Boot?',say:'Una balsa vieja, hecha de troncos.'},
   {f:'pescar',es:'Intenta pescar en el muelle.',de:'Versuch, am Steg zu angeln.',say:'Nada… Hay que tener paciencia.'},
   {f:'la isla',es:'Mira por el catalejo.',de:'Schau durch das Fernrohr.',say:'A lo lejos se ve una isla pequeña.'},
   {talk:'ramon',es:'Habla otra vez con Ramón.',de:'Sprich noch einmal mit Ramón.',lines:[
    ['¿Sabes cómo empieza el libro de Carmen? El aviador está en el desierto, más solo que un [náufrago=el náufrago] en una [balsa].','Weißt du, wie Carmens Buch anfängt? Der Flieger ist in der Wüste, einsamer als ein Schiffbrüchiger auf einem Floß.'],
    ['Ese [barco] grande sale mañana. Pero tú, ve al faro esta noche: Faustino te espera.','Das große Schiff da fährt morgen ab. Aber du gehst heute Abend zum Leuchtturm: Faustino wartet auf dich.']]}],
  diary:['En el puerto conocí al tío Ramón, un pescador muy viejo. Cada noche sale con su barca a pescar. Le llevé la red y vi una balsa vieja. Ramón me recordó el principio del libro: el aviador estaba más solo que un náufrago en una balsa.','Im Hafen habe ich Onkel Ramón kennengelernt, einen sehr alten Fischer. Jede Nacht fährt er mit seinem Boot zum Fischen raus. Ich habe ihm das Netz gebracht und ein altes Floß gesehen. Ramón hat mich an den Anfang des Buches erinnert: Der Flieger war einsamer als ein Schiffbrüchiger auf einem Floß.']},
 {id:'faro',num:'',t:'El faro',de:'Der Leuchtturm',time:21.5,zones:['faro'],
  insp:'Vorbild: die rot-weißen Leuchttürme an Spaniens Mittelmeerküste, die nachts über die Felsen wachen.',
  intro:[['Cae la noche. Viene una tormenta.','Es wird Nacht. Ein Sturm zieht auf.'],['La luz del faro gira sobre el mar.','Das Licht des Leuchtturms kreist über dem Meer.']],
  words:['el faro','el farero','la tormenta','la niebla','iluminar','el rayo','la escalera','subir','el horizonte','la brújula'],
  steps:[{f:'el faro',es:'Ve al faro, al oeste de la playa.',de:'Geh zum Leuchtturm, westlich vom Strand.'},
   {talk:'faustino',es:'Habla con Faustino, el farero.',de:'Sprich mit Faustino, dem Leuchtturmwärter.',lines:[
    ['Buenas noches. Soy Faustino, el [farero].','Guten Abend. Ich bin Faustino, der Leuchtturmwärter.'],
    ['Esta noche viene una [tormenta]. Con [niebla=la niebla], los barcos no ven nada.','Heute Nacht kommt ein Sturm. Bei Nebel sehen die Schiffe nichts.'],
    ['Por eso mi [faro] [ilumina=iluminar] el mar. Cada [rayo] de luz dice: «¡Cuidado, aquí hay rocas!»','Deshalb beleuchtet mein Leuchtturm das Meer. Jeder Lichtstrahl sagt: „Vorsicht, hier sind Felsen!"']]},
   {f:'la escalera',es:'Sube la escalera del faro.',de:'Steig die Treppe des Leuchtturms hinauf.',say:'Ciento veinte escalones… ¡uf!'},
   {f:'el horizonte',es:'Mira el horizonte.',de:'Schau zum Horizont.',say:'Allí el mar y el cielo se tocan.'},
   {f:'la brújula',es:'Mira la brújula de Faustino.',de:'Schau dir Faustinos Kompass an.',say:'La aguja señala el norte… hacia el campo.'},
   {talk:'faustino',es:'Habla otra vez con Faustino.',de:'Sprich noch einmal mit Faustino.',lines:[
    ['Tu abuela decía que mi trabajo se parece al del farolero del libro: cada noche enciendo una luz.','Deine Oma sagte, meine Arbeit ähnelt der des Laternenanzünders im Buch: Jede Nacht zünde ich ein Licht an.'],
    ['Ella siguió la [brújula] hacia el norte, hasta los campos de trigo. Allí vive un zorro. Toma el autobús.','Sie folgte dem Kompass nach Norden, bis zu den Weizenfeldern. Dort lebt ein Fuchs. Nimm den Bus.']]}],
  diary:['De noche subí la escalera del faro con Faustino, el farero. Venía una tormenta y había niebla. La luz del faro ilumina el mar: cada rayo avisa a los barcos. Miré el horizonte y la brújula: la aguja señala el norte, hacia el campo.','Nachts bin ich mit Faustino, dem Leuchtturmwärter, die Treppe des Leuchtturms hinaufgestiegen. Ein Sturm zog auf, und es war neblig. Das Licht des Leuchtturms beleuchtet das Meer: Jeder Strahl warnt die Schiffe. Ich habe zum Horizont und auf den Kompass geschaut: Die Nadel zeigt nach Norden, zum Land.']},
 {id:'campo',num:'Episodio 8',t:'El campo de trigo',de:'Das Weizenfeld',time:11,zones:['zorro'],
  insp:'Vorbild: La Mancha – Weizenfelder und die weißen Windmühlen von Consuegra auf dem Cerro Calderico.',
  intro:[['El autobús te lleva de la costa al campo: amplio y dorado, con molinos blancos en la colina.','Der Bus bringt dich von der Küste aufs Land: weit und golden, mit weißen Windmühlen auf dem Hügel.'],['Hace viento. En algún lugar vive un zorro.','Es ist windig. Irgendwo lebt ein Fuchs.']],
  words:['el campo','el molino','el viento','el trigo','el campo de trigo','dorado','el manzano','el zorro','domesticar','jugar'],
  steps:[{go:'campo',at:'la parada de autobús',es:'Toma el autobús al campo.',de:'Nimm den Bus aufs Land.'},
   {f:'el molino',es:'Mira el molino de viento.',de:'Schau dir die Windmühle an.',say:'¡Parece un gigante!'},
   {f:'el campo de trigo',es:'Camina hasta el campo de trigo.',de:'Geh bis zum Weizenfeld.',say:'Todo es dorado.'},
   {f:'el manzano',es:'Busca el manzano.',de:'Such den Apfelbaum.'},
   {talk:'zorro',es:'Habla con el zorro.',de:'Sprich mit dem Fuchs.',lines:[
    ['¡Eh! Aquí abajo, junto al [manzano]. Soy un [zorro].','He! Hier unten, beim Apfelbaum. Ich bin ein Fuchs.'],
    ['¿[Jugar] contigo? No puedo. Todavía no me has [domesticado=domesticar].','Mit dir spielen? Ich kann nicht. Du hast mich noch nicht gezähmt.'],
    ['Vuelve mañana a la misma hora. Mientras tanto, visita la granja de Lupe.','Komm morgen zur selben Stunde wieder. Besuch inzwischen Lupes Bauernhof.']]}],
  diary:['El campo es dorado y hace mucho viento. En la colina hay molinos que parecen gigantes. Debajo de un manzano conocí a un zorro. No quiere jugar conmigo: dice que primero tengo que domesticarlo.','Das Land ist golden, und es ist sehr windig. Auf dem Hügel stehen Windmühlen, die wie Riesen aussehen. Unter einem Apfelbaum habe ich einen Fuchs kennengelernt. Er will nicht mit mir spielen: Er sagt, zuerst muss ich ihn zähmen.']},
 {id:'granja',num:'Episodio 9',t:'La granja',de:'Der Bauernhof',time:13,zones:['granja'],
  insp:'Vorbild: Bauernhöfe in Kastilien mit Schafen, Hühnern und Weiden.',
  intro:[['La granja de Lupe está cerca del camino.','Lupes Bauernhof liegt nah am Weg.'],['Se oyen gallinas y ovejas.','Man hört Hühner und Schafe.']],
  words:['la granja','la granjera','la vaca','la oveja','el cordero','la gallina','el huevo','la estaca','la cuerda','atar'],
  steps:[{talk:'lupe',es:'Habla con Lupe, la granjera.',de:'Sprich mit Lupe, der Bäuerin.',lines:[
    ['¡Hola! Soy Lupe, la [granjera]. Bienvenido a mi [granja].','Hallo! Ich bin Lupe, die Bäuerin. Willkommen auf meinem Bauernhof.'],
    ['Tengo una [vaca], muchas [ovejas=la oveja] y un [cordero] muy pequeño.','Ich habe eine Kuh, viele Schafe und ein ganz kleines Lamm.'],
    ['Por la noche [ato=atar] el cordero a una [estaca] con una [cuerda]. ¡Así no se pierde!','Nachts binde ich das Lamm mit einem Seil an einen Pflock. So verläuft es sich nicht!']]},
   {f:'la vaca',es:'Busca la vaca.',de:'Such die Kuh.'},
   {f:'el cordero',es:'Busca el cordero.',de:'Such das Lamm.',say:'Se parece al cordero de la caja.'},
   {f:'la gallina',es:'Mira las gallinas.',de:'Schau dir die Hühner an.',say:'Una gallina, un huevo… ¡y cuidado con el zorro!'},
   {f:'atar',es:'Ata el cordero a la estaca.',de:'Binde das Lamm an den Pflock.'}],
  diary:['En la granja de Lupe hay una vaca, ovejas, gallinas y un cordero pequeño. Las gallinas ponen huevos. Por la noche, Lupe ata el cordero a una estaca con una cuerda. Mañana vuelvo con el zorro, a la misma hora.','Auf Lupes Bauernhof gibt es eine Kuh, Schafe, Hühner und ein kleines Lamm. Die Hühner legen Eier. Nachts bindet Lupe das Lamm mit einem Seil an einen Pflock. Morgen gehe ich wieder zum Fuchs, zur selben Stunde.']},
 {id:'zorro',num:'Episodio 10',t:'El secreto del zorro',de:'Das Geheimnis des Fuchses',time:11,start:[303,0.5,PI],zones:['zorro'],
  insp:'Al día siguiente, a la misma hora. – Am nächsten Tag, zur selben Stunde.',
  intro:[['Al día siguiente, a la misma hora…','Am nächsten Tag, zur selben Stunde …'],['El zorro ya te está esperando.','Der Fuchs wartet schon auf dich.']],
  words:['el rito','la paciencia','crear lazos','el amigo','el secreto','el ojo','el corazón','lo esencial','invisible','responsable'],
  steps:[{talk:'zorro',es:'Saluda al zorro.',de:'Begrüße den Fuchs.',lines:[
    ['¡Has vuelto a la misma hora! Eso es un [rito].','Du bist zur selben Stunde zurückgekommen! Das ist ein Ritual.'],
    ['Domesticar quiere decir [crear lazos]. Pero hace falta mucha [paciencia].','Zähmen bedeutet, Bande zu knüpfen. Aber dafür braucht man viel Geduld.'],
    ['Siéntate en la hierba. Sin hablar. Poco a poco.','Setz dich ins Gras. Ohne zu reden. Ganz langsam.']]},
   {f:'la hierba',es:'Siéntate en la hierba, cerca del zorro.',de:'Setz dich ins Gras, nah beim Fuchs.',say:'…'},
   {talk:'zorro',es:'Habla con el zorro.',de:'Sprich mit dem Fuchs.',draw:5,lines:[
    ['Ahora somos [amigos=el amigo]. Te regalo mi [secreto].','Jetzt sind wir Freunde. Ich schenke dir mein Geheimnis.'],
    ['Lo importante no se ve con los [ojos=el ojo]. Se ve con el [corazón]. [Lo esencial] es [invisible].','Das Wichtige sieht man nicht mit den Augen. Man sieht es mit dem Herzen. Das Wesentliche ist unsichtbar.'],
    ['Eres [responsable] de lo que quieres. Toma: tu abuela me dio este dibujo. Ahora ve a la estación.','Du bist verantwortlich für das, was du liebst. Hier: Deine Oma hat mir diese Zeichnung gegeben. Jetzt geh zum Bahnhof.']]}],
  diary:['Volví con el zorro a la misma hora: es nuestro rito. Me senté en la hierba con paciencia. Ahora somos amigos. Su secreto: lo esencial es invisible a los ojos; solo se ve con el corazón. Me dio el quinto dibujo.','Ich bin zur selben Stunde zum Fuchs zurückgekehrt: Das ist unser Ritual. Ich habe mich geduldig ins Gras gesetzt. Jetzt sind wir Freunde. Sein Geheimnis: Das Wesentliche ist für die Augen unsichtbar; man sieht es nur mit dem Herzen. Er hat mir die fünfte Zeichnung gegeben.']},
 {id:'estacion',num:'Episodio 11',t:'La estación',de:'Der Bahnhof',time:16,zones:['estacion'],
  insp:'Vorbild: kleine Landbahnhöfe in La Mancha.',
  intro:[['Al norte del campo hay una pequeña estación.','Nördlich des Feldes liegt ein kleiner Bahnhof.'],['Desde aquí sale el tren hacia el sur: a la sierra… y al desierto.','Von hier fährt der Zug nach Süden: ins Gebirge … und in die Wüste.']],
  words:['la estación','el tren','la vía','el andén','el viajero','la maleta','la taquilla','el guardagujas','viajar','rápido'],
  steps:[{f:'la estación',es:'Ve a la estación, al norte.',de:'Geh zum Bahnhof, im Norden.'},
   {talk:'vias',es:'Habla con el guardagujas.',de:'Sprich mit dem Weichensteller.',lines:[
    ['Hola. Soy el [guardagujas]. Mando los [trenes=el tren] a la derecha o a la izquierda.','Hallo. Ich bin der Weichensteller. Ich schicke die Züge nach rechts oder nach links.'],
    ['¿Oyes eso? Es un tren [rápido]. Pasa por la [vía] como un trueno.','Hörst du das? Ein Schnellzug. Er rauscht über das Gleis wie Donner.'],
    ['Los [viajeros=el viajero] siempre tienen prisa. ¿Quieres [viajar] a la sierra? Compra el billete en la [taquilla].','Die Reisenden haben es immer eilig. Willst du ins Gebirge reisen? Kauf die Fahrkarte am Schalter.']]},
   {f:'el andén',es:'Espera en el andén.',de:'Warte auf dem Bahnsteig.'},
   {f:'la maleta',es:'Alguien olvidó una maleta…',de:'Jemand hat einen Koffer vergessen …',say:'Tiene una etiqueta: «Sierra Nevada».'},
   {f:'la taquilla',es:'Compra un billete en la taquilla.',de:'Kauf eine Fahrkarte am Schalter.'},
   {go:'tren',at:'la taquilla',es:'Sube al tren.',de:'Steig in den Zug.'}],
  diary:['En la estación conocí al guardagujas. Manda los trenes a la derecha o a la izquierda. Los viajeros siempre tienen prisa. Esperé en el andén, compré un billete en la taquilla y subí a un tren rápido hacia el sur.','Am Bahnhof habe ich den Weichensteller kennengelernt. Er schickt die Züge nach rechts oder links. Die Reisenden haben es immer eilig. Ich habe auf dem Bahnsteig gewartet, am Schalter eine Fahrkarte gekauft und bin in einen Schnellzug nach Süden gestiegen.']},
 {id:'tren',num:'',t:'El tren',de:'Der Zug',time:9.5,zones:['tren'],
  insp:'Vorbild: die Regionalzüge Andalusiens – durch Olivenhaine und Tunnel bis an den Fuß der Sierra Nevada.',
  intro:[['El tren cruza un mar de olivos.','Der Zug fährt durch ein Meer aus Olivenbäumen.'],['Un señor con gorra viene por el pasillo.','Ein Herr mit Mütze kommt den Gang entlang.']],
  words:['el vagón','el revisor','el destino','el retraso','el equipaje','el pasillo','el paisaje','el túnel'],
  steps:[{talk:'ernesto',es:'Enséñale el billete al revisor.',de:'Zeig dem Schaffner deine Fahrkarte.',lines:[
    ['Buenos días. Soy el [revisor]. ¿Su billete, por favor?','Guten Morgen. Ich bin der Schaffner. Ihre Fahrkarte, bitte?'],
    ['¿Su [destino=el destino]? La Sierra Nevada. Muy bien.','Ihr Reiseziel? Die Sierra Nevada. Sehr gut.'],
    ['Hoy vamos con diez minutos de [retraso]. ¡Lo siento!','Heute haben wir zehn Minuten Verspätung. Tut mir leid!'],
    ['Y por favor, no deje el [equipaje] en el [pasillo].','Und lassen Sie bitte das Gepäck nicht im Gang stehen.']]},
   {f:'el equipaje',es:'Pon el equipaje arriba.',de:'Leg das Gepäck nach oben.'},
   {f:'el paisaje',es:'Mira el paisaje por la ventana.',de:'Schau aus dem Fenster auf die Landschaft.',say:'Olivos, olivos y más olivos… y al fondo, montañas con nieve.'},
   {f:'el túnel',es:'¡Un túnel!',de:'Ein Tunnel!',say:'¡Qué oscuro! … Y otra vez luz.'},
   {f:'el vagón',es:'Ve al final del vagón.',de:'Geh ans Ende des Waggons.',say:'Vagón número tres. Aquí está mi asiento.'},
   {talk:'ernesto',es:'Habla otra vez con el revisor.',de:'Sprich noch einmal mit dem Schaffner.',lines:[
    ['Próxima estación: Sierra Nevada. Allí la espera Nuria, la guía. Conocía a Carmen.','Nächster Halt: Sierra Nevada. Dort wartet Nuria auf Sie, die Bergführerin. Sie kannte Carmen.'],
    ['Cuando quiera bajar, vaya a la puerta del [vagón].','Wenn Sie aussteigen wollen, gehen Sie zur Tür des Waggons.']]},
   {go:'montana',at:'#door-tren',es:'Baja del tren en la sierra.',de:'Steig in der Sierra aus.'}],
  diary:['Hoy viajé en tren. El revisor me pidió el billete y me preguntó mi destino: la Sierra Nevada. Íbamos con retraso. Puse el equipaje arriba, para no dejarlo en el pasillo, y miré el paisaje: olivos, un túnel oscuro y, al fondo, montañas con nieve.','Heute bin ich Zug gefahren. Der Schaffner wollte meine Fahrkarte sehen und fragte nach meinem Reiseziel: die Sierra Nevada. Wir hatten Verspätung. Ich habe das Gepäck nach oben gelegt, damit es nicht im Gang steht, und mir die Landschaft angeschaut: Olivenbäume, ein dunkler Tunnel und dahinter Berge mit Schnee.']},
 {id:'montana',num:'',t:'La sierra',de:'Das Gebirge',time:10,zones:['montana'],
  insp:'Vorbild: die Sierra Nevada bei Granada – Wanderwege, Kiefernwälder, Wasserfälle zur Schneeschmelze, Steinböcke und Hütten.',
  intro:[['El aire es frío y limpio. Huele a pino.','Die Luft ist kalt und klar. Es riecht nach Kiefern.'],['Arriba, en los picos, todavía hay nieve.','Oben auf den Gipfeln liegt noch Schnee.']],
  words:['la sierra','la cabaña','el pino','el sendero','la cascada','la cabra','escalar','el mirador','el valle','la nieve'],
  steps:[{talk:'nuria',es:'Habla con Nuria, la guía.',de:'Sprich mit Nuria, der Bergführerin.',lines:[
    ['¡Hola! Soy Nuria. Bienvenido a la [sierra].','Hallo! Ich bin Nuria. Willkommen im Gebirge.'],
    ['Mi [cabaña=la cabaña] está allí, entre los [pinos=el pino]. Carmen dormía en ella cada verano.','Meine Hütte steht dort, zwischen den Kiefern. Carmen hat jeden Sommer darin geschlafen.'],
    ['Sigue el [sendero]. Pasa por la [cascada] y sube hasta la cima. ¡Buen camino!','Folge dem Wanderweg. Geh am Wasserfall vorbei und hinauf zum Gipfel. Gute Wanderung!']]},
   {f:'el sendero',es:'Sigue el sendero.',de:'Folge dem Wanderweg.'},
   {f:'la cascada',es:'Busca la cascada.',de:'Such den Wasserfall.',say:'La nieve se derrite y el agua cae con fuerza.'},
   {f:'la cabra',es:'¿Quién está en las rocas?',de:'Wer steht da auf den Felsen?',say:'¡Cabras! Saltan de roca en roca.'},
   {f:'escalar',es:'Escala la pared de roca.',de:'Kletter die Felswand hinauf.',say:'¡Uf! Despacio… paso a paso.'},
   {f:'el mirador',es:'Descansa en el mirador.',de:'Ruh dich am Aussichtspunkt aus.',say:'Desde aquí se ve todo el valle.'},
   {f:'la nieve',es:'Toca la nieve.',de:'Fass den Schnee an.',say:'¡Qué fría! Y estamos en verano…'}],
  diary:['En la sierra conocí a Nuria, la guía. Tiene una cabaña entre los pinos, donde dormía la abuela. Seguí el sendero, pasé por una cascada, vi cabras en las rocas y tuve que escalar un poco. Desde el mirador se ve todo el valle. ¡Y arriba hay nieve!','Im Gebirge habe ich Nuria kennengelernt, die Bergführerin. Sie hat eine Hütte zwischen den Kiefern, in der Oma geschlafen hat. Ich bin dem Wanderweg gefolgt, an einem Wasserfall vorbei, habe Ziegen auf den Felsen gesehen und musste ein bisschen klettern. Vom Aussichtspunkt sieht man das ganze Tal. Und oben liegt Schnee!']},
 {id:'cima',num:'',t:'La cima y el eco',de:'Der Gipfel und das Echo',time:12.5,zones:['cima'],
  insp:'El principito, Kapitel XIX: Der kleine Prinz steigt auf einen hohen Berg. Er sieht nur spitze Felsen, ruft „Guten Tag!" – und nur das Echo antwortet. Vorbild für den Gipfel: der Mulhacén, mit 3.479 m der höchste Berg der Iberischen Halbinsel.',
  intro:[['Arriba solo hay rocas y cielo.','Oben gibt es nur Felsen und Himmel.'],['El principito también subió a una montaña muy alta…','Auch der kleine Prinz ist einmal auf einen sehr hohen Berg gestiegen …']],
  words:['el pico','puntiagudo','el águila','la cima','gritar','el eco','repetir','la imaginación'],
  steps:[{f:'el pico',es:'Lee el cartel del pico.',de:'Lies das Schild am Gipfel.',say:'Mulhacén: 3479 metros. ¡El pico más alto de la península!'},
   {talk:'andres',es:'Habla con el montañero.',de:'Sprich mit dem Bergsteiger.',lines:[
    ['¡Hola! Soy Andrés. Mira las rocas: todo es [puntiagudo] aquí arriba.','Hallo! Ich bin Andrés. Schau dir die Felsen an: Hier oben ist alles spitz.'],
    ['¿Ves el [águila]? Vive aquí, cerca de la [cima].','Siehst du den Adler? Er lebt hier, nah am Gipfel.']]},
   {f:'el águila',es:'Mira el águila.',de:'Schau dir den Adler an.',say:'Vuela sobre las rocas, sin miedo.'},
   {f:'gritar',es:'Sube a la cima y grita: «¡Buenos días!»',de:'Steig auf den Gipfel und ruf: „Guten Tag!"'},
   {f:'el eco',es:'Escucha el eco.',de:'Hör auf das Echo.',say:'«…días… días…» El eco solo repite lo que dices.'},
   {talk:'andres',es:'Habla otra vez con Andrés.',de:'Sprich noch einmal mit Andrés.',lines:[
    ['¿Has oído el [eco=el eco]? La montaña siempre [repite=repetir] lo que le dices.','Hast du das Echo gehört? Der Berg wiederholt immer, was du ihm sagst.'],
    ['En el libro, el principito pensó: «Los hombres no tienen [imaginación=la imaginación]. Repiten lo que se les dice».','Im Buch dachte der kleine Prinz: „Die Menschen haben keine Fantasie. Sie wiederholen, was man ihnen sagt."'],
    ['Tu camino sigue en el desierto. Baja a la estación y toma el tren.','Dein Weg geht in der Wüste weiter. Geh hinunter zum Bahnhof und nimm den Zug.']]},
   {go:'desierto',at:'la estación',es:'Toma el tren al desierto.',de:'Nimm den Zug in die Wüste.'}],
  diary:['Subí a la cima del Mulhacén. Todas las rocas eran puntiagudas y un águila volaba sobre nosotros. Grité «¡Buenos días!» y el eco lo repitió: «…días… días…». Como el principito, pensé: el eco no tiene imaginación, solo repite.','Ich bin auf den Gipfel des Mulhacén gestiegen. Alle Felsen waren spitz, und ein Adler flog über uns. Ich habe „Guten Tag!" gerufen, und das Echo hat es wiederholt: „… Tag … Tag …". Wie der kleine Prinz dachte ich: Das Echo hat keine Fantasie, es wiederholt nur.']},
 {id:'desierto',num:'Episodio 12',t:'El desierto',de:'Die Wüste',time:14,zones:['avion'],
  insp:'Vorbild: die Wüste von Tabernas in Almería – die einzige Wüste Europas.',
  intro:[['Después de la nieve, el calor. Arena, piedras y silencio.','Nach dem Schnee die Hitze. Sand, Steine und Stille.'],['A lo lejos ves un avión pequeño.','In der Ferne siehst du ein kleines Flugzeug.']],
  words:['el desierto','la arena','la duna','el avión','el aviador','la avería','el motor','reparar','el martillo','la sed'],
  steps:[{f:'la duna',es:'Sube a la duna.',de:'Steig auf die Düne.',say:'Arena, arena y más arena.'},
   {f:'el avión',es:'Ve hacia el avión.',de:'Geh zum Flugzeug.'},
   {talk:'aviador',es:'Habla con el aviador.',de:'Sprich mit dem Flieger.',lines:[
    ['¡Hola! ¿Tú aquí, en el [desierto]? Soy [aviador=el aviador]. Mi [avión] tiene una [avería].','Hallo! Du hier, in der Wüste? Ich bin Flieger. Mein Flugzeug hat eine Panne.'],
    ['El [motor] no funciona. ¿Me pasas el [martillo]? Está en la [arena], junto a la caja.','Der Motor läuft nicht. Gibst du mir den Hammer? Er liegt im Sand, bei der Kiste.']]},
   {f:'el martillo',es:'Busca el martillo.',de:'Such den Hammer.'},
   {f:'el motor',es:'Ayuda a reparar el motor.',de:'Hilf, den Motor zu reparieren.'},
   {talk:'aviador',es:'Habla otra vez con el aviador.',de:'Sprich noch einmal mit dem Flieger.',lines:[
    ['¡Gracias! Ya casi está. Pero tengo una [sed] terrible…','Danke! Fast geschafft. Aber ich habe schrecklichen Durst …'],
    ['Dicen que hay un pozo en el desierto. ¿Vamos a buscarlo?','Man sagt, es gibt einen Brunnen in der Wüste. Wollen wir ihn suchen?']]}],
  diary:['El desierto es enorme: arena, dunas y silencio. Conocí a un aviador. Su avión tiene una avería en el motor. Le pasé el martillo y lo reparamos juntos. Ahora tenemos sed y buscamos un pozo.','Die Wüste ist riesig: Sand, Dünen und Stille. Ich habe einen Flieger kennengelernt. Sein Flugzeug hat eine Panne am Motor. Ich habe ihm den Hammer gegeben, und wir haben ihn zusammen repariert. Jetzt haben wir Durst und suchen einen Brunnen.']},
 {id:'pozo',num:'Episodio 13',t:'El pozo y la serpiente',de:'Der Brunnen und die Schlange',time:19,zones:['pozo'],
  insp:'Vorbild: die Ramblas und Lehmhänge der Tabernas-Wüste im Abendlicht.',
  intro:[['Cae la tarde. El cielo se pone rosa.','Es wird Abend. Der Himmel färbt sich rosa.'],['El desierto esconde algo.','Die Wüste verbirgt etwas.']],
  words:['el pozo','la polea','el cubo','sacar','la canción','el muro','la piedra','la serpiente','el tesoro','esconder'],
  steps:[{f:'el pozo',es:'Busca el pozo y saca agua.',de:'Such den Brunnen und hol Wasser.',say:'La polea suena como una canción. Y en el cubo… ¡un dibujo!',draw:6},
   {f:'el muro',es:'Alguien te mira desde el muro de piedra.',de:'Jemand beobachtet dich von der Steinmauer aus.'},
   {talk:'serpiente',es:'Habla con la serpiente.',de:'Sprich mit der Schlange.',lines:[
    ['Psss… Soy una [serpiente]. ¿Buscas un [tesoro]?','Psss … Ich bin eine Schlange. Suchst du einen Schatz?'],
    ['El desierto [esconde=esconder] cosas bonitas. Un pozo… o una estrella.','Die Wüste verbirgt schöne Dinge. Einen Brunnen … oder einen Stern.'],
    ['Para ver las estrellas de verdad, sube al observatorio de la montaña.','Um die Sterne wirklich zu sehen, steig hinauf zur Sternwarte auf dem Berg.']]}],
  diary:['Al atardecer encontramos el pozo. Saqué agua con el cubo y la polea cantaba como una canción. En el cubo estaba el sexto dibujo. Una serpiente me dijo que el desierto esconde un tesoro.','Bei Sonnenuntergang haben wir den Brunnen gefunden. Ich habe mit dem Eimer Wasser geholt, und die Rolle sang wie ein Lied. Im Eimer lag die sechste Zeichnung. Eine Schlange hat mir gesagt, dass die Wüste einen Schatz verbirgt.']},
 {id:'observatorio',num:'Episodio 14',t:'El observatorio',de:'Die Sternwarte',time:22,zones:['observatorio'],
  insp:'Vorbild: das Observatorium Calar Alto in der Sierra de los Filabres, über 2.000 m hoch, nördlich der Tabernas-Wüste.',
  intro:[['Es de noche. En la montaña brillan las cúpulas blancas del observatorio.','Es ist Nacht. Auf dem Berg leuchten die weißen Kuppeln der Sternwarte.'],['Nunca has visto tantas estrellas.','Du hast noch nie so viele Sterne gesehen.']],
  words:['el observatorio','la astrónoma','el cielo','la noche','la luna','ver','el universo','brillar'],
  steps:[{f:'el observatorio',es:'Sube al observatorio.',de:'Geh hinauf zur Sternwarte.'},
   {talk:'luna',es:'Habla con la astrónoma.',de:'Sprich mit der Astronomin.',lines:[
    ['Buenas noches. Soy [astrónoma=la astrónoma]. Desde aquí [veo=ver] todo el [universo].','Guten Abend. Ich bin Astronomin. Von hier aus sehe ich das ganze Universum.'],
    ['Mira el [cielo]: la [luna] y las estrellas [brillan=brillar] como nunca.','Schau in den Himmel: Der Mond und die Sterne leuchten wie nie.'],
    ['Tu abuela me pidió algo: «Enséñale el asteroide B 612». Mira por el telescopio…','Deine Oma hat mich um etwas gebeten: „Zeig ihm den Asteroiden B 612." Schau durch das Teleskop …']]},
   {f:'el telescopio',es:'Mira por el telescopio.',de:'Schau durch das Teleskop.'},
   {go:'b612',es:'Viaja al asteroide B 612.',de:'Reise zum Asteroiden B 612.'}],
  diary:['Esta noche subí al observatorio. La astrónoma me enseñó el cielo: la luna y miles de estrellas que brillan. Miré por el telescopio y, de repente… ¡estaba en el asteroide B 612!','Heute Nacht bin ich zur Sternwarte hinaufgestiegen. Die Astronomin hat mir den Himmel gezeigt: den Mond und tausende leuchtende Sterne. Ich habe durch das Teleskop geschaut und plötzlich … war ich auf dem Asteroiden B 612!']},
 {id:'b612',num:'Episodio 15',t:'El asteroide B 612',de:'Der Asteroid B 612',zones:['b612'],
  insp:'Vorbild: die Vulkanlandschaft von Timanfaya auf Lanzarote – Lava, rote und schwarze Erde.',
  intro:[['Un planeta tan pequeño como una casa.','Ein Planet, so klein wie ein Haus.'],['Hay volcanes, una silla… y una flor.','Es gibt Vulkane, einen Stuhl … und eine Blume.']],
  words:['el volcán','activo','apagado','deshollinar','el brote','arrancar','el baobab','mover','la puesta de sol','triste'],
  steps:[{f:'el asteroide',es:'Mira el cartel.',de:'Schau dir das Schild an.',say:'¡Estoy en el asteroide B 612!'},
   {f:'el volcán',es:'Deshollina el volcán activo.',de:'Fege den aktiven Vulkan.'},
   {f:'apagado',es:'Mira el volcán apagado.',de:'Schau dir den erloschenen Vulkan an.',say:'Nunca se sabe… también lo deshollino.'},
   {f:'el brote',es:'Arranca el brote.',de:'Reiß den Trieb aus.',say:'Si no lo arranco, crecerá un baobab enorme.'},
   {f:'el baobab',es:'Mira el baobab.',de:'Schau dir den Affenbrotbaum an.'},
   {f:'la puesta de sol',es:'Mueve la silla y mira la puesta de sol.',de:'Rück den Stuhl und schau den Sonnenuntergang an.',say:'Cuando uno está triste, le gustan las puestas de sol.'}],
  diary:['En el asteroide B 612 hay tres volcanes: dos activos y uno apagado. Los deshollino cada mañana. Arranqué un brote de baobab. Si mueves la silla unos pasos, puedes ver otra puesta de sol.','Auf dem Asteroiden B 612 gibt es drei Vulkane: zwei aktive und einen erloschenen. Ich fege sie jeden Morgen. Ich habe einen Affenbrotbaum-Trieb ausgerissen. Wenn man den Stuhl ein paar Schritte rückt, kann man noch einen Sonnenuntergang sehen.']},
 {id:'rosa',num:'Episodio 16',t:'La rosa',de:'Die Rose',zones:['b612'],
  insp:'Die Rose des kleinen Prinzen – stolz, zerbrechlich und einzigartig.',
  intro:[['Junto a los volcanes vive una flor.','Neben den Vulkanen lebt eine Blume.'],['Es muy bonita… y lo sabe.','Sie ist sehr schön … und sie weiß es.']],
  words:['la flor','el perfume','orgulloso','la campana de cristal','el biombo','la corriente de aire','frágil','perdonar','feliz','el adiós'],
  steps:[{talk:'flor',es:'Habla con la flor.',de:'Sprich mit der Blume.',lines:[
    ['¡Ah! Por fin una visita. Soy una [flor] muy especial.','Ah! Endlich Besuch. Ich bin eine ganz besondere Blume.'],
    ['¿Hueles mi [perfume]? Soy un poco [orgullosa=orgulloso], lo sé.','Riechst du meinen Duft? Ich bin ein bisschen stolz, ich weiß.'],
    ['Por la noche tengo frío. ¿Me traes la [campana de cristal]? Y pon el [biombo] contra la [corriente de aire].','Nachts friere ich. Bringst du mir die Glasglocke? Und stell den Wandschirm gegen den Luftzug.']]},
   {f:'la campana de cristal',es:'Busca la campana de cristal.',de:'Such die Glasglocke.'},
   {f:'el biombo',es:'Pon el biombo.',de:'Stell den Wandschirm auf.'},
   {talk:'flor',es:'Despídete de la flor.',de:'Verabschiede dich von der Blume.',lines:[
    ['Gracias. Soy [frágil]… pero no se lo digas a nadie.','Danke. Ich bin zerbrechlich … aber sag es niemandem.'],
    ['[Perdóname=perdonar] si fui difícil. Sé [feliz].','Verzeih mir, wenn ich schwierig war. Sei glücklich.'],
    ['Ahora vete. Di [adiós=el adiós] rápido… Los pájaros te llevarán a otros planetas.','Jetzt geh. Sag schnell Lebewohl … Die Vögel bringen dich zu anderen Planeten.']]},
   {go:'rey',at:'la bandada de pájaros',es:'Vuela con los pájaros al siguiente planeta.',de:'Flieg mit den Vögeln zum nächsten Planeten.'}],
  diary:['La flor es orgullosa y tiene un perfume maravilloso. Por la noche le traje la campana de cristal y puse el biombo contra la corriente de aire. Es frágil. Al final me dijo: «Perdóname. Sé feliz». Le dije adiós.','Die Blume ist stolz und hat einen wunderbaren Duft. Abends habe ich ihr die Glasglocke gebracht und den Wandschirm gegen den Luftzug gestellt. Sie ist zerbrechlich. Am Ende sagte sie: „Verzeih mir. Sei glücklich." Ich habe Lebewohl gesagt.']},
 {id:'rey',num:'Episodio 17',t:'El rey',de:'Der König',zones:['rey'],
  insp:'Der erste Planet: ein König ohne Untertanen.',
  intro:[['Un planeta pequeño, cubierto por un manto enorme.','Ein kleiner Planet, bedeckt von einem riesigen Mantel.'],['En el trono hay un rey.','Auf dem Thron sitzt ein König.']],
  words:['el rey','el súbdito','ordenar','bostezar','obedecer','razonable','el manto','el trono','la corona','juzgar'],
  steps:[{talk:'rey',es:'Habla con el rey.',de:'Sprich mit dem König.',lines:[
    ['¡Ah, un [súbdito]! Acércate. Soy el [rey].','Ah, ein Untertan! Komm näher. Ich bin der König.'],
    ['Te [ordeno=ordenar] que te sientes. ¡Y no te atrevas a [bostezar]! … Bueno, sí: te ordeno bostezar.','Ich befehle dir, dich zu setzen. Und wage es nicht zu gähnen! … Na gut: Ich befehle dir zu gähnen.'],
    ['Todos me [obedecen=obedecer]. Pero soy [razonable]: solo ordeno cosas posibles.','Alle gehorchen mir. Aber ich bin vernünftig: Ich befehle nur Mögliches.']]},
   {f:'el manto',es:'Mira el manto del rey.',de:'Schau dir den Mantel des Königs an.',say:'¡Cubre todo el planeta!'},
   {f:'el trono',es:'Mira el trono.',de:'Schau dir den Thron an.'},
   {f:'la corona',es:'Busca la corona.',de:'Such die Krone.'},
   {talk:'rey',es:'Despídete del rey.',de:'Verabschiede dich vom König.',lines:[
    ['Te nombro juez. Puedes [juzgar] a la vieja rata… y después perdonarla. ¡Buen viaje!','Ich ernenne dich zum Richter. Du kannst die alte Ratte verurteilen … und ihr danach verzeihen. Gute Reise!']]},
   {go:'vanidoso',at:'la bandada de pájaros',es:'Vuela al siguiente planeta.',de:'Flieg zum nächsten Planeten.'}],
  diary:['El rey cree que todos son sus súbditos. Me ordenó bostezar. Dice que es razonable porque solo ordena cosas posibles. Su manto cubre todo el planeta.','Der König glaubt, alle seien seine Untertanen. Er hat mir befohlen zu gähnen. Er sagt, er sei vernünftig, weil er nur Mögliches befiehlt. Sein Mantel bedeckt den ganzen Planeten.']},
 {id:'vanidoso',num:'Episodio 18',t:'El vanidoso y el bebedor',de:'Der Eitle und der Trinker',zones:['vanidoso','bebedor'],
  insp:'Zwei kleine Planeten, zwei seltsame Bewohner.',
  intro:[['En este planeta vive alguien con un sombrero enorme.','Auf diesem Planeten lebt jemand mit einem riesigen Hut.'],['Te mira como si fueras su público.','Er schaut dich an, als wärst du sein Publikum.']],
  words:['el vanidoso','el admirador','aplaudir','saludar','admirar','el bebedor','la botella','lleno','vacío','la vergüenza'],
  steps:[{talk:'vanidoso',es:'Habla con el vanidoso.',de:'Sprich mit dem Eitlen.',lines:[
    ['¡Un [admirador]! Por fin. Soy el [vanidoso=el vanidoso].','Ein Bewunderer! Endlich. Ich bin der Eitle.'],
    ['Cuando [aplaudes=aplaudir], yo [saludo=saludar] con mi sombrero. ¡Venga, aplaude!','Wenn du klatschst, grüße ich mit meinem Hut. Los, klatsch!'],
    ['¿Me [admiras=admirar]? Di que sí.','Bewunderst du mich? Sag ja.']]},
   {f:'saludar',es:'Saluda con el sombrero.',de:'Grüß mit dem Hut.'},
   {go:'bebedor',at:'la bandada de pájaros',es:'Vuela al planeta siguiente.',de:'Flieg zum nächsten Planeten.'},
   {talk:'bebedor',es:'Habla con el bebedor.',de:'Sprich mit dem Trinker.',lines:[
    ['¿Qué hago? Bebo. Soy el [bebedor].','Was ich mache? Ich trinke. Ich bin der Trinker.'],
    ['Bebo para olvidar que tengo [vergüenza]… de beber.','Ich trinke, um zu vergessen, dass ich mich schäme … fürs Trinken.']]},
   {f:'la botella',es:'Mira las botellas.',de:'Schau dir die Flaschen an.',say:'Unas están llenas…'},
   {f:'vacío',es:'¿Y las otras?',de:'Und die anderen?',say:'…y otras están vacías.'},
   {go:'negocios',at:'la bandada de pájaros',es:'Vuela al planeta siguiente.',de:'Flieg zum nächsten Planeten.'}],
  diary:['El vanidoso solo quiere admiradores: cuando aplaudo, saluda con el sombrero. El bebedor tiene botellas llenas y botellas vacías. Bebe para olvidar su vergüenza. Las personas mayores son muy raras.','Der Eitle will nur Bewunderer: Wenn ich klatsche, grüßt er mit dem Hut. Der Trinker hat volle und leere Flaschen. Er trinkt, um seine Scham zu vergessen. Die Erwachsenen sind sehr seltsam.']},
 {id:'negocios',num:'Episodio 19',t:'El hombre de negocios',de:'Der Geschäftsmann',zones:['negocios'],
  insp:'Ein Planet voller Zahlen.',
  intro:[['Un señor cuenta y cuenta sin levantar la cabeza.','Ein Herr zählt und zählt, ohne aufzusehen.']],
  words:['el hombre de negocios','ocupado','serio','contar','el millón','poseer','rico','útil','el papel','el cajón'],
  steps:[{talk:'negocios',es:'Habla con el hombre de negocios.',de:'Sprich mit dem Geschäftsmann.',lines:[
    ['Tres y dos, cinco… ¡Estoy muy [ocupado]! Soy un [hombre de negocios].','Drei und zwei, fünf … Ich bin sehr beschäftigt! Ich bin ein Geschäftsmann.'],
    ['Soy un hombre [serio]. [Cuento=contar] estrellas: quinientos [millones=el millón].','Ich bin ein ernsthafter Mann. Ich zähle Sterne: fünfhundert Millionen.'],
    ['Las [poseo=poseer]. Así soy [rico]. ¿Que si soy [útil]? ¡Qué pregunta tan rara!','Ich besitze sie. So bin ich reich. Ob ich nützlich bin? Was für eine seltsame Frage!']]},
   {f:'el papel',es:'Mira sus papeles.',de:'Schau dir seine Papiere an.',say:'Solo números…'},
   {f:'el cajón',es:'Abre el cajón.',de:'Öffne die Schublade.',say:'Más papeles con más números.'},
   {f:'la estrella',es:'Mira una estrella de cerca.',de:'Schau dir einen Stern von Nahem an.',say:'Una estrella no es de nadie.'},
   {go:'farolero',at:'la bandada de pájaros',es:'Vuela al planeta siguiente.',de:'Flieg zum nächsten Planeten.'}],
  diary:['El hombre de negocios está siempre ocupado. Es muy serio: cuenta estrellas, quinientos millones. Dice que las posee y que así es rico. Guarda los números en un papel dentro de un cajón. ¿Para qué sirve eso?','Der Geschäftsmann ist immer beschäftigt. Er ist sehr ernst: Er zählt Sterne, fünfhundert Millionen. Er sagt, er besitze sie und sei so reich. Die Zahlen bewahrt er auf einem Zettel in einer Schublade auf. Wozu soll das gut sein?']},
 {id:'farolero',num:'Episodio 20',t:'El farolero',de:'Der Laternenanzünder',zones:['farolero'],
  insp:'Der kleinste Planet: Hier dauert ein Tag eine Minute.',
  intro:[['Luz. Oscuridad. Luz. Oscuridad.','Licht. Dunkelheit. Licht. Dunkelheit.'],['Aquí un día dura muy poco.','Hier dauert ein Tag sehr kurz.']],
  words:['el farolero','el farol','encender','apagar','la consigna','el día','el minuto','cansado','dormir','fiel'],
  steps:[{talk:'farolero',es:'Habla con el farolero.',de:'Sprich mit dem Laternenanzünder.',lines:[
    ['¡Buenos días! … ¡Buenas noches! Perdona, soy el [farolero].','Guten Morgen! … Gute Nacht! Entschuldige, ich bin der Laternenanzünder.'],
    ['Es la [consigna]: [enciendo=encender] el [farol] por la noche y lo [apago=apagar] por la mañana.','So lautet die Anweisung: Abends zünde ich die Laterne an, morgens lösche ich sie.'],
    ['Aquí un [día] dura un [minuto]. Estoy [cansado]… quiero [dormir]. Pero soy [fiel] a la consigna.','Hier dauert ein Tag eine Minute. Ich bin müde … ich will schlafen. Aber ich bin der Anweisung treu.']]},
   {f:'el farol',es:'Enciende el farol.',de:'Zünde die Laterne an.'},
   {f:'el minuto',es:'Mira el reloj de arena.',de:'Schau auf die Sanduhr.',say:'Un minuto… y ya es de noche otra vez.'},
   {go:'geografo',at:'la bandada de pájaros',es:'Vuela al último planeta.',de:'Flieg zum letzten Planeten.'}],
  diary:['El farolero enciende y apaga su farol sin parar. Es la consigna. En su planeta, un día dura un minuto. Está muy cansado y quiere dormir, pero es fiel. Es el único que no piensa solo en sí mismo.','Der Laternenanzünder zündet seine Laterne an und löscht sie, ohne Pause. So lautet die Anweisung. Auf seinem Planeten dauert ein Tag eine Minute. Er ist sehr müde und will schlafen, aber er ist treu. Er ist der Einzige, der nicht nur an sich selbst denkt.']},
 {id:'geografo',num:'Episodio 21',t:'El geógrafo',de:'Der Geograph',zones:['geografo'],
  insp:'Ein Gelehrter, der die Welt nur aus Büchern kennt.',
  intro:[['Un señor mayor escribe en un libro enorme.','Ein älterer Herr schreibt in ein riesiges Buch.']],
  words:['el geógrafo','el explorador','el océano','el río','la montaña','la ciudad','efímero','el mapa','apuntar','la Tierra'],
  steps:[{talk:'geografo',es:'Habla con el geógrafo.',de:'Sprich mit dem Geographen.',lines:[
    ['¡Un [explorador]! Siéntate. Soy [geógrafo=el geógrafo].','Ein Entdecker! Setz dich. Ich bin Geograph.'],
    ['Sé dónde están los [océanos=el océano], los [ríos=el río], las [montañas=la montaña] y las [ciudades=la ciudad]. Pero nunca salgo de aquí.','Ich weiß, wo die Ozeane, Flüsse, Berge und Städte sind. Aber ich gehe nie von hier weg.'],
    ['Las flores no las apunto: son [efímeras=efímero]. Te aconsejo visitar la [Tierra].','Blumen schreibe ich nicht auf: Sie sind vergänglich. Ich rate dir, die Erde zu besuchen.']]},
   {f:'el mapa',es:'Mira el mapa.',de:'Schau dir die Karte an.'},
   {f:'apuntar',es:'Apunta algo en su libro.',de:'Schreib etwas in sein Buch.',say:'Apunto: «Una rosa. Efímera… y única».'},
   {go:'desierto',at:'la bandada de pájaros',es:'Vuelve a la Tierra, al desierto.',de:'Kehr zur Erde zurück, in die Wüste.'}],
  diary:['El geógrafo sabe dónde están los océanos, los ríos, las montañas y las ciudades, pero nunca sale de su planeta. No apunta las flores porque son efímeras. Pensé en la rosa. Me aconsejó visitar la Tierra… y volví.','Der Geograph weiß, wo die Ozeane, Flüsse, Berge und Städte sind, aber er verlässt nie seinen Planeten. Blumen schreibt er nicht auf, weil sie vergänglich sind. Ich musste an die Rose denken. Er hat mir geraten, die Erde zu besuchen … und ich bin zurückgekehrt.']},
 {id:'epilogo',num:'Epílogo',t:'Las estrellas que ríen',de:'Die Sterne, die lachen',time:23,start:[-299,0.5,PI],zones:['avion'],
  insp:'Zurück in der Wüste, unter dem Sternenhimmel von Almería.',
  intro:[['Vuelves al desierto. Es de noche.','Du kehrst in die Wüste zurück. Es ist Nacht.'],['El aviador te está esperando junto al avión.','Der Flieger wartet beim Flugzeug auf dich.']],
  words:['volver','el cascabel','la risa','reír','el regalo','el misterio','el amanecer','el principito'],
  steps:[{talk:'aviador',es:'Habla con el aviador.',de:'Sprich mit dem Flieger.',draw:7,lines:[
    ['¡Has [vuelto=volver]! Ya reparé el avión. Mira el cielo…','Du bist zurück! Ich habe das Flugzeug repariert. Schau in den Himmel …'],
    ['¿Lo oyes? Las estrellas suenan como un [cascabel]. Es como una [risa].','Hörst du es? Die Sterne klingen wie ein Glöckchen. Wie ein Lachen.'],
    ['Tu abuela decía que una estrella [ríe=reír] para quien sabe mirar. Este es su último [regalo]: el séptimo dibujo.','Deine Oma sagte, ein Stern lacht für den, der zu schauen weiß. Das ist ihr letztes Geschenk: die siebte Zeichnung.'],
    ['Ahora entiendes el [misterio]. Al [amanecer] volveré a volar.','Jetzt verstehst du das Geheimnis. Bei Tagesanbruch fliege ich wieder los.'],
    ['Y tú… ya puedes leer «El [principito=el principito]» en español.','Und du … kannst jetzt „Der kleine Prinz" auf Spanisch lesen.']]}],
  diary:['He vuelto al desierto. Esta noche las estrellas suenan como un cascabel, como una risa. Una de ellas ríe para mí. El último regalo de la abuela era el séptimo dibujo. Ahora entiendo el misterio… y ya puedo leer «El principito».','Ich bin in die Wüste zurückgekehrt. Heute Nacht klingen die Sterne wie ein Glöckchen, wie ein Lachen. Einer von ihnen lacht für mich. Omas letztes Geschenk war die siebte Zeichnung. Jetzt verstehe ich das Geheimnis … und ich kann „Der kleine Prinz" lesen.']},
].concat(STORY2,STORY3);
// Kurze Sätze
// Kurze Sätze, wenn eine Figur gerade nichts mit der Geschichte zu tun hat
const IDLE={gomez:['¡Buenos días! Toby y yo paseamos por la plaza.','Guten Morgen! Toby und ich gehen über den Platz.'],rosa:['¡Fruta fresca del día!','Frisches Obst vom Tag!'],tomas:['¿Un café? Hoy hace un día precioso.','Einen Kaffee? Heute ist ein herrlicher Tag.'],
 bruno:['¡El pan está recién hecho!','Das Brot ist frisch gebacken!'],flora:['Las rosas están preciosas hoy.','Die Rosen sind heute wunderschön.'],olga:['Chss… aquí se lee en silencio.','Psst … hier wird leise gelesen.'],pio:['Buenas. Hoy la farmacia está tranquila.','Guten Tag. Heute ist es ruhig in der Apotheke.'],
 paco:['¡Agárrate bien!','Gut festhalten!'],zorro:['Vuelve a la misma hora…','Komm zur selben Stunde wieder …'],lupe:['¡Las gallinas han puesto muchos huevos hoy!','Die Hühner haben heute viele Eier gelegt!'],vias:['Otro tren. Siempre con prisa.','Noch ein Zug. Immer in Eile.'],
 luna:['Mira hacia arriba. Siempre hay algo nuevo.','Schau nach oben. Es gibt immer etwas Neues.'],aviador:['Este motor… ¡siempre lo mismo!','Dieser Motor … immer dasselbe!'],serpiente:['Psss…','Psss …'],flor:['¿Me riegas un poco?','Gießt du mich ein bisschen?'],
 rey:['¡Silencio! El rey piensa.','Ruhe! Der König denkt nach.'],vanidoso:['¿Me admiras?','Bewunderst du mich?'],bebedor:['…','…'],negocios:['¡Estoy ocupado!','Ich bin beschäftigt!'],farolero:['¡Buenas noches! … ¡Buenos días!','Gute Nacht! … Guten Morgen!'],geografo:['Cuéntame algo de tu viaje.','Erzähl mir etwas von deiner Reise.'],
 ines:['En mi clase se aprende jugando.','In meiner Klasse lernt man beim Spielen.'],manolo:['¿Otra tapa? ¡Invita la casa!','Noch eine Tapa? Geht aufs Haus!'],lola:['¡Olé! La feria dura toda la noche.','Olé! Die Feria dauert die ganze Nacht.'],
 pablo:['Hoy la bandera está verde.','Heute ist die Flagge grün.'],ramon:['El mar da y el mar quita.','Das Meer gibt, und das Meer nimmt.'],faustino:['La luz del faro nunca duerme.','Das Licht des Leuchtturms schläft nie.'],
 ernesto:['Próxima estación… ¡ya lo verá!','Nächster Halt … Sie werden schon sehen!'],nuria:['El sendero empieza aquí. ¡Buen camino!','Der Wanderweg beginnt hier. Gute Wanderung!'],andres:['Aquí arriba se respira mejor.','Hier oben atmet man besser.']};
// Episoden automatisch nummerieren
{let n=1,m=1,o=1;STORY.forEach(c=>{if(c.season===3)c.num='Temporada 3 · Episodio '+(o++);else if(c.season===2)c.num='Temporada 2 · Episodio '+(m++);else if(c.id!=='prologo'&&c.id!=='epilogo')c.num='Episodio '+(n++)})}
Object.assign(IDLE,IDLE2,IDLE3);
const IX=id=>STORY.findIndex(c=>c.id===id);
// Wann welche Region / Tür offen ist (Index der Episode, in der man zum ersten Mal hinkommt)
const UNLOCK={pueblo:IX('plaza'),panaderia:IX('panaderia'),farmacia:IX('panaderia')+1,biblioteca:IX('biblioteca'),colegio:IX('colegio'),bar:IX('bar'),feria:IX('feria'),costa:IX('bus'),campo:IX('campo'),tren:IX('estacion'),montana:IX('tren'),desierto:IX('cima'),b612:IX('observatorio'),rey:IX('rosa'),vanidoso:IX('rey'),bebedor:IX('vanidoso'),negocios:IX('vanidoso'),farolero:IX('negocios'),geografo:IX('farolero'),
 ciudad:IX('s2llegada'),piso:IX('s2piso'),super:IX('s2super'),ayto:IX('s2ayto'),banco:IX('s2banco'),libreria:IX('s2entrevista'),metro:IX('s2metro'),salud:IX('s2salud'),ropa:IX('s2ropa'),gym:IX('s2gym'),radio:IX('s2radio'),comisaria:IX('s2comisaria'),civico:IX('s2reunion')};
if(CL_ON)Object.assign(UNLOCK,{valpo:IX('s3valpo'),casamer:IX('s3once'),atacama:IX('s3atacama')});
// Alte Spielstände (vor der Erweiterung) auf die neuen Episoden umrechnen
const OLD_IDS=['prologo','plaza','mercado','cafe','panaderia','parque','biblioteca','bus','campo','granja','zorro','estacion','desierto','pozo','observatorio','b612','rosa','rey','vanidoso','negocios','farolero','geografo','epilogo'];
function migrateStory(st){if(!st)return st;if(st.v!==3&&st.v!==4&&st.v!==5){const id=OLD_IDS[Math.min(st.ch||0,OLD_IDS.length-1)];const mid=OLD_IDS[Math.min(st.max==null?st.ch||0:st.max,OLD_IDS.length-1)];
 st.ch=IX(id);st.max=IX(mid);if(id==='campo'&&st.step>0)st.step++;st.v=3}
 if(st.v===3){if(st.fin){st.fin=false;st.ch=IX('s2llegada');st.step=0;st.max=st.ch;st.needStart=true}st.v=4}
 // Staffel 3 (Chile): wer Staffel 2 schon beendet hat, macht dort weiter
 if(st.v===4&&CL_ON){if(st.fin){st.fin=false;st.ch=IX('s3valpo');st.step=0;st.max=st.ch;st.needStart=true}st.v=5}return st}

// Oberfläche in der Muttersprache: [de, es, en, fr, pt, it]
const UI={
 loading:['Das Dorf wird gebaut …','Construyendo el pueblo…','Building the village…','Construction du village…','Construindo a vila…','Costruendo il paese…'],
 loadErr:['Fehler beim Laden','Error al cargar','Loading error','Erreur de chargement','Erro ao carregar','Errore di caricamento'],
 tap:['Tippen','Toca','Tap','Touche','Toque','Tocca'],
 later:['Das kommt später in der Geschichte.','Eso llega más adelante en la historia.','That comes later in the story.','Cela viendra plus tard dans l’histoire.','Isso vem mais tarde na história.','Questo arriva più avanti nella storia.'],
 newGoal:['Neues Ziel: ','Nuevo objetivo: ','New goal: ','Nouvel objectif : ','Novo objetivo: ','Nuovo obiettivo: '],
 goal:['Ziel: ','Objetivo: ','Goal: ','Objectif : ','Objetivo: ','Obiettivo: '],
 curGoal:['Aktuelles Ziel','Objetivo actual','Current goal','Objectif actuel','Objetivo atual','Obiettivo attuale'],
 cpTitle:['Episode wählen','Elegir episodio','Choose episode','Choisir un épisode','Escolher episódio','Scegli episodio'],
 cpText:['Jede Episode ist ein Checkpoint. Du kannst jede erreichte Episode von vorn spielen – deine gelernten Wörter und Zeichnungen bleiben erhalten.','Cada episodio es un punto de control. Puedes repetir cualquier episodio que ya hayas alcanzado; tus palabras y dibujos se conservan.','Every episode is a checkpoint. You can replay any episode you have reached – your learned words and drawings are kept.','Chaque épisode est un point de sauvegarde. Tu peux rejouer tout épisode déjà atteint – tes mots et tes dessins sont conservés.','Cada episódio é um ponto de controle. Você pode jogar de novo qualquer episódio já alcançado – suas palavras e desenhos continuam salvos.','Ogni episodio è un checkpoint. Puoi rigiocare ogni episodio già raggiunto: parole imparate e disegni restano salvati.'],
 youHere:['du bist gerade hier (Ziel {a} von {b})','estás aquí (objetivo {a} de {b})','you are here (goal {a} of {b})','tu es ici (objectif {a} sur {b})','você está aqui (objetivo {a} de {b})','sei qui (obiettivo {a} di {b})'],
 fromHere:['Von hier','Desde aquí','From here','D’ici','Daqui','Da qui'],
 saveTitle:['Spielstand','Partida guardada','Saved game','Sauvegarde','Jogo salvo','Salvataggio'],
 saveText:['Dein Fortschritt wird automatisch in diesem Browser gespeichert. Um auf einem anderen Gerät oder Browser weiterzuspielen, nimm deinen Spielstand mit – als Code oder als Datei.','Tu progreso se guarda automáticamente en este navegador. Para seguir en otro dispositivo o navegador, llévate tu partida como código o como archivo.','Your progress is saved automatically in this browser. To continue on another device or browser, take your save with you – as a code or a file.','Ta progression est enregistrée automatiquement dans ce navigateur. Pour continuer sur un autre appareil, emporte ta sauvegarde – sous forme de code ou de fichier.','Seu progresso é salvo automaticamente neste navegador. Para continuar em outro aparelho ou navegador, leve seu jogo salvo – como código ou arquivo.','I tuoi progressi vengono salvati automaticamente in questo browser. Per continuare su un altro dispositivo, porta con te il salvataggio – come codice o come file.'],
 saveTake:['Mitnehmen','Llevar','Take along','Emporter','Levar','Portare con te'],
 noProgress:['Noch kein Fortschritt','Todavía sin progreso','No progress yet','Pas encore de progression','Ainda sem progresso','Nessun progresso ancora'],
 words:['Wörter','palabras','words','mots','palavras','parole'],
 learnedS:['gelernt','aprendidas','learned','appris','aprendidas','imparate'],
 drawings:['Zeichnungen','dibujos','drawings','dessins','desenhos','disegni'],
 copy:['Code kopieren','Copiar código','Copy code','Copier le code','Copiar código','Copia codice'],
 saveFile:['Als Datei speichern','Guardar como archivo','Save as file','Enregistrer en fichier','Salvar como arquivo','Salva come file'],
 load:['Laden','Cargar','Load','Charger','Carregar','Carica'],
 loadText:['Code hier einfügen oder eine Spielstand-Datei wählen. Der Spielstand in diesem Browser wird dabei ersetzt.','Pega aquí el código o elige un archivo de partida. La partida de este navegador se reemplazará.','Paste a code here or choose a save file. The save in this browser will be replaced.','Colle un code ici ou choisis un fichier de sauvegarde. La sauvegarde de ce navigateur sera remplacée.','Cole um código aqui ou escolha um arquivo. O jogo salvo neste navegador será substituído.','Incolla qui un codice o scegli un file di salvataggio. Il salvataggio di questo browser verrà sostituito.'],
 loadCode:['Code laden','Cargar código','Load code','Charger le code','Carregar código','Carica codice'],
 chooseFile:['Datei wählen','Elegir archivo','Choose file','Choisir un fichier','Escolher arquivo','Scegli file'],
 copied:['Kopiert!','¡Copiado!','Copied!','Copié !','Copiado!','Copiato!'],
 selected:['Markiert – jetzt Strg+C','Seleccionado: ahora Ctrl+C','Selected – now Ctrl+C','Sélectionné – fais Ctrl+C','Selecionado – agora Ctrl+C','Selezionato – ora Ctrl+C'],
 badCode:['Das ist kein gültiger Spielstand-Code.','Ese código de partida no es válido.','That is not a valid save code.','Ce code de sauvegarde n’est pas valide.','Esse código não é válido.','Questo codice non è valido.'],
 sure:['Wirklich ersetzen? Nochmal tippen','¿Reemplazar de verdad? Pulsa otra vez','Really replace? Tap again','Vraiment remplacer ? Touche encore','Substituir mesmo? Toque de novo','Sostituire davvero? Tocca di nuovo'],
 found:['Gefunden','Encontrado','Found','Trouvé','Encontrado','Trovato'],
 start0:['Anfang','Inicio','Start','Début','Início','Inizio'],
 saveLoad:['Spielstand laden','Cargar partida','Load game','Charger une partie','Carregar jogo','Carica partita'],
 saveBtn:['Spielstand mitnehmen / laden','Llevar / cargar partida','Take / load save','Emporter / charger','Levar / carregar jogo','Porta / carica salvataggio'],
 saveHere:['Wird in diesem Browser gespeichert – für jede Lernsprache getrennt.','Se guarda en este navegador, por separado para cada idioma.','Saved in this browser – separately for each language you learn.','Enregistré dans ce navigateur – séparément pour chaque langue apprise.','Salvo neste navegador – separado para cada idioma que você aprende.','Salvato in questo browser – separatamente per ogni lingua che impari.'],
 newGame:['Neu beginnen','Empezar de nuevo','Start over','Recommencer','Recomeçar','Ricomincia'],
 newSure:['Sicher? Fortschritt wird gelöscht – nochmal tippen','¿Seguro? Se borrará el progreso: pulsa otra vez','Sure? Progress will be deleted – tap again','Sûr ? La progression sera effacée – touche encore','Tem certeza? O progresso será apagado – toque de novo','Sicuro? I progressi verranno cancellati – tocca di nuovo'],
 newWords:['{n} neue Wörter in dieser Episode','{n} palabras nuevas en este episodio','{n} new words in this episode','{n} nouveaux mots dans cet épisode','{n} palavras novas neste episódio','{n} parole nuove in questo episodio'],
 rev5first:['Erst 5 Wörter wiederholen','Repasar antes 5 palabras','Review 5 words first','Réviser d’abord 5 mots','Revisar 5 palavras antes','Ripassa prima 5 parole'],
 doneText:['Diese Wörter hast du in dieser Episode gelernt – tippe eins an, um es noch einmal zu hören.','Estas son las palabras de este episodio: toca una para oírla otra vez.','These are the words from this episode – tap one to hear it again.','Voici les mots de cet épisode – touche-en un pour le réécouter.','Estas são as palavras deste episódio – toque numa para ouvir de novo.','Ecco le parole di questo episodio – toccane una per riascoltarla.'],
 practice5:['5 Wörter üben','Practicar 5 palabras','Practise 5 words','Pratiquer 5 mots','Praticar 5 palavras','Esercitati con 5 parole'],
 toEnd:['Zum Ende','Al final','To the end','Vers la fin','Para o final','Alla fine'],
 next:['Weiter','Seguir','Next','Suivant','Continuar','Avanti'],
 done:['Fertig','Listo','Done','Terminé','Pronto','Fatto'],
 s2endDe:['Ende der zweiten Staffel','Fin de la segunda temporada','End of season two','Fin de la deuxième saison','Fim da segunda temporada','Fine della seconda stagione'],
 s2endText:['Du kennst jetzt <b>{n}</b> Wörter, davon <b>{m}</b> aus B1/B2. Schau im Heft unter „Niveau“, wo du stehst.','Ahora conoces <b>{n}</b> palabras, <b>{m}</b> de ellas de nivel B1/B2. Mira en «Nivel» dónde estás.','You now know <b>{n}</b> words, <b>{m}</b> of them at B1/B2. Check “Level” in your notebook to see where you stand.','Tu connais maintenant <b>{n}</b> mots, dont <b>{m}</b> de niveau B1/B2. Regarde « Niveau » dans ton cahier.','Agora você conhece <b>{n}</b> palavras, <b>{m}</b> delas de nível B1/B2. Veja em “Nível” onde você está.','Ora conosci <b>{n}</b> parole, di cui <b>{m}</b> di livello B1/B2. Guarda in “Livello” a che punto sei.'],
 seeLevel:['Niveau ansehen','Ver nivel','See level','Voir le niveau','Ver nível','Vedi livello'],
 explore:['Weiter erkunden','Seguir explorando','Keep exploring','Continuer à explorer','Continuar explorando','Continua a esplorare'],
 end1Text:['Du kennst jetzt <b>{n}</b> Wörter. Ab jetzt ist alles frei: In jedem Ort gibt es noch mehr zu entdecken – in deinem eigenen Tempo.','Ya conoces <b>{n}</b> palabras. Ahora todo está abierto: en cada lugar hay más por descubrir, a tu ritmo.','You now know <b>{n}</b> words. Everything is open now: every place has more to discover – at your own pace.','Tu connais maintenant <b>{n}</b> mots. Tout est ouvert : chaque lieu cache encore des choses à découvrir, à ton rythme.','Agora você conhece <b>{n}</b> palavras. Tudo está liberado: cada lugar tem mais para descobrir, no seu ritmo.','Ora conosci <b>{n}</b> parole. Adesso è tutto aperto: in ogni luogo c’è altro da scoprire, con calma.'],
 s2teaser:['Und jetzt: <b>Staffel 2</b> – ein neues Leben in der Großstadt, mit über 230 Alltagswörtern auf B1/B2-Niveau.','Y ahora: <b>temporada 2</b>, una vida nueva en la gran ciudad, con más de 230 palabras cotidianas de nivel B1/B2.','And now: <b>season 2</b> – a new life in the big city, with over 230 everyday words at B1/B2 level.','Et maintenant : <b>saison 2</b> – une nouvelle vie en ville, avec plus de 230 mots du quotidien de niveau B1/B2.','E agora: <b>temporada 2</b> – uma vida nova na cidade grande, com mais de 230 palavras do dia a dia de nível B1/B2.','E ora: <b>stagione 2</b> – una nuova vita in città, con oltre 230 parole quotidiane di livello B1/B2.'],
 s2start:['Staffel 2 beginnen','Empezar la temporada 2','Start season 2','Commencer la saison 2','Começar a temporada 2','Inizia la stagione 2'],
 freeDe:['Freies Erkunden: In allen Orten gibt es mehr zu entdecken.','Exploración libre: en todos los lugares hay más por descubrir.','Free exploring: every place has more to discover.','Exploration libre : chaque lieu a encore des choses à découvrir.','Exploração livre: em todos os lugares há mais para descobrir.','Esplorazione libera: in ogni luogo c’è altro da scoprire.'],
 freeExplore:['Freies Erkunden','Exploración libre','Free exploring','Exploration libre','Exploração livre','Esplorazione libera'],
 wordsN:['{a} / {b} Wörter','{a} / {b} palabras','{a} / {b} words','{a} / {b} mots','{a} / {b} palavras','{a} / {b} parole'],
 goalOf:['Ziel {a} von {b}','objetivo {a} de {b}','goal {a} of {b}','objectif {a} sur {b}','objetivo {a} de {b}','obiettivo {a} di {b}'],
 nowhere:['Hier gibt es noch kein Ziel.','Todavía no hay destino.','No destination here yet.','Pas encore de destination.','Ainda não há destino.','Ancora nessuna destinazione.'],
 nextStop:['Wähle die nächste Haltestelle.','Elige la próxima parada.','Choose the next stop.','Choisis le prochain arrêt.','Escolha a próxima parada.','Scegli la prossima fermata.'],
 stayBus:['Noch im Bus bleiben','Seguir en el autobús','Stay on the bus','Rester dans le bus','Ficar no ônibus','Restare sull’autobus'],
 trainOnDe:['Der Zug fährt noch weiter – hier gibt es noch kein Ziel.','El tren sigue: todavía no hay destino.','The train goes on – no destination yet.','Le train continue – pas encore de destination.','O trem segue – ainda não há destino.','Il treno prosegue – ancora nessuna destinazione.'],
 nextHalt:['Wähle den nächsten Halt.','Elige la próxima estación.','Choose the next station.','Choisis la prochaine gare.','Escolha a próxima estação.','Scegli la prossima stazione.'],
 stayTrain:['Noch im Zug bleiben','Seguir en el tren','Stay on the train','Rester dans le train','Ficar no trem','Restare sul treno'],
 backEarth:['Zurück zur Erde','Volver a la Tierra','Back to Earth','Retour sur Terre','Voltar à Terra','Ritorno sulla Terra'],
 noGoal:['Noch kein Ziel.','Todavía no hay destino.','No destination yet.','Pas encore de destination.','Ainda sem destino.','Ancora nessuna meta.'],
 birds:['Die Vögel tragen dich weiter – wie den kleinen Prinzen.','Los pájaros te llevan más lejos, como al principito.','The birds carry you on – like the little prince.','Les oiseaux t’emportent plus loin – comme le petit prince.','Os pássaros levam você adiante – como o pequeno príncipe.','Gli uccelli ti portano lontano – come il piccolo principe.'],
 telescope:['Durch das Teleskop zu den Planeten aus dem Buch.','Por el telescopio, a los planetas del libro.','Through the telescope to the planets from the book.','Par le télescope, vers les planètes du livre.','Pelo telescópio até os planetas do livro.','Attraverso il telescopio verso i pianeti del libro.'],
 newWord:['Neues Wort: ','Palabra nueva: ','New word: ','Nouveau mot : ','Palavra nova: ','Parola nuova: '],
 listen:['Anhören','Escuchar','Listen','Écouter','Ouvir','Ascolta'],
 'pos.n':['Nomen','sustantivo','noun','nom','substantivo','sostantivo'],'pos.v':['Verb','verbo','verb','verbe','verbo','verbo'],'pos.a':['Adjektiv','adjetivo','adjective','adjectif','adjetivo','aggettivo'],'pos.d':['Wendung','expresión','phrase','locution','expressão','espressione'],'pos.f':['Ausdruck','expresión','expression','expression','expressão','espressione'],
 fem:[' · weiblich',' · femenino',' · feminine',' · féminin',' · feminino',' · femminile'],masc:[' · männlich',' · masculino',' · masculine',' · masculin',' · masculino',' · maschile'],neut:[' · sächlich',' · neutro',' · neuter',' · neutre',' · neutro',' · neutro'],
 elA:['(mit „el“ wegen betontem a-)','(con «el» por la a- tónica)','(with “el” because of the stressed a-)','(avec « el » à cause du a- accentué)','(com “el” por causa do a- tônico)','(con “el” per la a- tonica)'],
 extraWord:['Extra-Wort','Palabra extra','Extra word','Mot bonus','Palavra extra','Parola extra'],
 extraWords:['Extra-Wörter','Palabras extra','Extra words','Mots bonus','Palavras extras','Parole extra'],
 chap:['Kap.','cap.','ch.','chap.','cap.','cap.'],
 new:['Neu','Nueva','New','Nouveau','Nova','Nuova'],learned:['Gelernt','Aprendida','Learned','Appris','Aprendida','Imparata'],seen:['Gesehen','Vista','Seen','Vu','Vista','Vista'],
 know:['Kann ich schon','Ya me la sé','I know this','Je le sais déjà','Já sei','La so già'],
 anyAnswer:['Jede Antwort passt – wähle, was du sagen würdest.','Todas las respuestas valen: elige lo que dirías tú.','Every answer works – pick what you would say.','Toutes les réponses conviennent – choisis ce que tu dirais.','Todas as respostas valem – escolha o que você diria.','Ogni risposta va bene – scegli quella che diresti tu.'],
 close:['Schließen','Cerrar','Close','Fermer','Fechar','Chiudi'],
 noWords:['Noch keine Wörter zum Üben.','Todavía no hay palabras para practicar.','No words to practise yet.','Pas encore de mots à pratiquer.','Ainda não há palavras para praticar.','Ancora nessuna parola da ripassare.'],
 qTo:['Wie heißt das auf {L}?','¿Cómo se dice en {L}?','How do you say it in {L}?','Comment dit-on en {L} ?','Como se diz em {L}?','Come si dice in {L}?'],
 qMean:['Was bedeutet …','¿Qué significa…?','What does … mean?','Que veut dire…','O que significa…','Che cosa significa…'],
 qWrite:['Schreib es auf {L}','Escríbelo en {L}','Write it in {L}','Écris-le en {L}','Escreva em {L}','Scrivilo in {L}'],
 withArt:[' (mit Artikel)',' (con artículo)',' (with article)',' (avec article)',' (com artigo)',' (con articolo)'],
 check:['Prüfen','Comprobar','Check','Vérifier','Verificar','Controlla'],
 accents:['Achte auf die Akzente: ','Cuidado con los acentos: ','Watch the accents: ','Attention aux accents : ','Cuidado com os acentos: ','Attenzione agli accenti: '],
 rightArt:['Richtig! Mit Artikel: ','¡Bien! Con artículo: ','Right! With article: ','Juste ! Avec l’article : ','Certo! Com artigo: ','Giusto! Con articolo: '],
 right:['Richtig: ','Correcto: ','Correct: ','Bonne réponse : ','Certo: ','Giusto: '],
 goodJob:['Gut gemacht – die schwierigen kommen bald wieder.','Bien hecho: las difíciles volverán pronto.','Well done – the tricky ones will come back soon.','Bien joué – les difficiles reviendront bientôt.','Muito bem – as difíceis voltam logo.','Ben fatto – quelle difficili torneranno presto.'],
 allDone:['Alles wiederholt','Todo repasado','All reviewed','Tout est révisé','Tudo revisado','Tutto ripassato'],
 nothingDue:['Gerade ist nichts fällig. Spiel einfach weiter – die Wörter melden sich, wenn es Zeit ist.','Ahora no toca nada. Sigue jugando: las palabras volverán cuando sea el momento.','Nothing is due right now. Just keep playing – the words will come back when it’s time.','Rien à réviser pour l’instant. Continue à jouer – les mots reviendront au bon moment.','Nada para revisar agora. Continue jogando – as palavras voltam na hora certa.','Al momento non c’è niente da ripassare. Continua a giocare: le parole torneranno al momento giusto.'],
 'tab.level':['Niveau','Nivel','Level','Niveau','Nível','Livello'],'tab.help':['Hilfe','Ayuda','Help','Aide','Ajuda','Aiuto'],
 histText:['Die Geschichte – Episode für Episode.','La historia, episodio a episodio.','The story – episode by episode.','L’histoire – épisode par épisode.','A história – episódio por episódio.','La storia – episodio per episodio.'],
 hidden:['noch verborgen','todavía oculto','still hidden','encore caché','ainda oculto','ancora nascosto'],
 w5:['5 Wörter','5 palabras','5 words','5 mots','5 palavras','5 parole'],
 now:['jetzt','ahora','now','maintenant','agora','ora'],
 lvRow:['{s} gesehen · {l} gelernt · {n} im Spiel','{s} vistas · {l} aprendidas · {n} en el juego','{s} seen · {l} learned · {n} in the game','{s} vus · {l} appris · {n} dans le jeu','{s} vistas · {l} aprendidas · {n} no jogo','{s} viste · {l} imparate · {n} nel gioco'],
 lvIntro:['Dein Wortschatz-Meter. Gelb = gesehen, grün = gelernt (mindestens zweimal richtig wiederholt). Gelernte Wörter zählen fürs Niveau.','Tu medidor de vocabulario. Amarillo = vista, verde = aprendida (repasada bien al menos dos veces). Las aprendidas cuentan para el nivel.','Your vocabulary meter. Yellow = seen, green = learned (reviewed correctly at least twice). Learned words count towards your level.','Ton compteur de vocabulaire. Jaune = vu, vert = appris (révisé correctement au moins deux fois). Les mots appris comptent pour le niveau.','Seu medidor de vocabulário. Amarelo = vista, verde = aprendida (revisada certo pelo menos duas vezes). As aprendidas contam para o nível.','Il tuo misuratore di vocabolario. Giallo = vista, verde = imparata (ripassata bene almeno due volte). Le parole imparate contano per il livello.'],
 lvBase:['Grundwortschatz &amp; {B}','Vocabulario básico y {B}','Core vocabulary &amp; {B}','Vocabulaire de base et {B}','Vocabulário básico e {B}','Vocabolario di base e {B}'],
 lvBaseSub:['Staffel 1: Alltag (A1–A2) und die Wörter aus dem Buch','Temporada 1: vida diaria (A1–A2) y las palabras del libro','Season 1: everyday life (A1–A2) and the words from the book','Saison 1 : la vie quotidienne (A1–A2) et les mots du livre','Temporada 1: dia a dia (A1–A2) e as palavras do livro','Stagione 1: vita quotidiana (A1–A2) e le parole del libro'],
 lvB1Sub:['Staffel 2: Wohnen, Arbeit, Behörden, Einkaufen, Gesundheit','Temporada 2: vivienda, trabajo, trámites, compras, salud','Season 2: housing, work, paperwork, shopping, health','Saison 2 : logement, travail, démarches, courses, santé','Temporada 2: moradia, trabalho, burocracia, compras, saúde','Stagione 2: casa, lavoro, burocrazia, spesa, salute'],
 lvB2Sub:['Staffel 2: abstrakte Wörter, Verbindungswörter, feste Wendungen','Temporada 2: palabras abstractas, conectores, expresiones fijas','Season 2: abstract words, linking words, fixed phrases','Saison 2 : mots abstraits, connecteurs, expressions figées','Temporada 2: palavras abstratas, conectores, expressões fixas','Stagione 2: parole astratte, connettivi, espressioni fisse'],
 est:['Geschätzter Wortschatz','Vocabulario estimado','Estimated vocabulary','Vocabulaire estimé','Vocabulário estimado','Vocabolario stimato'],
 goalB2:['Ziel B2: ca. 4.000–4.500','Meta B2: unas 4000–4500','Goal B2: about 4,000–4,500','Objectif B2 : environ 4 000–4 500','Meta B2: cerca de 4.000–4.500','Obiettivo B2: circa 4.000–4.500'],
 estText:['Grob geschätzt: Ich nehme an, dass du mit A2 schon etwa 1.500 Wörter kennst. Dazu kommen deine hier gelernten B1/B2-Wörter ({b}) und ein Teil der Grundwörter, die für dich neu waren. Bis B2 fehlen dir noch etwa {left} Wörter.','Cálculo aproximado: supongo que con un A2 ya conoces unas 1500 palabras. A eso se suman tus palabras B1/B2 aprendidas aquí ({b}) y parte de las básicas que eran nuevas para ti. Para llegar al B2 te faltan unas {left} palabras.','A rough estimate: I assume that at A2 you already know about 1,500 words. Add the B1/B2 words you learned here ({b}) and some of the core words that were new to you. You still need about {left} words to reach B2.','Estimation grossière : je suppose qu’avec un A2 tu connais déjà environ 1 500 mots. S’y ajoutent les mots B1/B2 appris ici ({b}) et une partie des mots de base nouveaux pour toi. Il te manque encore environ {left} mots pour le B2.','Estimativa aproximada: suponho que com A2 você já conhece cerca de 1.500 palavras. Somam-se as palavras B1/B2 aprendidas aqui ({b}) e parte das básicas que eram novas para você. Faltam cerca de {left} palavras para o B2.','Stima approssimativa: presumo che con un A2 tu conosca già circa 1.500 parole. A queste si aggiungono le parole B1/B2 imparate qui ({b}) e una parte di quelle di base nuove per te. Per il B2 ti mancano ancora circa {left} parole.'],
 diaryEmpty:['Dein Tagebuch füllt sich am Ende jeder Episode.','Tu diario se llena al final de cada episodio.','Your diary fills up at the end of each episode.','Ton journal se remplit à la fin de chaque épisode.','Seu diário se enche no fim de cada episódio.','Il tuo diario si riempie alla fine di ogni episodio.'],
 search:['Suchen …','Buscar…','Search…','Rechercher…','Buscar…','Cerca…'],
 ppText:['Wörter aus dem Buch, die du schon kennst – Kapitel für Kapitel. So siehst du, welche Kapitel du jetzt gut lesen kannst.','Palabras del libro que ya conoces, capítulo a capítulo. Así ves qué capítulos ya puedes leer bien.','Words from the book you already know – chapter by chapter. See which chapters you can now read comfortably.','Les mots du livre que tu connais déjà – chapitre par chapitre. Tu vois quels chapitres tu peux maintenant bien lire.','Palavras do livro que você já conhece – capítulo por capítulo. Veja quais capítulos você já consegue ler bem.','Le parole del libro che già conosci – capitolo per capitolo. Vedi quali capitoli puoi leggere bene.'],
 ppSum:['<b>{a}</b> von {b} Buchwörtern gefunden','<b>{a}</b> de {b} palabras del libro encontradas','<b>{a}</b> of {b} book words found','<b>{a}</b> mots du livre trouvés sur {b}','<b>{a}</b> de {b} palavras do livro encontradas','<b>{a}</b> parole del libro trovate su {b}'],
 ready:['lesebereit','listo para leer','ready to read','prêt à lire','pronto para ler','pronto da leggere'],
 toFind:['+{n} noch zu entdecken','+{n} por descubrir','+{n} still to discover','+{n} à découvrir','+{n} para descobrir','+{n} da scoprire'],
 langTitle:['Sprachen','Idiomas','Languages','Langues','Idiomas','Lingue'],
 langText:['Wähle, welche Sprache du sprichst und welche du lernen möchtest. Jede Lernsprache hat ihren eigenen Spielstand.','Elige qué idioma hablas y cuál quieres aprender. Cada idioma tiene su propia partida.','Choose the language you speak and the one you want to learn. Each language you learn has its own save.','Choisis la langue que tu parles et celle que tu veux apprendre. Chaque langue apprise a sa propre sauvegarde.','Escolha o idioma que você fala e o que quer aprender. Cada idioma tem seu próprio jogo salvo.','Scegli la lingua che parli e quella che vuoi imparare. Ogni lingua ha il proprio salvataggio.'],
 iSpeak:['Ich spreche','Hablo','I speak','Je parle','Eu falo','Parlo'],iLearn:['Ich lerne','Aprendo','I’m learning','J’apprends','Estou aprendendo','Imparo'],
 reset:['Spielstand löschen','Borrar partida','Delete save','Effacer la sauvegarde','Apagar jogo salvo','Cancella salvataggio'],
 resetSure:['Wirklich löschen? Nochmal tippen.','¿Borrar de verdad? Pulsa otra vez.','Really delete? Tap again.','Vraiment effacer ? Touche encore.','Apagar mesmo? Toque de novo.','Cancellare davvero? Tocca di nuovo.'],
 'ear.none':['Mensch','Humano','Human','Humain','Humano','Umano'],'ear.blackcat':['Schwarze Katze','Gato negro','Black cat','Chat noir','Gato preto','Gatto nero'],'ear.cat':['Katze','Gato','Cat','Chat','Gato','Gatto'],'ear.rabbit':['Hase','Conejo','Rabbit','Lapin','Coelho','Coniglio'],'ear.bear':['Bär','Oso','Bear','Ours','Urso','Orso'],'ear.dog':['Hund','Perro','Dog','Chien','Cachorro','Cane'],'ear.mouse':['Maus','Ratón','Mouse','Souris','Rato','Topo'],'ear.fox':['Fuchs','Zorro','Fox','Renard','Raposa','Volpe'],
 skin:['Haut / Fell','Piel / pelaje','Skin / fur','Peau / pelage','Pele / pelo','Pelle / pelo'],hair:['Haare','Pelo','Hair','Cheveux','Cabelo','Capelli'],shirt:['Oberteil','Camiseta','Top','Haut','Camiseta','Maglia'],pants:['Hose','Pantalón','Trousers','Pantalon','Calça','Pantaloni'],ears:['Ohren','Orejas','Ears','Oreilles','Orelhas','Orecchie'],
 scarf:['Gelber Schal, wie der kleine Prinz','Bufanda amarilla, como el principito','Yellow scarf, like the little prince','Écharpe jaune, comme le petit prince','Cachecol amarelo, como o pequeno príncipe','Sciarpa gialla, come il piccolo principe'],
 continue:['Weiterspielen','Continuar','Continue','Continuer','Continuar','Continua'],
 pts:['<li>2 Staffeln · {n} Episoden</li><li>~10 Wörter pro Episode</li><li>Staffel 2: B1/B2-Alltag</li><li>echte Orte als Vorbild</li>','<li>2 temporadas · {n} episodios</li><li>~10 palabras por episodio</li><li>Temporada 2: vida diaria B1/B2</li><li>inspirado en lugares reales</li>','<li>2 seasons · {n} episodes</li><li>~10 words per episode</li><li>Season 2: everyday B1/B2</li><li>inspired by real places</li>','<li>2 saisons · {n} épisodes</li><li>~10 mots par épisode</li><li>Saison 2 : quotidien B1/B2</li><li>inspiré de lieux réels</li>','<li>2 temporadas · {n} episódios</li><li>~10 palavras por episódio</li><li>Temporada 2: dia a dia B1/B2</li><li>inspirado em lugares reais</li>','<li>2 stagioni · {n} episodi</li><li>~10 parole per episodio</li><li>Stagione 2: quotidiano B1/B2</li><li>ispirato a luoghi reali</li>'],
 tagline:['Deine Oma hat dir ein Haus in einem weißen Dorf in Spanien hinterlassen – und ein Buch, dem sieben Zeichnungen fehlen. Finde sie, Ort für Ort, Wort für Wort. Am Ende kannst du {B} auf {L} lesen.','Tu abuela te ha dejado una casa en un pueblo blanco de España y un libro al que le faltan siete dibujos. Encuéntralos, lugar a lugar, palabra a palabra. Al final podrás leer {B} en {L}.','Your grandmother has left you a house in a white village in Spain – and a book with seven drawings missing. Find them, place by place, word by word. In the end you’ll be able to read {B} in {L}.','Ta grand-mère t’a laissé une maison dans un village blanc d’Espagne – et un livre auquel il manque sept dessins. Retrouve-les, lieu après lieu, mot après mot. À la fin, tu pourras lire {B} en {L}.','Sua avó deixou para você uma casa numa vila branca da Espanha – e um livro sem sete desenhos. Encontre-os, lugar por lugar, palavra por palavra. No final você vai conseguir ler {B} em {L}.','Tua nonna ti ha lasciato una casa in un paesino bianco della Spagna – e un libro a cui mancano sette disegni. Ritrovali, luogo dopo luogo, parola dopo parola. Alla fine potrai leggere {B} in {L}.'],
 'ln.nds':['Plattdeutsch','bajo alemán','Low German','bas allemand','baixo-alemão','basso tedesco'],'ln.ja':['Japanisch','japonés','Japanese','japonais','japonês','giapponese'],
 'ln.zh':['Chinesisch','chino','Chinese','chinois','chinês','cinese'],'ln.ko':['Koreanisch','coreano','Korean','coréen','coreano','coreano'],
 'ln.nb':['Norwegisch','noruego','Norwegian','norvégien','norueguês','norvegese'],'ln.nl':['Niederländisch','neerlandés','Dutch','néerlandais','neerlandês','olandese'],
 'ln.pl':['Polnisch','polaco','Polish','polonais','polonês','polacco'],'ln.ru':['Russisch','ruso','Russian','russe','russo','russo'],
 'ln.tr':['Türkisch','turco','Turkish','turc','turco','turco'],'ln.id':['Indonesisch','indonesio','Indonesian','indonésien','indonésio','indonesiano'],
 'ln.ar':['Arabisch','árabe','Arabic','arabe','árabe','arabo'],'ln.hi':['Hindi','hindi','Hindi','hindi','híndi','hindi'],
 voiceT:['Stimme','Voz','Voice','Voix','Voz','Voce'],voiceAuto:['Automatisch (beste)','Automática (la mejor)','Automatic (best)','Automatique (la meilleure)','Automática (a melhor)','Automatica (la migliore)'],
 voiceTest:['Anhören','Escuchar','Listen','Écouter','Ouvir','Ascolta'],speed:['Tempo','Velocidad','Speed','Vitesse','Velocidade','Velocità'],slow:['langsam','lento','slow','lent','devagar','lento'],normalSp:['normal','normal','normal','normal','normal','normale'],
 voiceGood:['Stimmen mit ★ klingen am natürlichsten.','Las voces con ★ suenan más naturales.','Voices marked ★ sound the most natural.','Les voix marquées ★ sont les plus naturelles.','As vozes com ★ soam mais naturais.','Le voci con ★ suonano più naturali.'],
 voiceHint:['Für eine natürlichere Stimme: iPhone/Mac → Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → eine „Premium“- oder „Erweitert“-Stimme laden. Windows: im Browser Edge spielen („Natural“-Stimmen). Android: Google-Sprachausgabe → Sprachdaten installieren.','Para una voz más natural: iPhone/Mac → Ajustes → Accesibilidad → Contenido leído → Voces → descarga una voz «Premium» o «Mejorada». Windows: juega en Edge (voces «Natural»). Android: Servicios de voz de Google → Instalar datos de voz.','For a more natural voice: iPhone/Mac → Settings → Accessibility → Spoken Content → Voices → download a “Premium” or “Enhanced” voice. Windows: play in Edge (“Natural” voices). Android: Speech Services by Google → Install voice data.','Pour une voix plus naturelle : iPhone/Mac → Réglages → Accessibilité → Contenu énoncé → Voix → téléchargez une voix « Premium » ou « Améliorée ». Windows : jouez dans Edge (voix « Natural »). Android : Services vocaux Google → Installer les données vocales.','Para uma voz mais natural: iPhone/Mac → Ajustes → Acessibilidade → Conteúdo Falado → Vozes → baixe uma voz “Premium” ou “Melhorada”. Windows: jogue no Edge (vozes “Natural”). Android: Serviços de fala do Google → Instalar dados de voz.','Per una voce più naturale: iPhone/Mac → Impostazioni → Accessibilità → Contenuto letto ad alta voce → Voci → scarica una voce “Premium” o “Migliorata”. Windows: gioca in Edge (voci “Natural”). Android: Servizi di sintesi vocale Google → Installa dati vocali.'],
 orRom:['(Schrift oder Umschrift)','(escritura o transcripción)','(script or romanization)','(écriture ou transcription)','(escrita ou transcrição)','(scrittura o traslitterazione)'],
 'ln.es':['Spanisch','español','Spanish','espagnol','espanhol','spagnolo'],'ln.de':['Deutsch','alemán','German','allemand','alemão','tedesco'],'ln.en':['Englisch','inglés','English','anglais','inglês','inglese'],'ln.fr':['Französisch','francés','French','français','francês','francese'],'ln.pt':['Portugiesisch','portugués','Portuguese','portugais','português','portoghese'],'ln.it':['Italienisch','italiano','Italian','italien','italiano','italiano'],
 musicOff:['Musik aus','Apagar música','Music off','Couper la musique','Desligar música','Musica off'],musicOn:['Musik an','Activar música','Music on','Activer la musique','Ligar música','Musica on'],
 menu:['Menü','Menú','Menu','Menu','Menu','Menu'],langBtn:['Sprachen','Idiomas','Languages','Langues','Idiomas','Lingue'],
 langTitle:['Sprachen wählen','Elegir idiomas','Choose languages','Choisir les langues','Escolher idiomas','Scegli le lingue'],
 langHint:['Jede Lernsprache hat ihren eigenen Spielstand. Nach dem Wechsel lädt das Spiel kurz neu.','Cada idioma que aprendes tiene su propia partida. Al cambiar, el juego se recarga.','Each language you learn has its own save. The game reloads briefly after switching.','Chaque langue apprise a sa propre partie. Le jeu se recharge après le changement.','Cada idioma que você aprende tem seu próprio jogo salvo. O jogo recarrega ao trocar.','Ogni lingua che impari ha il suo salvataggio. Dopo il cambio il gioco si ricarica.'],
 soundOff:['Ton aus','Silenciar','Sound off','Couper le son','Desligar som','Audio off'],soundOn:['Ton an','Activar sonido','Sound on','Activer le son','Ligar som','Audio on'],
 bookBtn:['Heft (B)','Cuaderno (B)','Notebook (B)','Cahier (B)','Caderno (B)','Quaderno (B)'],revBtn:['Wiederholen (R)','Repasar (R)','Review (R)','Réviser (R)','Revisar (R)','Ripassa (R)'],sndBtn:['Ton (M)','Sonido (M)','Sound (M)','Son (M)','Som (M)','Audio (M)'],
 wordCard:['Wortkarte','Ficha de palabra','Word card','Fiche du mot','Ficha da palavra','Scheda parola'],talkBox:['Gespräch','Conversación','Conversation','Conversation','Conversa','Conversazione'],action:['Aktion','Acción','Action','Action','Ação','Azione'],jumpA:['Springen','Saltar','Jump','Sauter','Pular','Salta'],
 helpHtml:[
  '<h3>Steuerung</h3><p><b>WASD / Pfeiltasten</b> laufen · <b>Shift</b> rennen · <b>Leertaste</b> springen · <b>E / Enter</b> ansehen, sprechen · Maus ziehen oder <b>Z / X</b>: Kamera drehen · <b>B</b> Heft · <b>R</b> Wiederholen · <b>M</b> Ton. Am Handy: Joystick links, Knopf rechts.</p><h3>So funktioniert’s</h3><p>Oben links steht immer dein nächstes Ziel; der gelbe Stern zeigt, wohin. Nur Dinge, die zur Geschichte gehören, leuchten – so kommen die Wörter einzeln, in Ruhe. Nach jeder Episode schreibst du Tagebuch und kannst 5 Wörter üben. Danach gibt es dort Extra-Wörter zu entdecken.</p><h3>Wiederholen</h3><p>Der rote Zähler zeigt fällige Wörter. Eine Wiederholung hat höchstens 5 Wörter. Abstände: 10 Minuten, 1, 3, 7 und 16 Tage.</p>',
  '<h3>Controles</h3><p><b>WASD / flechas</b> caminar · <b>Shift</b> correr · <b>Espacio</b> saltar · <b>E / Intro</b> mirar, hablar · Arrastra el ratón o <b>Z / X</b>: girar la cámara · <b>B</b> cuaderno · <b>R</b> repasar · <b>M</b> sonido. En el móvil: joystick a la izquierda, botón a la derecha.</p><h3>Cómo funciona</h3><p>Arriba a la izquierda ves siempre tu próximo objetivo; la estrella amarilla indica adónde ir. Solo brillan las cosas de la historia: así las palabras llegan de una en una, con calma. Al final de cada episodio escribes tu diario y puedes practicar 5 palabras. Después hay palabras extra por descubrir.</p><h3>Repasar</h3><p>El contador rojo muestra las palabras pendientes. Cada repaso tiene como máximo 5 palabras. Intervalos: 10 minutos, 1, 3, 7 y 16 días.</p>',
  '<h3>Controls</h3><p><b>WASD / arrow keys</b> walk · <b>Shift</b> run · <b>Space</b> jump · <b>E / Enter</b> look, talk · Drag the mouse or <b>Z / X</b>: turn the camera · <b>B</b> notebook · <b>R</b> review · <b>M</b> sound. On a phone: joystick on the left, button on the right.</p><h3>How it works</h3><p>Your next goal is always shown at the top left; the yellow star shows where to go. Only things that belong to the story glow – so words come one at a time, calmly. After each episode you write your diary and can practise 5 words. Then there are extra words to discover.</p><h3>Review</h3><p>The red counter shows words that are due. A review has at most 5 words. Intervals: 10 minutes, 1, 3, 7 and 16 days.</p>',
  '<h3>Commandes</h3><p><b>WASD / flèches</b> marcher · <b>Maj</b> courir · <b>Espace</b> sauter · <b>E / Entrée</b> regarder, parler · Glisse la souris ou <b>Z / X</b> : tourner la caméra · <b>B</b> cahier · <b>R</b> réviser · <b>M</b> son. Sur mobile : joystick à gauche, bouton à droite.</p><h3>Comment ça marche</h3><p>En haut à gauche, tu vois toujours ton prochain objectif ; l’étoile jaune montre où aller. Seules les choses de l’histoire brillent – ainsi les mots arrivent un par un, tranquillement. À la fin de chaque épisode, tu écris ton journal et tu peux pratiquer 5 mots. Ensuite, il y a des mots bonus à découvrir.</p><h3>Réviser</h3><p>Le compteur rouge indique les mots à réviser. Une révision compte 5 mots au maximum. Intervalles : 10 minutes, 1, 3, 7 et 16 jours.</p>',
  '<h3>Controles</h3><p><b>WASD / setas</b> andar · <b>Shift</b> correr · <b>Espaço</b> pular · <b>E / Enter</b> olhar, falar · Arraste o mouse ou <b>Z / X</b>: girar a câmera · <b>B</b> caderno · <b>R</b> revisar · <b>M</b> som. No celular: joystick à esquerda, botão à direita.</p><h3>Como funciona</h3><p>No canto superior esquerdo aparece sempre seu próximo objetivo; a estrela amarela mostra para onde ir. Só brilham as coisas da história – assim as palavras chegam uma por uma, com calma. No fim de cada episódio você escreve seu diário e pode praticar 5 palavras. Depois há palavras extras para descobrir.</p><h3>Revisar</h3><p>O contador vermelho mostra as palavras pendentes. Cada revisão tem no máximo 5 palavras. Intervalos: 10 minutos, 1, 3, 7 e 16 dias.</p>',
  '<h3>Comandi</h3><p><b>WASD / frecce</b> camminare · <b>Shift</b> correre · <b>Spazio</b> saltare · <b>E / Invio</b> guardare, parlare · Trascina il mouse o <b>Z / X</b>: ruota la telecamera · <b>B</b> quaderno · <b>R</b> ripassa · <b>M</b> audio. Sul telefono: joystick a sinistra, pulsante a destra.</p><h3>Come funziona</h3><p>In alto a sinistra vedi sempre il prossimo obiettivo; la stella gialla indica dove andare. Brillano solo le cose della storia – così le parole arrivano una alla volta, con calma. Alla fine di ogni episodio scrivi il diario e puoi esercitarti con 5 parole. Poi ci sono parole extra da scoprire.</p><h3>Ripassare</h3><p>Il contatore rosso mostra le parole da ripassare. Ogni ripasso ha al massimo 5 parole. Intervalli: 10 minuti, 1, 3, 7 e 16 giorni.</p>'],
};
// Sätze im Spiel – erscheinen in der Lernsprache, mit Übersetzung in der Muttersprache: [de, es, en, fr, pt, it]
const TPH={
 talk:['sprechen','hablar','talk','parler','falar','parlare'],walkTo:['Ich gehe zu:','Voy a:','Going to:','Je vais vers :','Vou até:','Vado verso:'],look:['ansehen','mirar','look','regarder','olhar','guardare'],enter:['hineingehen','entrar','go in','entrer','entrar','entrare'],
 notyet:['Noch nicht …','Todavía no…','Not yet…','Pas encore…','Ainda não…','Non ancora…'],closed:['Es ist geschlossen.','Está cerrado.','It’s closed.','C’est fermé.','Está fechado.','È chiuso.'],
 noticket:['Ich habe noch keine Fahrkarte.','Todavía no tengo billete.','I don’t have a ticket yet.','Je n’ai pas encore de billet.','Ainda não tenho passagem.','Non ho ancora il biglietto.'],
 echo:['Guten Tag!','¡Buenos días!','Good morning!','Bonjour !','Bom dia!','Buongiorno!'],echo2:['… Tag …','…días…','…morning…','…jour…','…dia…','…giorno…'],
 start:['Los geht’s','Empezar','Start','Commencer','Começar','Inizia'],begin:['Los geht’s!','¡Empezar!','Let’s go!','C’est parti !','Vamos lá!','Cominciamo!'],
 completed:['geschafft','completado','completed','terminé','concluído','completato'],diary:['Mein Tagebuch','Mi diario','My diary','Mon journal','Meu diário','Il mio diario'],
 review:['Wiederholung','Repaso','Review','Révision','Revisão','Ripasso'],
 s2end:['Ende der zweiten Staffel','Fin de la temporada 2','End of season 2','Fin de la saison 2','Fim da temporada 2','Fine della stagione 2'],
 'done!':['Du hast es geschafft!','¡Lo has conseguido!','You did it!','Tu as réussi !','Você conseguiu!','Ce l’hai fatta!'],fin:['Ende','Fin','The end','Fin','Fim','Fine'],
 found7:['Du hast die sieben Zeichnungen gefunden','Has encontrado los siete dibujos','You have found the seven drawings','Tu as retrouvé les sept dessins','Você encontrou os sete desenhos','Hai trovato i sette disegni'],
 canRead:['Jetzt kannst du „Der kleine Prinz“ lesen.','Ya puedes leer «El principito».','Now you can read “The Little Prince”.','Tu peux maintenant lire « Le Petit Prince ».','Agora você já pode ler “O Pequeno Príncipe”.','Ora puoi leggere “Il Piccolo Principe”.'],
 book:['Der kleine Prinz','El principito','The Little Prince','Le Petit Prince','O Pequeno Príncipe','Il Piccolo Principe'],
 free:['Frei','Libre','Free','Libre','Livre','Libero'],exploreT:['Erkunde die Welt und entdecke mehr Wörter.','Explora y descubre más palabras.','Explore and discover more words.','Explore et découvre d’autres mots.','Explore e descubra mais palavras.','Esplora e scopri altre parole.'],
 waitBus:['Du wartest auf den Bus …','Esperas el autobús…','You wait for the bus…','Tu attends le bus…','Você espera o ônibus…','Aspetti l’autobus…'],
 whereTo:['Wohin fährst du?','¿Adónde vas?','Where are you going?','Où vas-tu ?','Para onde você vai?','Dove vai?'],notYet:['Noch nicht','Todavía no','Not yet','Pas encore','Ainda não','Non ancora'],
 nextStopT:['Nächste Haltestelle: ','Próxima parada: ','Next stop: ','Prochain arrêt : ','Próxima parada: ','Prossima fermata: '],
 'st.sierra':['Sierra Nevada','Sierra Nevada','Sierra Nevada','Sierra Nevada','Sierra Nevada','Sierra Nevada'],
 boardT:['Du steigst in den Zug …','Subes al tren…','You get on the train…','Tu montes dans le train…','Você entra no trem…','Sali sul treno…'],
 trainOn:['Der Zug fährt weiter …','El tren sigue su viaje…','The train continues…','Le train poursuit sa route…','O trem segue viagem…','Il treno prosegue…'],
 whereOff:['Wo steigst du aus?','¿Dónde bajas?','Where do you get off?','Où descends-tu ?','Onde você desce?','Dove scendi?'],
 nextStation:['Nächster Halt: ','Próxima estación: ','Next station: ','Prochaine gare : ','Próxima estação: ','Prossima stazione: '],
 earth:['Die Erde','La Tierra','The Earth','La Terre','A Terra','La Terra'],flyWhere:['Wohin fliegst du?','¿Adónde vuelas?','Where are you flying?','Où voles-tu ?','Para onde você voa?','Dove voli?'],toStars:['Zu den Sternen','Hacia las estrellas','To the stars','Vers les étoiles','Rumo às estrelas','Verso le stelle'],
 drawingN:['Zeichnung Nr. {n} von 7','Dibujo n.º {n} de 7','Drawing no. {n} of 7','Dessin n° {n} sur 7','Desenho nº {n} de 7','Disegno n. {n} di 7'],
 hello:['Hallo!','¡Hola!','Hello!','Salut !','Olá!','Ciao!'],you:['Du','Tú','You','Toi','Você','Tu'],
 great:['Sehr gut!','¡Muy bien!','Very good!','Très bien !','Muito bem!','Molto bene!'],almost:['Fast …','Casi…','Almost…','Presque…','Quase…','Quasi…'],perfect:['Perfekt!','¡Perfecto!','Perfect!','Parfait !','Perfeito!','Perfetto!'],
 'tab.story':['Geschichte','Historia','Story','Histoire','História','Storia'],'tab.diary':['Tagebuch','Diario','Diary','Journal','Diário','Diario'],'tab.words':['Wörter','Palabras','Words','Mots','Palavras','Parole'],
 notebook:['Mein Heft','Mi cuaderno','My notebook','Mon cahier','Meu caderno','Il mio quaderno'],jump:['Hüpf!','Salto','Jump','Saut','Pulo','Salto'],
 trainComes:['Da kommt ein Zug!','¡Viene un tren!','A train is coming!','Voilà un train !','Lá vem um trem!','Arriva un treno!'],
 season2:['Staffel 2','Temporada 2','Season 2','Saison 2','Temporada 2','Stagione 2'],episode:['Episode','Episodio','Episode','Épisode','Episódio','Episodio'],prologue:['Prolog','Prólogo','Prologue','Prologue','Prólogo','Prologo'],epilogue:['Epilog','Epílogo','Epilogue','Épilogue','Epílogo','Epilogo'],
 'reg.casa':['Mein Haus','Mi casa','My house','Ma maison','Minha casa','Casa mia'],'reg.piso':['Meine Wohnung','Mi piso','My flat','Mon appartement','Meu apartamento','Il mio appartamento'],
 'reg.costa':['Die Küste','La costa','The coast','La côte','O litoral','La costa'],'reg.radio':['Das Radio','La radio','The radio station','La radio','A rádio','La radio'],
 'reg.b612':['Der Asteroid B 612','El asteroide B 612','Asteroid B-612','L’astéroïde B 612','O asteroide B 612','L’asteroide B 612'],
 'reg.rey':['Der Planet des Königs','El planeta del rey','The king’s planet','La planète du roi','O planeta do rei','Il pianeta del re'],
 'reg.vanidoso':['Der Planet des Eitlen','El planeta del vanidoso','The vain man’s planet','La planète du vaniteux','O planeta do vaidoso','Il pianeta del vanitoso'],
 'reg.bebedor':['Der Planet des Säufers','El planeta del bebedor','The drinker’s planet','La planète du buveur','O planeta do bêbado','Il pianeta dell’ubriacone'],
 'reg.negocios':['Der Planet des Geschäftsmanns','El planeta del hombre de negocios','The businessman’s planet','La planète du businessman','O planeta do homem de negócios','Il pianeta dell’uomo d’affari'],
 'reg.farolero':['Der Planet des Laternenanzünders','El planeta del farolero','The lamplighter’s planet','La planète de l’allumeur de réverbères','O planeta do acendedor de lampiões','Il pianeta del lampionaio'],
 'reg.geografo':['Der Planet des Geografen','El planeta del geógrafo','The geographer’s planet','La planète du géographe','O planeta do geógrafo','Il pianeta del geografo'],
};
// Schilder in der Welt: [de, es, en, fr, pt, it]
const SIGNS={
 'AYUNTAMIENTO':['RATHAUS','AYUNTAMIENTO','TOWN HALL','MAIRIE','PREFEITURA','MUNICIPIO'],'PLAZA MAYOR':['MARKTPLATZ','PLAZA MAYOR','MAIN SQUARE','GRAND-PLACE','PRAÇA PRINCIPAL','PIAZZA GRANDE'],
 'CAFETERÍA':['CAFÉ','CAFETERÍA','CAFÉ','CAFÉ','CAFETERIA','CAFFÈ'],'MI CASA':['MEIN HAUS','MI CASA','MY HOUSE','MA MAISON','MINHA CASA','CASA MIA'],'PANADERÍA':['BÄCKEREI','PANADERÍA','BAKERY','BOULANGERIE','PADARIA','PANETTERIA'],
 'FARMACIA':['APOTHEKE','FARMACIA','PHARMACY','PHARMACIE','FARMÁCIA','FARMACIA'],'BIBLIOTECA':['BIBLIOTHEK','BIBLIOTECA','LIBRARY','BIBLIOTHÈQUE','BIBLIOTECA','BIBLIOTECA'],'PARQUE':['PARK','PARQUE','PARK','PARC','PARQUE','PARCO'],
 'ROSALEDA':['ROSENGARTEN','ROSALEDA','ROSE GARDEN','ROSERAIE','ROSEIRAL','ROSETO'],'EL CAMPO':['DAS LAND','EL CAMPO','THE COUNTRYSIDE','LA CAMPAGNE','O CAMPO','LA CAMPAGNA'],'TRIGO':['WEIZEN','TRIGO','WHEAT','BLÉ','TRIGO','GRANO'],
 'GRANJA':['BAUERNHOF','GRANJA','FARM','FERME','FAZENDA','FATTORIA'],'ESTACIÓN':['BAHNHOF','ESTACIÓN','STATION','GARE','ESTAÇÃO','STAZIONE'],'TAQUILLA':['FAHRKARTEN','TAQUILLA','TICKETS','GUICHET','BILHETERIA','BIGLIETTERIA'],
 '¡A VOLAR!':['AB IN DIE LUFT!','¡A VOLAR!','LET’S FLY!','EN VOL !','VAMOS VOAR!','SI VOLA!'],'COLEGIO':['SCHULE','COLEGIO','SCHOOL','ÉCOLE','ESCOLA','SCUOLA'],'BAR · TAPAS':['BAR · TAPAS','BAR · TAPAS','BAR · TAPAS','BAR · TAPAS','BAR · TAPAS','BAR · TAPAS'],
 'FERIA':['VOLKSFEST','FERIA','FAIR','FÊTE','FEIRA','FIERA'],'FERIA DE ABRIL':['APRILFEST','FERIA DE ABRIL','APRIL FAIR','FÊTE D’AVRIL','FEIRA DE ABRIL','FIERA D’APRILE'],'TABLAO FLAMENCO':['FLAMENCO-BÜHNE','TABLAO FLAMENCO','FLAMENCO STAGE','SCÈNE DE FLAMENCO','PALCO DE FLAMENCO','PALCO DI FLAMENCO'],
 'PLAYA':['STRAND','PLAYA','BEACH','PLAGE','PRAIA','SPIAGGIA'],'CHIRINGUITO':['STRANDBAR','CHIRINGUITO','BEACH BAR','PAILLOTE','QUIOSQUE','CHIOSCO'],'PUERTO':['HAFEN','PUERTO','HARBOUR','PORT','PORTO','PORTO'],
 'SENDERO → CIMA':['WANDERWEG → GIPFEL','SENDERO → CIMA','TRAIL → SUMMIT','SENTIER → SOMMET','TRILHA → CUME','SENTIERO → CIMA'],'MIRADOR':['AUSSICHTSPUNKT','MIRADOR','VIEWPOINT','BELVÉDÈRE','MIRANTE','BELVEDERE'],
 'ESTACIÓN CENTRAL':['HAUPTBAHNHOF','ESTACIÓN CENTRAL','CENTRAL STATION','GARE CENTRALE','ESTAÇÃO CENTRAL','STAZIONE CENTRALE'],'AVENIDA DEL RÍO':['FLUSS-ALLEE','AVENIDA DEL RÍO','RIVER AVENUE','AVENUE DU FLEUVE','AVENIDA DO RIO','VIALE DEL FIUME'],
 'BARRIO DEL RÍO':['FLUSSVIERTEL','BARRIO DEL RÍO','RIVER QUARTER','QUARTIER DU FLEUVE','BAIRRO DO RIO','QUARTIERE DEL FIUME'],'SUPERMERCADO':['SUPERMARKT','SUPERMERCADO','SUPERMARKET','SUPERMARCHÉ','SUPERMERCADO','SUPERMERCATO'],
 'BANCO DEL RÍO':['FLUSSBANK','BANCO DEL RÍO','RIVER BANK','BANQUE DU FLEUVE','BANCO DO RIO','BANCA DEL FIUME'],'LIBRERÍA EL ASTEROIDE':['BUCHHANDLUNG ASTEROID','LIBRERÍA EL ASTEROIDE','ASTEROID BOOKSHOP','LIBRAIRIE L’ASTÉROÏDE','LIVRARIA ASTEROIDE','LIBRERIA L’ASTEROIDE'],
 'MODA':['MODE','MODA','FASHION','MODE','MODA','MODA'],'CENTRO DE SALUD':['ARZTPRAXIS','CENTRO DE SALUD','HEALTH CENTRE','CENTRE DE SANTÉ','POSTO DE SAÚDE','AMBULATORIO'],'GIMNASIO':['FITNESSSTUDIO','GIMNASIO','GYM','SALLE DE SPORT','ACADEMIA','PALESTRA'],
 'POLICÍA':['POLIZEI','POLICÍA','POLICE','POLICE','POLÍCIA','POLIZIA'],'RADIO BARRIO':['VIERTELRADIO','RADIO BARRIO','NEIGHBOURHOOD RADIO','RADIO DU QUARTIER','RÁDIO DO BAIRRO','RADIO DI QUARTIERE'],'METRO':['U-BAHN','METRO','UNDERGROUND','MÉTRO','METRÔ','METRO'],
 'CENTRO CÍVICO':['BÜRGERZENTRUM','CENTRO CÍVICO','COMMUNITY CENTRE','MAISON DE QUARTIER','CENTRO COMUNITÁRIO','CENTRO CIVICO'],'FIESTA DEL LIBRO':['BÜCHERFEST','FIESTA DEL LIBRO','BOOK FESTIVAL','FÊTE DU LIVRE','FESTA DO LIVRO','FESTA DEL LIBRO'],
 'FIESTA DEL LIBRO · SÁBADO':['BÜCHERFEST · SAMSTAG','FIESTA DEL LIBRO · SÁBADO','BOOK FESTIVAL · SATURDAY','FÊTE DU LIVRE · SAMEDI','FESTA DO LIVRO · SÁBADO','FESTA DEL LIBRO · SABATO'],
 'PARQUE DEL RÍO':['FLUSSPARK','PARQUE DEL RÍO','RIVER PARK','PARC DU FLEUVE','PARQUE DO RIO','PARCO DEL FIUME'],'PLÁSTICO':['PLASTIK','PLÁSTICO','PLASTIC','PLASTIQUE','PLÁSTICO','PLASTICA'],'VIDRIO':['GLAS','VIDRIO','GLASS','VERRE','VIDRO','VETRO'],
 'PAPEL':['PAPIER','PAPEL','PAPER','PAPIER','PAPEL','CARTA'],'RESTO':['RESTMÜLL','RESTO','GENERAL WASTE','DÉCHETS','REJEITOS','INDIFFERENZIATA'],'¡ACTÚA POR EL CLIMA!':['HANDLE FÜRS KLIMA!','¡ACTÚA POR EL CLIMA!','ACT FOR THE CLIMATE!','AGIS POUR LE CLIMAT !','AJA PELO CLIMA!','AGISCI PER IL CLIMA!'],
 'FRUTA Y VERDURA':['OBST & GEMÜSE','FRUTA Y VERDURA','FRUIT & VEG','FRUITS ET LÉGUMES','FRUTAS E VERDURAS','FRUTTA E VERDURA'],'CAFÉ':['KAFFEE','CAFÉ','COFFEE','CAFÉ','CAFÉ','CAFFÈ'],'DESAYUNO':['FRÜHSTÜCK','DESAYUNO','BREAKFAST','PETIT-DÉJEUNER','CAFÉ DA MANHÃ','COLAZIONE'],
 '¡OFERTA 2×1!':['ANGEBOT 2 FÜR 1!','¡OFERTA 2×1!','OFFER 2 FOR 1!','OFFRE 2 POUR 1 !','OFERTA LEVE 2 PAGUE 1!','OFFERTA 2×1!'],'CONGELADOS':['TIEFKÜHL','CONGELADOS','FROZEN','SURGELÉS','CONGELADOS','SURGELATI'],
 'TRÁMITES →':['BEHÖRDENGÄNGE →','TRÁMITES →','PAPERWORK →','DÉMARCHES →','ATENDIMENTO →','PRATICHE →'],'PLAZO:':['FRIST:','PLAZO:','DEADLINE:','DÉLAI :','PRAZO:','SCADENZA:'],'3 MESES':['3 MONATE','3 MESES','3 MONTHS','3 MOIS','3 MESES','3 MESI'],
 'CUENTA JOVEN':['JUGENDKONTO','CUENTA JOVEN','YOUTH ACCOUNT','COMPTE JEUNE','CONTA JOVEM','CONTO GIOVANI'],'0 € comisiones':['0 € Gebühren','0 € comisiones','0 € fees','0 € de frais','0 € de tarifas','0 € commissioni'],'PRÉSTAMOS':['KREDITE','PRÉSTAMOS','LOANS','PRÊTS','EMPRÉSTIMOS','PRESTITI'],
 'para tu piso':['für deine Wohnung','para tu piso','for your flat','pour ton appart','para seu apê','per la tua casa'],'SE BUSCA':['GESUCHT','SE BUSCA','WANTED','ON RECRUTE','PRECISA-SE','CERCASI'],'LIBRERO/A':['BUCHHÄNDLER/IN','LIBRERO/A','BOOKSELLER','LIBRAIRE','LIVREIRO/A','LIBRAIO/A'],
 'tiempo parcial':['Teilzeit','tiempo parcial','part-time','temps partiel','meio período','part-time'],'HORARIO':['ÖFFNUNGSZEITEN','HORARIO','OPENING HOURS','HORAIRES','HORÁRIO','ORARIO'],'¿CIERRE?':['SCHLIESSUNG?','¿CIERRE?','CLOSING?','FERMETURE ?','FECHAMENTO?','CHIUSURA?'],
 'CONSULTA 3 · 9:15':['ZIMMER 3 · 9:15','CONSULTA 3 · 9:15','ROOM 3 · 9:15','CABINET 3 · 9 h 15','CONSULTÓRIO 3 · 9:15','STUDIO 3 · 9:15'],'PROBADOR':['UMKLEIDE','PROBADOR','FITTING ROOM','CABINE','PROVADOR','CAMERINO'],'REBAJAS':['SCHLUSSVERKAUF','REBAJAS','SALE','SOLDES','LIQUIDAÇÃO','SALDI'],
 'EN FORMA':['FIT','EN FORMA','FIT','EN FORME','EM FORMA','IN FORMA'],'SALUD = VIDA':['GESUNDHEIT = LEBEN','SALUD = VIDA','HEALTH = LIFE','SANTÉ = VIE','SAÚDE = VIDA','SALUTE = VITA'],'EN EL AIRE':['AUF SENDUNG','EN EL AIRE','ON AIR','À L’ANTENNE','NO AR','IN ONDA'],
 'SALVEMOS':['RETTET','SALVEMOS','SAVE','SAUVONS','SALVEMOS','SALVIAMO'],'EL ASTEROIDE':['DEN ASTEROIDEN','EL ASTEROIDE','THE ASTEROID','L’ASTÉROÏDE','O ASTEROIDE','L’ASTEROIDE'],'ANUNCIO':['ANZEIGE','ANUNCIO','ADVERT','ANNONCE','ANÚNCIO','ANNUNCIO'],'GRATIS':['GRATIS','GRATIS','FREE','GRATUIT','GRÁTIS','GRATIS'],
 'VENTAJAS  |  INCONVENIENTES':['VORTEILE  |  NACHTEILE','VENTAJAS  |  INCONVENIENTES','PROS  |  CONS','AVANTAGES  |  INCONVÉNIENTS','VANTAGENS  |  DESVANTAGENS','VANTAGGI  |  SVANTAGGI'],
 'el barrio se une  |  mucho trabajo':['das Viertel hält zusammen  |  viel Arbeit','el barrio se une  |  mucho trabajo','the neighbourhood unites  |  lots of work','le quartier s’unit  |  beaucoup de travail','o bairro se une  |  muito trabalho','il quartiere si unisce  |  tanto lavoro'],
 'vendemos libros  |  ¿y si llueve?':['wir verkaufen Bücher  |  und wenn es regnet?','vendemos libros  |  ¿y si llueve?','we sell books  |  what if it rains?','on vend des livres  |  et s’il pleut ?','vendemos livros  |  e se chover?','vendiamo libri  |  e se piove?'],
 'SÍ 42':['JA 42','SÍ 42','YES 42','OUI 42','SIM 42','SÌ 42'],'NO 9':['NEIN 9','NO 9','NO 9','NON 9','NÃO 9','NO 9'],'612 · PUEBLO ESTRELLA':['612 · STERNENDORF','612 · PUEBLO ESTRELLA','612 · STAR VILLAGE','612 · VILLAGE ÉTOILE','612 · VILA ESTRELA','612 · PAESE STELLA'],
};
// Deutsche Grundform, wenn die erste Bedeutung im Glossar nicht passt
const DEFIX={};

// Tägliche Wiederholung: Serie, Tagesziel, Statistik  [de, es, en, fr, pt, it]
Object.assign(UI,{
 srsTab:['Wiederholen','Repasar','Review','Réviser','Revisar','Ripassare'],
 dailyT:['Tägliche Runde','Repaso diario','Daily review','Révision du jour','Revisão diária','Ripasso quotidiano'],
 streak:['{n} Tage in Folge','{n} días seguidos','{n}-day streak','{n} jours d’affilée','{n} dias seguidos','{n} giorni di fila'],
 streak1:['1 Tag','1 día','1 day','1 jour','1 dia','1 giorno'],
 today:['heute {a} / {b} Wörter','hoy {a} / {b} palabras','today {a} / {b} words','aujourd’hui {a} / {b} mots','hoje {a} / {b} palavras','oggi {a} / {b} parole'],
 dueNow:['{n} fällig','{n} pendientes','{n} due','{n} à revoir','{n} para revisar','{n} da ripassare'],
 dueTom:['morgen fällig: {n}','para mañana: {n}','due tomorrow: {n}','pour demain : {n}','para amanhã: {n}','per domani: {n}'],
 streakL:['Tage in Folge','días seguidos','day streak','jours d’affilée','dias seguidos','giorni di fila'],
 todayL:['heute geübt','repasadas hoy','reviewed today','révisés aujourd’hui','revisadas hoje','ripassate oggi'],
 dueL:['jetzt fällig','pendientes ahora','due now','à revoir','para revisar','da ripassare'],
 more5:['Noch 5 Wörter','5 palabras más','5 more words','Encore 5 mots','Mais 5 palavras','Altre 5 parole'],
 last14:['Letzte 14 Tage','Últimos 14 días','Last 14 days','14 derniers jours','Últimos 14 dias','Ultimi 14 giorni'],
 boxesT:['Wie gut sitzen deine Wörter?','¿Qué tal te sabes las palabras?','How well do you know your words?','Tes mots sont-ils bien ancrés ?','Quão bem você sabe as palavras?','Quanto bene conosci le parole?'],
 bx0:['neu','nuevas','new','nouveaux','novas','nuove'],
 bx1:['am Lernen','aprendiendo','learning','en cours','aprendendo','in corso'],
 bx2:['sicher','seguras','solid','acquis','firmes','sicure'],
 bx3:['gemeistert','dominadas','mastered','maîtrisés','dominadas','padroneggiate'],
 hard:['Schwierige Wörter','Palabras difíciles','Tricky words','Mots difficiles','Palavras difíceis','Parole difficili'],
 hardBtn:['Üben','Practicar','Practise','S’entraîner','Praticar','Esercitati'],
 goalDone:['Tagesziel geschafft! 🔥','¡Objetivo del día cumplido! 🔥','Daily goal reached! 🔥','Objectif du jour atteint ! 🔥','Meta do dia cumprida! 🔥','Obiettivo del giorno raggiunto! 🔥'],
 srsIntro:['Jedes Wort kommt in wachsenden Abständen wieder: nach 10 Minuten, dann nach 1, 3, 7, 16, 35 und 90 Tagen. Ein paar Minuten am Tag reichen – das Tagesziel sind 15 Wörter.',
  'Cada palabra vuelve en intervalos crecientes: a los 10 minutos y luego a 1, 3, 7, 16, 35 y 90 días. Bastan unos minutos al día: el objetivo diario son 15 palabras.',
  'Each word comes back at growing intervals: after 10 minutes, then after 1, 3, 7, 16, 35 and 90 days. A few minutes a day is enough – the daily goal is 15 words.',
  'Chaque mot revient à intervalles croissants : après 10 minutes, puis après 1, 3, 7, 16, 35 et 90 jours. Quelques minutes par jour suffisent – l’objectif quotidien est de 15 mots.',
  'Cada palavra volta em intervalos crescentes: depois de 10 minutos e depois de 1, 3, 7, 16, 35 e 90 dias. Alguns minutos por dia bastam – a meta diária é de 15 palavras.',
  'Ogni parola torna a intervalli crescenti: dopo 10 minuti, poi dopo 1, 3, 7, 16, 35 e 90 giorni. Bastano pochi minuti al giorno: l’obiettivo quotidiano è di 15 parole.'],
});
Object.assign(UI,{
 linkCopy:['Link fürs andere Gerät kopieren','Copiar enlace para otro dispositivo','Copy link for another device','Copier le lien pour un autre appareil','Copiar link para outro dispositivo','Copia il link per un altro dispositivo'],
 linkText:['Schick dir den Link (z. B. per Nachricht) und öffne ihn auf dem Handy oder Laptop – dort geht es genau an dieser Stelle weiter.','Envíate el enlace (por ejemplo, por mensaje) y ábrelo en el móvil o el portátil: seguirás justo aquí.','Send yourself the link (e.g. by message) and open it on your phone or laptop – you’ll continue right here.','Envoie-toi le lien (par message, par exemple) et ouvre-le sur ton téléphone ou ton ordinateur : tu reprendras exactement ici.','Envie o link para você (por mensagem, por exemplo) e abra no celular ou no notebook: você continua exatamente daqui.','Mandati il link (per esempio via messaggio) e aprilo sul telefono o sul portatile: riprenderai esattamente da qui.'],
 linkFound:['Spielstand aus dem Link','Partida del enlace','Saved game from the link','Partie depuis le lien','Jogo salvo do link','Partita dal link'],
 linkAsk:['Willst du damit weiterspielen? Dein bisheriger Spielstand in dieser Sprache auf diesem Gerät wird ersetzt.','¿Quieres seguir con ella? Tu partida actual en este idioma en este dispositivo se sustituirá.','Do you want to continue with it? Your current game in this language on this device will be replaced.','Veux-tu continuer avec elle ? Ta partie actuelle dans cette langue sur cet appareil sera remplacée.','Quer continuar com ele? Seu jogo atual neste idioma neste dispositivo será substituído.','Vuoi continuare con questa? La tua partita attuale in questa lingua su questo dispositivo verrà sostituita.'],
 linkYes:['Ja, weiterspielen','Sí, seguir','Yes, continue','Oui, continuer','Sim, continuar','Sì, continua'],
 linkNo:['Nein, danke','No, gracias','No, thanks','Non, merci','Não, obrigado','No, grazie'],
});
// Staffel 3 (Chile)
Object.assign(UI,{
 s3teaser:['Und jetzt: <b>Staffel 3</b> – eine Reise nach Chile, zur kleinen Schwester deiner Oma. Valparaíso, die Atacama-Wüste und rund 60 Wörter chilenisches Spanisch.','Y ahora: <b>temporada 3</b>, un viaje a Chile, donde vive la hermana pequeña de tu abuela. Valparaíso, el desierto de Atacama y unas 60 palabras del español de Chile.','And now: <b>season 3</b> – a trip to Chile to visit your grandmother’s little sister. Valparaíso, the Atacama Desert and around 60 words of Chilean Spanish.','Et maintenant : <b>saison 3</b> – un voyage au Chili, chez la petite sœur de ta grand-mère. Valparaíso, le désert d’Atacama et une soixantaine de mots d’espagnol du Chili.','E agora: <b>temporada 3</b> – uma viagem ao Chile, para visitar a irmã mais nova da sua avó. Valparaíso, o deserto do Atacama e umas 60 palavras do espanhol chileno.','E ora: <b>stagione 3</b> – un viaggio in Cile, dalla sorella minore di tua nonna. Valparaíso, il deserto di Atacama e circa 60 parole di spagnolo cileno.'],
 s3start:['Staffel 3 beginnen','Empezar la temporada 3','Start season 3','Commencer la saison 3','Começar a temporada 3','Inizia la stagione 3'],
 s3endDe:['Ende der dritten Staffel','Fin de la tercera temporada','End of season three','Fin de la troisième saison','Fim da terceira temporada','Fine della terza stagione'],
});
Object.assign(TPH,{
 season3:['Staffel 3','Temporada 3','Season 3','Saison 3','Temporada 3','Stagione 3'],
 s3end:['Ende der dritten Staffel','Fin de la temporada 3','End of season 3','Fin de la saison 3','Fim da temporada 3','Fine della stagione 3'],
 'reg.valpo':['Valparaíso','Valparaíso','Valparaíso','Valparaíso','Valparaíso','Valparaíso'],
 'reg.casamer':['Das Haus der Tante','La casa de la tía','Auntie’s house','La maison de la tante','A casa da tia','La casa della zia'],
 'reg.atacama':['Die Atacama-Wüste','El desierto de Atacama','The Atacama Desert','Le désert d’Atacama','O deserto do Atacama','Il deserto di Atacama'],
});
Object.assign(UI,{backHere:['zurück, wo du eingestiegen bist','volver a donde subiste','back to where you got on','retour là où tu es monté','voltar para onde você embarcou','torna dove sei salito']});

// Sprachdaten: Kern (es, de) + nachgeladene Pakete aus lang/xx.js (window.LP)
const W={};
const TXD={"es":{"prologo.insp":"Inspiración: los pueblos blancos de Andalucía como Frigiliana – casas blancas, puertas azules, macetas con geranios.","plaza.insp":"Inspiración: las plazas de los pueblos andaluces, con fuentes, bancos y naranjos.","mercado.insp":"Inspiración: el Mercado Central de Valencia – puestos de fruta y verdura muy juntos.","cafe.insp":"Inspiración: las cafeterías con terraza de las plazas andaluzas.","panaderia.insp":"Inspiración: pequeñas panaderías de pueblo con horno de leña.","parque.insp":"Inspiración: la Rosaleda del parque del Retiro de Madrid, creada en 1915 por el jardinero Cecilio Rodríguez.","biblioteca.insp":"Inspiración: pequeñas bibliotecas municipales con sala de lectura.","colegio.insp":"Inspiración: las pequeñas escuelas de pueblo de Andalucía – pizarra, pupitres de madera y una campana para el recreo.","bar.insp":"Inspiración: los bares de tapas de Granada – allí con cada bebida te dan una tapa gratis.","feria.insp":"Inspiración: la Feria de Abril de Sevilla – una portada enorme de luces, calles de albero amarillo, casetas y miles de farolillos.","bus.insp":"Inspiración: los autobuses interurbanos que unen los pueblos de España.","playa.insp":"Inspiración: Nerja, en la Costa del Sol – con el Balcón de Europa, un mirador sobre el Mediterráneo, palmeras en el paseo y pequeñas calas.","puerto.insp":"Inspiración: los pequeños puertos pesqueros de la costa andaluza – barcas de madera de colores, redes en el muelle, gaviotas.","faro.insp":"Inspiración: los faros rojos y blancos de la costa mediterránea española, que vigilan las rocas por la noche.","campo.insp":"Inspiración: La Mancha – campos de trigo y los molinos blancos de Consuegra en el cerro Calderico.","granja.insp":"Inspiración: las granjas de Castilla con ovejas, gallinas y prados.","zorro.insp":"Al día siguiente, a la misma hora.","estacion.insp":"Inspiración: las pequeñas estaciones rurales de La Mancha.","tren.insp":"Inspiración: los trenes regionales de Andalucía – entre olivares y túneles hasta el pie de Sierra Nevada.","montana.insp":"Inspiración: Sierra Nevada, cerca de Granada – senderos, pinares, cascadas con el deshielo, cabras montesas y cabañas.","cima.insp":"El principito, capítulo XIX: el principito sube a una montaña muy alta. Solo ve rocas puntiagudas, grita «¡Buenos días!» y solo responde el eco. Modelo para la cima: el Mulhacén, con 3479 m el pico más alto de la península ibérica.","desierto.insp":"Inspiración: el desierto de Tabernas, en Almería – el único desierto de Europa.","pozo.insp":"Inspiración: las ramblas y laderas de arcilla del desierto de Tabernas con la luz del atardecer.","observatorio.insp":"Inspiración: el observatorio de Calar Alto, en la Sierra de los Filabres, a más de 2000 m, al norte del desierto de Tabernas.","b612.insp":"Inspiración: el paisaje volcánico de Timanfaya, en Lanzarote – lava, tierra roja y negra.","rosa.insp":"La rosa del principito – orgullosa, frágil y única.","rey.insp":"El primer planeta: un rey sin súbditos.","vanidoso.insp":"Dos planetas pequeños, dos habitantes extraños.","negocios.insp":"Un planeta lleno de números.","farolero.insp":"El planeta más pequeño: aquí un día dura un minuto.","geografo.insp":"Un sabio que solo conoce el mundo por los libros.","epilogo.insp":"De vuelta en el desierto, bajo el cielo estrellado de Almería.","s2llegada.insp":"Temporada 2 – inspiración: una gran ciudad española junto a un río, como Valencia con su parque en el antiguo cauce del Turia, además de los edificios antiguos y las avenidas de Madrid.","s2piso.insp":"Inspiración: los típicos pisos antiguos españoles – techos altos, balcón, un ascensor viejo y una casera que lo sabe todo.","s2mudanza.insp":"Una mudanza en España: cajas, muebles para montar – y un compañero de piso con destornillador.","s2super.insp":"Inspiración: los supermercados de barrio españoles – ofertas, marcas blancas, congeladores y la cola de la caja.","s2ayto.insp":"Inspiración: el empadronamiento – quien se muda en España se inscribe en el ayuntamiento de su municipio, normalmente con cita previa.","s2banco.insp":"Abrir una cuenta: tarjeta, PIN, comisiones – las palabras que necesitas para cualquier conversación en el banco.","s2entrevista.insp":"Inspiración: las pequeñas librerías independientes de los cascos antiguos españoles, con escaparate, mesa de lectura y notas de recomendación.","s2trabajo.insp":"El primer día de trabajo: tareas, compañeros, clientes – y el primer error.","s2metro.insp":"Inspiración: el metro de Madrid y Valencia – máquinas, tornos, escaleras mecánicas, planos de líneas y trenes llenos en hora punta.","s2salud.insp":"Inspiración: el centro de salud español – la consulta de medicina de familia del barrio, con tarjeta sanitaria, sala de espera y receta.","s2ropa.insp":"Inspiración: las tiendas de moda de las calles comerciales españolas – tallas, probadores, rebajas en enero y julio.","s2gym.insp":"El cuerpo en otro idioma: espalda, rodillas, hombros – aprendido en el gimnasio del barrio.","s2cena.insp":"Una cena con amigos en España: tarde, ruidosa, cariñosa – y con muchas palabras de sentimientos.","s2noticias.insp":"Un problema típico de las grandes ciudades: la subida de los alquileres amenaza a las tiendas pequeñas de los barrios antiguos.","s2radio.insp":"Inspiración: las radios locales y los periódicos de barrio españoles, que dan voz a las campañas vecinales.","s2rio.insp":"Inspiración: el Jardín del Turia de Valencia – un parque en el antiguo cauce del río, con carriles bici, árboles y puentes.","s2comisaria.insp":"Algo que ojalá nunca necesites, pero que deberías entender: poner una denuncia en la policía.","s2reunion.insp":"Inspiración: las asociaciones de vecinos españolas, que se reúnen en el centro cívico para debatir y votar.","s2fiesta.insp":"Inspiración: las ferias del libro y el Día del Libro, el 23 de abril, cuando en España se venden y firman libros en calles y plazas.","s2fin.insp":"El final de la segunda temporada: palabras para mirar atrás y adelante – los conectores que sostienen las frases de nivel B2."},"de":{"prologo.s0.say":"So müde! Es ist acht Uhr.","prologo.s1.say":"Dieses T-Shirt gefällt mir.","prologo.s3.say":"Ein Hut? Nein … das ist eine Boa, die einen Elefanten frisst!","plaza.s2.say":"Es riecht nach Orangen.","plaza.s3.say":"Von hier aus sieht man das ganze Dorf.","plaza.s5.say":"Da ist ein Zettel: „Rosa hat etwas für dich. — Markt“.","cafe.s3.say":"Lecker!","panaderia.s3.say":"Mmm, es ist noch warm!","parque.s3.say":"Was für ein Duft!","parque.s4.say":"Eine Raupe. Eines Tages wird sie ein Schmetterling.","parque.s6.say":"Sie ist anders als alle anderen. Darunter liegt ein Zettel …","biblioteca.s2.say":"Hier ist es nicht …","biblioteca.s3.say":"Es ist „Der kleine Prinz“. Eine Seite ist markiert: der Asteroid B 612.","biblioteca.s4.say":"Ein sehr kleiner Planet … der Asteroid B 612!","colegio.s2.say":"Ein Hut? Nein … das ist die Boa aus dem Buch!","colegio.s3.say":"Ich zeichne ein Schaf … in einer Kiste.","colegio.s4.say":"Hier steht ein Name: „Carmen, 1962“.","colegio.s5.say":"Vier bunte Planeten. Wie im Buch!","colegio.s6.say":"Ring, ring! Die Schüler rennen hinaus.","bar.s2.say":"Mit Zwiebeln! Wie bei Oma.","bar.s3.say":"Kalt und frisch. Perfekt im Sommer!","bar.s5.say":"Tapas sind zum Teilen da.","bar.s6.say":"Da steht etwas: „Feria – Mitternacht“.","feria.s1.say":"Wie schön! Es sieht aus wie aus Sternen gemacht.","feria.s3.say":"Drinnen wird gesungen und gegessen. Was für eine Stimmung!","feria.s5.say":"Eins, zwei, drei … olé!","feria.s6.say":"Schön warm!","feria.s7.say":"Von oben sieht man das Dorf … und in der Ferne das Meer.","bus.s3.say":"Olivenbäume, Berge … und ganz hinten das Meer!","playa.s0.say":"Das Meer! So blau hatte ich es noch nie gesehen.","playa.s2.say":"Grün: Man darf schwimmen!","playa.s3.say":"Wie schön frisch!","playa.s4.say":"Wenn man hineinhorcht, rauscht das Meer.","playa.s5.say":"Sie hat vier Türme und eine Fahne.","playa.s6.say":"Eine Möwe. Sie will mein Brötchen!","puerto.s2.say":"Es ist sehr schwer … und riecht nach Fisch!","puerto.s4.say":"Ein altes Floß aus Baumstämmen.","puerto.s5.say":"Nichts … Man braucht Geduld.","puerto.s6.say":"In der Ferne sieht man eine kleine Insel.","faro.s2.say":"Hundertzwanzig Stufen … puh!","faro.s3.say":"Dort berühren sich Meer und Himmel.","faro.s4.say":"Die Nadel zeigt nach Norden … aufs Land.","campo.s1.say":"Sie sieht aus wie ein Riese!","campo.s2.say":"Alles ist golden.","granja.s2.say":"Es sieht aus wie das Schaf in der Kiste.","granja.s3.say":"Ein Huhn, ein Ei … und Vorsicht vor dem Fuchs!","zorro.s1.say":"…","estacion.s3.say":"Er hat ein Etikett: „Sierra Nevada“.","tren.s2.say":"Olivenbäume, Olivenbäume und noch mehr Olivenbäume … und dahinter Berge mit Schnee.","tren.s3.say":"Wie dunkel! … Und wieder Licht.","tren.s4.say":"Wagen Nummer drei. Hier ist mein Platz.","montana.s2.say":"Der Schnee schmilzt und das Wasser stürzt mit Wucht herab.","montana.s3.say":"Ziegen! Sie springen von Fels zu Fels.","montana.s4.say":"Puh! Langsam … Schritt für Schritt.","montana.s5.say":"Von hier aus sieht man das ganze Tal.","montana.s6.say":"Wie kalt! Und das im Sommer …","cima.s0.say":"Mulhacén: 3479 Meter. Der höchste Gipfel der Halbinsel!","cima.s2.say":"Er fliegt furchtlos über die Felsen.","cima.s4.say":"„… Tag … Tag …“ Das Echo wiederholt nur, was man sagt.","desierto.s0.say":"Sand, Sand und noch mehr Sand.","pozo.s0.say":"Die Rolle klingt wie ein Lied. Und im Eimer … eine Zeichnung!","b612.s0.say":"Ich bin auf dem Asteroiden B 612!","b612.s2.say":"Man kann nie wissen … ich fege ihn auch.","b612.s3.say":"Wenn ich ihn nicht ausreiße, wächst ein riesiger Affenbrotbaum.","b612.s5.say":"Wenn man traurig ist, liebt man Sonnenuntergänge.","rey.s1.say":"Er bedeckt den ganzen Planeten!","vanidoso.s4.say":"Manche sind voll …","vanidoso.s5.say":"… und andere sind leer.","negocios.s1.say":"Nur Zahlen …","negocios.s2.say":"Noch mehr Zettel mit noch mehr Zahlen.","negocios.s3.say":"Ein Stern gehört niemandem.","farolero.s2.say":"Eine Minute … und schon ist wieder Nacht.","geografo.s2.say":"Ich schreibe: „Eine Rose. Vergänglich … und einzigartig.“","s2llegada.s0.say":"Flussviertel … meine Straße ist in der Nähe der Allee.","s2llegada.s2.say":"Hup, hup! Keiner bewegt sich.","s2llegada.s4.say":"Zuerst schaue ich nach links … und dann nach rechts.","s2llegada.s6.say":"Nummer 12. Hier ist es!","s2piso.s1.say":"Was für ein alter Aufzug! Er macht Lärm.","s2piso.s3.say":"Ein alter Heizkörper. Er ist warm.","s2piso.s4.say":"„LEO“. Mein Mitbewohner.","s2piso.s5.say":"Ein Jahresvertrag. Alles scheint in Ordnung.","s2piso.s6.say":"Geschafft. Ich habe eine Wohnung!","s2mudanza.s1.say":"Ist die schwer! Das sind … alle meine Bücher.","s2mudanza.s3.say":"Schritt eins, Schritt zwei … warum bleibt eine Schraube übrig?","s2mudanza.s4.say":"Fertig! Ein bisschen schief, aber fertig.","s2mudanza.s5.say":"Die Hut-Zeichnung … wohnt jetzt hier.","s2super.s3.say":"Zwei zum Preis von einem beim Öl!","s2super.s4.say":"Die Eigenmarke ist billiger … und riecht genauso.","s2super.s5.say":"Läuft morgen ab. Ich nehme lieber eine andere.","s2super.s7.say":"Lange Schlange … Geduld.","s2ayto.s1.say":"Nummer 47. Sie sind bei 31 …","s2ayto.s4.say":"Name, Adresse, Geburtsdatum …","s2ayto.s8.say":"„Meldebescheinigung“. Jetzt bin ich offiziell Einwohner!","s2banco.s2.say":"Vier Ziffern. Die verrate ich niemandem.","s2banco.s4.say":"Fünfzig Euro … ohne Gebühr.","s2banco.s5.say":"„Heute sparen, morgen träumen.“","s2banco.s6.say":"Wenn ich weniger ausgebe, als ich verdiene, kann ich sparen.","s2entrevista.s0.say":"„Der kleine Prinz“ mitten im Schaufenster!","s2entrevista.s2.say":"„Buchhändler/in gesucht. Teilzeitstelle.“","s2trabajo.s3.say":"Oje! Ich habe mich vertan: Das ist Lyrik, nicht Kochen.","s2trabajo.s5.say":"Ein Fünf-Minuten-Kaffee.","s2metro.s2.say":"Ein ganzer Monat für zwanzig Euro.","s2metro.s3.say":"Piep! Ich bin drin.","s2metro.s6.say":"So viele Leute! Es ist Stoßzeit.","s2metro.s7.say":"Entschuldigung … Entschuldigung … nicht drängeln, meine Dame!","s2salud.s2.say":"Sprechzimmer 3, um Viertel nach neun.","s2salud.s5.say":"Siebenunddreißig Komma acht.","s2ropa.s1.say":"Dreißig Prozent Rabatt!","s2ropa.s6.say":"Er steht mir … sehr gut!","s2gym.s4.say":"Die Beine, der Rücken … autsch!","s2gym.s6.say":"Wie ich schwitze!","s2gym.s7.say":"Puh! Was für eine Anstrengung …","s2cena.s0.say":"„Ich lade dich am Samstag zum Abendessen ein – Leo“.","s2cena.s1.say":"Tortilla, Salat und Brot. Wie im Dorf!","s2cena.s4.say":"Oma Carmen auf der Feria. Eine kostbare Erinnerung.","s2cena.s6.say":"Auf die neuen Freunde … und auf die alten! Prost!","s2noticias.s1.say":"„Mieterhöhung: fünfzig Prozent mehr ab Januar.“","s2noticias.s2.say":"Ausgaben: viele. Einnahmen: wenige.","s2noticias.s3.say":"Mit diesem Budget kommen wir nicht hin.","s2noticias.s4.say":"„Krise der Läden im Viertel“.","s2noticias.s6.say":"Noch nicht. Noch nicht.","s2radio.s1.say":"Wenn es rot ist: Ruhe!","s2radio.s3.say":"Hallo an alle Hörerinnen und Hörer …","s2radio.s4.say":"„Ich kaufe alle meine Bücher dort! Sie muss gerettet werden!“","s2radio.s5.say":"„Rettet El Asteroide“.","s2radio.s6.say":"Hundert Likes in zehn Minuten.","s2rio.s2.say":"Flaschen, Dosen … wie schade!","s2rio.s5.say":"Recyceln ist leicht, wenn man die Farben kennt.","s2rio.s6.say":"Er läuft mit Sonnenenergie.","s2comisaria.s3.say":"Groß, rote Mütze, grüner Rucksack …","s2comisaria.s5.say":"Der Mülleimer auf der Brücke!","s2reunion.s2.say":"„Das ist eine geniale Idee!“ – „Das ist zu viel Arbeit!“","s2reunion.s3.say":"Vorteile: Das Viertel hält zusammen, wir verkaufen Bücher.","s2reunion.s4.say":"Nachteile: viel Arbeit – und wenn es regnet?","s2reunion.s7.say":"Die Mehrheit stimmt mit Ja! Es gibt ein Bücherfest.","s2fiesta.s0.say":"„Bücherfest – Flussviertel“.","s2fiesta.s1.say":"Eintritt frei. Es kommen unglaublich viele Leute!","s2fiesta.s4.say":"Danke, dass ihr alle gekommen seid …","s2fiesta.s5.say":"Sie klatschen, lachen … alle sind da!","s2fin.s2.say":"Mein Viertel. Mein Zuhause.","cap0":"Die Boa und der Elefant","cap1":"Die Panne und das Schaf","cap2":"Das Flugzeug","cap3":"Der Asteroid B 612","cap4":"Die Affenbrotbäume","cap5":"Die Sonnenuntergänge","cap6":"Die Dornen","cap7":"Die Rose","cap8":"Der Aufbruch","cap9":"Der König","cap10":"Der Eitle","cap11":"Der Säufer","cap12":"Der Geschäftsmann","cap13":"Der Laternenanzünder","cap14":"Der Geograph","cap15":"Die Erde","cap16":"Die Schlange","cap17":"Die Wüstenblume","cap18":"Das Echo","cap19":"Der Rosengarten","cap20":"Der Fuchs","cap21":"Der Weichensteller","cap22":"Der Händler","cap23":"Der Brunnen in der Wüste","cap24":"Das Wasser aus dem Brunnen","cap25":"Die Schlange und die Mauer","cap26":"Sechs Jahre später"}};
const TXR={};
const TPH2={};
const SIGNS2={};
const WALIAS={"de":{"el dinero":["Wechselgeld","Geld"],"regar":["gegossen","gießen"],"dibujar":["gezeichnet"],"el flamenco":["Flamenco"],"la feria":["Feria"],"el viaje":["Fahrt"],"el asiento":["Platz"],"pescar":["Fischen"],"el rayo":["Lichtstrahl","Strahl"],"domesticar":["gezähmt","zähmen"],"atar":["binde"],"crear lazos":["Bande zu knüpfen"],"el tren":["Züge"],"el destino":["Reiseziel"],"esconder":["verbirgt"],"ver":["sehe","sieht"],"brillar":["leuchten"],"el adiós":["Lebewohl"],"juzgar":["verurteilen"],"la vergüenza":["schäme"],"serio":["ernsthafter"],"apagar":["lösche"],"encender":["zünde"],"el explorador":["Entdecker"],"el río":["Flüsse"],"la ciudad":["Städte"],"volver":["zurück"],"el amanecer":["Tagesanbruch"],"el ruido":["Lärm"],"la avenida":["Hauptallee"],"acostumbrarse":["gewöhnst"],"el mueble":["Regal"],"instalarse":["eingezogen"],"empadronarse":["Anmeldung"],"el documento":["Ausweis"],"el pasaporte":["Pass"],"ingresar":["eingehen lassen"],"la entrevista":["Gespräch"],"ponerse nervioso":["nervös"],"el puesto de trabajo":["Stelle"],"contratar":["stelle dich ein"],"encargarse de":["zuständig"],"el pedido":["Lieferung"],"darse cuenta de":["aufgefallen"],"el transbordo":["steigst du um"],"la médica":["Hausärztin"],"doler":["tut der Kopf sehr weh","tut"],"el probador":["Umkleide"],"quedar bien":["steht dir","steht mir","stand mir"],"estar en forma":["fit"],"llevarse bien":["verstehe ich mich"],"tener ganas de":["freue mich"],"preocupado":["mache mir große Sorgen","Sorgen"],"proponer":["schlage vor"],"la contaminación":["verschmutzt"],"reciclar":["recycle"],"la policía":["Polizei"],"robar":["gestohlen"],"la opinión":["meinen"],"estar de acuerdo":["zustimmen"],"votar":["Stimmen wir ab","abstimmen"],"sin embargo":["trotzdem"],"por lo tanto":["folglich"],"lograr":["geschafft"],"emocionarse":["gerührt"],"valer la pena":["gelohnt"]}};
if(window.LP)for(const l in LP){const p=LP[l];if(p.W)(W)[l]=p.W;if(p.TXD)(TXD)[l]=p.TXD;if(p.TXR)(TXR)[l]=p.TXR;if(p.TPH2)(TPH2)[l]=p.TPH2;if(p.SIGNS2)(SIGNS2)[l]=p.SIGNS2;if(p.WALIAS)(WALIAS)[l]=p.WALIAS;}
// ===== Sprachen: Muttersprache (NL) + Lernsprache (LT) – jede Kombination aus 6 Sprachen =====
const SIGNLOG=new Set();
const LANGS=['es','de','en','fr','pt','it'];            // Muttersprachen (Oberfläche)
const TLANGS=window.TLANGS0||LANGS.concat(['nds','nb','nl','pl','ru','tr','id','ar','hi','ja','zh','ko']);     // Lernsprachen (Daten kommen aus lang/xx.js)
const LNAME={es:'Español',de:'Deutsch',en:'English',fr:'Français',pt:'Português',it:'Italiano',nds:'Plattdüütsch',nb:'Norsk',nl:'Nederlands',pl:'Polski',ru:'Русский',tr:'Türkçe',id:'Bahasa Indonesia',ar:'العربية',hi:'हिन्दी',ja:'日本語',zh:'中文',ko:'한국어'};
const LOCALE={es:'es-ES',de:'de-DE',en:'en-GB',fr:'fr-FR',pt:'pt-BR',it:'it-IT',nds:'de-DE',nb:'nb-NO',nl:'nl-NL',pl:'pl-PL',ru:'ru-RU',tr:'tr-TR',id:'id-ID',ar:'ar-SA',hi:'hi-IN',ja:'ja-JP',zh:'zh-CN',ko:'ko-KR'};
const ROMLANGS=['ja','zh','ko','ru','ar','hi'];
const RTL=['ar'];const CJK=['ja','zh','ko'];
const NOART=['en','ja','zh','ko','ru','tr','id','ar','hi','pl'];
const LKEY='pueblo-estrella-lang';
const LCFG=window.LCFG0||(()=>{let c=null;try{c=JSON.parse(localStorage.getItem(LKEY)||'null')}catch(e){}
 if(c&&LANGS.includes(c.n)&&TLANGS.includes(c.t)&&c.n!==c.t)return c;
 let old=false;try{old=!!localStorage.getItem('pueblo-estrella-v2')}catch(e){}
 if(old)return {n:'de',t:'es'};
 const b=(navigator.language||'de').slice(0,2).toLowerCase();const n=LANGS.includes(b)?b:'en';return {n,t:n==='es'?'en':'es'}})();
const NL=LCFG.n,LT=LCFG.t;
function setLangs(n,t){if(n===t)return;try{localStorage.setItem(LKEY,JSON.stringify({n,t}))}catch(e){}location.reload()}
// ---- Oberfläche (U: Muttersprache) und Sätze im Spiel (TP: Lernsprache + Übersetzung) ----
const UL=['de','es','en','fr','pt','it'];
function U(k,v){const r=(typeof UI!=='undefined'&&UI[k])||null;let s=r?(r[UL.indexOf(NL)]||r[2]||r[0]):k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s}
function TPx(k,lang){if(!UL.includes(lang)){const t=typeof TPH2!=='undefined'&&TPH2[lang]&&TPH2[lang][k];if(t)return t.split('|')[0];lang='en'}const r=(typeof TPH!=='undefined'&&TPH[k])||null;return r?(r[UL.indexOf(lang)]||r[1]):k}
function TP(k){return TPx(k,LT)}function TPn(k){return TPx(k,NL)}
function SG(t){if(LT==='es'||!t)return t;if(!UL.includes(LT)){const x=typeof SIGNS2!=='undefined'&&SIGNS2[LT]&&SIGNS2[LT][t];return x?x.split('|')[0]:t}const m=typeof SIGNS!=='undefined'&&SIGNS[t];return m?(m[UL.indexOf(LT)]||t):t}
// ---- Artikel / Genus je Lernsprache ----
const ARTS={es:/^(el|la|los|las|lo)\s+/i,de:/^(der|die|das)\s+/i,nds:/^(de|dat)\s+/i,nb:/^(en|ei|et|å)\s+/i,nl:/^(de|het)\s+/i,fr:/^(le|la|les)\s+|^(l['’])/i,pt:/^(o|a|os|as)\s+/i,it:/^(il|lo|la|i|gli|le)\s+|^(l['’])/i,en:/^(to)\s+/i};
const GEN={dat:'n',en:'m',ei:'f',et:'n',het:'n',el:'m',los:'m',lo:'m',la:'f',las:'f',der:'m',die:'f',das:'n',le:'m',les:'m',o:'m',os:'m',a:'f',as:'f',il:'m',i:'m',gli:'m'};
function tSplit(s,lang){lang=lang||LT;s=String(s||'');let g=null;const m=s.match(/:(m|f)$/);if(m){g=m[1];s=s.slice(0,-2)}const re=ARTS[lang];const a=re&&s.match(re);
 if(!a)return {art:'',w:s,g};const art=(a[1]||a[2]);const w=s.slice(a[0].length);if(!g)g=lang==='en'?null:(GEN[art.toLowerCase()]||null);if(lang==='it'&&art.toLowerCase()==='le')g='f';if((lang==='nds'||lang==='nl')&&!g)g='m';if(lang==='nb'&&art.toLowerCase()==='å')g=null;return {art,w,g,sep:a[2]?'':' '}}
function tPlain(s){return String(s||'').replace(/:(m|f)$/,'')}
// ---- Wörter: DICT bleibt nach dem spanischen Schlüssel geordnet, Anzeige je Sprache ----
function deLemma(g){return g.replace(/\([^)]*\)/g,'').split(/[;,]/)[0].replace(/\s+/g,' ').trim()}
function wordIn(k,lang){const d=DICT[k];if(!d)return {w:k,g:k,ex:''};
 if(lang==='es')return {w:k,g:k,ex:d.ex0||''};
 if(lang==='de'){const o=(typeof DEFIX!=='undefined'&&DEFIX[k]);return {w:o||deLemma(d.de0),g:d.de0,ex:d.exde0||''}}
 const r=typeof W!=='undefined'&&W[lang]&&W[lang][k];if(r)return {w:r[0],g:tPlain(r[0]),ex:r[1]||''};
 return {w:k,g:d.de0,ex:d.ex0||''}}
// ---- Story-Texte je Sprache (Segment-IDs wie im Extraktor) ----
const stripMk=s=>String(s||'').replace(/\[([^\]=]+)=[^\]]+\]/g,'$1').replace(/\[([^\]]+)\]/g,'$1');
// „auf Spanisch“ & Co. folgen der gewählten Lernsprache ({L} in den Übersetzungen)
const LIN={es:{es:'en español',de:'en alemán',en:'en inglés',fr:'en francés',pt:'en portugués',it:'en italiano'},
 de:{es:'auf Spanisch',de:'auf Deutsch',en:'auf Englisch',fr:'auf Französisch',pt:'auf Portugiesisch',it:'auf Italienisch'},
 en:{es:'in Spanish',de:'in German',en:'in English',fr:'in French',pt:'in Portuguese',it:'in Italian'},
 fr:{es:'en espagnol',de:'en allemand',en:'en anglais',fr:'en français',pt:'en portugais',it:'en italien'},
 pt:{es:'em espanhol',de:'em alemão',en:'em inglês',fr:'em francês',pt:'em português',it:'em italiano'},
 it:{es:'in spagnolo',de:'in tedesco',en:'in inglese',fr:'in francese',pt:'in portoghese',it:'in italiano'}};
function segRaw(id,es,de,lang){if(lang==='es')return es||(TX.es&&TX.es[id])||'';if(lang==='de')return de||(TX.de&&TX.de[id])||'';
 const t=TX[lang]&&TX[lang][id];if(t)return t;return lang==='en'?(de||es):((TX.en&&TX.en[id])||de||es)}
function segIn(id,es,de,lang){let s=segRaw(id,es,de,lang);if(!s)return s;const l=LIN[lang]&&LIN[lang][LT];if(!l)return s;
 s=s.split('{L}').join(l);if(LT!=='es'){if(lang==='es')s=s.split('en español').join(l);if(lang==='de')s=s.split('auf Spanisch').join(l)}return s}
Object.assign(LIN.es,{nds:'en bajo alemán',ja:'en japonés',zh:'en chino',ko:'en coreano'});Object.assign(LIN.de,{nds:'auf Plattdeutsch',ja:'auf Japanisch',zh:'auf Chinesisch',ko:'auf Koreanisch'});
Object.assign(LIN.en,{nds:'in Low German',ja:'in Japanese',zh:'in Chinese',ko:'in Korean'});Object.assign(LIN.fr,{nds:'en bas allemand',ja:'en japonais',zh:'en chinois',ko:'en coréen'});
Object.assign(LIN.pt,{nds:'em baixo-alemão',ja:'em japonês',zh:'em chinês',ko:'em coreano'});Object.assign(LIN.it,{nds:'in basso tedesco',ja:'in giapponese',zh:'in cinese',ko:'in coreano'});
Object.assign(LIN.es,{nb:'en noruego',nl:'en neerlandés',pl:'en polaco',ru:'en ruso',tr:'en turco',id:'en indonesio',ar:'en árabe',hi:'en hindi'});
Object.assign(LIN.de,{nb:'auf Norwegisch',nl:'auf Niederländisch',pl:'auf Polnisch',ru:'auf Russisch',tr:'auf Türkisch',id:'auf Indonesisch',ar:'auf Arabisch',hi:'auf Hindi'});
Object.assign(LIN.en,{nb:'in Norwegian',nl:'in Dutch',pl:'in Polish',ru:'in Russian',tr:'in Turkish',id:'in Indonesian',ar:'in Arabic',hi:'in Hindi'});
Object.assign(LIN.fr,{nb:'en norvégien',nl:'en néerlandais',pl:'en polonais',ru:'en russe',tr:'en turc',id:'en indonésien',ar:'en arabe',hi:'en hindi'});
Object.assign(LIN.pt,{nb:'em norueguês',nl:'em neerlandês',pl:'em polonês',ru:'em russo',tr:'em turco',id:'em indonésio',ar:'em árabe',hi:'em híndi'});
Object.assign(LIN.it,{nb:'in norvegese',nl:'in olandese',pl:'in polacco',ru:'in russo',tr:'in turco',id:'in indonesiano',ar:'in arabo',hi:'in hindi'});
LIN.nb={nb:'på norsk'};LIN.nl={nl:'in het Nederlands'};LIN.pl={pl:'po polsku'};LIN.ru={ru:'по-русски'};LIN.tr={tr:'Türkçe'};LIN.id={id:'dalam bahasa Indonesia'};LIN.ar={ar:'بالعربية'};LIN.hi={hi:'हिन्दी में'};
LIN.nds={nds:'op Platt'};LIN.ja={ja:'日本語で'};LIN.zh={zh:'用中文'};LIN.ko={ko:'한국어로'};
const TX=typeof TXD!=='undefined'?TXD:{};
// ---- Umschrift (Rōmaji, Pinyin, Koreanisch automatisch) ----
const ROMMAP=new Map();
const romKey=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function hangulRom(t){// Revidierte Romanisierung mit Bindung und Nasalierung (vereinfacht)
 const I=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],V=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'],
 F=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'],
 FL=['','g','kk','gs','n','nj','n','d','r','lg','lm','lb','ls','lt','lp','r','m','b','bs','s','ss','ng','j','ch','k','t','p',''];
 const ch=[...t],syl=c=>{const x=c.codePointAt(0);return x>=0xac00&&x<=0xd7a3?x-0xac00:-1};let out='',prevF=-1;
 for(let i=0;i<ch.length;i++){const x=syl(ch[i]);if(x<0){out+=ch[i];prevF=-1;continue}const ii=Math.floor(x/588),vi=Math.floor(x%588/28),fi=x%28;
  let ini=I[ii];if((ii===5||ii===2)&&prevF===8)ini='l';if(ii===5&&prevF===4){out=out.replace(/n$/,'l');ini='l'}if(ii===11&&prevF>0&&prevF!==21&&prevF!==27&&prevF!==6&&prevF!==15)ini='';
  out+=ini+V[vi];const n=i+1<ch.length?syl(ch[i+1]):-1;const nIni=n>=0?Math.floor(n/588):-1;
  if(fi){if(nIni===11&&fi!==21)out+=FL[fi];else{let f=F[fi];if(nIni===2||nIni===6){if(f==='k')f='ng';else if(f==='t')f='n';else if(f==='p')f='m'}out+=f}}
  prevF=fi}
 return out}
function cyrRom(t){const M={'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'};
 return [...t].map(c=>{const l=c.toLowerCase();const r=M[l];if(r==null)return c;return c!==l&&r?r[0].toUpperCase()+r.slice(1):r}).join('')}
function devaRom(t){// Devanagari -> lesbare Umschrift mit Schwa-Tilgung (vereinfacht)
 const C={'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h'};
 const NK={'क':'q','ख':'kh','ग':'gh','ज':'z','ड':'r','ढ':'rh','फ':'f'};
 const V={'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o'},MT={'ा':'aa','ि':'i','ी':'ee','ु':'u','ू':'oo','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o'};
 return String(t).split(/([^ऀ-ॿ]+)/).map(w=>{if(!/[ऀ-ॿ]/.test(w))return w;
  const ch=[...w.normalize('NFD')];const seg=[];
  for(let i=0;i<ch.length;i++){const c=ch[i];
   if(C[c]!=null){let cc=C[c];if(ch[i+1]==='़'){cc=NK[c]||cc;i++}let v='a';const n=ch[i+1];if(n==='्'){v='';i++}else if(MT[n]!=null){v=MT[n];i++}seg.push({c:cc,v,sch:v==='a'})}
   else if(V[c]!=null)seg.push({c:'',v:V[c]});
   else if(c==='ं'||c==='ँ'){if(seg.length)seg[seg.length-1].n=1}
   else if(c==='ः'){if(seg.length)seg[seg.length-1].v+='h'}
   else if(c==='।')seg.push({c:'.',v:''});else if(c!=='़')seg.push({c,v:''})}
  const L=seg.length;if(L>1&&seg[L-1].sch&&!seg[L-1].n)seg[L-1].v='';
  for(let i=L-2;i>=1;i--){const x=seg[i];if(x.sch&&!x.n&&seg[i-1].v&&seg[i+1].c&&seg[i+1].v)x.v=''}
  return seg.map(x=>x.c+x.v+(x.n?'n':'')).join('')}).join('')}
function romOf(text){if(!ROMLANGS.includes(LT))return '';const p=stripMk(text).trim();if(!p)return '';const r=ROMMAP.get(p);if(r!=null)return r;if(LT==='ko')return hangulRom(p);if(LT==='ru')return cyrRom(p);if(LT==='hi')return devaRom(p);return ''}
function RM(text,cls){const r=romOf(text);return r?`<span class="rom${cls?' '+cls:''}">${String(r).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/\n/g,'<br>')}</span>`:''}
// Lernwörter im übersetzten Satz automatisch markieren: [Fundstelle=Schlüssel]
// Endungen, mit denen ein Lernwort im Satz noch erkannt wird
const SUFX={de:['e','en','n','er','s'],nds:['e','en','n','er','s'],nb:['en','et','a','er','ene','e','t','r','te','de','s'],nl:['en','e','s','t','de','te','je','tje','n'],
 pl:['a','u','y','e','ie','em','ą','ę','ami','ach','om','i','ów','owi','ej','ego','emu','ym','ach'],ru:['а','у','ы','е','и','ой','ом','ах','ами','ам','я','ю','ей','ого','ому','ую','ая','ые','ых'],
 tr:['i','ı','u','ü','e','a','de','da','den','dan','ler','lar','yi','yı','yu','yü','ya','ye','in','ın','un','ün','nin','nın'],id:['nya','kan','an','i','lah']};
const LETR='A-Za-zÀ-ÖØ-öø-ÿĀ-žƀ-ɏЀ-ӿ\u0900-\u0963\u0966-\u097F';
function formsOf(k){const raw=wordIn(k,LT).w;const alts=[];
 tPlain(raw).replace(/\([^)]*\)/g,'').split(/[;,/،؛]/).forEach(x=>{let w=x.trim();if(!w)return;const t=tSplit(w);w=t.w.trim();
  if(LT==='en')w=w.replace(/^to\s+/i,'');w=w.replace(/[¡!¿?.…]+$/,'').replace(/^[¡¿]/,'').trim();if(w)alts.push(w)});
 const al=(typeof WALIAS!=='undefined'&&WALIAS[LT]&&WALIAS[LT][k])||[];al.forEach(x=>alts.unshift(x));
 const f=[];for(const base of alts){f.push(base);
  if(CJK.includes(LT)){const b=base.replace(/^[～~…]+|[～~…。．！？!?]+$/g,'').trim();if(b&&b!==base)f.push(b);
   const st=LT==='ja'?b.replace(/(します|する|[るうくぐすつぬぶむいなのた])$/,''):LT==='ko'?b.replace(/다$/,''):'';if(st&&st!==b&&st.length>=1)f.push(st+'*');
   if(LT==='ko'&&/하다$/.test(b)&&b.length>=4)f.push(b.slice(0,-2));continue}
  if(SUFX[LT])SUFX[LT].forEach(x=>f.push(base+x));
  else{f.push(base+'s',base+'es');if(LT==='en'){f.push(base+'d',base+'ed',base+'ing',base.replace(/e$/,'')+'ing',base.replace(/y$/,'ies'))}}
  if(LT==='nb'&&/e$/.test(base)&&!/\s/.test(base)){const st=base.slice(0,-1);f.push(st+'a',base+'n',base+'ne',base+'ns',st+'ene')}
  if(LT==='ru'||LT==='pl'){const st=w=>w.length>=4?w.replace(LT==='ru'?/(ый|ий|ой|ая|яя|ое|ее|ые|ие|ться|ть|ти|[аяоеьйыиу])$/:/(y|i|a|e|o|ą|ę|ć|ać|ić|yć|eć|ować|ywać|ć)$/,'')+'*':w;f.push(base.split(/\s+/).map(st).join(' '))}
  if(LT==='tr'||LT==='id'){if(base.length>=(LT==='tr'?3:4)&&!/\s/.test(base))f.push(base+'*')}
  if(LT==='hi'&&base.length>=3&&!/\s/.test(base))f.push(base+'*');
  if(LT==='hi'){const st=w=>/ना$/.test(w)&&w.length>=3?w.slice(0,-2)+'*':/[ाेीं]$/.test(w)&&w.length>=3?w.slice(0,-1)+'*':w;const v=base.split(/\s+/).map(st).join(' ');if(v!==base)f.push(v)}
  if(LT==='tr'){const SOFT={k:'ğ',p:'b',t:'d',ç:'c'};const st=w=>{if(/m[ae]k$/.test(w)&&w.length>=5){const s=w.slice(0,-3);return (SOFT[s.slice(-1)]&&s.length<=3?s.slice(0,-1)+'['+s.slice(-1)+SOFT[s.slice(-1)]+']':s)+'*'}return w};
   const v=base.split(/\s+/).map(st).join(' ');if(v!==base)f.push(v.replace(/\[(.)(.)\]/,'$1'),v.replace(/\[(.)(.)\]/,'$2'));
   if(!/\s/.test(base)&&base.length>=3&&SOFT[base.slice(-1)])f.push(base.slice(0,-1)+SOFT[base.slice(-1)]+'*')}
  const parts=base.split(/\s+/);const L=LT==='de'||LT==='nb'||LT==='nl'?2:3;
  if(parts.length===1&&base.length>5)f.push(base.slice(0,Math.max(4,base.length-L))+'*');
  else if(parts.length>1&&parts[0].length>4){f.push(parts[0].slice(0,Math.max(4,parts[0].length-L))+'*'+' '+parts.slice(1).join(' '))}}
 return f}
// Arabisch: Vokalzeichen ignorieren, Alef/Ta-marbuta/Ya-Varianten gleichsetzen, ganzes Wort (mit Artikel, Präfixen, Suffixen) markieren
const AR_L='ء-يٱ-ۓ',AR_D='[ً-ٰٟـ]*';
function arRe(f){const cls=c=>/[اأإآ]/.test(c)?'[اأإآ]':/[ةه]/.test(c)?'[ةه]':/[ىي]/.test(c)?'[ىي]':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const g=String(f).replace(/[ً-ٰٟـ]/g,'').trim();let core='';for(const c of g){if(c==='*')core+='['+AR_L+']*'+AR_D;else if(/\s/.test(c))core+='\\s+(?:ال)?';else core+=cls(c)+AR_D}
 const W='(?:['+AR_L+']'+AR_D+')*';return new RegExp('(^|[^'+AR_L+'ً-ٰٟـ])('+W+core+W+')')}
function autoMark(text,keys,force){if(LT==='es'&&!force)return {t:text,x:[]};let t=String(text||'');const extra=[];
 const ks=[...new Set(keys)].filter(k=>DICT[k]).sort((a,b)=>tSplit(wordIn(b,LT).w).w.length-tSplit(wordIn(a,LT).w).w.length);
 for(const k of ks){let done=false;for(const f of formsOf(k)){const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const STAR=CJK.includes(LT)?'[\u3040-\u30ff\uac00-\ud7af]*':LT==='ar'?'[\u0600-\u06FF]*':'['+LETR+']*';const core=f.split('*').map(esc).map(x=>LT==='tr'?x.replace(/i/g,'[iİ]'):x).join(STAR);if(f.replace('*','').length<(CJK.includes(LT)?1:2))continue;
   const re=LT==='ar'?arRe(f):new RegExp('(^|[^'+LETR+'\\[=])('+core+')(?!['+LETR+'])','i');
   // nur außerhalb bereits markierter Stellen ersetzen
   const parts=t.split(/(\[[^\]]*\])/);for(let i=0;i<parts.length;i+=2){const m=parts[i].match(re);if(m){parts[i]=parts[i].replace(re,(all,pre,word)=>pre+'['+word+'='+k+']');done=true;break}}
   if(done){t=parts.join('');break}}
  if(!done)extra.push(k)}
 return {t,x:extra}}
function keysOfEs(es){const ks=[];if(typeof parseLine==='function')parseLine(es||'').forEach(p=>{if(p.k&&DICT[p.k])ks.push(p.k)});return ks}
function lineIn(id,es,de){// -> [Zieltext mit Markierungen, Übersetzung, nicht gefundene Wörter]
 const keys=keysOfEs(es);const tgt=LT==='es'?es:segIn(id,es,de,LT);const nat=stripMk(segIn(id,es,de,NL));
 if(LT==='es')return [es,nat,[]];const m=autoMark(stripMk(tgt),keys);return [m.t,nat,m.x]}
// ---- Alles auf die gewählten Sprachen umstellen ----
function applyLang(){
 for(const k of DICT_ORDER){const d=DICT[k];d.ex0=d.ex;d.de0=d.de;d.exde0=d.exde;const T=wordIn(k,LT),N=wordIn(k,NL);
  d.key=k;d.es=tPlain(T.w);d.tg=tSplit(T.w).g;d.de=N.g;d.ex=T.ex;d.exde=N.ex}
 for(const c of STORY){const p=c.id;const tt=segIn(p+'.t',c.t,c.de,LT),tn=segIn(p+'.t',c.t,c.de,NL);const insp=segIn(p+'.insp','',c.insp,NL);
  c.intro=c.intro.map((l,i)=>[segIn(p+'.in'+i,l[0],l[1],LT),segIn(p+'.in'+i,l[0],l[1],NL)]);
  c.steps.forEach((s,j)=>{const id=p+'.s'+j;const es=s.es,de=s.de;s.es=segIn(id,es,de,LT);s.de=segIn(id,es,de,NL);
   if(s.say)s.say=stripMk(segIn(id+'.say',s.say,'',LT));
   if(s.lines)s.lines=s.lines.map((l,i)=>lineIn(id+'.l'+i,l[0],l[1]));
   if(s.ask){const a=s.ask;s.ask={q:lineIn(id+'.q',a.q[0],a.q[1]),opts:a.opts.map((o,i)=>lineIn(id+'.o'+i,o[0],o[1])),re:lineIn(id+'.re',a.re[0],a.re[1])}}});
  c.diary=[segIn(p+'.diary',c.diary[0],c.diary[1],LT),segIn(p+'.diary',c.diary[0],c.diary[1],NL)];c.t=tt;c.de=tn;c.insp=insp}
 for(const k in IDLE){const l=IDLE[k];IDLE[k]=lineIn('idle.'+k,l[0],l[1])}
 const le=LETTER.es,ld=LETTER.de;LETTER.es=segIn('letter',le,ld,LT);LETTER.de=segIn('letter',le,ld,NL);
 DRAWINGS.forEach((x,i)=>{if(!x)return;const a=x.es,b=x.de;x.es=segIn('draw'+i,a,b,LT);x.de=segIn('draw'+i,a,b,NL)});
 for(let i=0;i<CHAPTERS.length;i++)CHAPTERS[i]=segIn('cap'+i,CHAPTERS[i],'',NL);
 // Episodennummern
 let n=1,m=1,o=1;STORY.forEach(c=>{if(c.season===3)c.num=TP('season3')+' · '+TP('episode')+' '+(o++);else if(c.season===2)c.num=TP('season2')+' · '+TP('episode')+' '+(m++);else if(c.id==='prologo')c.num=TP('prologue');else if(c.id==='epilogo')c.num=TP('epilogue');else c.num=TP('episode')+' '+(n++)});
}
function buildRom(){if(!ROMLANGS.includes(LT))return;const R=(typeof TXR!=='undefined'&&TXR[LT])||{};const T=TX[LT]||{};
 for(const id in R){if(T[id]!=null)ROMMAP.set(stripMk(T[id]).trim(),R[id])}
 const w=(typeof W!=='undefined'&&W[LT])||{};for(const k in w){const r=w[k];if(r[2])ROMMAP.set(tPlain(r[0]).trim(),r[2]);if(r[3]&&r[1])ROMMAP.set(r[1].trim(),r[3])}
 for(const src of [typeof TPH2!=='undefined'&&TPH2[LT],typeof SIGNS2!=='undefined'&&SIGNS2[LT]])if(src)for(const k in src){const [a,b]=String(src[k]).split('|');if(b)ROMMAP.set(a.trim(),b)}}
// Regionen-/Ortsnamen in der Lernsprache
applyLang();buildRom();
function placeName(r){if(!r)return '';if(DICT[r.es])return DICT[r.es].es;const t=TPx('reg.'+r.id,LT);return t!=='reg.'+r.id?t:r.es}

// ===== Spiel-Engine =====
let scene,camera,renderer,hemi,sun,stars,clock3;
const OBJS=[],COLL=[],PADS=[],ANIM=[],REGOBJ={};
const up=new THREE.Vector3(0,1,0);
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>Date.now();
// ---------- Speicher ----------
const SKEY=LT==='es'?'pueblo-estrella-v2':'pueblo-estrella-v2-'+LT;
let S={w:{},sound:true,look:null,pos:null,time:9*60,yaw:0,sunsets:0,started:false,story:null,draws:[]};
try{const raw=localStorage.getItem(SKEY);if(raw)Object.assign(S,JSON.parse(raw))}catch(e){}S.started=false;
let saveT=0;function saveNow(){clearTimeout(saveT);saveT=0;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}}
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,400)}
// beim Schließen/Wechseln des Tabs sofort speichern, damit kein Fortschritt verloren geht
addEventListener('pagehide',()=>{if(saveT)saveNow()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveT)saveNow()});
// ---------- Geometrie-Hilfen ----------
function regionAt(x,z){let best=REGIONS[0],bd=1e9;for(const r of REGIONS){let d;if(r.b){d=Math.hypot(Math.max(0,r.b[0]-1-x,x-r.b[1]-1),Math.max(0,r.b[2]-1-z,z-r.b[3]-1))}else{const [cx,cz]=r.disc;d=Math.max(0,Math.hypot(x-cx,z-cz)-(r.R+2))}if(d===0)return r;if(d<bd){bd=d;best=r}}return best}
function groundY(x,z,reg){reg=reg||regionAt(x,z);if(reg.disc){const dx=x-reg.disc[0],dz=z-reg.disc[1];return Math.sqrt(Math.max(0,reg.R*reg.R-dx*dx-dz*dz))-reg.R}
 for(const p of PADS)if(Math.abs(x-p.x)<=p.hw&&Math.abs(z-p.z)<=p.hd)return p.y;return 0}
function normalAt(x,z,reg){if(!reg.disc)return up.clone();const dx=x-reg.disc[0],dz=z-reg.disc[1];const y=Math.sqrt(Math.max(0,reg.R*reg.R-dx*dx-dz*dz));return new THREE.Vector3(dx,y,dz).normalize()}
function place(g,x,z,y,ry,raw){const reg=regionAt(x,z);if(raw){g.position.set(x,0,z);return reg}const gy=groundY(x,z,reg);const n=normalAt(x,z,reg);
 g.position.set(x,gy,z).addScaledVector(n,y||0);if(reg.disc){g.quaternion.setFromUnitVectors(up,n);g.rotateY(ry||0)}else g.rotation.y=ry||0;return reg}
function tagReg(m,x,z){m.userData.reg=regionAt(x,z).id;return m}
function ground(cx,cz,w,d,c,tag){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M(c));m.rotation.x=-PI/2;m.position.set(cx,0,cz);m.receiveShadow=true;scene.add(m);tagReg(m,cx,cz);if(tag)m.userData.reg=tag;return m}
function rect(cx,cz,w,d,c,y,ry,sh){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M(c));m.rotation.set(-PI/2,0,ry||0);m.position.set(cx,(y||0.02),cz);m.receiveShadow=true;scene.add(m);tagReg(m,cx,cz);return m}
function disc(cx,cz,r,c,y){const m=new THREE.Mesh(geo('q',[r,40]),M(c));m.rotation.x=-PI/2;m.position.set(cx,y||0.02,cz);m.receiveShadow=true;scene.add(m);tagReg(m,cx,cz)}
function wheat(x0,x1,z0,z1){const n=1400;const im=new THREE.InstancedMesh(new THREE.ConeGeometry(0.09,1.2,5),M(0xf0c75a),n);const d=new THREE.Object3D();
 for(let i=0;i<n;i++){d.position.set(x0+Math.random()*(x1-x0),0.55,z0+Math.random()*(z1-z0));d.rotation.set((Math.random()-0.5)*0.3,Math.random()*3,(Math.random()-0.5)*0.3);d.scale.setScalar(0.8+Math.random()*0.5);d.updateMatrix();im.setMatrixAt(i,d.matrix)}
 im.castShadow=true;im.receiveShadow=true;scene.add(im);tagReg(im,(x0+x1)/2,(z0+z1)/2);ANIM.push({wheat:im,t0:0});
 COLL.push({t:'r',x:(x0+x1)/2,z:(z0+z1)/2,hw:(x1-x0)/2,hd:(z1-z0)/2,ry:0,soft:true})}
function addColl(x,z,o,ry){if(o.solid===false)return;if(o.rect){COLL.push({t:'r',x,z,hw:o.rect[0]/2,hd:o.rect[1]/2,ry:ry||0})}else if((o.r||0)>=0.2)COLL.push({t:'c',x,z,r:o.r})}
function mk(model,x,z,o){if(!MD[model]){console.warn('model?',model);model='none'}const g=MD[model](o.mo||{});if(o.s)g.scale.setScalar(o.s);
 let ry=o.ry||0;if(o.face)ry=faceTo(x,z,o.face[0],o.face[1]);const reg=place(g,x,z,o.y,ry,o.raw);scene.add(g);g.userData.reg=reg.id;
 if(!o.raw)addColl(x,z,o,ry);if(o.pad)PADS.push({x,z,hw:o.pad[0]/2,hd:o.pad[1]/2,y:o.pad[2]});if(model==='bridge')PADS.push({x,z,hw:3.25,hd:1.2,y:0.62});
 return {g,ry,reg}}
function D(model,x,z,o={}){const {g,ry}=mk(model,x,z,o);hookAnim(g,o,x,z);return g}
function O(model,x,z,words,o={}){const {g,ry,reg}=mk(model,x,z,o);hookAnim(g,o,x,z);
 const ob={id:OBJS.length,g,x,z,ry,reg:reg.id,zone:CURZ,words:words.split(',').map(s=>s.trim()).filter(Boolean),o,kind:o.door?'door':'obj',r:o.r||0,h:o.h||1.5};
 if(o.rect){ob.rect=[o.rect[0]/2,o.rect[1]/2]}
 prepGlow(ob);registerObj(ob);return ob}
function registerObj(ob){OBJS.push(ob);(REGOBJ[ob.reg]=REGOBJ[ob.reg]||[]).push(ob);const Zn=ZONES[ob.zone];if(Zn){ob.words.forEach(k=>{Zn.words.add(k);if(DICT[k])DICT[k].zones.add(ob.zone)});Zn.objs.push(ob)}
 const reg=REGIONS.find(r=>r.id===ob.reg);const n=normalAt(ob.x,ob.z,reg);ob.anchor=new THREE.Vector3(ob.x,groundY(ob.x,ob.z,reg),ob.z).addScaledVector(n,ob.h);ob.base=new THREE.Vector3(ob.x,groundY(ob.x,ob.z,reg)+0.04,ob.z);ob.n=n}
function prepGlow(ob){ob.mats=[];ob.g.traverse(m=>{if(m.isMesh&&m.material&&m.material.isMeshToonMaterial){m.material=m.material.clone();m.material.userData.base=m.material.emissive.clone();ob.mats.push(m.material)}})}
function addNPC(d){const g=d.model?MD[d.model](d.mo||{}):chibi(d.look);if(d.scale)g.scale.setScalar(d.scale);const [x,z,ry]=d.at;const reg=place(g,x,z,d.y||0,ry);scene.add(g);g.userData.reg=reg.id;
 CURZ=d.zone;COLL.push({t:'c',x,z,r:0.45});const lines=d.lines.map(l=>({p:parseLine(l[0]),de:l[1],raw:l[0]}));const keys=[];lines.forEach(l=>l.p.forEach(s=>{if(s.k&&!keys.includes(s.k))keys.push(s.k)}));
 if(DICT[d.role]&&!keys.includes(d.role))keys.unshift(d.role);
 const ob={id:OBJS.length,g,x,z,ry,reg:reg.id,zone:d.zone,words:keys,o:{},kind:'npc',r:0.45,h:(d.scale?0.9*d.scale:1.85)+(d.y||0),name:d.name,role:d.role,lines,npc:d.id,baseRy:ry};
 prepGlow(ob);registerObj(ob);NPCS.push(ob);return ob}
// ---------- Animationen ----------
function hookAnim(g,o,x,z){const a={g,o,x,z,ph:Math.random()*6};let any=false;
 g.traverse(m=>{if(m.name==='bulb')a.bulb=m;if(m.name==='bob')a.bob=m;if(m.name==='sails')a.sails=m;if(m.name==='seat')a.seat=m;if(m.name==='prop')a.prop=m;if(m.name==='flock')a.flock=m;if(m.name==='wings')a.wings=m;if(m.name==='wag')a.wag=m;if(m.name==='spin')a.spin=m;if(m.name==='wave')a.wave=m;if(m.name==='flagcloth')a.flagc=m;if(m.name==='beam')a.beam=m;if(m.name==='rotz')a.rotz=m;if(m.name==='smoke')(a.smoke=a.smoke||[]).push(m);if(m.name&&m.name[0]==='L'&&m.name.length===2)(a.lights=a.lights||{})[m.name[1]]=m});
 for(const k of ['bulb','bob','sails','seat','prop','flock','wings','wag','spin','smoke','lights','wave','flagc','beam','rotz'])if(a[k])any=true;
 if(o.pigeon||o.duck||o.fly||o.bee||o.fish||o.hen||o.drive||o.sprout||o.farol||o.dog)any=true;if(any)ANIM.push(a);return a}
let semState='g';
function animate(t,dt){const night=isNight();
 for(const a of ANIM){if(a.wheat)continue;const g=a.g;if(g.userData.reg&&g.userData.reg!==curReg.id&&!(a.o&&a.o.drive))continue;
  if(a.bulb){const on=a.o.farol?(Math.floor(t/2.5)%2===0):(a.o.lamp?(night||a.forceOn>t):false);const m=a.bulb.material;if(a.o.farol||a.o.lamp){m.userData.base=m.userData.base||new THREE.Color();m.userData.base.set(on?0xffc84a:0x000000);if(!a.glowing)m.emissive.copy(m.userData.base)}}
  if(a.bob)a.bob.position.y=2.4+Math.sin(t*3+a.ph)*0.06;
  if(a.sails)a.sails.rotation.z=t*0.8;
  if(a.seat)a.seat.rotation.x=Math.sin(t*1.6+a.ph)*(a.swingT>t?0.7:0.15);
  if(a.prop)a.prop.rotation.z=a.spinT>t?t*30:0.3;
  if(a.flock){a.flock.rotation.y=t*0.6;a.flock.children.forEach((b,i)=>{b.position.y=2.5+Math.sin(t*2+i)*0.4;b.children.forEach(w=>{if(w.name==='bw')w.rotation.z=Math.sin(t*14+i)*0.6*(w.position.x>0?1:-1)})})}
  if(a.wings){a.wings.children.forEach(w=>w.rotation.z=Math.sin(t*16)*0.9*(w.position.x>0?1:-1));g.position.set(a.x+Math.cos(t*0.7+a.ph)*1.4,1.2+Math.sin(t*2)*0.3,a.z+Math.sin(t*0.9+a.ph)*1.2);g.rotation.y=-t*0.7}
  if(a.wag)a.wag.rotation.z=Math.sin(t*12)*0.5;
  if(a.wave)a.wave.position.z=Math.sin(t*1.3+a.ph)*0.5;if(a.flagc)a.flagc.rotation.y=Math.sin(t*3+a.ph)*0.25;if(a.beam)a.beam.rotation.y=t*0.9;if(a.rotz)a.rotz.rotation.z=t*0.25;
  if(a.spin){a.spin.rotation.y=t*1.5;a.spin.position.y=(a.o.mo&&a.o.mo.y||1.6)+Math.sin(t*2+a.ph)*0.15}
  if(a.smoke)a.smoke.forEach(s=>{const k=((t*0.4+s.userData.i/3)%1);s.position.y=1.2+k*1.6;s.scale.setScalar(0.6+k*1.4);s.material.opacity=0.8*(1-k)});
  if(a.lights){const c=(t%14);semState=c<6?'g':c<8?'y':'r';for(const k in a.lights)a.lights[k].material.emissive.set(k===semState?{r:0xff4d4d,y:0xffc83d,g:0x3ddc7b}[k]:0x000000)}
  if(a.o.pigeon){const fly=a.flyT>t;g.position.y=fly?Math.max(0,Math.sin((a.flyT-t)/3*PI))*4:0;g.rotation.x=fly?0:Math.max(0,Math.sin(t*5+a.ph))*0.4;if(fly)g.rotation.y+=dt*3}
  if(a.o.duck){g.position.x=a.x+Math.cos(t*0.3+a.ph)*1.5;g.position.z=a.z+Math.sin(t*0.3+a.ph)*1.2;g.rotation.y=-t*0.3-a.ph+PI}
  if(a.o.bee){g.position.set(a.x+Math.cos(t*2.3)*0.7,1.1+Math.sin(t*5)*0.15,a.z+Math.sin(t*3.1)*0.5)}
  if(a.o.fish){const k=(t*0.5+a.ph)%4;g.position.y=k<1?Math.sin(k*PI)*0.8-0.05:-0.1;g.rotation.x=k<1?(k-0.5)*2:0}
  if(a.o.hen){g.rotation.x=Math.max(0,Math.sin(t*4+a.ph))*0.3}
  if(a.o.drive){g.position.x+=dt*7*(a.o.ry<0?-1:1)*-1;if(g.position.x<-62)g.position.x=62;if(g.position.x>62)g.position.x=-62}
  if(a.o.sprout)g.visible=!(a.hideT>t);
  if(a.o.dog&&a.wag)a.wag.rotation.z=Math.sin(t*(a.happyT>t?26:8))*0.6}
 // Zug
 if(train){const c=(t%32);train.visible=c<10&&curReg.id==='campo';train.position.x=420-c*26;if(c<0.05&&curReg.id==='campo'&&Math.abs(player.position.z+48)<20&&AV.has('el tren'))toast(TP('trainComes'),TPn('trainComes'))}
 // Busszene
 if(curReg.id==='bus'&&busScenery)busScenery.children.forEach(o=>{o.position.z+=dt*(busRide?6:0);if(o.position.z>445)o.position.z-=50});
 if(typeof animate2==='function')animate2(t,dt);if(typeof actUpdate==='function')actUpdate(t,dt);
 if(farolPlanet&&curReg.id==='farolero'){const on=Math.floor(t/2.5)%2===0;bgTarget=on?0x1a1f4a:0x6a8fd0}
}
// ---------- Szene ----------
let player,pRig,curReg=REGIONS[0],train,busModel,busScenery,busRide=false,farolPlanet=true,bgTarget=null;
const keys={};let joy={x:0,y:0,on:false};let vy=0,jumpY=0,actT=0,actKind='',lastMove=0,moveSpd=0;
function init(){
 const stage=$('#stage');renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(innerWidth,innerHeight);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;stage.appendChild(renderer.domElement);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x9fdcff);scene.fog=new THREE.Fog(0x9fdcff,45,120);
 camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,0.5,320);
 hemi=new THREE.HemisphereLight(0xffffff,0xb9d99a,0.32);scene.add(hemi);scene.add(new THREE.AmbientLight(0xffffff,0.1));
 sun=new THREE.DirectionalLight(0xfff6e0,0.62);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;sc.near=1;sc.far=140;sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.04;scene.add(sun);scene.add(sun.target);
 const sg=new THREE.BufferGeometry();const sp=[];for(let i=0;i<1400;i++){const v=new THREE.Vector3().randomDirection?new THREE.Vector3().randomDirection():new THREE.Vector3(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).normalize();if(v.y<-0.1)v.y=-v.y;v.multiplyScalar(300);sp.push(v.x,v.y,v.z)}
 sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,opacity:0,fog:false}));scene.add(stars);
 buildWorld();buildWorld2();buildWorld3();if(typeof buildWorld4==='function')buildWorld4();buildExtras();
 player=chibi(lookOf());scene.add(player);pRig=player.userData.rig;
 const p=S.pos&&S.pos.length===3&&S.story?S.pos:STORY[0].start;teleport(p[0],p[1],p[2],true);
 clock3=new THREE.Clock();bindUI();loop();
 window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
}
function lookOf(){const L=S.look||{skin:0xffd9b8,hair:0x6b4a32,shirt:0x7cc6f0,pants:0x4f6fa8,ears:'none',scarf:0xffd23f};return Object.assign({},L)}
function rebuildPlayer(){const pos=player.position.clone(),q=player.quaternion.clone();scene.remove(player);player=chibi(lookOf());player.position.copy(pos);player.quaternion.copy(q);scene.add(player);pRig=player.userData.rig}
function buildExtras(){
 train=MD.train({});train.position.set(400,0,-52);train.rotation.y=PI;scene.add(train);
 busModel=MD.bus();busModel.visible=false;busModel.rotation.y=PI/2;scene.add(busModel);
 // Bus-Hülle
 const sh=grp();sh.position.set(0,0,420);scene.add(sh);sh.userData.reg='bus';
 [-1,1].forEach(s=>{part(sh,'b',[0.15,1.0,12],0x3cb4a8,[s*1.45,0.5,0]);part(sh,'b',[0.15,0.25,12],0x3cb4a8,[s*1.45,2.35,0]);for(let i=0;i<6;i++)part(sh,'b',[0.12,1.25,0.15],0x3cb4a8,[s*1.45,1.62,-6+i*2.4]);
  const gl=part(sh,'b',[0.05,1.25,12],0xcdefff,[s*1.45,1.62,0],null,null,{transparent:true,opacity:0.25});gl.castShadow=false});
 part(sh,'b',[3,2.5,0.15],0x3cb4a8,[0,1.25,-6.05]);part(sh,'b',[2.4,1.1,0.06],0xcdefff,[0,1.7,-6.0],null,null,{transparent:true,opacity:0.3});part(sh,'b',[3,0.6,0.15],0x3cb4a8,[0,0.3,6.05]);
 busScenery=grp();scene.add(busScenery);busScenery.userData.reg='bus';for(let i=0;i<14;i++){const s=i%2?1:-1;const t=(i%3===0)?MD.building({w:5,d:4,h:4,wall:[C.wallP,C.wallY,C.wallB][i%3],roof:[C.roofR,C.roofB,C.roofG][i%3]}):MD.tree({});t.position.set(s*(8+(i%4)),0,395+i*3.6);t.rotation.y=s>0?-PI/2:PI/2;busScenery.add(t)}
 ground(0,420,60,60,0xa6d873,'bus');rect(0,420,6,60,0x7a7f8c,0.01).userData.reg='bus';
 // Weltraum-Untergründe für Innenräume
 ground(150,300,380,40,0xe8dcc8,'__in').position.y=-0.08;
}
// ---------- Tageszeit ----------
function hour(){return (S.time/60)%24}
function isNight(){const h=hour();return h>=20.3||h<6.2}
const SKY=[[0,0x141a3e],[5.2,0x1e2456],[6.3,0xf6b38a],[7.4,0xa8dcff],[17.6,0x9fdcff],[19,0xff9e7a],[20.2,0x5a4f8a],[21.2,0x161c44],[24,0x141a3e]];
function skyCol(h){for(let i=0;i<SKY.length-1;i++){const [a,ca]=SKY[i],[b,cb]=SKY[i+1];if(h>=a&&h<=b){return new THREE.Color(ca).lerp(new THREE.Color(cb),(h-a)/(b-a))}}return new THREE.Color(0x9fdcff)}
let sunsetT=0;
function updateEnv(dt,t){const env=curReg.env;let bg,dark=0,fogN=45,fogF=120;const h=hour();
 if(env==='out'||env==='desert'||env==='bus'){bg=skyCol(env==='bus'?12:h);dark=(isNight()?1:(h>19&&h<20.3)?(h-19)/1.3:(h>=6.2&&h<7)?1-(h-6.2)/0.8:0);
  if(env==='desert')bg.lerp(new THREE.Color(0xffe2b0),0.18*(1-dark));
  const sa=((h-6)/12)*PI;sun.intensity=Math.max(0.1,Math.sin(Math.max(0.15,Math.min(PI-0.15,sa)))*0.66)*(1-dark*0.5)+dark*0.12;sun.color.set(dark>0.3?0xb4c2ff:(h>17.5||h<8)?0xffc89a:0xfff6e0);hemi.intensity=0.32-dark*0.04}
 else if(env==='in'){bg=new THREE.Color(0xf6ead6);sun.intensity=0.55;sun.color.set(0xfff2dc);hemi.intensity=0.36;fogN=60;fogF=200}
 else{bg=new THREE.Color(bgTarget&&curReg.id==='farolero'?bgTarget:0x10163f);dark=1;sun.intensity=0.62;sun.color.set(0xfff0d8);hemi.intensity=0.32;fogN=80;fogF=260;
  if(sunsetT>t&&curReg.id==='b612'){const k=Math.sin((1-(sunsetT-t)/7)*PI);bg.lerp(new THREE.Color(0xff8a5a),k);dark=1-k}}
 scene.background.lerp(bg,Math.min(1,dt*3));scene.fog.color.copy(scene.background);scene.fog.near=fogN;scene.fog.far=fogF;
 stars.material.opacity=Math.min(1,dark)*(env==='in'||env==='bus'?0:1);stars.position.copy(camera.position);
 const p=player.position;const sd=env==='space'?new THREE.Vector3(-12,30,14):new THREE.Vector3(Math.cos((h-6)/12*PI)*-25,Math.max(20,Math.sin((h-6)/12*PI)*35),14);
 // Schattenkamera auf das Texelraster einrasten, damit Schattenkanten beim Laufen nicht flimmern
 const z=shTmp.z.copy(sd).normalize(),x=shTmp.x.crossVectors(up,z).normalize(),y=shTmp.y.crossVectors(z,x);const tx=p.dot(x),ty=p.dot(y),st=52/2048;
 const c=shTmp.c.copy(p).addScaledVector(x,Math.round(tx/st)*st-tx).addScaledVector(y,Math.round(ty/st)*st-ty);
 sun.position.copy(c).add(sd);sun.target.position.copy(c)}
const shTmp={x:new THREE.Vector3(),y:new THREE.Vector3(),z:new THREE.Vector3(),c:new THREE.Vector3()};
// ---------- Hauptschleife ----------
let tAcc=0,hudT=0,lastClock='';
function loop(){requestAnimationFrame(loop);const dt=Math.min(0.05,clock3.getDelta());const t=clock3.elapsedTime;
 updatePlayer(dt,t);animate(t,dt);updateNPCs(t);updateCamera(dt,t);updateEnv(dt,t);updateGlow(t);updateMarker(t);
 hudT-=dt;if(hudT<0){hudT=0.3;updateHUD()}
 renderer.render(scene,camera);updateLabels()}
function uiBlock(){return !!(dlg||modalOpen||ovOpen||!S.started||fading)}
// ---------- Spieler ----------
function updatePlayer(dt,t){let ix=0,iz=0;if(!uiBlock()){if(keys.KeyW||keys.ArrowUp)iz-=1;if(keys.KeyS||keys.ArrowDown)iz+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;if(joy.on){ix+=joy.x;iz+=joy.y}}
 // angetipptes Ding ansteuern (endet bei eigener Eingabe, Ankunft oder wenn es nicht weitergeht)
 if(autoWalk){if(ix||iz||uiBlock()||autoWalk.ob.reg!==curReg.id||t>autoWalk.until)autoWalk=null;else{const o=autoWalk.ob,px=player.position.x,pz=player.position.z,d=edgeDist(o,px,pz);
  if(d<1.6){autoWalk=null;setTimeout(()=>interact(o,true),0)}else{if(t-autoWalk.lt>1.2){if(autoWalk.last-d<0.3){autoWalk=null;if(d<2.8)setTimeout(()=>interact(o,true),0)}else{autoWalk.last=d;autoWalk.lt=t}}
   if(autoWalk){const dx=o.x-px,dz=o.z-pz,n=Math.hypot(dx,dz)||1,ux=dx/n,uz=dz/n,yaw=S.yaw;ix=ux*Math.cos(yaw)-uz*Math.sin(yaw);iz=ux*Math.sin(yaw)+uz*Math.cos(yaw)}}}}
 const len=Math.hypot(ix,iz);const run=keys.ShiftLeft||keys.ShiftRight||(joy.on&&Math.hypot(joy.x,joy.y)>0.92);let spd=0;
 if(len>0.1&&actT>t&&!autoWalk)actT=t;if(len>0.1&&actT<=t){const yaw=S.yaw;const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);let mx=(rx*ix-fx*iz)/Math.max(1,len),mz=(rz*ix-fz*iz)/Math.max(1,len);
  spd=(run?7.2:4.2)*Math.min(1,len);let nx=player.position.x+mx*spd*dt,nz=player.position.z+mz*spd*dt;[nx,nz]=collide(nx,nz);[nx,nz]=bound(nx,nz);
  player.position.x=nx;player.position.z=nz;player.userData.head=Math.atan2(mx,mz);lastMove=t;sitting=false;sitLift=0}
 moveSpd+=((spd/4.2)-moveSpd)*Math.min(1,dt*10);
 if(spd>0&&jumpY===0&&!sitting){stepAcc+=spd*dt;if(stepAcc>1.5){stepAcc=0;try{Amb.step()}catch(e){}}}else if(spd===0)stepAcc=1.2;
 if(jumpY>0||vy>0){vy-=16*dt;jumpY=Math.max(0,jumpY+vy*dt);if(jumpY===0)vy=0}
 const gy=groundY(player.position.x,player.position.z,curReg);player.position.y=gy+jumpY+(sitting?(sitLift||-0.05):0);
 const n=normalAt(player.position.x,player.position.z,curReg);const hq=new THREE.Quaternion().setFromAxisAngle(up,player.userData.head||0);const tq=new THREE.Quaternion().setFromUnitVectors(up,n).multiply(hq);
 if(lying){tq.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-PI/2))}
 player.quaternion.slerp(tq,Math.min(1,dt*12));
 animChar(player,t,moveSpd*(run?1.6:1),actT>t?actKind:(sitting?'sit':''),typeof actT0!=='undefined'?t-actT0:0);if(pRig.scarf)pRig.scarf.rotation.x=0.3+moveSpd*0.5+Math.sin(t*6)*0.08*moveSpd;
 if(lying&&len>0.1)lying=false;
 const reg=regionAt(player.position.x,player.position.z);if(reg!==curReg){curReg=reg;onRegion()}}
let sitting=false,lying=false,sitLift=0,camAct=0,stepAcc=1.2;
function bound(x,z){const r=curReg;if(r.b){return [Math.max(r.b[0],Math.min(r.b[1],x)),Math.max(r.b[2],Math.min(r.b[3],z))]}const [cx,cz,rr]=r.disc;const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz);if(d>rr)return [cx+dx/d*rr,cz+dz/d*rr];return [x,z]}
function collide(x,z){const pr=0.38;for(const c of COLL){if(Math.abs(c.x-x)>16||Math.abs(c.z-z)>16)continue;
  if(c.t==='c'){const dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz),m=c.r+pr;if(d<m&&d>0.0001){x=c.x+dx/d*m;z=c.z+dz/d*m}}
  else{const co=Math.cos(c.ry),si=Math.sin(c.ry);const dx=x-c.x,dz=z-c.z;let lx=dx*co-dz*si,lz=dx*si+dz*co;const hw=c.hw+pr,hd=c.hd+pr;
   if(Math.abs(lx)<hw&&Math.abs(lz)<hd){if(c.soft)continue;const px=hw-Math.abs(lx),pz=hd-Math.abs(lz);if(px<pz)lx=Math.sign(lx||1)*hw;else lz=Math.sign(lz||1)*hd;x=c.x+lx*co+lz*si;z=c.z-lx*si+lz*co}}}
 return [x,z]}
function teleport(x,z,ry,snap){player.position.set(x,0,z);player.userData.head=ry||0;curReg=regionAt(x,z);onRegion();player.position.y=groundY(x,z,curReg);
 if(curReg.env==='in'||curReg.env==='bus')S.yaw=0;camSnap=true;S.pos=[x,z,ry||0];save()}
function onRegion(){try{if(curReg.id==='bus'&&!busLeaving)busPending=true}catch(e){}const z=$('#place');if(z)z.textContent=cap(placeName(curReg));if(typeof storyRegion==='function')storyRegion();const id=curReg.id,inn=curReg.env==='in';for(const c of scene.children){const r=c.userData.reg;if(!r)continue;c.visible=r==='__in'?inn:r===id}}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// ---------- Kamera ----------
let camSnap=true,camDist=null;const camT=new THREE.Vector3();
function updateCamera(dt,t){const env=curReg.env;let d=camDist||(env==='in'?9.5:env==='bus'?5.6:env==='space'?11:12.5),pitch=env==='bus'?1.05:env==='in'?0.78:0.62;
 if(env==='in'||env==='bus')S.yaw=Math.max(-0.55,Math.min(0.55,S.yaw));
 if(!S.started){if(env==='in'){S.yaw=Math.sin(t*0.25)*0.35;d=7.5;pitch=0.62}else{S.yaw+=dt*0.15;d=6.2;pitch=0.32}}
 // bei Aktionen näher heran und von der Seite, damit man sieht, was die Figur tut
 const want=(S.started&&actT>t&&env!=='bus')?1:0;camAct+=(want-camAct)*Math.min(1,dt*(want?3:1.8));let yaw=S.yaw;
 if(camAct>0.001){d*=1-(env==='in'?0.3:0.5)*camAct;pitch=pitch+((env==='in'?0.55:0.36)-pitch)*camAct;
  if(env!=='in'){const h=player.userData.head||0,wr=a=>((a+PI*3)%(PI*2))-PI;const c1=h+PI*0.38,c2=h-PI*0.38;const tgt=c1;yaw=S.yaw+wr(tgt-S.yaw)*camAct}}
 const p=player.position;camT.set(p.x,p.y+(S.started?1.1-0.35*camAct:0.9),p.z);const cx=camT.x+Math.sin(yaw)*d*Math.cos(pitch),cy=camT.y+d*Math.sin(pitch),cz=camT.z+Math.cos(yaw)*d*Math.cos(pitch);
 if(camSnap){camera.position.set(cx,cy,cz);camSnap=false}else camera.position.lerp(new THREE.Vector3(cx,cy,cz),Math.min(1,dt*6));camera.lookAt(camT)}
// ---------- NPCs ----------
function updateNPCs(t){for(const n of NPCS){if(n.reg!==curReg.id)continue;const dx=player.position.x-n.x,dz=player.position.z-n.z,d=Math.hypot(dx,dz);
 const talking=dlg&&dlg.npc===n;const target=(d<4.5||talking)?Math.atan2(dx,dz):n.baseRy;const rig=n.g.userData.rig;
 if(!curRegDisc()){let cur=n.g.rotation.y;let diff=((target-cur+PI*3)%(PI*2))-PI;n.g.rotation.y=cur+diff*0.08}
 if(rig)animChar(n.g,t+n.id,0,talking?'talk':(d<3&&!talking&&(t%6)<1?'wave':''));else if(n.g.userData.head)n.g.userData.head.rotation.z=Math.sin(t*2)*0.1}}
const curRegDisc=()=>!!curReg.disc;

// ===== Story-Modus: Ziele, Freischalten, Lernen =====
if(S.story){migrateStory(S.story);const n=STORY.length,st=S.story;st.ch=Math.max(0,Math.min(n-1,st.ch|0));st.step=Math.max(0,st.step|0);st.max=Math.max(st.ch,Math.min(n-1,st.max|0))}
const CH=()=>STORY[Math.min(S.story.ch,STORY.length-1)];
const STEP=()=>{if(!S.story||S.story.fin)return null;return CH().steps[S.story.step]||null};
let AV=new Set(),targets=[];
const REACH=()=>!S.story?0:S.story.fin?STORY.length-1:Math.max(S.story.ch,S.story.max||0);
function computeAvail(){AV=new Set();if(!S.story)return;const c=REACH();
 if(S.story.fin){for(const ob of OBJS)if(ob.kind!=='npc')ob.words.forEach(k=>DICT[k]&&AV.add(k));STORY.forEach(s=>s.words.forEach(k=>AV.add(k)));return}
 for(let i=0;i<=Math.min(c,STORY.length-1);i++)STORY[i].words.forEach(k=>AV.add(k));
 for(let i=0;i<c;i++)STORY[i].zones.forEach(z=>{const Zn=ZONES[z];if(Zn)Zn.objs.forEach(ob=>{if(ob.kind!=='npc')ob.words.forEach(k=>DICT[k]&&AV.add(k))})})}
function regionUnlocked(id){if(!S.story)return false;if(S.story.fin)return true;const u=UNLOCK[id];return u==null||REACH()>=u}
function npcInStory(id){if(S.story.fin)return true;for(let i=0;i<=REACH()&&i<STORY.length;i++)if(STORY[i].steps.some(s=>s.talk===id))return true;return false}
function eligible(ob){if(targets.includes(ob))return true;if(ob.kind==='npc')return npcInStory(ob.npc)||(ob.npc==='pio'&&regionUnlocked('farmacia'));if(ob.kind==='door')return true;return ob.words.some(k=>AV.has(k))}
function refreshTargets(){const s=STEP();const list=REGOBJ[curReg.id]||[];targets=[];if(!s)return;
 if(s.f){targets=list.filter(o=>o.kind!=='npc'&&o.words.includes(s.f));if(!targets.length)targets=list.filter(o=>o.words.includes(s.f))}else if(s.talk)targets=list.filter(o=>o.npc===s.talk);
 else if(s.at)targets=s.at[0]==='#'?list.filter(o=>o.o.tag===s.at.slice(1)):list.filter(o=>o.words.includes(s.at));
 if(!targets.length&&(s.go||s.f||s.talk)){if(curReg.id==='bus'&&s.go)targets=list.filter(o=>o.o.tag==='bell');else if(curReg.id==='tren'&&s.go)targets=list.filter(o=>o.o.tag==='door-tren');else if(curReg.env==='in'||curReg.id==='feria')targets=list.filter(o=>o.kind==='door');if(!targets.length&&s.go&&s.go!==curReg.id)targets=list.filter(o=>o.o.travel);
 if(s.at&&s.go&&targets.length&&!targets.some(o=>o.o.travel||o.kind==='door')){const tr=list.filter(o=>o.o.travel);if(tr.length)targets=tr}}}
function storyRegion(){if(!S.story)return;const s=STEP();if(s&&s.go===curReg.id){completeStep();return}refreshTargets()}
// ---------- Ziel-Marker ----------
let marker=null;const tmpV=new THREE.Vector3();
function nearestTarget(){let b=null,bd=1e9;for(const o of targets){const d=Math.hypot(o.x-player.position.x,o.z-player.position.z);if(d<bd){bd=d;b=o}}return b?[b,bd]:[null,0]}
function updateMarker(t){if(!marker){marker=new THREE.Mesh(new THREE.OctahedronGeometry(0.28,0),new THREE.MeshBasicMaterial({color:0xffd54f}));marker.scale.set(1,1.3,0.45);scene.add(marker)}
 const [ob,d]=nearestTarget();const ar=$('#arrow');
 if(!ob||!S.started||uiBlock()){marker.visible=false;ar.style.display='none';return}
 marker.visible=true;marker.position.copy(ob.anchor).addScaledVector(ob.n||up,0.75+Math.sin(t*3)*0.12);marker.rotation.y=t*2;
 if(d<5.5){ar.style.display='none';return}
 const yaw=S.yaw,dx=ob.x-player.position.x,dz=ob.z-player.position.z;const sx=dx*Math.cos(yaw)-dz*Math.sin(yaw),sf=-dx*Math.sin(yaw)-dz*Math.cos(yaw);
 ar.style.display='flex';ar.querySelector('svg').style.transform=`rotate(${Math.atan2(sx,sf)}rad)`;ar.querySelector('span').textContent=Math.round(d)+' m'}
// ---------- Leuchten & Label ----------
let near=[],focus=null,ring=null;
function edgeDist(ob,x,z){if(ob.rect){const co=Math.cos(ob.ry),si=Math.sin(ob.ry);const dx=x-ob.x,dz=z-ob.z;const lx=dx*co-dz*si,lz=dx*si+dz*co;return Math.hypot(Math.max(0,Math.abs(lx)-ob.rect[0]),Math.max(0,Math.abs(lz)-ob.rect[1]))}return Math.max(0,Math.hypot(x-ob.x,z-ob.z)-ob.r)}
function updateGlow(t){if(!ring){ring=new THREE.Mesh(new THREE.RingGeometry(0.85,1,40),new THREE.MeshBasicMaterial({color:0xffd75e,transparent:true,opacity:0.85,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-PI/2;scene.add(ring)}
 const list=REGOBJ[curReg.id]||[];const px=player.position.x,pz=player.position.z;let best=null,bd=99;
 // Ziel der Geschichte zuerst, kleine Dinge vor großen Möbeln (sonst „gewinnt“ z. B. der Schreibtisch gegen den Brief darauf)
 if(S.started&&!fading)for(const ob of list){if(!eligible(ob))continue;const d=edgeDist(ob,px,pz);const lim=ob.kind==='npc'?2.6:2.3;if(d>=lim)continue;
  let sc=d;if(targets.includes(ob))sc-=1.6;else if(ob.kind!=='npc'&&(ob.rect||(ob.r||0)>0.7))sc+=0.45;if(sc<bd){bd=sc;best=ob}}
 const nw=best?[best]:[];const k=0.3+Math.sin(t*4)*0.14;
 for(const ob of near)if(!nw.includes(ob)&&!targets.includes(ob))setGlow(ob,0);
 near=nw;focus=best;
 for(const ob of targets)if(ob!==focus)setGlow(ob,0.12+Math.sin(t*3)*0.08);
 if(focus){setGlow(focus,k);ring.visible=true;const rr=focus.rect?Math.max(focus.rect[0],focus.rect[1])*0.9+0.4:Math.max(0.55,focus.r+0.35);ring.scale.setScalar(rr*(1+Math.sin(t*3)*0.04));ring.position.copy(focus.base);
  if(curReg.disc)ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),focus.n);else ring.rotation.set(-PI/2,0,0)}else ring.visible=false}
function setGlow(ob,k){for(const m of ob.mats){const b=m.userData.base||new THREE.Color();m.emissive.setRGB(Math.min(1,b.r+1.0*k),Math.min(1,b.g+0.82*k),Math.min(1,b.b+0.4*k))}}
function mainKey(ob){if(ob.kind==='npc')return DICT[ob.role]&&AV.has(ob.role)?ob.role:null;const s=STEP();if(s&&s.f&&ob.words.includes(s.f))return s.f;return ob.words.find(k=>AV.has(k))||null}
let lbl=null;
function updateLabels(){if(!lbl){lbl=document.createElement('button');lbl.className='lbl';lbl.type='button';$('#labels').appendChild(lbl);lbl.addEventListener('click',()=>{if(lbl._ob)interact(lbl._ob,true)})}
 posBubble();const ob=focus;if(!ob||modalOpen||ovOpen||dlg){lbl.style.display='none';lbl._ob=null;return}
 tmpV.copy(ob.anchor);tmpV.project(camera);if(tmpV.z>1){lbl.style.display='none';return}
 lbl.style.display='block';lbl.style.left=((tmpV.x*0.5+0.5)*innerWidth)+'px';lbl.style.top=((-tmpV.y*0.5+0.5)*innerHeight)+'px';
 const sig=ob.id+'|'+S.story.ch+'|'+S.story.step;if(lbl._sig!==sig){lbl._sig=sig;lbl._ob=ob;lbl.innerHTML=labelHTML(ob)}}
function labelHTML(ob){const key=isTouch?U('tap'):'E';
 if(ob.kind==='npc'){const r=DICT[ob.role];return `<span class="ln">${esc(ob.name)}</span>${r&&AV.has(ob.role)?`<span class="lw">${artHTML(ob.role)}</span>`:''}<span class="lk">${key} · ${esc(TP('talk'))}</span>`}
 const k=mainKey(ob);if(!k)return `<span class="lk">${key}</span>`;const d=DICT[k];
 return `<span class="lw">${artHTML(k)}</span>${RM(d.es)}<span class="ld">${esc(d.de)}</span><span class="lk">${key} · ${esc(TP(ob.kind==='door'?'enter':'look'))}</span>`}
function artHTML(k){const o=DICT[k];const txt=o?o.es:k;const sp=tSplit(o&&o.tg?txt+':'+o.tg:txt);const t=o?o.t:'n';if(sp.art&&LT!=='en'){const g=(LT==='es'&&o&&o.fem)?'f':(sp.g||'m');return `<b class="a ${g}">${esc(sp.art)}</b>${sp.sep}${esc(sp.w)}`}return `<b class="t-${t}">${esc(txt)}</b>`}
// ---------- Interaktion ----------
function locked(msg){bubble(msg||TP('notyet'));toast(U('later'))}
function interact(ob,fromClick){if(!ob)return;if(dlg){nextLine();return}
 const s=STEP();const isStepObj=s&&s.f&&ob.words.includes(s.f);
 if(ob.kind==='npc'){startDialog(ob);return}
 if(ob.kind==='door'){const [x,z,ry]=ob.o.door.to;const rg=regionAt(x,z).id;if(!regionUnlocked(rg)&&!(s&&s.go===rg)){locked(TP('closed'));return}fadeTo(()=>teleport(x,z,ry));return}
 const tr=ob.o.travel;
 if(tr==='bus'){if(!isStepObj&&!(s&&s.go&&STOPS[s.go])&&!busDests(ob.reg).length){locked(TP(ob.reg==='pueblo'?'noticket':'notyet'));return}if(isStepObj)completeStep();waitBus(ob);return}
 if(tr==='train'){if(ob.reg==='tren'){openTrain();return}if(!regionUnlocked('tren')&&!isStepObj&&!(s&&s.go==='tren')){locked(TP('noticket'));return}
  if(!isStepObj&&!(s&&s.go==='tren')&&!trainDests(ob.reg).length){locked(TP('notyet'));return}
  doAct(ob,null,true,isStepObj?s.f:null);if(isStepObj&&s.f==='la taquilla')openCard(ob,s.f);if(isStepObj)completeStep();boardTrain(ob.reg,isStepObj?900:200);return}
 if(tr==='space'){if(!regionUnlocked('b612')&&!isStepObj){openCard(ob,mainKey(ob));return}if(isStepObj){openCard(ob,s.f);completeStep();const r0=curReg;setTimeout(()=>{if(curReg===r0&&!modalOpen&&!dlg)openTravel()},900);return}if(!modalOpen)openTravel();return}
 if(tr==='plane'){if(isStepObj)completeStep();if(!modalOpen)openPlane();return}
 const act=ob.o.act&&DICT[ob.o.act]?ob.o.act:null;
 doAct(ob,act,isStepObj&&s.say,isStepObj?s.f:null);
 const key=isStepObj?s.f:mainKey(ob);if(key)openCard(ob,key);
 if(isStepObj){if(s.note){closeCard();showLetter(()=>completeStep())}else completeStep()}
 if(ob.o.tag==='bell'&&curReg.id==='bus')setTimeout(()=>{if(curReg.id==='bus'&&!modalOpen&&busPending)openBusMenu()},isStepObj?700:0)}
function doAct(ob,act,quiet,stepKey){const t=clock3.elapsedTime;startAction(ob,act,stepKey);
 if(!quiet&&act&&AV.has(act)){const d=DICT[act];const say=ob.o.say||(d&&d.ex);if(say){bubble(say);if(S.sound)speak(say)}}
 const a=ANIM.find(x=>x.g===ob.g);
 if(ob.o.lamp&&a){a.forceOn=t+12}
 if(ob.o.pigeon)ANIM.filter(x=>x.o&&x.o.pigeon).forEach(x=>x.flyT=t+3);
 if(ob.o.dog&&a)a.happyT=t+3;
 if(act==='jugar'&&a)a.swingT=t+4;
 if(ob.o.sprout&&a)a.hideT=t+60;
 if(act==='reparar'){const pl=ANIM.find(x=>x.prop);if(pl)pl.spinT=t+3.5}
 if(ob.o.sunset){S.sunsets=(S.sunsets||0)+1;sunsetT=t+7}
 if(ob.o.echo&&!quiet){[TP('echo'),TP('echo2'),TP('echo2')].forEach((w,i)=>setTimeout(()=>{bubble(w);if(S.sound)speak(w,1-i*0.3)},i*900))}
 save()}
// ---------- Schritte & Episoden ----------
function completeStep(){const s=STEP();if(!s)return;S.story.step++;save();refreshTargets();renderObjective(true);
 const last=S.story.step>=CH().steps.length;let delay=0;
 if(s.say){setTimeout(()=>{bubble(s.say);if(S.sound)speak(s.say)},350);delay=2200}
 if(last)doneDue=true;const after=()=>{if(last)setTimeout(chapterDone,500);else if(!s.draw&&STEP())toast(U('newGoal')+esc(STEP().es)+RM(STEP().es),STEP().de)};
 if(s.draw){setTimeout(()=>showDrawing(s.draw,after),delay+300)}else setTimeout(after,delay)}
// freier Platz neben einem Objekt (für Sprünge über „Episoden“, wenn kein fester Startpunkt existiert)
function spotNear(ob){const R=REGIONS.find(r=>r.id===ob.reg);const base=(ob.rect?Math.max(ob.rect[0],ob.rect[1]):(ob.r||0.5));
 const free=(x,z)=>regionAt(x,z)===R&&(R.b?x>R.b[0]+0.5&&x<R.b[1]-0.5&&z>R.b[2]+0.5&&z<R.b[3]-0.5:Math.hypot(x-R.disc[0],z-R.disc[1])<R.disc[2]-0.5)&&!COLL.some(c=>{if(c.soft)return false;if(c.t==='c')return Math.hypot(x-c.x,z-c.z)<c.r+0.45;const co=Math.cos(c.ry),si=Math.sin(c.ry),dx=x-c.x,dz=z-c.z,lx=dx*co-dz*si,lz=dx*si+dz*co;return Math.abs(lx)<c.hw+0.45&&Math.abs(lz)<c.hd+0.45});
 for(let d=base+1.2;d<base+9;d+=0.6)for(let a=0;a<24;a++){const an=a/24*Math.PI*2+Math.PI/2;const x=ob.x+Math.cos(an)*d,z=ob.z+Math.sin(an)*d;if(free(x,z))return [x,z,Math.atan2(ob.x-x,ob.z-z)]}return null}
function jumpSpot(c){const s=c.steps[0];if(!s)return null;let ob=null;
 if(s.at)ob=OBJS.find(o=>s.at[0]==='#'?o.o.tag===s.at.slice(1):o.words.includes(s.at));else if(s.f)ob=OBJS.find(o=>o.kind!=='npc'&&o.words.includes(s.f));else if(s.talk)ob=NPCS.find(n=>n.npc===s.talk);
 if(!ob&&s.go){const R=REGIONS.find(r=>r.id===s.go);if(R&&R.b)return [(R.b[0]+R.b[1])/2,(R.b[2]+R.b[3])/2,0];return null}
 if(!ob||ob.reg===curReg.id)return null;return spotNear(ob)}
function startChapter(jump){const c=CH();S.story.max=Math.max(S.story.max||0,S.story.ch);computeAvail();if(c.time!=null)S.time=c.time*60;save();
 const go=()=>{refreshTargets();renderObjective();showIntro()};const p=c.start||(jump?(CP[c.id]||jumpSpot(c)):null);
 if(p)fadeTo(()=>{teleport(p[0],p[1],p[2]);go()});else go()}
// Startpunkte für jede Episode (Checkpoints)
const CP={colegio:[33.5,-12,PI/2],bar:[-33.5,-6,-PI/2],feria:[50,20,PI/2],playa:[614,30.6,PI],puerto:[628,-4,PI/2],faro:[562,-4,-PI/2],tren:[0,523.6,PI],montana:[900,34,PI],cima:[900,-32,PI],plaza:[-18.4,17,PI/2],mercado:[-6,-9,PI],cafe:[12,-8,PI],panaderia:[-14,-4,-PI/2],parque:[-26,-22,PI*0.75],biblioteca:[15.5,17,PI/2],bus:[10,25,PI*0.5],campo:[314,30.6,PI],granja:[290,8,-PI/2],estacion:[300,-34,PI],desierto:[-286,30.6,PI],pozo:[-286,-14,PI],observatorio:[-322,-24,PI],b612:[0,-396.6,PI],rosa:[0,-396.6,PI],rey:[60,-396.6,PI],vanidoso:[120,-396.6,PI],negocios:[240,-396.6,PI],farolero:[300,-396.8,PI],geografo:[360,-396.6,PI]};
function playFrom(i){if(!(i>=0&&i<STORY.length))return;S.story=Object.assign(S.story||{},{max:REACH(),ch:i,step:0,fin:false,v:CL_ON?5:4});save();closeModal();if(!S.started){S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice()}startChapter(true);updateStats()}
function openCheckpoints(){const mx=REACH(),cur=S.story?S.story.ch:-1;
 showModal(`<h2>${U('cpTitle')}</h2><p class="sub">${U('cpText')}</p><div class="eps">${STORY.map((c,i)=>i>mx?'':`<button class="ep cp ${i===cur?'now':''}" data-cp="${i}"><span class="epn">${esc(c.num)}</span><span class="ept"><b>${esc(c.t)}</b><small>${esc(c.de)}${i===cur&&S.story&&!S.story.fin&&S.story.step>0?' · '+U('youHere',{a:S.story.step+1,b:c.steps.length}):''}</small></span><span class="go-s">${U('fromHere')}</span></button>`).join('')}</div>`,'cp');
 $('#modal').querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>playFrom(+b.dataset.cp))}
// Spielstand als Code oder Datei übertragen
function encodeSave(){const w={};for(const k in S.w)if(DICT[k]){const x=S.w[k];w[k]=[x.b,Math.round(x.d/6e4),x.c,x.x,Math.round(x.s/6e4)]}
 const o={v:2,lt:LT,st:S.story,dr:S.draws||[],w,lk:S.look,p:S.pos,tm:S.time,sn:S.sunsets||0,ac:S.act||{}};return 'PE2-'+btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function decodeSave(code){const s=String(code).replace(/\s+/g,'').replace(/^PE2-/,'');const o=JSON.parse(decodeURIComponent(escape(atob(s))));if(o.v!==2||!o.w)throw new Error('no save');
 const w={};for(const k in o.w){const a=o.w[k];w[k]={b:a[0],d:a[1]*6e4,c:a[2],x:a[3],s:a[4]*6e4}}return {w,story:o.st||null,draws:o.dr||[],look:o.lk||null,pos:o.p||null,time:o.tm||9*60,sunsets:o.sn||0,act:o.ac||{},lt:o.lt||null}}
function openSaveModal(){const code=encodeSave();const n=Object.keys(S.w).filter(k=>DICT[k]).length;
 showModal(`<h2>${U('saveTitle')}</h2><p class="sub">${U('saveText')}</p>
  <h3>${U('saveTake')}</h3><p class="sub">${S.story?esc(CH().num+' · '+CH().t):U('noProgress')} · ${n} ${U('words')} · ${(S.draws||[]).length} / 7 ${U('drawings')}</p><textarea id="sv-code" readonly>${esc(code)}</textarea><div class="row left"><button class="go" id="sv-copy">${U('copy')}</button><button class="ghost" id="sv-file">${U('saveFile')}</button></div><p class="sub">${U('linkText')}</p><div class="row left"><button class="go" id="sv-link">${U('linkCopy')}</button></div>
  <h3>${U('load')}</h3><p class="sub">${U('loadText')}</p><textarea id="sv-in" placeholder="PE2-…"></textarea><div class="row left"><button class="go" id="sv-load">${U('loadCode')}</button><label class="ghost filebtn">${U('chooseFile')}<input type="file" id="sv-up" accept=".txt,text/plain"></label></div><div id="sv-msg" class="sub"></div>`,'save');
 $('#sv-copy').onclick=async()=>{try{await navigator.clipboard.writeText(code);$('#sv-copy').textContent=U('copied')}catch(e){const t=$('#sv-code');t.focus();t.select();$('#sv-copy').textContent=U('selected')}};
 $('#sv-link').onclick=async()=>{const url=location.href.split('#')[0]+'#s='+code;try{if(navigator.share&&isTouch){await navigator.share({title:'Pueblo Estrella',url});return}await navigator.clipboard.writeText(url);$('#sv-link').textContent=U('copied')}catch(e){const t=$('#sv-code');t.value=url;t.focus();t.select();$('#sv-link').textContent=U('selected')}};
 $('#sv-file').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download='pueblo-estrella-spielstand.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
 const load=txt=>{let d;try{d=decodeSave(txt)}catch(e){$('#sv-msg').textContent=U('badCode');return}const b=$('#sv-load');if(!b.dataset.sure){b.dataset.sure=1;b._d=d;b.textContent=U('sure');$('#sv-msg').textContent=`${U('found')}: ${d.story?STORY[Math.min(d.story.ch,STORY.length-1)].t:U('start0')} · ${Object.keys(d.w).length} ${U('words')}`;return}
  Object.assign(S,b._d);S.started=false;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}location.reload()};
 $('#sv-load').onclick=()=>{const b=$('#sv-load');if(b.dataset.sure&&b._d)load($('#sv-in').value||'x');else load($('#sv-in').value)};
 $('#sv-up').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{$('#sv-in').value=t.trim();load(t)})}}
function showIntro(){const c=CH();const due=dueList().length;
 showOv(`<div class="tc"><div class="tc-num">${esc(c.num)}</div><h2>${esc(c.t)}</h2>${RM(c.t)}<div class="tc-de">${esc(c.de)}</div>
  <div class="tc-lines">${c.intro.map(l=>`<p><button class="say" data-say="${esc(l[0])}">${esc(l[0])}${RM(l[0])}</button><small>${esc(l[1])}</small></p>`).join('')}</div>
  <div class="tc-insp">${esc(c.insp)}</div><div class="tc-n">${U('newWords',{n:c.words.length})}</div>
  <div class="row">${due>=5?`<button class="ghost" id="ov-rev">${U('rev5first')}</button>`:''}<button class="go" id="ov-go">${esc(TP('start'))}</button></div></div>`,'intro');
 $('#ov-go').onclick=()=>{closeOv();const s=STEP();if(s)toast(U('goal')+esc(s.es)+RM(s.es),s.de)};if($('#ov-rev'))$('#ov-rev').onclick=()=>{closeOv();startReview()};
 if(S.sound)speak(c.t)}
let doneDue=false;function chapterDone(){doneDue=false;const c=CH();c.words.forEach(k=>seen(k,true));updateStats();
 showOv(`<div class="tc done"><div class="tc-num">${esc(c.num)} · ${esc(TP('completed'))}</div><h2>${esc(c.t)}</h2>
  <p class="sub">${U('doneText')}</p>
  <div class="wgrid">${c.words.map(k=>`<button class="wcell" data-k="${esc(k)}"><span>${artHTML(k)}${RM(DICT[k].es)}</span><small>${esc(DICT[k].de)}</small></button>`).join('')}</div>
  <div class="diary-snip"><div class="dl">${esc(TP('diary'))}</div><p>${diaryHTML(c)}</p>${RM(c.diary[0])}<small>${esc(c.diary[1])}</small></div>
  <div class="row"><button class="ghost" id="ov-rev">${U('practice5')}</button><button class="go" id="ov-next">${S.story.ch>=STORY.length-1?U('toEnd'):U('next')}</button></div></div>`,'done');
 $('#ov-next').onclick=()=>{closeOv();nextChapter()};$('#ov-rev').onclick=()=>{closeOv();startQuiz(shuffle(c.words.slice()).slice(0,5),TP('review')+' · '+c.t,{after:nextChapter})}}
function nextChapter(){const wasEp=CH().id==='epilogo',pSeason=CH().season;S.story.ch++;S.story.step=0;if(pSeason===2&&S.story.ch<STORY.length&&STORY[S.story.ch].season===3){save();showSeasonEnd();return}if(wasEp&&S.story.ch<STORY.length){save();showEnding(true);return}if(S.story.ch>=STORY.length){S.story.fin=true;S.story.ch=STORY.length-1;S.story.step=CH().steps.length;save();computeAvail();refreshTargets();renderObjective();showEnding();return}save();startChapter()}
// Ende von Staffel 2, wenn danach Chile kommt
function showSeasonEnd(){const n=Object.keys(S.w).filter(k=>DICT[k]).length,c=STORY[S.story.ch-1];
 showOv(`<div class="tc done"><div class="tc-num">${esc(TP('s2end'))}</div><h2>${esc(c.t)}</h2><div class="tc-de">${U('s2endDe')}</div><p>${U('s2endText',{n,m:Object.keys(S.w).filter(k=>DICT[k]&&DICT[k].lvl).length})}</p><p>${U('s3teaser')}</p><div class="row"><button class="go" id="ov-go">${U('s3start')}</button></div></div>`,'end');
 $('#ov-go').onclick=()=>{closeOv();startChapter()}}
function showEnding(s1){const n=Object.keys(S.w).filter(k=>DICT[k]).length,s3=STORY[STORY.length-1].season===3;
 if(!s1){showOv(`<div class="tc done"><div class="tc-num">${esc(TP(s3?'s3end':'s2end'))}</div><h2>${esc(STORY[STORY.length-1].t)}</h2><div class="tc-de">${U(s3?'s3endDe':'s2endDe')}</div><p>${U('s2endText',{n,m:Object.keys(S.w).filter(k=>DICT[k]&&DICT[k].lvl).length})}</p><p class="tc-big">${esc(TP('done!'))}</p><div class="row"><button class="ghost" id="ov-lv">${U('seeLevel')}</button><button class="go" id="ov-go">${U('explore')}</button></div></div>`,'end');$('#ov-go').onclick=closeOv;$('#ov-lv').onclick=()=>{closeOv();openBook('nivel')};return}
 showOv(`<div class="tc done"><div class="tc-num">${esc(TP('fin'))}</div><h2>${esc(TP('found7'))}</h2><div class="tc-de">${esc(TPn('found7'))}</div>
  <div class="draws">${[1,2,3,4,5,6,7].map(i=>`<canvas width="150" height="110" data-draw="${i}"></canvas>`).join('')}</div>
  <p>${U('end1Text',{n})}</p>
  <p class="tc-big">${esc(TP('canRead'))}</p><p>${U('s2teaser')}</p><div class="row"><button class="go" id="ov-go">${U('s2start')}</button></div></div>`,'end');
 drawAll();$('#ov-go').onclick=()=>{closeOv();startChapter()}}
function diaryHTML(c){const m=autoMark(c.diary[0],c.words,true);return parseLine(m.t).map(p=>p.k&&DICT[p.k]?`<button class="kw" data-k="${esc(p.k)}">${esc(p.t)}</button>`:esc(p.t)).join('')}
function renderObjective(flash){const el=$('#obj');if(!S.story||!S.started){el.style.display='none';return}el.style.display='flex';
 if(S.story.fin){$('#obj-ch').textContent=TP('free');$('#obj-es').textContent=TP('exploreT');$('#obj-de').textContent=U('freeDe');$('#obj-dots').innerHTML='';$('#obj-n').textContent='';return}
 const c=CH(),s=STEP();$('#obj-ch').textContent=c.num+' · '+c.t;$('#obj-es').innerHTML=s?esc(s.es)+RM(s.es):'';$('#obj-de').textContent=s?s.de:'';
 $('#obj-dots').innerHTML=c.steps.map((x,i)=>`<i class="${i<S.story.step?'d':i===S.story.step?'c':''}"></i>`).join('');
 const sn=c.words.filter(k=>S.w[k]).length;$('#obj-n').textContent=U('wordsN',{a:sn,b:c.words.length});
 if(flash){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
// ---------- Reisen ----------
const STOPS={pueblo:{x:14,z:30.6,k:'el pueblo'},costa:{x:614,z:30.6,k:'la costa'},campo:{x:314,z:30.6,k:'el campo'},desierto:{x:-286,z:30.6,k:'el desierto'}};
function stopNm(st){const T=wordIn(st.k,LT),N=wordIn(st.k,NL);return [cap(st.name?TP(st.name):tPlain(T.w)),cap(st.name?TPn(st.name):tPlain(N.w))]}
for(const k in STOPS){Object.defineProperty(STOPS[k],'es',{get(){return stopNm(this)[0]}});Object.defineProperty(STOPS[k],'de',{get(){return stopNm(this)[1]}})}
let busFrom=(S.busFrom&&STOPS[S.busFrom])?S.busFrom:'pueblo',busPending=false,busLeaving=false;
function canGo(id){const s=STEP();return regionUnlocked(id)||(s&&s.go===id)}
let busComing=false,trainBoarding=false;
// Wohin man von hier aus gerade fahren darf – Einsteigen nur, wenn es ein Ziel gibt (sonst säße man im Fahrzeug fest)
const busDests=from=>Object.keys(STOPS).filter(k=>k!==from&&canGo(k)),trainDests=from=>Object.keys(TSTOPS).filter(k=>k!==from&&canGo(k));
function waitBus(ob){if(busComing)return;busComing=true;busFrom=ob.reg;S.busFrom=busFrom;doAct(ob,'esperar',true);const st=STOPS[ob.reg];busModel.visible=true;busModel.position.set(st.x-50,0,31.6);
 toast(esc(TP('waitBus')),TPn('waitBus'));const t0=performance.now();
 (function drive(){const k=Math.min(1,(performance.now()-t0)/2600);const e=1-Math.pow(1-k,3);busModel.position.x=st.x-50+50*e;if(k<1)requestAnimationFrame(drive);else fadeTo(()=>{busComing=false;busModel.visible=false;teleport(0,424,PI);busRide=true;busPending=true})})()}
function openBusMenu(){const opts=busDests(busFrom);
 showModal(`<h2>${esc(TP('whereTo'))}</h2><p class="sub">${U('nextStop')}</p><div class="dest">${opts.map(k=>`<button data-go="${k}"><b>${esc(STOPS[k].es)}</b><span>${esc(STOPS[k].de)}</span></button>`).join('')}${STOPS[busFrom]?`<button data-go="${busFrom}" class="back"><b>${esc(STOPS[busFrom].es)}</b><span>${U('backHere')}</span></button>`:''}<button data-go="stay"><b>${esc(TP('notYet'))}</b><span>${U('stayBus')}</span></button></div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;closeModal();if(k==='stay'){busPending=true;return}rideTo(k)})}
function rideTo(k){busPending=false;busLeaving=true;const st=STOPS[k];toast(esc(TP('nextStopT'))+esc(st.es),st.de);if(S.sound)speak(TP('nextStopT')+st.es);
 setTimeout(()=>fadeTo(()=>{busRide=false;busLeaving=false;teleport(st.x,st.z,0)}),3200)}
const TSTOPS={ciudad:{x:1200,z:35.5,r:PI,k:'la ciudad'},campo:{x:296,z:-46,r:0,k:'el campo'},montana:{x:900,z:35.5,r:PI,k:'la sierra',name:'st.sierra'},desierto:{x:-258,z:38,r:PI,k:'el desierto'}};
for(const k in TSTOPS){Object.defineProperty(TSTOPS[k],'es',{get(){return stopNm(this)[0]}});Object.defineProperty(TSTOPS[k],'de',{get(){return stopNm(this)[1]}})}
let trainFrom='campo';
function boardTrain(from,delay){if(trainBoarding)return;trainBoarding=true;trainFrom=TSTOPS[from]?from:'campo';setTimeout(()=>{toast(esc(TP('boardT')),TPn('boardT'));fadeTo(()=>{trainBoarding=false;teleport(0,523.6,PI)})},delay||0)}
let trainLeaving=false;function openTrain(){if(trainLeaving)return;const opts=trainDests(trainFrom);
 showModal(`<h2>${esc(TP('whereOff'))}</h2><p class="sub">${U('nextHalt')}</p><div class="dest">${opts.map(k=>`<button data-go="${k}"><b>${esc(TSTOPS[k].es)}</b><span>${esc(TSTOPS[k].de)}</span></button>`).join('')}${TSTOPS[trainFrom]?`<button data-go="${trainFrom}" class="back"><b>${esc(TSTOPS[trainFrom].es)}</b><span>${U('backHere')}</span></button>`:''}<button data-go="stay"><b>${esc(TP('notYet'))}</b><span>${U('stayTrain')}</span></button></div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;closeModal();if(k==='stay')return;const st=TSTOPS[k];toast(esc(TP('nextStation'))+esc(st.es),st.de);if(S.sound)speak(TP('nextStation')+st.es);
  trainLeaving=true;setTimeout(()=>fadeTo(()=>{trainLeaving=false;teleport(st.x,st.z,st.r)}),2000)})}
// Flugzeug zwischen Stadt, Valparaíso und Atacama (Staffel 3)
function openPlane(){if(typeof FLY==='undefined')return;const opts=Object.keys(FLY).filter(k=>k!==curReg.id&&canGo(k));if(!opts.length){toast(U('nowhere'));return}
 const nm=k=>stopNm(FLY[k]);showModal(`<h2>${esc(TP('flyWhere'))}</h2><div class="dest">${opts.map(k=>`<button data-go="${k}"><b>${esc(nm(k)[0])}</b><span>${esc(nm(k)[1])}</span></button>`).join('')}</div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const st=FLY[b.dataset.go];closeModal();toast('✈ '+esc(nm(b.dataset.go)[0]),nm(b.dataset.go)[1]);fadeTo(()=>teleport(st.x,st.z,st.r))})}
function openTravel(){const opts=REGIONS.filter(r=>r.disc&&r.id!==curReg.id&&canGo(r.id)).map(r=>({k:r.id,es:placeName(r),de:TPx('reg.'+r.id,NL)!=='reg.'+r.id?TPx('reg.'+r.id,NL):(ZONES[r.id]?ZONES[r.id].de:'')}));
 if(curReg.env==='space'){['desierto','costa','campo','pueblo'].forEach(k=>{if(canGo(k)){const st=STOPS[k];opts.push({k:'E:'+k,es:TP('earth')+' · '+st.es,de:U('backEarth')+': '+st.de})}})}
 if(!opts.length){toast(U('noGoal'));return}
 showModal(`<h2>${esc(TP(curReg.env==='space'?'flyWhere':'toStars'))}</h2><p class="sub">${U(curReg.env==='space'?'birds':'telescope')}</p><div class="dest">${opts.map(o=>`<button data-go="${o.k}"><b>${esc(cap(o.es))}</b><span>${esc(o.de)}</span></button>`).join('')}</div>`,'travel');
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;closeModal();
  if(k.startsWith('E:')){const st=STOPS[k.slice(2)];fadeTo(()=>teleport(st.x,st.z-3,0));return}const r=REGIONS.find(x=>x.id===k);fadeTo(()=>teleport(r.disc[0],r.disc[1]+3.4,PI))})}
// ---------- Lernstand ----------
const INT=[0,10*60e3,24*3600e3,3*24*3600e3,7*24*3600e3,16*24*3600e3,35*24*3600e3,90*24*3600e3];
// Tägliche Wiederholung: geübte Wörter je Tag, Serie, Tagesziel
const DAYGOAL=15;
function dayKey(t){const d=new Date(t==null?now():t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function todayN(){return (S.act&&S.act[dayKey()])||0}
function logAct(){S.act=S.act||{};const k=dayKey();S.act[k]=(S.act[k]||0)+1;const ks=Object.keys(S.act).sort();while(ks.length>60)delete S.act[ks.shift()];
 if(S.act[k]===DAYGOAL){toast(U('goalDone'));try{chime()}catch(e){}}}
function streak(){const a=S.act||{};const d=new Date(now());d.setHours(12,0,0,0);if(!a[dayKey(+d)])d.setDate(d.getDate()-1);let n=0;while(a[dayKey(+d)]){n++;d.setDate(d.getDate()-1)}return n}
function srsLine(){const n=streak();return (n?'🔥 '+(n===1?U('streak1'):U('streak',{n}))+' · ':'')+U('today',{a:todayN(),b:DAYGOAL})}
function seen(k,quiet){const d=DICT[k];if(!d||S.w[k])return false;S.w[k]={s:now(),b:0,d:now(),c:0,x:0};if(!quiet){toast(`${U('newWord')}${artHTML(k)}`,d.de,k);chime()}updateStats();save();return true}
function grade(k,ok){const w=S.w[k]||(S.w[k]={s:now(),b:0,d:now(),c:0,x:0});logAct();if(ok){w.b=Math.min(INT.length-1,w.b+1);w.c++;w.d=now()+INT[w.b]}else{w.b=Math.min(1,w.b);w.x++;w.d=now()+INT[1]/2}save()}
const learned=k=>S.w[k]&&S.w[k].b>=2;
function dueList(){return Object.keys(S.w).filter(k=>DICT[k]&&S.w[k].d<=now()).sort((a,b)=>S.w[a].d-S.w[b].d)}
const PKEYS=DICT_ORDER.filter(k=>DICT[k].caps.length);
function updateStats(){const n=Object.keys(S.w).filter(k=>DICT[k]).length;$('#st-seen').textContent=n;$('#st-learn').textContent=Object.keys(S.w).filter(learned).length;$('#st-draw').textContent=(S.draws||[]).length+' / 7';
 const due=dueList().length;const b=$('#due');b.textContent=due;b.style.display=due?'grid':'none';if(S.story)renderObjective()}
function updateHUD(){}
// ---------- Sprache & Klang ----------
// Stimmenwahl: menschlich klingende Stimmen zuerst (Natural/Neural/Premium/Enhanced/Google), Spielerei-Stimmen nie
const VPREF={es:/M[oó]nica|Jorge|Marisol|Luc[ií]a|Helena|Laura|[ÁA]lvaro|Elvira/i,de:/Anna|Petra|Markus|Helena|Katja|Conrad/i,en:/Daniel|Kate|Serena|Arthur|Martha|Libby|Sonia|Ryan/i,fr:/Thomas|Am[ée]lie|Audrey|Marie|Julie|Denise|Henri/i,pt:/Luciana|Felipe|Fernanda|Francisca|Ant[oô]nio/i,it:/Alice|Federica|Luca|Elsa|Isabella|Diego|Paola/i,nds:/Anna|Petra|Markus|Helena|Katja|Conrad/i,ja:/Kyoko|Otoya|Hattori|O-?Ren|Nanami|Keita/i,zh:/Ting-?Ting|Tingting|Li-?mu|Yu-?shu|Xiaoxiao|Yunxi|Lili/i,ko:/Yuna|Sora|Jian|SunHi|InJoon/i,nb:/Nora|Pernille|Finn|Henrik|Iselin/i,nl:/Xander|Ellen|Claire|Fenna|Colette|Maarten/i,pl:/Zosia|Ewa|Marek|Paulina|Agnieszka/i,ru:/Milena|Yuri|Katya|Svetlana|Dmitry|Irina/i,tr:/Yelda|Emel|Ahmet|Filiz/i,id:/Damayanti|Gadis|Ardi/i,ar:/Maged|Laila|Hamed|Zariyah|Majed|Tarik/i,hi:/Lekha|Swara|Madhur|Kalpana|Hemant|Rishi/i};
const VFUN=/Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bubbles|Bells|Albert|Zarvox|Whisper|Bahh|Boing|Cellos|Jester|Organ|Superstar|Trinoids|Wobble|Bad News|Good News|Fred|Junior|Ralph|Kathy|eSpeak|espeak|compact/i;
function voiceScore(x){const LC=LOCALE[LT];let sc=0;const n=x.name||'';
 if(VFUN.test(n))return -999;
 if(/Natural|Neural|Wavenet|Studio/i.test(n))sc+=60;if(/Online/i.test(n))sc+=20;if(/Premium/i.test(n))sc+=55;if(/Enhanced|Erweitert|améliorée|mejorada|Siri/i.test(n))sc+=40;if(/^Google/i.test(n))sc+=30;
 if(VPREF[LT]&&VPREF[LT].test(n))sc+=12;if(new RegExp('^'+LC.replace('-','[-_]'),'i').test(x.lang||''))sc+=8;if(x.localService)sc+=2;return sc}
function voicesFor(){try{const L2=LOCALE[LT].slice(0,2);return speechSynthesis.getVoices().filter(x=>x.lang&&x.lang.toLowerCase().startsWith(L2)&&!VFUN.test(x.name)).sort((a,b)=>voiceScore(b)-voiceScore(a))}catch(e){return[]}}
let esVoice=null,voiceBad=false,badVoices=new Set();
function pickVoice(){try{const vs=voicesFor().filter(x=>!badVoices.has(x.name));const want=(S.voice||{})[LT];
 esVoice=(want&&vs.find(x=>x.name===want))||vs[0]||null;voiceBad=false}catch(e){}}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice()}catch(e){}
let spkU=null,spkT=0,spkId=0;
function speechText(t){return String(t).replace(/<[^>]+>/g,'').replace(/\([^)]*\)/g,'').replace(/[«»„“”"]/g,'').replace(/\s*[\/|]\s*/g,', ').replace(/[–—]/g,', ').replace(/…/g,'… ').replace(/\s+/g,' ').replace(/\s+([,.!?])/g,'$1').replace(/^[,\s]+/,'').trim()}
function speechChunks(s){// lange Texte in Sätze teilen: Chrome bricht sonst nach ~15 s ab, und Pausen klingen natürlicher
 if(s.length<160)return[s];const parts=s.match(/[^.!?。！？]+[.!?。！？…]*\s*/g)||[s];const out=[];let cur='';for(const p of parts){if((cur+p).length>160&&cur){out.push(cur.trim());cur=p}else cur+=p}if(cur.trim())out.push(cur.trim());return out}
function speak(text,vol){try{const ss=speechSynthesis;const s=speechText(text);if(!s)return;clearTimeout(spkT);
 const busy=ss.speaking||ss.pending;if(busy)ss.cancel();if(ss.paused)ss.resume();const myId=++spkId;
 const go=(useVoice)=>{const chunks=speechChunks(s);let started=false;
  chunks.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.lang=LOCALE[LT];if(useVoice&&esVoice&&!voiceBad)u.voice=esVoice;u.rate=S.rate||1;u.pitch=1;u.volume=vol==null?1:Math.max(0.15,vol);
   u.onstart=()=>{started=true};
   u.onerror=e=>{if(i===0&&useVoice&&e.error!=='interrupted'&&e.error!=='canceled'&&esVoice){badVoices.add(esVoice.name);pickVoice();ss.cancel();go(!!esVoice)}};spkU=u;ss.speak(u)});
  // manche Online-Stimmen bleiben stumm, ohne einen Fehler zu melden: dann nächstbeste Stimme nehmen
  if(useVoice&&esVoice)setTimeout(()=>{if(myId===spkId&&!started&&!ss.speaking&&esVoice){badVoices.add(esVoice.name);pickVoice();ss.cancel();go(!!esVoice)}},2500)};
 if(busy)spkT=setTimeout(()=>go(true),80);else go(true)}catch(e){}}
let speechUnlocked=false;
function wakeAudio(){try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
  // iOS: einmal einen stillen Ton im Tipp-Moment abspielen, sonst bleibt Web-Audio stumm
  if(!actx._unl){const b=actx.createBuffer(1,1,22050),src=actx.createBufferSource();src.buffer=b;src.connect(actx.destination);src.start(0);actx._unl=1}}catch(e){}
 try{if(speechSynthesis.paused)speechSynthesis.resume();
  // Handys erlauben Sprachausgabe erst, nachdem sie einmal direkt beim Tippen gestartet wurde
  if(!speechUnlocked){speechUnlocked=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang=LOCALE[LT];speechSynthesis.speak(u)}}catch(e){}
 try{if(S.started){Music.start();Amb.start()}}catch(e){}}
addEventListener('pointerdown',wakeAudio,true);addEventListener('keydown',wakeAudio,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeAudio()});
let actx=null;function chime(){try{if(!actx)return;if(actx.state==='suspended')actx.resume();const t=actx.currentTime;[784,988,1319].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*0.07);g.gain.linearRampToValueAtTime(0.07,t+i*0.07+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+i*0.07+0.35);o.connect(g).connect(actx.destination);o.start(t+i*0.07);o.stop(t+i*0.07+0.4)})}catch(e){}}
function blip(ok){try{if(!actx)return;if(actx.state==='suspended')actx.resume();const t=actx.currentTime;const o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.setValueAtTime(ok?660:220,t);o.frequency.linearRampToValueAtTime(ok?990:180,t+0.15);g.gain.setValueAtTime(0.07,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.3);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+0.32)}catch(e){}}
// ---------- UI-Bausteine ----------
const SPK='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function toast(html,de,k){const box=$('#toasts');const d=document.createElement('div');d.className='toast';d.innerHTML=`<div>${html}</div>${de?`<small>${esc(de)}</small>`:''}`;if(k&&DICT[k]){d.classList.add('click');d.onclick=()=>openCard(null,k)}box.prepend(d);
 while(box.children.length>2)box.lastChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),400)},4200)}
function bubble(text){const b=$('#bubble');b.textContent=text;b.style.display='block';b._t=clock3.elapsedTime+3.4}
function posBubble(){const b=$('#bubble');if(b.style.display!=='block')return;if(clock3.elapsedTime>b._t){b.style.display='none';return}tmpV.copy(player.position);tmpV.y+=2.3;tmpV.project(camera);b.style.left=((tmpV.x*0.5+0.5)*innerWidth)+'px';b.style.top=((-tmpV.y*0.5+0.5)*innerHeight)+'px'}
let fading=false;function fadeTo(fn){const f=$('#fade');fading=true;f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>{f.classList.remove('on');fading=false},250)},420)}
let ovOpen=null;function showOv(html,kind){const o=$('#ov');o.querySelector('.ovb').innerHTML=html;o.classList.add('show');o.dataset.kind=kind;ovOpen=kind}
function closeOv(){$('#ov').classList.remove('show');ovOpen=null}
function showLetter(done){showOv(`<div class="paper"><div class="hand">${esc(LETTER.es).replace(/\n/g,'<br>')}${RM(LETTER.es)}</div><div class="hand-de" id="lde">${esc(LETTER.de).replace(/\n/g,'<br>')}</div><div class="row"><button class="ghost" id="ltog">${NL.toUpperCase()}</button><button class="ghost" id="lsay" aria-label="${U('listen')}">${SPK}</button><button class="go" id="lok">${U('next')}</button></div></div>`,'letter');
 $('#ltog').onclick=()=>$('#lde').classList.toggle('on');$('#lsay').onclick=()=>speak(LETTER.es);$('#lok').onclick=()=>{closeOv();done&&done()}}
function showDrawing(n,done){S.draws=S.draws||[];if(!S.draws.includes(n))S.draws.push(n);save();updateStats();const d=DRAWINGS[n];chime();
 showOv(`<div class="paper center"><div class="dl">${esc(TP('drawingN').replace('{n}',n))}</div><canvas width="300" height="220" data-draw="${n}"></canvas><h3 class="hand">${esc(d.es)}</h3>${RM(d.es)}<small>${esc(d.de)}</small><div class="row"><button class="go" id="dok">${U('next')}</button></div></div>`,'draw');
 drawAll();$('#dok').onclick=()=>{closeOv();done&&done()}}
function drawAll(){document.querySelectorAll('canvas[data-draw]').forEach(c=>sketch(c.getContext('2d'),+c.dataset.draw,c.width,c.height,(S.draws||[]).includes(+c.dataset.draw)))}
function sketch(x,n,W,H,have){x.fillStyle='#fffdf6';x.fillRect(0,0,W,H);x.lineWidth=Math.max(2,W/90);x.lineCap='round';x.lineJoin='round';x.strokeStyle='#4a3a2c';const s=Math.min(W,H)/100,cx=W/2,cy=H/2;
 if(!have){x.fillStyle='#d8cfc0';x.font=`700 ${40*s}px "Caveat", cursive`;x.textAlign='center';x.textBaseline='middle';x.fillText('?',cx,cy);return}
 x.beginPath();const P=(a,b)=>[cx+a*s,cy+b*s];const L=(pts)=>{x.beginPath();x.moveTo(...P(...pts[0]));for(const p of pts.slice(1))x.lineTo(...P(...p));x.stroke()};const A=(a,b,r,s0,s1)=>{x.beginPath();x.arc(...P(a,b),r*s,s0,s1);x.stroke()};
 if(n===1){x.beginPath();x.moveTo(...P(-45,20));x.bezierCurveTo(...P(-25,18),...P(-20,-22),...P(0,-24));x.bezierCurveTo(...P(20,-22),...P(25,18),...P(45,20));x.closePath();x.fillStyle='#b98a5a';x.fill();x.stroke()}
 if(n===2){x.strokeRect(...P(-35,-22),70*s,44*s);[-15,0,15].forEach(a=>{x.beginPath();x.arc(...P(a,0),3*s,0,7);x.fillStyle='#4a3a2c';x.fill()})}
 if(n===3){L([[0,30],[0,-2]]);x.fillStyle='#e23b52';x.beginPath();x.arc(...P(0,-10),9*s,0,7);x.fill();x.stroke();x.strokeStyle='#7aa6c8';x.beginPath();x.ellipse(...P(0,-5),18*s,26*s,0,PI,0);x.stroke();L([[-18,-5],[-18,30],[18,30],[18,-5]])}
 if(n===4){x.fillStyle='#d9c79e';x.beginPath();x.arc(...P(0,12),26*s,0,7);x.fill();x.stroke();L([[0,-14],[0,-30]]);A(0,-34,4,0,7);L([[-8,-24],[8,-24]]);x.fillStyle='#ffd23f';x.fillRect(...P(-6,-22),12*s,3*s)}
 if(n===5){x.fillStyle='#f08a3a';x.beginPath();x.moveTo(...P(-22,-20));x.lineTo(...P(-10,-2));x.lineTo(...P(0,22));x.lineTo(...P(10,-2));x.lineTo(...P(22,-20));x.lineTo(...P(8,-8));x.lineTo(...P(-8,-8));x.closePath();x.fill();x.stroke();x.fillStyle='#4a3a2c';[[-6,2],[6,2]].forEach(p=>{x.beginPath();x.arc(...P(...p),2*s,0,7);x.fill()})}
 if(n===6){x.strokeRect(...P(-20,0),40*s,24*s);L([[-22,0],[-22,-30]]);L([[22,0],[22,-30]]);L([[-26,-30],[26,-30]]);A(0,-30,4,0,7);L([[0,-26],[0,-6]]);x.strokeRect(...P(-4,-6),8*s,7*s)}
 if(n===7){x.fillStyle='#ffd23f';for(const [a,b,r] of [[-28,-12,9],[10,-24,6],[26,6,8],[-6,16,5],[-34,22,4]]){x.beginPath();for(let i=0;i<10;i++){const ang=-PI/2+i*PI/5,rr=i%2?r*0.45:r;x.lineTo(...P(a+Math.cos(ang)*rr,b+Math.sin(ang)*rr))}x.closePath();x.fill();x.stroke()}}}
// ---------- Wortkarte ----------
let cardOb=null,cardKey=null;
const TL=new Proxy({},{get:(o,k)=>U('pos.'+String(k))});
function openCard(ob,k){if(!k||!DICT[k])return;cardOb=ob;cardKey=k;seen(k);renderCard();$('#card').classList.add('show');if(S.sound)speak(DICT[k].es)}
function closeCard(){$('#card').classList.remove('show');cardOb=null}
function chapterOf(k){for(let i=0;i<STORY.length;i++)if(STORY[i].words.includes(k))return i;return -1}
function renderCard(){const k=cardKey,d=DICT[k];let h='';
 const chips=cardOb?cardOb.words.filter(x=>DICT[x]&&AV.has(x)):[];
 if(chips.length>1)h+=`<div class="chips">${chips.map(x=>`<button class="chip ${x===k?'on':''} ${stCls(x)}" data-k="${esc(x)}">${esc(DICT[x].es)}</button>`).join('')}</div>`;
 h+=`<div class="wh"><span class="ww">${artHTML(k)}${RM(d.es)}</span><button class="spk" data-say="${esc(d.es)}" aria-label="${U('listen')}">${SPK}</button></div><div class="wde">${esc(d.de)}</div>`;
 const gg=d.tg||tSplit(d.es).g;const g=d.t==='n'&&gg&&LT!=='en'?(gg==='f'?U('fem'):gg==='n'?U('neut'):U('masc')):'';h+=`<div class="meta">${TL[d.t]}${g}${LT==='es'&&d.fem?' '+U('elA'):''}</div>`;
 if(d.ex)h+=`<div class="ex"><button class="say" data-say="${esc(d.ex)}">${SPK}<span>${esc(d.ex)}${RM(d.ex)}</span></button><small>${esc(d.exde)}</small></div>`;
 const ci=chapterOf(k);const tags=[];if(ci>=0)tags.push(`<span class="tag ep">${esc(STORY[ci].num)} · ${esc(STORY[ci].t)}</span>`);else tags.push(`<span class="tag ep">${U('extraWord')}</span>`);
 if(d.caps.length)tags.push(`<span class="tag pp">${esc(TP('book'))} · ${U('chap')} ${d.caps.map(c=>ROMAN[c-1]).join(', ')}</span>`);h+=`<div class="tags">${tags.join('')}</div>`;
 const w=S.w[k];h+=`<div class="srs"><span class="dot ${stCls(k)}"></span>${!w?U('new'):learned(k)?U('learned'):U('seen')}<button class="mini" data-know="1">${U('know')}</button></div>`;
 $('#card .in').innerHTML=h}
function stCls(k){return !S.w[k]?'s0':learned(k)?'s2':'s1'}
// ---------- Dialog ----------
let dlg=null;
function startDialog(n){const s=STEP();let lines,isStep=false;if(s&&s.talk===n.npc){lines=s.lines;isStep=true}else lines=[IDLE[n.npc]||[TP('hello'),TPn('hello'),[]]];
 dlg={npc:n,i:0,lines:lines.map(l=>({p:parseLine(l[0]),de:l[1],x:l[2]||[]})),de:false,step:isStep};closeCard();$('#dialog').classList.add('show');renderLine()}
function renderLine(){const n=dlg.npc,l=dlg.lines[dlg.i];let fresh=false;l.p.forEach(s=>{if(s.k&&AV.has(s.k)&&seen(s.k,true))fresh=true});(l.x||[]).forEach(k=>{if(AV.has(k)&&seen(k,true))fresh=true});if(fresh)chime();
 $('#dlg-name').textContent=l.n||n.name;$('#dlg-text').innerHTML=l.p.map(s=>s.k&&DICT[s.k]&&AV.has(s.k)?`<button class="kw ${DICT[s.k].t}" data-k="${esc(s.k)}">${esc(s.t)}</button>`:esc(s.t)).join('')+((l.x||[]).filter(k=>DICT[k]&&AV.has(k)).length?`<span class="dlg-x">${l.x.filter(k=>DICT[k]&&AV.has(k)).map(k=>`<button class="kw ${DICT[k].t}" data-k="${esc(k)}">${esc(DICT[k].es)}</button>`).join('')}</span>`:'')+RM(l.p.map(s=>s.t).join(''));
 $('#dlg-de').textContent=l.de;$('#dlg-de').style.display=dlg.de?'block':'none';const last=dlg.i>=dlg.lines.length-1;
 $('#dlg-next').textContent=last?U('done'):U('next');$('#dlg-prog').textContent=dlg.lines.length>1?(dlg.i+1)+' / '+dlg.lines.length:'';
 if(S.sound)speak(l.p.map(s=>s.t).join(''))}
function nextLine(){if(!dlg)return;if(dlg.i<dlg.lines.length-1){dlg.i++;renderLine()}else endDialog()}
function endDialog(){if(!dlg)return;const d=dlg;dlg=null;$('#dialog').classList.remove('show');try{speechSynthesis.cancel()}catch(e){}
 if(d.after){d.after();return}
 if(d.step&&STEP()&&STEP().talk===d.npc.npc){const s=STEP();if(s.ask)openAsk(s,d.npc);else completeStep()}}
// Meinungsfrage: Antwort wählen – so kommen auch abstrakte Wörter in Ruhe dran
function openAsk(s,npc){const a=s.ask;const kws=t=>parseLine(t).map(p=>p.k&&DICT[p.k]&&AV.has(p.k)?`<b class="kw ${DICT[p.k].t}">${esc(p.t)}</b>`:esc(p.t)).join('');
 showModal(`<h2>${esc(npc.name)}</h2><p class="ask-q">${kws(a.q[0])}</p><p class="sub">${esc(a.q[1])}</p><div class="dest ask">${a.opts.map((o,i)=>`<button data-go="ans${i}"><b>${kws(o[0])}</b><span>${esc(o[1])}</span></button>`).join('')}</div><p class="sub">${U('anyAnswer')}</p>`,'ask');
 if(S.sound)speak(parseLine(a.q[0]).map(p=>p.t).join(''));
 $('#modal').querySelectorAll('.dest button').forEach(b=>b.onclick=()=>{const o=a.opts[+b.dataset.go.slice(3)];closeModal();
  let fresh=false;a.opts.forEach(x=>{parseLine(x[0]).forEach(p=>{if(p.k&&AV.has(p.k)&&seen(p.k,true))fresh=true});(x[2]||[]).forEach(k=>{if(AV.has(k)&&seen(k,true))fresh=true})});if(fresh)chime();updateStats();
  dlg={npc,i:0,lines:[{p:parseLine(o[0]),de:o[1],x:o[2]||[],n:TP('you')},{p:parseLine(a.re[0]),de:a.re[1],x:a.re[2]||[]}],de:false,step:false,after:()=>completeStep()};$('#dialog').classList.add('show');renderLine()})}
// ---------- Modal ----------
let modalOpen=null;
function showModal(html,kind){const m=$('#modal');m.querySelector('.box').innerHTML=`<button class="x" aria-label="${U('close')}">×</button>`+html;m.classList.add('show');modalOpen=kind||'1';m.querySelector('.x').onclick=closeModal}
function closeModal(){$('#modal').classList.remove('show');modalOpen=null;const q=quiz;quiz=null;if(q&&q.opt&&q.opt.after)q.opt.after()}
// ---------- Quiz (immer klein: höchstens 5) ----------
let quiz=null;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/[¿?¡!.,;:«»"…]/g,'').replace(/\s+/g,' ').trim();
function startQuiz(list,title,opt){list=list.filter(k=>DICT[k]);if(!list.length){toast(U('noWords'));if(opt&&opt.after)opt.after();return}
 const qs=list.slice(0,5).map(makeQ);quiz={qs,i:0,ok:0,title,opt:opt||{},wrong:[]};if(dlg)endDialog();closeCard();showModal('<div id="qz"></div>','quiz');renderQ()}
function makeQ(k){const d=DICT[k];const types=['de2es','es2de'];if(S.w[k]&&S.w[k].b>=2&&d.t!=='f'&&d.es.split(' ').length<=3)types.push('type');
 const ty=types[Math.random()*types.length|0];const q={k,ty};
 if(ty!=='type'){const pool=DICT_ORDER.filter(x=>x!==k&&DICT[x].t===d.t&&DICT[x].de!==d.de);const pref=shuffle(pool.filter(x=>AV.has(x))).concat(shuffle(pool));const o=[k];for(const x of pref){if(o.length>=4)break;if(!o.includes(x))o.push(x)}q.opts=shuffle(o)}return q}
function renderQ(){const Q=quiz.qs[quiz.i],d=DICT[Q.k];let h=`<div class="qh"><span>${esc(quiz.title)}</span><span>${quiz.i+1} / ${quiz.qs.length}</span></div><div class="qbar"><i style="width:${quiz.i/quiz.qs.length*100}%"></i></div>`;
 if(Q.ty==='de2es')h+=`<p class="qp">${U('qTo',{L:U('ln.'+LT)})}</p><div class="qw">${esc(d.de)}</div><div class="opts">${Q.opts.map(x=>`<button class="opt" data-a="${esc(x)}">${esc(DICT[x].es)}${RM(DICT[x].es)}</button>`).join('')}</div>`;
 if(Q.ty==='es2de')h+=`<p class="qp">${U('qMean')}</p><div class="qw"><button class="say big" data-say="${esc(d.es)}">${SPK}<span>${esc(d.es)}${RM(d.es)}</span></button></div><div class="opts">${Q.opts.map(x=>`<button class="opt" data-a="${esc(x)}">${esc(DICT[x].de)}</button>`).join('')}</div>`;
 if(Q.ty==='type')h+=`<p class="qp">${U('qWrite',{L:U('ln.'+LT)})}${d.t==='n'&&!NOART.includes(LT)?U('withArt'):''}${ROMLANGS.includes(LT)?' '+U('orRom'):''}:</p><div class="qw">${esc(d.de)}</div><form class="tin"><input id="qin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…"><button class="go">${U('check')}</button></form><div class="acc">${({es:['á','é','í','ó','ú','ñ','¿','¡'],de:['ä','ö','ü','ß'],fr:['é','è','ê','à','ç','ô','î','ù'],pt:['ã','õ','á','é','ê','ó','ç','í','ú','â'],it:['à','è','é','ì','ò','ù'],en:[],nds:['ä','ö','ü','ß'],nb:['æ','ø','å'],nl:['é','ë','ï'],pl:['ą','ć','ę','ł','ń','ó','ś','ź','ż'],tr:['ç','ğ','ı','İ','ö','ş','ü'],ja:[],zh:[],ko:[]}[LT]||[]).map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
 h+='<div id="fb"></div>';$('#qz').innerHTML=h;const inp=$('#qin');if(inp&&!isTouch)setTimeout(()=>inp.focus(),50);
 $('#qz').querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(b.dataset.a,b));const f=$('#qz form');if(f)f.onsubmit=e=>{e.preventDefault();answer($('#qin').value)};
 $('#qz').querySelectorAll('.acc button').forEach(b=>b.onclick=()=>{const i=$('#qin');const p=i.selectionStart||i.value.length;i.value=i.value.slice(0,p)+b.dataset.c+i.value.slice(p);i.focus();i.setSelectionRange(p+1,p+1)});
 if(Q.ty==='es2de'&&S.sound)speak(d.es)}
function answer(a,btn){const Q=quiz.qs[quiz.i];if(Q.done)return;Q.done=true;const d=DICT[Q.k];let ok=false,note='';
 if(Q.ty!=='type'){ok=a===Q.k;$('#qz').querySelectorAll('.opt').forEach(b=>{if(b.dataset.a===Q.k)b.classList.add('good');else if(b===btn)b.classList.add('bad');b.disabled=true})}
 else{const A=norm(a),T=norm(d.es),W=norm(tSplit(d.es).w);if(A===T)ok=true;else if(deAcc(A)===deAcc(T)){ok=true;note=U('accents')+d.es}else if(A===W||deAcc(A)===deAcc(W)){ok=true;note=U('rightArt')+d.es}else if(ROMLANGS.includes(LT)&&romKey(a)&&(romKey(a)===romKey(romOf(d.es))||romKey(a)===romKey(romOf(d.es)).replace(/n(?=[^aeiouy]|$)/g,'n'))){ok=true;note=d.es+' ('+romOf(d.es)+')'}const i=$('#qin');if(i){i.disabled=true;i.classList.add(ok?'good':'bad')}}
 grade(Q.k,ok);if(ok)quiz.ok++;else quiz.wrong.push(Q.k);blip(ok);if(S.sound)speak(d.es);
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${esc(TP(ok?'great':'almost'))}</b> ${!ok?esc(U('right')+d.es+' – '+d.de):note?esc(note):''}${d.ex?`<div class="fbx">${esc(d.ex)}<small>${esc(d.exde)}</small></div>`:''}<button class="next">${quiz.i<quiz.qs.length-1?U('next'):U('done')}</button></div>`;
 $('#fb .next').onclick=nextQ;setTimeout(()=>{const n=$('#fb .next');if(n)n.focus()},30)}
function nextQ(){if(!quiz)return;quiz.i++;if(quiz.i<quiz.qs.length){renderQ();return}quiz.finished=true;const more=quiz.opt.review&&dueList().length;
 $('#qz').innerHTML=`<div class="res"><div class="big">${quiz.ok} / ${quiz.qs.length}</div><p>${quiz.ok===quiz.qs.length?esc(TP('perfect')):U('goodJob')}</p><p class="srsl">${esc(srsLine())}</p><div class="row">${more?`<button class="ghost" id="qmore">${U('more5')}</button>`:''}<button class="go" id="qclose">${U('next')}</button></div></div>`;
 $('#qclose').onclick=closeModal;if(more)$('#qmore').onclick=()=>{closeModal();startReview()};updateStats()}
function startReview(){const due=dueList();if(!due.length){showModal(`<h2>${U('allDone')}</h2><p class="sub">${U('nothingDue')}</p>`,'info');return}
 startQuiz(due.slice(0,5),TP('review'),{review:true})}
// ---------- Cuaderno ----------
let bookTab='historia',bookSearch='';
function openBook(tab){bookTab=tab||bookTab;closeCard();showModal('<div id="bk"></div>','book');renderBook()}
function renderBook(){const tabs=[['historia',TP('tab.story')],['nivel',U('tab.level')],['repaso',U('srsTab')],['diario',TP('tab.diary')],['palabras',TP('tab.words')],['pp',TP('book')],['help',U('tab.help')]];const cur=S.story?S.story.ch:0;const fin=S.story&&S.story.fin;
 let h=`<h2>${esc(TP('notebook'))}</h2><div class="btabs">${tabs.map(([k,l])=>`<button class="${k===bookTab?'on':''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="bbody">`;
 if(bookTab==='historia'){h+=`<p class="sub">${U('histText')}</p><div class="row left"><button class="mini" id="bk-cp">${U('cpTitle')}</button><button class="mini" id="bk-save">${U('saveBtn')}</button></div><div class="eps">`;
  STORY.forEach((c,i)=>{const done=fin||i<cur,now_=!fin&&i===cur,vis=i<=cur+1||fin;
   h+=`<div class="ep ${done?'done':now_?'now':'lock'}"><span class="epn">${esc(c.num)}</span><div class="ept"><b>${vis?esc(c.t):'· · ·'}</b><small>${vis?esc(c.de):U('hidden')}</small></div>${done?`<button class="mini" data-epq="${i}">${U('w5')}</button>`:now_?`<em class="stamp blue">${U('now')}</em>`:''}</div>`});h+='</div>'}
 if(bookTab==='nivel'){const G={base:[],B1:[],B2:[]};DICT_ORDER.forEach(k=>G[DICT[k].lvl||'base'].push(k));
  const row=(lab,ks,sub)=>{const s=ks.filter(k=>S.w[k]).length,l=ks.filter(learned).length;return `<div class="lv"><div class="lvh"><b>${lab}</b><span>${U('lvRow',{s,l,n:ks.length})}</span></div><div class="bar"><i class="s1" style="width:${s/ks.length*100}%"></i><i class="s2" style="width:${l/ks.length*100}%"></i></div><small>${sub}</small></div>`};
  const lb=G.B1.concat(G.B2).filter(k=>S.w[k]).length,lB=G.B1.concat(G.B2).filter(learned).length,la=G.base.filter(learned).length;const est=Math.round((1500+la*0.4+lB)/10)*10;
  h+=`<p class="sub">${U('lvIntro')}</p>
  ${row(U('lvBase',{B:esc(TP('book'))}),G.base,U('lvBaseSub'))}${row('B1',G.B1,U('lvB1Sub'))}${row('B2',G.B2,U('lvB2Sub'))}
  <div class="est"><div class="lvh"><b>${U('est')}</b><span>${U('goalB2')}</span></div><div class="big">≈ ${est.toLocaleString(LOCALE[NL])}</div><div class="bar"><i class="s2" style="width:${Math.min(100,est/4500*100)}%"></i></div>
  <small>${U('estText',{b:lB,left:Math.max(0,4000-est).toLocaleString(LOCALE[NL])})}</small></div>`}
 if(bookTab==='repaso'){const ks=Object.keys(S.w).filter(k=>DICT[k]);const c=[0,0,0,0];ks.forEach(k=>{const b=S.w[k].b;c[b>=6?3:b>=4?2:b>=2?1:0]++});
  const due=dueList().length,tom=ks.filter(k=>S.w[k].d>now()&&S.w[k].d<=now()+24*3600e3).length,a=S.act||{};
  const days=[];for(let i=13;i>=0;i--){const d=new Date(now());d.setHours(12,0,0,0);d.setDate(d.getDate()-i);days.push([a[dayKey(+d)]||0,d])}const mx=Math.max(DAYGOAL,...days.map(x=>x[0]));
  const COL=['#f6d36a','#f3a25b','var(--leaf)','#4a8fd8'],tot=Math.max(1,ks.length);let x0=0;
  const hard=ks.filter(k=>S.w[k].x>=2&&S.w[k].b<4).sort((p,q)=>S.w[q].x-S.w[p].x).slice(0,12);
  h+=`<p class="sub">${U('srsIntro')}</p><div class="srs-top"><div><b>🔥 ${streak()}</b><small>${U('streakL')}</small></div><div><b>${todayN()} / ${DAYGOAL}</b><small>${U('todayL')}</small></div><div><b>${due}</b><small>${U('dueL')}</small></div></div>
  <div class="row left"><button class="mini" id="bk-rev" ${due?'':'disabled'}>${U('dailyT')}</button></div>
  <div class="lv"><div class="lvh"><b>${U('last14')}</b><span>${U('dueTom',{n:tom})}</span></div><div class="days">${days.map(([n,d],i)=>`<i class="${n?'':'z'} ${i===13?'t':''}" style="height:${Math.max(4,n/mx*100)}%" title="${d.toLocaleDateString(LOCALE[NL])}: ${n}"></i>`).join('')}</div></div>
  <div class="lv"><div class="lvh"><b>${U('boxesT')}</b><span>${ks.length}</span></div><div class="bar">${c.map((n,i)=>{const w=n/tot*100;const r=`<i style="left:${x0}%;width:${w}%;background:${COL[i]};border-radius:0"></i>`;x0+=w;return r}).join('')}</div>
  <div class="bxl">${c.map((n,i)=>`<span><i style="background:${COL[i]}"></i>${U('bx'+i)} ${n}</span>`).join('')}</div></div>
  ${hard.length?`<div class="lv"><div class="lvh"><b>${U('hard')}</b><button class="mini" id="bk-hard">${U('hardBtn')}</button></div><div class="hardw">${hard.map(k=>`<span>${esc(DICT[k].es)}</span>`).join('')}</div></div>`:''}`;
  setTimeout(()=>{const r=$('#bk-rev');if(r)r.onclick=()=>{closeModal();startReview()};const hb=$('#bk-hard');if(hb)hb.onclick=()=>{closeModal();startQuiz(shuffle(hard.slice()).slice(0,5),U('hard'))}},0)}
 if(bookTab==='diario'){h+=`<div class="draws">${[1,2,3,4,5,6,7].map(i=>`<figure><canvas width="150" height="110" data-draw="${i}"></canvas><figcaption>${(S.draws||[]).includes(i)?esc(DRAWINGS[i].es):'?'}</figcaption></figure>`).join('')}</div>`;
  const done=STORY.filter((c,i)=>fin||i<cur);if(!done.length)h+=`<p class="sub">${U('diaryEmpty')}</p>`;
  done.forEach((c,i)=>{h+=`<div class="page"><div class="dl">${esc(c.num)} · ${esc(c.t)}</div><p class="hand">${diaryHTML(c)}</p><details><summary>${esc(LNAME[NL])}</summary><p>${esc(c.diary[1])}</p></details></div>`})}
 if(bookTab==='palabras'){h+=`<div class="frow"><input id="bsearch" placeholder="${U('search')}" value="${esc(bookSearch)}"></div>`;const q=norm(bookSearch);
  const match=k=>!q||deAcc(norm(DICT[k].es)).includes(deAcc(q))||deAcc(norm(DICT[k].de)).includes(deAcc(q));
  STORY.forEach((c,i)=>{if(!(fin||i<=cur))return;const ws=c.words.filter(match);if(!ws.length)return;h+=`<h3>${esc(c.num)} · ${esc(c.t)}</h3><div class="wl">${ws.map(rowW).join('')}</div>`});
  const extra=Object.keys(S.w).filter(k=>DICT[k]&&chapterOf(k)<0&&match(k));if(extra.length)h+=`<h3>${U('extraWords')}</h3><div class="wl">${extra.map(rowW).join('')}</div>`}
 if(bookTab==='pp'){const pS=PKEYS.filter(k=>S.w[k]).length;h+=`<p class="sub">${U('ppText')}</p><div class="ppsum">${U('ppSum',{a:pS,b:PKEYS.length})}</div>`;
  CHAPTERS.forEach((c,i)=>{const ws=PKEYS.filter(k=>DICT[k].caps.includes(i+1));if(!ws.length)return;const got=ws.filter(k=>S.w[k]);const pct=got.length/ws.length;
   h+=`<details class="ch"><summary><span class="rn">${ROMAN[i]}</span><b>${esc(c)}</b><span class="cnt">${got.length}/${ws.length}</span>${pct>=0.8?`<em class="stamp">${U('ready')}</em>`:''}<span class="bar sm"><i class="s2" style="width:${pct*100}%"></i></span></summary><div class="chips">${got.map(k=>`<button class="chip ${stCls(k)}" data-k="${esc(k)}">${esc(DICT[k].es)}</button>`).join('')}${ws.length>got.length?`<span class="more">${U('toFind',{n:ws.length-got.length})}</span>`:''}</div></details>`})}
 if(bookTab==='help'){h+=`<div class="help">${U('helpHtml')}<h3>${U('langTitle')}</h3><p>${U('langText')}</p><div class="row left">${langPick('b')}</div><h3>${U('saveTitle')}</h3><p>${U('saveHere')}</p><button class="mini danger" id="reset">${U('reset')}</button></div>`}
 h+='</div>';$('#bk').innerHTML=h;drawAll();
 $('#bk').querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{bookTab=b.dataset.tab;renderBook()});
 const si=$('#bsearch');if(si)si.oninput=()=>{bookSearch=si.value;const p=si.selectionStart;renderBook();const n=$('#bsearch');n.focus();n.setSelectionRange(p,p)};
 $('#bk').querySelectorAll('[data-epq]').forEach(b=>b.onclick=()=>{const c=STORY[+b.dataset.epq];startQuiz(shuffle(c.words.slice()),TP('review')+' · '+c.t)});
 if($('#bk-cp'))$('#bk-cp').onclick=openCheckpoints;if($('#bk-save'))$('#bk-save').onclick=openSaveModal;bindLangPick('b');const rs=$('#reset');if(rs)rs.onclick=()=>{if(rs.dataset.sure){try{localStorage.removeItem(SKEY)}catch(e){}location.reload()}else{rs.dataset.sure=1;rs.textContent=U('resetSure')}}}
function rowW(k){return `<button class="wr" data-k="${esc(k)}"><span class="dot ${stCls(k)}"></span><span class="es">${S.w[k]?artHTML(k)+RM(DICT[k].es):'· · ·'}</span><span class="de">${esc(DICT[k].de)}</span>${DICT[k].caps.length?'<em>P</em>':''}</button>`}
// ---------- Start / Figur ----------
const SW={skin:[0xffe0c8,0xffd9b8,0xe8b88f,0xc48a5a,0x8d5a3b,0xf6f0ea,0xf08a3a,0xb8bcc6],hair:[0x2a2230,0x6b4a32,0xc8803a,0xf0c75a,0xe8584a,0x8a5ad6,0xffffff,0x5ab0ea],shirt:[0x7cc6f0,0xff9fc9,0x8fd36a,0xffd54f,0xffffff,0xa97fdb,0xec5b5b,0x3d3d4c],pants:[0x4f6fa8,0x3d3d4c,0x8a6a44,0x5fb062,0xff9fc9,0xffffff]};
const EARS=['none','blackcat','cat','rabbit','bear','dog','mouse','fox'].map(k=>[k,U('ear.'+k)]);
function langPick(p){const o=(L,sel)=>L.map(l=>`<option value="${l}" ${l===sel?'selected':''}>${LNAME[l]}${LANGS.includes(l)?'':' – '+esc(U('ln.'+l))}</option>`).join('');return `<label class="lsel"><span>${U('iSpeak')}</span><select id="${p}-ln">${o(LANGS,NL)}</select></label><label class="lsel"><span>${U('iLearn')}</span><select id="${p}-lt">${o(TLANGS,LT)}</select></label>`}
function bindLangPick(p){const a=$('#'+p+'-ln'),b=$('#'+p+'-lt');if(!a)return;const ch=()=>{let n=a.value,t=b.value;if(n===t){t=TLANGS.find(x=>x!==n&&x!==LT)||TLANGS.find(x=>x!==n);b.value=t}setLangs(n,t)};a.onchange=ch;b.onchange=ch}
function renderStart(){const L=lookOf();const sw=(k,lab)=>`<div class="sw"><span>${lab}</span><div>${SW[k].map(c=>`<button class="c ${L[k]===c?'on':''}" data-sw="${k}" data-c="${c}" style="background:#${c.toString(16).padStart(6,'0')}" aria-label="${lab}"></button>`).join('')}</div></div>`;
 $('#start .cr').innerHTML=`<div class="lrow">${langPick('s')}</div>${L.ears==='blackcat'?'':sw('skin',U('skin'))+sw('hair',U('hair'))+sw('shirt',U('shirt'))+sw('pants',U('pants'))}<div class="sw"><span>${U('ears')}</span><div class="ears">${EARS.map(([k,l])=>`<button class="e ${L.ears===k?'on':''}" data-ear="${k}">${l}</button>`).join('')}</div></div><label class="tg"><input type="checkbox" id="scarf" ${L.scarf?'checked':''}> ${U('scarf')}</label>`;bindLangPick('s');
 const has=!!S.story;$('#go').textContent=has?U('continue'):TP('begin');$('#newgame').style.display=has?'block':'none';
 if(has)$('#go-sub').textContent=S.story.fin?U('freeExplore'):`${CH().num} · ${CH().t}`+(STEP()?` – ${U('goalOf',{a:S.story.step+1,b:CH().steps.length})}: ${STEP().es}`:'');else $('#go-sub').textContent='';$('#b-cp').style.display=has?'':'none';
 if(has&&Object.keys(S.w).length&&!S.story.needStart){const due=dueList().length;const d=document.createElement('div');d.className='srsl';d.innerHTML=`${esc(srsLine())} · ${esc(U('dueNow',{n:due}))}${due?` <button class="linkbtn inl" id="s-rev">${U('dailyT')}</button>`:''}`;$('#go-sub').appendChild(d);
  const sr=$('#s-rev');if(sr)sr.onclick=()=>{beginPlay();setTimeout(()=>{if(!modalOpen)startReview()},700)}}
 $('#start').querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const L=lookOf();L[b.dataset.sw]=+b.dataset.c;S.look=L;rebuildPlayer();renderStart();save()});
 $('#start').querySelectorAll('[data-ear]').forEach(b=>b.onclick=()=>{const L=lookOf();L.ears=b.dataset.ear;L.tail=b.dataset.ear==='fox'?'fox':b.dataset.ear==='cat'?'cat':b.dataset.ear==='blackcat'?'blackcat':null;S.look=L;rebuildPlayer();renderStart();save()});
 $('#scarf').onchange=e=>{const L=lookOf();L.scarf=e.target.checked?0xffd23f:null;S.look=L;rebuildPlayer();save()}}
const isTouch=matchMedia('(pointer: coarse)').matches;
function beginPlay(){if(S.story&&S.story.max==null)S.story.max=S.story.ch;if(S.story&&S.story.needStart){delete S.story.needStart;save();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice();S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');camSnap=true;startChapter();updateStats();return}try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}pickVoice();S.started=true;$('#start').classList.add('hide');document.body.classList.add('playing');camSnap=true;
 if(!S.story){S.story={ch:0,step:0,max:0,v:CL_ON?5:4};S.draws=[];save();startChapter()}else{computeAvail();refreshTargets();resumeSpot();renderObjective();if(CH().time!=null&&!S.story.fin)S.time=CH().time*60;toast(U('goal')+esc(STEP()?STEP().es:TP('exploreT'))+(STEP()?RM(STEP().es):''),STEP()?STEP().de:'')}updateStats()}
function bindUI(){if(S.story)computeAvail();renderStart();updateStats();
 $('#pts').innerHTML=U('pts',{n:STORY.length}).replace('<li>2 ',CL_ON?'<li>3 ':'<li>2 ');applyTemplateText();
 $('#go').onclick=beginPlay;$('#b-cp').onclick=openCheckpoints;$('#b-save').onclick=openSaveModal;$('#newgame').onclick=()=>{if($('#newgame').dataset.sure){S.story=null;S.w={};S.draws=[];S.pos=null;save();const p=STORY[0].start;teleport(p[0],p[1],p[2]);beginPlay()}else{$('#newgame').dataset.sure=1;$('#newgame').textContent=U('newSure')}};
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.code]=true;if(!S.started)return;
  if(e.code==='Escape'){if(modalOpen)closeModal();else if(dlg)endDialog();else closeCard();return}
  if(ovOpen){if(e.code==='Enter'||e.code==='KeyE'){const b=$('#ov .go');if(b){b.click();e.preventDefault()}}return}
  if(modalOpen){if(e.code==='Enter'){const n=$('#fb .next');if(n){n.click();e.preventDefault()}}return}
  if(e.code==='KeyE'||e.code==='Enter'){e.preventDefault();if(dlg)nextLine();else if(cardOb&&cardOb===focus&&$('#card').classList.contains('show'))closeCard();else if(focus)interact(focus);else if(curReg.id==='bus'&&busPending)openBusMenu();return}
  if(e.code==='Space'){e.preventDefault();if(dlg){nextLine();return}if(jumpY===0){vy=6.2;jumpY=0.001;lying=sitting=false}}
  if(e.code==='KeyB')openBook();if(e.code==='KeyR')startReview();if(e.code==='KeyM')toggleSound()});
 addEventListener('keyup',e=>{keys[e.code]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
 setInterval(()=>{if(!S.started||uiBlock())return;if(keys.KeyZ)S.yaw+=0.05;if(keys.KeyX)S.yaw-=0.05},16);
 setInterval(()=>{if(S.started&&player){S.pos=[player.position.x,player.position.z,player.userData.head||0];save()}},5000);
 // Zeiger: Finger ziehen = Joystick genau dort, wo der Finger aufsetzt; zweiter Finger oder Maus ziehen = Kamera drehen; kurz tippen = Ding benutzen
 const cv=renderer.domElement;cv.style.touchAction='none';const ptrs=new Map();let joyP=null;const jb=$('#joy'),jk=$('#joy i');
 cv.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x0:e.clientX,y0:e.clientY,t0:performance.now(),yaw0:S.yaw,type:e.pointerType,moved:false});try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x0,dy=e.clientY-p.y0;
  if(!p.moved&&Math.hypot(dx,dy)>10){p.moved=true;if(p.type!=='mouse'&&joyP==null&&!uiBlock()){joyP=e.pointerId;p.joy=true;jb.style.left=p.x0+'px';jb.style.top=p.y0+'px';jb.classList.add('on');autoWalk=null}}
  if(p.joy){const R=62;let jx=dx/R,jy=dy/R;const l=Math.hypot(jx,jy);if(l>1){jx/=l;jy/=l}joy={x:jx,y:jy,on:true};jk.style.transform=`translate(${jx*36}px,${jy*36}px)`}
  else if(p.moved)S.yaw=p.yaw0-dx*0.006});
 const ptrUp=e=>{const p=ptrs.get(e.pointerId);if(!p)return;ptrs.delete(e.pointerId);
  if(p.joy){joyP=null;joy={x:0,y:0,on:false};jk.style.transform='';jb.classList.remove('on')}
  else if(!p.moved&&e.type==='pointerup'&&performance.now()-p.t0<500)tapWorld(e.clientX,e.clientY)};
 addEventListener('pointerup',ptrUp);addEventListener('pointercancel',ptrUp);
 cv.addEventListener('wheel',e=>{camDist=Math.max(5,Math.min(20,(camDist||12)+e.deltaY*0.01));e.preventDefault()},{passive:false});
 $('#btnJ').onclick=()=>{if(jumpY===0){vy=6.2;jumpY=0.001;lying=sitting=false}};
 $('#b-menu').onclick=()=>$('#tr').classList.toggle('open');$('#tr').addEventListener('click',e=>{if(e.target.closest('.rb')&&!e.target.closest('#b-menu'))$('#tr').classList.remove('open')});$('#b-mus').onclick=toggleMusic;renderMusicBtn();$('#b-lang').onclick=openLangModal;
 $('#b-book').onclick=()=>openBook();$('#b-rev').onclick=startReview;$('#b-snd').onclick=toggleSound;$('#b-help').onclick=()=>openBook('help');$('#obj').onclick=()=>openBook('historia');
 $('#dlg-next').onclick=nextLine;$('#dlg-detog').onclick=()=>{dlg.de=!dlg.de;$('#dlg-de').style.display=dlg.de?'block':'none'};$('#dlg-say').onclick=()=>{const l=dlg.lines[dlg.i];speak(l.p.map(s=>s.t).join(''))};
 document.body.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t){const k=t.dataset.k;if(!DICT[k])return;if(t.classList.contains('chip')&&t.closest('#card')){cardKey=k;seen(k);renderCard();if(S.sound)speak(DICT[k].es);return}
   if(t.classList.contains('wr')&&!S.w[k])return;openCard(null,k);return}
  const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return}
  if(e.target.closest('[data-know]')){const k=cardKey;const w=S.w[k]||(S.w[k]={s:now(),b:0,d:now(),c:0,x:0});w.b=Math.max(w.b,3);w.d=now()+INT[3];save();updateStats();renderCard()}});
 $('#card .x').onclick=closeCard;if(isTouch)document.body.classList.add('touch');if(RTL.includes(LT))document.body.classList.add('rtlT');const nar=()=>document.body.classList.toggle('narrow',innerWidth<700);nar();addEventListener('resize',nar);renderSoundBtn()}
function toggleSound(){S.sound=!S.sound;save();renderSoundBtn();if(!S.sound)try{speechSynthesis.cancel()}catch(e){}}
function renderSoundBtn(){$('#b-snd').classList.toggle('off',!S.sound);$('#b-snd').setAttribute('aria-label',S.sound?U('soundOff'):U('soundOn'))}
// ---------- Datenprüfung ----------
function validate(){const miss=[];const kOK=k=>DICT[k];
 STORY.forEach((c,i)=>{c.words.forEach(k=>{if(!kOK(k))miss.push(c.id+' word '+k)});c.steps.forEach((s,j)=>{
  if(s.f){if(!OBJS.some(o=>o.words.includes(s.f)))miss.push(c.id+' step'+j+' no obj '+s.f);if(!kOK(s.f))miss.push(c.id+' f '+s.f)}
  if(s.talk&&!NPCS.some(n=>n.npc===s.talk))miss.push(c.id+' npc '+s.talk);
  if(s.lines)s.lines.forEach(l=>parseLine(l[0]).forEach(p=>{if(p.k&&!kOK(p.k))miss.push(c.id+' line '+p.k)}));
  if(s.go&&!REGIONS.some(r=>r.id===s.go))miss.push(c.id+' go '+s.go);
  if(s.ask)[s.ask.q].concat(s.ask.opts,[s.ask.re]).forEach(l=>parseLine(l[0]).forEach(p=>{if(p.k&&!kOK(p.k))miss.push(c.id+' ask '+p.k)}));
  if(s.at){if(s.at[0]==='#'?!OBJS.some(o=>o.o.tag===s.at.slice(1)):!OBJS.some(o=>o.words.includes(s.at)))miss.push(c.id+' at '+s.at)}})});
 const core=new Set();STORY.forEach(c=>c.words.forEach(k=>core.add(k)));
 return {missing:miss,core:core.size,chapters:STORY.length,objs:OBJS.length}}
// Spielstand aus einem Link (…#s=PE2-…) übernehmen
function linkSave(){const h=location.hash;if(!/^#s=PE2-/.test(h))return;let d;try{d=decodeSave(decodeURIComponent(h.slice(3)))}catch(e){history.replaceState(null,'',location.href.split('#')[0]);return}
 showModal(`<h2>${U('linkFound')}</h2><p class="sub">${d.story?esc(STORY[Math.min(d.story.ch,STORY.length-1)].t):U('start0')} · ${Object.keys(d.w).length} ${U('words')} · ${(d.draws||[]).length} / 7 ${U('drawings')}</p><p class="sub">${U('linkAsk')}</p><div class="row"><button class="ghost" id="lk-no">${U('linkNo')}</button><button class="go" id="lk-yes">${U('linkYes')}</button></div>`,'save');
 const clear=()=>history.replaceState(null,'',location.href.split('#')[0]);
 $('#lk-no').onclick=()=>{clear();closeModal()};
 $('#lk-yes').onclick=()=>{clear();const lt=d.lt||LT;delete d.lt;const st=Object.assign({},S,d,{started:false});
  try{localStorage.setItem(lt==='es'?'pueblo-estrella-v2':'pueblo-estrella-v2-'+lt,JSON.stringify(st));if(lt!==LT)localStorage.setItem(LKEY,JSON.stringify({n:NL===lt?(lt==='es'?'de':'es'):NL,t:lt}))}catch(e){}location.reload()}}
function boot(){try{init();window.__ok=validate();$('#loading').remove();linkSave()}catch(e){console.error(e);$('#loading').textContent=U('loadErr')+': '+e.message}}
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);

// Feste Texte im HTML in die Muttersprache bringen
function applyTemplateText(){document.documentElement.lang=NL;document.querySelectorAll('[data-u]').forEach(e=>{e.textContent=U(e.dataset.u)});document.querySelectorAll('[data-ua]').forEach(e=>{const v=U(e.dataset.ua);e.setAttribute('aria-label',v);e.setAttribute('title',v)});
 const tg=document.querySelector('#start .tag');if(tg)tg.innerHTML=U('tagline',{B:'<i>'+esc(TP('book'))+'</i>',L:U('ln.'+LT)});const j=$('#btnJ');if(j){j.title=TP('jump');j.setAttribute('aria-label',TP('jump'))}$('#dlg-detog').textContent=NL.toUpperCase()}

// Sicherheitsnetz gegen Hänger: Episode abgeschlossen, aber kein Fenster offen -> Abschlussfenster wieder zeigen
setInterval(()=>{if(!S.started||!S.story||S.story.fin||doneDue||STEP()||ovOpen||modalOpen||dlg||fading)return;doneDue=true;setTimeout(chapterDone,300)},1500);

// ---------- Hintergrundmusik: ruhige Gitarren-Arpeggios im andalusischen Stil, live erzeugt ----------
const Music=(()=>{let master=null,timer=0,next=0,step=0,on=false;const SEQS={
 day:{bpm:84,ch:[[57,64,69,72,76],[55,62,67,71,74],[53,60,65,69,72],[52,59,64,68,71]]},          // Am G F E
 city:{bpm:92,ch:[[60,64,67,72,76],[57,64,69,72,76],[53,60,65,69,72],[55,62,67,71,74]]},        // C Am F G
 night:{bpm:66,ch:[[57,64,69,72,76],[53,60,65,69,72],[50,57,62,65,69],[52,59,64,68,71]]},      // Am F Dm E
 sea:{bpm:76,ch:[[60,67,72,76,79],[65,72,77,81,84],[62,69,74,77,81],[67,74,79,83,86]]},          // C F Dm G
 space:{bpm:58,ch:[[60,67,71,76,79],[65,72,76,81,84],[57,64,69,72,79],[62,69,72,77,81]]}};      // Cmaj7 Fmaj7 Am7 Dm7
 const pat=[0,2,1,3,2,4,3,2];
 function mood(){const r=curReg||{};if(r.disc||r.env==='space')return 'space';if((r.id==='costa'||r.id==='valpo')&&!(typeof isNight==='function'&&isNight()))return 'sea';if((typeof isNight==='function'&&isNight()))return 'night';if(/^s2|ciudad|piso|metro/.test((CH()&&CH().id)||'')||r.city)return 'city';return 'day'}
 function hz(m){return 440*Math.pow(2,(m-69)/12)}
 function pluck(m,t,v){const o=actx.createOscillator(),o2=actx.createOscillator(),g=actx.createGain(),f=actx.createBiquadFilter();
  o.type='triangle';o2.type='sine';o.frequency.value=hz(m);o2.frequency.value=hz(m)*2.003;f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(700,t+0.9);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);
  o.connect(f);o2.connect(f);f.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+1.7)}
 function tick(){if(!on||!actx)return;const sq=SEQS[mood()];const dur=60/sq.bpm/2;
  // beim Vorlesen leiser
  try{master.gain.setTargetAtTime(speechSynthesis.speaking?0.035:0.09,actx.currentTime,0.25)}catch(e){}
  while(next<actx.currentTime+0.35){const bar=Math.floor(step/8)%sq.ch.length,ch=sq.ch[bar],i=step%8;
   if(i===0)pluck(ch[0]-12,next,0.5);pluck(ch[pat[i]],next,i%2?0.22:0.3);if(i===4&&step%16===4)pluck(ch[4]+12,next+dur*0.5,0.12);
   next+=dur*(i%2?0.94:1.06);step++}}
 return{start(){if(on||!S.music||!actx)return;on=true;if(!master){master=actx.createGain();master.gain.value=0;master.connect(actx.destination)}
   master.gain.setTargetAtTime(0.09,actx.currentTime,1.2);next=actx.currentTime+0.1;timer=setInterval(tick,120)},
  stop(){if(!on)return;on=false;clearInterval(timer);try{master.gain.setTargetAtTime(0,actx.currentTime,0.3)}catch(e){}},
  get on(){return on}}})();
// ---------- Geräusche je Ort: Vögel, Meer, Wind, Stadt, Menschen, Grillen, Zug – und Schritte ----------
const Amb=(()=>{let on=false,master=null,timer=0,cur='',grp=null,wb=null,bb=null,clackT=0;
 const SC={country:{wind:[0.018,700],ev:{bird:0.16}},night:{wind:[0.01,500],ev:{cricket:0.4}},sea:{waves:0.11,wind:[0.012,1100],ev:{gull:0.035}},
  mount:{wind:[0.05,420],ev:{bird:0.02}},desert:{wind:[0.035,900]},dnight:{wind:[0.02,600],ev:{cricket:0.25}},feria:{crowd:0.05,ev:{clap:0.02}},
  city:{hum:0.06,ev:{horn:0.012}},citynight:{hum:0.035,ev:{cricket:0.08}},crowd:{crowd:0.045},metro:{rumble:0.07},room:{hum:0.008},
  bus:{rumble:0.06},train:{rumble:0.07,clack:1},space:{drone:0.03}};
 function buf(brown){if(brown&&bb)return bb;if(!brown&&wb)return wb;const n=actx.sampleRate*3,b=actx.createBuffer(1,n,actx.sampleRate),d=b.getChannelData(0);let l=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){l=(l+0.02*w)/1.02;d[i]=l*3.5}else d[i]=w*0.6}
  // weicher Übergang am Schleifenende
  for(let i=0;i<2000;i++){const k=i/2000;d[n-2000+i]=d[n-2000+i]*(1-k)+d[i]*k}if(brown)bb=b;else wb=b;return b}
 function noise(brown,dest){const s=actx.createBufferSource();s.buffer=buf(brown);s.loop=true;s.loopStart=0.05;s.loopEnd=s.buffer.duration-0.05;s.start(actx.currentTime,Math.random()*2);s.connect(dest);return s}
 function filt(type,f,q){const x=actx.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q||0.7;return x}
 function gain(v,dest){const g=actx.createGain();g.gain.value=v;if(dest)g.connect(dest);return g}
 function lfo(param,rate,depth){const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g);g.connect(param);o.start();return o}
 function build(key){const sc=SC[key]||{};const G=gain(0,master);const src=[];G.mod=[];
  if(sc.wind){const g=gain(sc.wind[0],G),f=filt('bandpass',sc.wind[1],0.6);f.connect(g);src.push(noise(false,f));G.mod.push(()=>{const t=actx.currentTime;g.gain.setTargetAtTime(sc.wind[0]*(0.45+Math.random()*1.1),t,1.2);f.frequency.setTargetAtTime(sc.wind[1]*(0.7+Math.random()*0.7),t,1.5)})}
  if(sc.waves){const g=gain(sc.waves*0.55,G),f=filt('lowpass',700);f.connect(g);src.push(noise(true,f));src.push(lfo(g.gain,0.12,sc.waves*0.5));src.push(lfo(f.frequency,0.12,420))}
  if(sc.crowd){const g=gain(sc.crowd,G),f=filt('bandpass',520,1.3),f2=filt('bandpass',1150,2);f.connect(g);f2.connect(g);src.push(noise(false,f));src.push(noise(false,f2));
   G.mod.push(()=>g.gain.setTargetAtTime(sc.crowd*(0.6+Math.random()*0.8),actx.currentTime,0.15))}
  if(sc.hum){const g=gain(sc.hum,G),f=filt('lowpass',380);f.connect(g);src.push(noise(true,f));G.mod.push(()=>g.gain.setTargetAtTime(sc.hum*(0.7+Math.random()*0.6),actx.currentTime,0.8))}
  if(sc.rumble){const g=gain(sc.rumble,G),f=filt('lowpass',180);f.connect(g);src.push(noise(true,f));src.push(lfo(g.gain,0.7,sc.rumble*0.25))}
  if(sc.drone){const g=gain(sc.drone,G);[55,82.4,110.3].forEach((fr,i)=>{const o=actx.createOscillator();o.type='sine';o.frequency.value=fr;o.connect(g);o.start();src.push(o);src.push(lfo(o.frequency,0.05+i*0.03,0.6))})}
  G.src=src;G.sc=sc;G.gain.setTargetAtTime(1,actx.currentTime,1.2);return G}
 function drop(G){if(!G)return;const t=actx.currentTime;G.gain.setTargetAtTime(0,t,0.8);setTimeout(()=>{G.src.forEach(s=>{try{s.stop()}catch(e){}});try{G.disconnect()}catch(e){}},4000)}
 function tone(type,f0,f1,t,dur,v,dest,fq){const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(0.02,dur/4));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  if(fq){const f=filt('bandpass',fq,3);o.connect(f);f.connect(g)}else o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+0.05)}
 function burst(t,dur,v,f,type,dest){const s=actx.createBufferSource();s.buffer=buf(false);const x=filt(type||'lowpass',f,1),g=actx.createGain();
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(x);x.connect(g);g.connect(dest||master);s.start(t,Math.random()*2);s.stop(t+dur+0.02)}
 const EV={
  bird(d){const t=actx.currentTime,n=2+(Math.random()*4|0),b=2200+Math.random()*1800;for(let i=0;i<n;i++)tone('sine',b*(0.9+Math.random()*0.2),b*(1.2+Math.random()*0.5),t+i*0.11,0.07,0.035,d)},
  gull(d){const t=actx.currentTime;for(let i=0;i<2+(Math.random()*2|0);i++)tone('sawtooth',1300,750,t+i*0.42,0.34,0.03,d,1400)},
  cricket(d){const t=actx.currentTime,f=4300+Math.random()*600;for(let i=0;i<3;i++)tone('sine',f,f,t+i*0.045,0.03,0.012,d)},
  horn(d){const t=actx.currentTime;tone('square',415,415,t,0.22,0.008,d,900);tone('square',523,523,t,0.22,0.006,d,900)},
  clap(d){const t=actx.currentTime;for(let i=0;i<4+(Math.random()*4|0);i++)burst(t+i*0.19+Math.random()*0.02,0.05,0.05,1800,'bandpass',d)}};
 function key(){const r=curReg||{};const n=typeof isNight==='function'&&isNight();
  if(r.env==='space')return 'space';if(r.id==='tren')return 'train';if(r.id==='bus')return 'bus';
  if(r.env==='in')return r.id==='bar'?'crowd':r.id==='metro'?'metro':'room';
  if(r.id==='costa'||r.id==='valpo')return 'sea';if(r.id==='montana')return 'mount';if(r.id==='desierto')return n?'dnight':'desert';if(r.id==='feria')return 'feria';
  if(r.city||r.id==='ciudad')return n?'citynight':'city';return n?'night':'country'}
 function tick(){if(!on||!actx)return;try{master.gain.setTargetAtTime(speechSynthesis.speaking?0.45:1,actx.currentTime,0.25)}catch(e){}
  const k=key();if(k!==cur){drop(grp);cur=k;grp=build(k)}const sc=grp.sc;
  if(Math.random()<0.25)grp.mod.forEach(f=>f());
  if(sc.ev)for(const e in sc.ev)if(Math.random()<sc.ev[e]*0.25)EV[e](grp);
  if(sc.clack&&actx.currentTime>clackT){const t=actx.currentTime;burst(t,0.06,0.07,500,'lowpass',grp);burst(t+0.16,0.06,0.06,500,'lowpass',grp);clackT=t+1.3}}
 return{start(){if(on||!S.music||!actx)return;on=true;if(!master){master=actx.createGain();master.gain.value=1;master.connect(actx.destination)}cur='';timer=setInterval(tick,250)},
  stop(){if(!on)return;on=false;clearInterval(timer);drop(grp);grp=null;cur=''},
  // Schritte: Untergrund je Ort
  step(){if(!on||!actx)return;const r=curReg||{},t=actx.currentTime;const v=0.05+Math.random()*0.02;
   if(r.env==='desert'||r.id==='costa'||r.id==='feria')burst(t,0.09,v*0.9,900,'lowpass');
   else if(r.env==='in'||r.env==='bus')burst(t,0.05,v*0.8,1700,'bandpass');
   else if(r.env==='space')burst(t,0.07,v*0.5,600,'lowpass');
   else if(r.id==='pueblo'||r.id==='ciudad')burst(t,0.05,v,2300,'bandpass');
   else burst(t,0.08,v*0.8,1300,'lowpass')},
  get key(){return cur}}})();
if(S.music==null)S.music=true;
function toggleMusic(){S.music=!S.music;save();if(S.music){wakeAudio();Music.start();Amb.start()}else{Music.stop();Amb.stop()}renderMusicBtn()}
function renderMusicBtn(){const b=$('#b-mus');if(b){b.classList.toggle('off',!S.music);b.setAttribute('aria-label',U(S.music?'musicOff':'musicOn'))}}

function voiceBox(){const vs=voicesFor();const cur=esVoice&&esVoice.name;const want=(S.voice||{})[LT]||'';
 return `<div class="vbox"><h3>${U('voiceT')}</h3><div class="vrow"><select id="vsel"><option value="">${U('voiceAuto')}${cur&&!want?' – '+esc(cur):''}</option>${vs.map(v=>`<option value="${esc(v.name)}" ${v.name===want?'selected':''}>${esc(v.name)}${voiceScore(v)>=40?' ★':''}</option>`).join('')}</select><button class="chipb" id="vtest">▶ ${U('voiceTest')}</button></div>
 <div class="vrow"><span>${U('speed')}</span>${[[0.85,'slow'],[1,'normalSp']].map(([r,k])=>`<button class="chipb ${(S.rate||1)===r?'on':''}" data-rate="${r}">${U(k)}</button>`).join('')}</div>
 <p class="lhint">${vs.some(v=>voiceScore(v)>=40)?U('voiceGood'):U('voiceHint')}</p></div>`}
function bindVoiceBox(){const sel=$('#vsel');if(!sel)return;sel.onchange=()=>{S.voice=S.voice||{};S.voice[LT]=sel.value;badVoices.clear();pickVoice();save();speak(STEP()?STEP().es:TP('hello'))};
 $('#vtest').onclick=()=>{wakeAudio();speak(STEP()?STEP().es:TP('hello'))};
 document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{S.rate=+b.dataset.rate;save();document.querySelectorAll('[data-rate]').forEach(x=>x.classList.toggle('on',x===b));speak(STEP()?STEP().es:TP('hello'))})}
function openLangModal(){showModal(`<h2>${U('langTitle')}</h2><div class="lrow">${langPick('m')}</div><p class="lhint">${U('langHint')}</p>${voiceBox()}`,'lang');bindLangPick('m');bindVoiceBox()}
// Antippen/Anklicken von Dingen in der Welt: nahe Dinge sofort benutzen, entfernte ansteuern
let autoWalk=null;
function pickAt(x,y){if(uiBlock()||modalOpen||ovOpen||dlg)return null;const list=(REGOBJ[curReg.id]||[]).concat(NPCS.filter(n=>n.reg===curReg.id));let best=null,bd=1e9;
 for(const ob of list){if(!ob.anchor||!(ob.kind==='door'||targets.includes(ob)||eligible(ob)))continue;const d3=Math.hypot(ob.x-player.position.x,ob.z-player.position.z);if(d3>28)continue;
  tmpV.copy(ob.anchor);tmpV.project(camera);if(tmpV.z>1)continue;const sx=(tmpV.x*0.5+0.5)*innerWidth,sy=(-tmpV.y*0.5+0.5)*innerHeight;
  const r=Math.max(46,Math.min(120,900/Math.max(3,d3)));const d=Math.hypot(sx-x,(sy-y)*0.8);if(d>r)continue;const sc=d-(targets.includes(ob)?25:0)+d3*1.5;if(sc<bd){bd=sc;best=ob}}
 return best}
function tapWorld(x,y){const ob=pickAt(x,y);if(!ob)return false;const d=edgeDist(ob,player.position.x,player.position.z);
 if(d<2.4){interact(ob,true)}else{autoWalk={ob,until:clock3.elapsedTime+12,last:d,lt:clock3.elapsedTime};toast(esc(TP('walkTo'))+' '+esc(ob.kind==='npc'?(ob.name||''):tPlain(wordIn(ob.words[0],LT).w)),'')}return true}

// Weiterspielen: Liegt das aktuelle Ziel woanders und ist hier nichts markiert, an einen passenden Ort setzen
function resumeSpot(){const s=STEP();if(!s||targets.length||S.story.fin)return;let ob=null;
 if(s.at)ob=OBJS.find(o=>s.at[0]==='#'?o.o.tag===s.at.slice(1):o.words.includes(s.at));else if(s.f)ob=OBJS.find(o=>o.kind!=='npc'&&o.words.includes(s.f));else if(s.talk)ob=NPCS.find(n=>n.npc===s.talk);
 if(!ob||ob.reg===curReg.id||ob.reg==='bus'||ob.reg==='tren')return;if(s.go&&regionUnlocked(curReg.id))return;const sp=spotNear(ob);if(sp){teleport(sp[0],sp[1],sp[2]);refreshTargets()}}

// ===== Aktionen: passende Bewegung, Gegenstand in der Hand, kleine Effekte =====
// Jede Aufgabe („Gieß die Blumen“, „Trink …“, „Hämmere …“) bekommt eine eigene Pose.
// Eintrag: [Pose, Requisit, Effekt, Reaktion des Objekts]
const KEYPOSE={
 'el despertador':['press',0,'sparkle','shake'],'el armario':['open',0,0,'shake'],'la carta':['read','paper'],'el cuadro':['look'],'la llave':['take','obj','sparkle','hide'],
 'la fuente':['drinkbow',0,'drops'],'el naranjo':['lookup',0,'sparkle'],'el banco':['sit'],'la paloma':['wave'],'el buzón':['take','paper',0,'shake'],
 'el puesto':['look'],'la naranja':['take','obj','sparkle','hide'],'la fresa':['take','obj','sparkle','hide'],'la sandía':['lift','obj','sparkle','hide'],
 'la mesa':['point'],'la silla':['sit'],'la taza':['drink','cup'],
 'la barra de pan':['take','obj','sparkle','hide'],'el cruasán':['eat','obj',0,'hide'],'pagar':['pay','coin','sparkle'],
 'el parque':['cheer',0,'sparkle'],'la regadera':['water','can','drops'],'el rosal':['smell',0,'hearts'],'la oruga':['crouch'],'la mariposa':['reach',0,'sparkle'],'la rosa':['crouch',0,'hearts'],
 'la estantería':['reach'],'leer':['read','book'],'el planeta':['look'],'el telescopio':['scope',0,'sparkle'],
 'la pizarra':['look'],'la tiza':['write','chalk'],'el pupitre':['touch'],'el dibujo':['look'],'el recreo':['ring','bell','notes','shake'],
 'la tortilla':['eat','fork'],'el gazpacho':['drink','bowl'],'el jamón':['look'],'compartir':['offer'],'la servilleta':['take','obj',0,'hide'],
 'la portada':['cheer',0,'sparkle'],'el farolillo':['lookup'],'la caseta':['look'],'bailar':['dance',0,'notes'],'el churro':['eat','churro'],'la noria':['cheer',0,'sparkle'],
 'la parada de autobús':['wait'],'el asiento':['sit'],'la ventanilla':['look'],'el timbre':['press',0,0,'shake'],
 'la playa':['cheer',0,'sparkle'],'la bandera':['lookup'],'nadar':['swim',0,'splash'],'la concha':['listen','obj',0,'hide'],'el castillo de arena':['crouch'],'la gaviota':['lookup'],
 'el puerto':['look'],'la red':['pull',0,0,'shake'],'el ancla':['look'],'la balsa':['point'],'pescar':['fish','rod','splash'],'la isla':['scope','spyglass'],
 'el faro':['lookup'],'la escalera':['climb'],'el horizonte':['look'],'la brújula':['hold','obj'],
 'el molino':['lookup'],'el campo de trigo':['cheer'],'el manzano':['lookup',0,'sparkle'],
 'la vaca':['pet',0,'hearts'],'el cordero':['pet',0,'hearts'],'la gallina':['crouch'],'atar':['tie',0,0,'shake'],'la hierba':['sitground'],
 'la estación':['look'],'el andén':['wait'],'la maleta':['crouch'],'la taquilla':['pay','coin'],
 'el equipaje':['liftup','box'],'el paisaje':['look'],'el túnel':['surprised'],'el vagón':['point'],
 'el sendero':['cheer'],'la cascada':['look'],'la cabra':['point'],'escalar':['climb'],'el mirador':['sitground'],'la nieve':['crouch',0,'snow'],
 'el pico':['look'],'el águila':['lookup'],'gritar':['shout'],'el eco':['listen'],
 'la duna':['climb'],'el avión':['look'],'el martillo':['pickup','hammer',0,'hide'],'el motor':['hammer','hammer','sparks','shake'],
 'el pozo':['pull','bucket','drops'],'el muro':['look'],'el observatorio':['lookup'],
 'el asteroide':['look'],'el volcán':['sweep','broom','dust'],'apagado':['look'],'el brote':['pull',0,'dust'],'el baobab':['lookup'],'la puesta de sol':['sit'],
 'la campana de cristal':['pickup','obj',0,'hide'],'el biombo':['push',0,0,'shake'],
 'el manto':['look'],'el trono':['bow'],'la corona':['point'],'saludar':['tiphat'],'la botella':['look'],'vacío':['look'],
 'el papel':['read','paper'],'el cajón':['open',0,0,'shake'],'la estrella':['reach',0,'sparkle'],'el farol':['light',0,'sparkle'],'el minuto':['look'],
 'el mapa':['look'],'apuntar':['write','pen'],
 'el plano':['look'],'el atasco':['look'],'el cruce':['wait'],'el peatón':['cross'],'la acera':['stroll'],'el edificio':['lookup'],
 'el ascensor':['press'],'la calefacción':['warm'],'el compañero de piso':['knock',0,0,'shake'],'el contrato':['read','paper'],'firmar':['write','pen'],
 'pesado':['open',0,0,'shake'],'el destornillador':['pickup','screwdriver',0,'hide'],'las instrucciones':['read','paper'],'montar':['screw','screwdriver','sparkle','shake'],
 'colgar':['liftup',0,0,'shake'],'la bombilla':['reach',0,'sparkle'],'el enchufe':['crouch',0,'sparkle'],
 'el carro':['push'],'la sección':['look'],'la oferta':['look'],'la marca':['hold','box'],'la fecha de caducidad':['hold','obj'],'congelado':['take','obj',0,'hide'],'la cola':['wait'],
 'la cita previa':['take','paper'],'el trámite':['look'],'el formulario':['take','paper'],'rellenar':['write','pen'],'el pasaporte':['show','card'],'la firma':['write','pen'],'el certificado':['take','paper','sparkle'],
 'la contraseña':['type'],'la tarjeta':['take','card'],'el cajero automático':['type',0,'sparkle'],'ahorrar':['look'],'gastar':['read','paper'],
 'el escaparate':['look'],'el puesto de trabajo':['read'],'el currículum':['place','paper'],
 'el pedido':['open',0,0,'shake'],'la novedad':['place','book'],'equivocarse':['think'],'el descanso':['drink','cup'],
 'la máquina':['type'],'el abono':['pay','card'],'el torno':['show','card','sparkle'],'la línea':['look'],'la hora punta':['wait'],'empujar':['stroll'],
 'la tarjeta sanitaria':['show','card'],'la cita':['look'],'la sala de espera':['sit'],'la fiebre':['thermo','thermo'],
 'las rebajas':['look'],'el abrigo':['take'],'el jersey':['look'],'probarse':['dress'],'quedar bien':['pose',0,'sparkle'],
 'el hombro':['touch'],'la rodilla':['crouch'],'estirar':['stretch'],'entrenar':['run'],'sudar':['drink','bottle'],'el esfuerzo':['weights','dumbbell'],
 'invitar':['read','paper'],'la cena':['place','plate'],'el invitado':['wave'],'el recuerdo':['look'],'el brindis':['toast','glass','sparkle'],
 'el aumento':['read','paper'],'los gastos':['read','book'],'el presupuesto':['type'],'la crisis':['read','paper'],'el cierre':['take','paper',0,'shake'],
 'la emisora':['look'],'el micrófono':['speak','mic'],'el oyente':['phone','phone'],'la campaña':['look'],'las redes sociales':['phonetype','phone','hearts'],
 'el medio ambiente':['cheer'],'la contaminación':['pickup','bottle','drops'],'el plástico':['throw','bottle',0,'shake'],'el vidrio':['throw','bottle',0,'shake'],'reciclar':['throw','paper',0,'shake'],
 'la energía':['lookup'],'el carril bici':['stroll'],
 'la denuncia':['write','pen'],'describir':['describe'],'la pista':['look'],
 'discutir':['listen'],'la ventaja':['look'],'el inconveniente':['look'],'votar':['place','paper',0,'shake'],'la mayoría':['cheer',0,'sparkle'],
 'organizar':['look'],'la entrada':['stroll'],'el evento':['look'],'el escenario':['wave',0,'sparkle'],'el público':['wave'],'el hogar':['lean']};
// Tätigkeitswörter an Gegenständen (auch außerhalb der Aufgaben)
const ACTPOSE={sentarse:['sit'],descansar:['sit'],esperar:['wait'],leer:['read','book'],encender:['light',0,'sparkle'],regar:['water','can','drops'],dibujar:['write','chalk'],
 volar:['wave'],vestirse:['dress'],ver:['look'],tumbarse:['lie'],dormir:['lie'],tirar:['throw','paper',0,'shake'],subir:['climb'],saludar:['wave'],sacar:['pull','bucket','drops'],
 repetir:['listen'],reparar:['hammer','hammer','sparks','shake'],plantar:['crouch',0,'dust'],pescar:['fish','rod','splash'],pasear:['stroll'],parar:['press',0,0,'shake'],
 pagar:['pay','coin','sparkle'],oler:['smell',0,'hearts'],mover:['push'],mandar:['take','paper',0,'shake'],lavarse:['wash',0,'drops'],lavar:['wash',0,'drops'],ducharse:['wash',0,'drops'],
 jugar:['cheer'],hornear:['open',0,0,'shake'],gritar:['shout'],escribir:['write','pen'],escalar:['climb'],despertarse:['press',0,0,'shake'],deshollinar:['sweep','broom','dust'],
 desayunar:['eat','cup'],cruzar:['cross'],cortar:['cut','knife'],contar:['count'],cocinar:['stir','spoon'],beber:['drink','cup'],bailar:['dance',0,'notes'],atar:['tie'],
 arrancar:['pull',0,'dust'],apuntar:['write','pen']};
const POSE_T={sit:0,sitground:0,lie:0,dance:2.6,swim:2.6,climb:2.2,hammer:2.4,sweep:2.4,water:2.4,run:2.4,weights:2.4,stretch:2.2,write:2.2,read:2.2,type:2,fish:2.6,pull:2.2,
 wait:2.2,cross:2,stroll:1.8,shout:1.8,eat:2,drink:1.9,drinkbow:1.9,dress:2.2,pose:2.2,describe:2,speak:2.2,phone:2.2,phonetype:2.2,wash:2,stir:2,cut:2,tie:2,pet:2,screw:2.2,warm:2};
let actT0=0,actPose='',actProp=null,actSpec=null,actHit=0;const FXL=[],OFX=[];
// ---------- Requisiten ----------
function propMesh(kind,ob){const g=grp();
 switch(kind){
  case'can':part(g,'c',[0.07,0.08,0.13,12],0x4fae5b,[0,0,0.05]);part(g,'c',[0.012,0.018,0.16,6],0x4fae5b,[0,0.05,0.16],[1.0,0,0]);part(g,'t',[0.04,0.01,6,12,PI],0x3d8a49,[0,0.06,-0.02],[0,PI/2,0]);break;
  case'cup':part(g,'c',[0.05,0.04,0.07,12],0xffffff,[0,0,0.05]);part(g,'t',[0.025,0.008,6,10],0xffffff,[0.05,0,0.05],[0,0,0]);break;
  case'glass':part(g,'c',[0.035,0.02,0.08,10],0xd8f0ff,[0,0.04,0.04]);part(g,'c',[0.01,0.01,0.06,6],0xd8f0ff,[0,-0.02,0.04]);part(g,'c',[0.03,0.03,0.01,10],0xd8f0ff,[0,-0.05,0.04]);break;
  case'bowl':part(g,'h',[0.07,PI/2],0xf3e1b5,[0,0,0.05],[PI,0,0]);part(g,'c',[0.06,0.06,0.01,12],0xd9534f,[0,0,0.05]);break;
  case'bottle':part(g,'c',[0.035,0.035,0.14,10],0x6fd0e8,[0,0.02,0.04]);part(g,'c',[0.015,0.02,0.04,8],0x6fd0e8,[0,0.11,0.04]);break;
  case'book':part(g,'b',[0.2,0.02,0.15],0xc94f4f,[0,0,0.08]);part(g,'b',[0.18,0.022,0.13],0xfff6e0,[0,0.004,0.08]);break;
  case'paper':part(g,'b',[0.14,0.004,0.18],0xfff6e0,[0,0,0.08]);break;
  case'card':part(g,'b',[0.1,0.006,0.065],0x2f6fd6,[0,0,0.06]);break;
  case'coin':part(g,'c',[0.03,0.03,0.008,12],C.gold,[0,0,0.04],[PI/2,0,0]);break;
  case'pen':case'chalk':part(g,'c',[0.008,0.008,0.14,6],kind==='pen'?0x2f4fd6:0xffffff,[0,-0.03,0.04],[0.3,0,0]);break;
  case'hammer':part(g,'c',[0.012,0.012,0.22,6],C.woodD,[0,0,0.05],[PI/2,0,0]);part(g,'b',[0.1,0.045,0.045],C.metal,[0,0,0.16]);break;
  case'broom':part(g,'c',[0.012,0.012,0.6,6],C.wood,[0,-0.05,0.05]);part(g,'k',[0.08,0.16,8],0xe8c070,[0,-0.38,0.05]);break;
  case'rod':part(g,'c',[0.01,0.006,0.9,6],C.woodD,[0,0,0.45],[PI/2,0,0]);break;
  case'phone':part(g,'b',[0.06,0.11,0.012],0x26262e,[0,0,0.04]);part(g,'b',[0.05,0.09,0.002],0x5ab0ea,[0,0,0.047]);break;
  case'mic':part(g,'c',[0.012,0.012,0.12,6],0x26262e,[0,0,0.04]);part(g,'s',[0.03,10,8],0x888888,[0,0.08,0.04]);break;
  case'dumbbell':part(g,'c',[0.012,0.012,0.16,6],C.metal,[0,0,0.04],[0,0,PI/2]);part(g,'c',[0.04,0.04,0.04,10],0x26262e,[0.08,0,0.04],[0,0,PI/2]);part(g,'c',[0.04,0.04,0.04,10],0x26262e,[-0.08,0,0.04],[0,0,PI/2]);break;
  case'spyglass':part(g,'c',[0.025,0.035,0.22,10],C.gold,[0,0,0.1],[PI/2,0,0]);break;
  case'bucket':part(g,'c',[0.07,0.055,0.1,10],0x9a6a44,[0,-0.06,0.04]);break;
  case'screwdriver':part(g,'c',[0.018,0.018,0.07,8],0xd9534f,[0,0,0.04]);part(g,'c',[0.006,0.006,0.1,6],C.metal,[0,-0.08,0.04]);break;
  case'bell':part(g,'k',[0.06,0.08,10],C.gold,[0,-0.04,0.04],[PI,0,0]);part(g,'c',[0.01,0.01,0.06,6],C.woodD,[0,0.03,0.04]);break;
  case'thermo':part(g,'c',[0.008,0.008,0.12,6],0xffffff,[0,0,0.05],[PI/2,0,0]);part(g,'s',[0.012,6,6],0xd9534f,[0,0,0.11]);break;
  case'box':part(g,'b',[0.28,0.2,0.22],0xc9a46a,[0,0,0.12]);break;
  case'plate':part(g,'c',[0.12,0.1,0.02,16],0xffffff,[0,0,0.1]);part(g,'s',[0.06,8,6],0xf2c14e,[0,0.03,0.1],null,[1,0.4,1]);break;
  case'fork':part(g,'c',[0.006,0.006,0.13,6],C.metal,[0,0,0.05],[0.4,0,0]);break;
  case'knife':part(g,'b',[0.012,0.02,0.15],C.metal,[0,0,0.08]);break;
  case'spoon':part(g,'c',[0.006,0.006,0.15,6],C.metal,[0,-0.04,0.04]);break;
  case'churro':part(g,'c',[0.015,0.015,0.2,8],0xd9a35a,[0,0.02,0.06],[0.5,0,0]);break;
  case'obj':{if(!ob||!ob.g)return null;const box=new THREE.Box3().setFromObject(ob.g),sz=box.getSize(new THREE.Vector3());const m=Math.max(sz.x,sz.y,sz.z);if(!(m>0)||m>1.6)return null;
   const c=ob.g.clone(true);c.position.set(0,0,0);c.rotation.set(0,0,0);const k=0.34/m;c.scale.multiplyScalar(k);const ctr=box.getCenter(new THREE.Vector3()).sub(ob.g.position).multiplyScalar(k);c.position.set(-ctr.x,-ctr.y,0.06-ctr.z);c.userData={};g.add(c);break}
  default:return null}
 return g}
function setProp(kind,ob){if(actProp){actProp.parent&&actProp.parent.remove(actProp);actProp=null}if(!kind||!pRig)return;const p=propMesh(kind,ob);if(!p)return;p.position.set(0,-0.34,0.02);if(kind!=='obj'&&kind!=='broom'&&kind!=='rod')p.scale.setScalar(1.7);p.visible=false;pRig.armR.add(p);actProp=p}
// ---------- Effekte ----------
const FXC={sparkle:[0xffe066,0xfff3b0,0xffb3d9],drops:[0x6fc8f2,0x9fdcff],sparks:[0xffa040,0xffe066],dust:[0xd8c7a0,0xbfb59e],hearts:[0xff7aa8,0xff4f7f],notes:[0x7a6cf0,0x4fb0ff,0xff7aa8],splash:[0xbfeaff,0xffffff],snow:[0xffffff,0xe8f4ff]};
function fx(kind,pos,n){if(!kind||!scene)return;const cs=FXC[kind]||FXC.sparkle;n=n||({drops:10,sparks:12,dust:10,splash:14,snow:12}[kind]||9);
 for(let i=0;i<n;i++){const m=new THREE.Mesh(geo(kind==='sparkle'||kind==='sparks'?'o':'s',kind==='sparkle'||kind==='sparks'?[0.05]:[0.04,6,5]),M(cs[i%cs.length]));m.position.copy(pos);
  const a=Math.random()*PI*2,sp=0.6+Math.random()*1.2;let v;
  if(kind==='drops')v=new THREE.Vector3(Math.cos(a)*0.3,-0.4-Math.random(),Math.sin(a)*0.3);
  else if(kind==='sparks'||kind==='splash')v=new THREE.Vector3(Math.cos(a)*sp,1.5+Math.random()*1.5,Math.sin(a)*sp);
  else if(kind==='dust')v=new THREE.Vector3(Math.cos(a)*sp,0.3+Math.random()*0.5,Math.sin(a)*sp);
  else v=new THREE.Vector3(Math.cos(a)*0.4,0.8+Math.random()*0.9,Math.sin(a)*0.4);
  m.userData={v,life:0.9+Math.random()*0.5,age:0,g:(kind==='drops'||kind==='sparks'||kind==='splash')?6:(kind==='dust'?1:-0.2)};m.castShadow=false;scene.add(m);FXL.push(m)}}
function handPos(){const v=new THREE.Vector3(0,-0.36,0.06);if(pRig&&pRig.armR)pRig.armR.localToWorld(v);else v.copy(player.position);return v}
function objPos(ob){const v=new THREE.Vector3(ob.x,(ob.g?ob.g.position.y:0)+Math.min(ob.o.h||1.2,2)*0.7,ob.z);return v}
function actUpdate(t,dt){
 for(let i=FXL.length-1;i>=0;i--){const m=FXL[i],u=m.userData;u.age+=dt;u.v.y-=u.g*dt;m.position.addScaledVector(u.v,dt);m.rotation.y+=dt*4;const k=1-u.age/u.life;m.scale.setScalar(Math.max(0.01,k));if(u.age>=u.life){scene.remove(m);FXL.splice(i,1)}}
 for(let i=OFX.length-1;i>=0;i--){const f=OFX[i],g=f.g,e=t-f.t0;if(e<0)continue;
  if(f.kind==='shake'){const k=Math.max(0,1-e/0.9);g.rotation.z=f.rz+Math.sin(e*40)*0.06*k;g.rotation.x=f.rx+Math.cos(e*33)*0.03*k;if(e>0.9){g.rotation.z=f.rz;g.rotation.x=f.rx;OFX.splice(i,1)}}
  else if(f.kind==='hide'){let s=1;if(e>0.35&&e<0.6)s=1-(e-0.35)/0.25;else if(e>=0.6&&e<4.5)s=0;else if(e>=4.5)s=Math.min(1,(e-4.5)/0.5);g.scale.copy(f.s0).multiplyScalar(Math.max(0.001,s));if(e>5){g.scale.copy(f.s0);OFX.splice(i,1)}}}
 // Requisit zeigen, solange die Aktion läuft; Effekte im Takt der Bewegung
 if(actProp){const ph=t-actT0;actProp.visible=actT>t&&ph>(['take','pickup','lift','listen','hold','eat'].includes(actPose)?0.45:0.05);if(actT<=t){actProp.parent&&actProp.parent.remove(actProp);actProp=null}
  else if(actPose==='throw'&&ph>0.75)actProp.visible=false;
  else if(actPose==='water'&&actProp.visible){actProp.rotation.x=-0.5-Math.min(0.6,ph*0.8)}}
 if(actSpec&&actT>t){const ph=t-actT0,k=actSpec[2];
  if(k==='drops'&&(actPose==='water'||actPose==='wash'||actPose==='pull'||actPose==='pickup')&&ph>0.5&&Math.floor(ph*8)!==actHit){actHit=Math.floor(ph*8);fx('drops',handPos().add(new THREE.Vector3(0,-0.05,0)),2)}
  if(k==='sparks'&&actPose==='hammer'){const n=Math.floor(ph*11/(PI*2)+0.25);if(n!==actHit){actHit=n;fx('sparks',actSpec.at||handPos(),6);if(S.sound&&typeof tick==='function')tick()}}
  if(k==='dust'&&actPose==='sweep'&&Math.floor(ph*3)!==actHit){actHit=Math.floor(ph*3);fx('dust',actSpec.at||handPos(),6)}
  if(k==='notes'&&Math.floor(ph*2)!==actHit){actHit=Math.floor(ph*2);fx('notes',player.position.clone().add(new THREE.Vector3(0,1.6,0)),3)}
  if(k==='splash'&&Math.floor(ph*3)!==actHit){actHit=Math.floor(ph*3);fx('splash',actSpec.at||handPos(),5)}}}
// ---------- Posen ----------
function applyPose(R,pose,ph,t){if(!pose)return;const sn=Math.sin,ab=Math.abs,cl=x=>Math.max(0,Math.min(1,x)),io=cl(ph*4)*cl((actT-clock3.elapsedTime)*4+0.0001);
 const crouch=k=>{R.body.position.y-=0.16*k;R.legL.rotation.x=R.legR.rotation.x=-0.9*k;R.body.rotation.x+=0.15*k};
 const both=(x,z)=>{R.armR.rotation.x=R.armL.rotation.x=x;R.armR.rotation.z=z;R.armL.rotation.z=-z};
 const toMouth=()=>{R.armR.rotation.x=-1.85;R.armR.rotation.z=-0.22};
 switch(pose){
  case'look':R.head.rotation.x=0.05;R.armR.rotation.x=-1.45;R.armR.rotation.z=0.35;R.head.rotation.y=sn(ph*1.6)*0.2;R.body.rotation.x=0.06;break;
  case'lookup':R.head.rotation.x=-0.5;R.body.rotation.x=-0.1;R.armR.rotation.x=-2.4;R.armR.rotation.z=0.55;break;
  case'point':R.armR.rotation.x=-1.55;R.armR.rotation.z=0.05;R.head.rotation.x=0.05;break;
  case'take':{const r=cl(ph/0.45);R.body.rotation.x=0.3*(ph<0.6?r:cl(1-(ph-0.6)*3));R.armR.rotation.x=ph<0.6?-1.4*r:-1.1;R.armR.rotation.z=ph<0.6?0.1:-0.2;R.head.rotation.x=0.25;break}
  case'pickup':{const d=ph<0.7?cl(ph/0.35):cl(1-(ph-0.7)*2.5);crouch(d);R.body.rotation.x+=0.25*d;both(-0.9*d-(ph>0.7?1.0:0),0.05);break}
  case'lift':{const d=ph<0.7?cl(ph/0.35):cl(1-(ph-0.7)*2.5);crouch(d);both(-1.0-(ph>0.7?0.4:0),-0.15);R.body.position.y+=ph>0.7?sn(t*12)*0.01:0;break}
  case'liftup':{const u=cl((ph-0.2)*2);both(-1.2-1.0*u,0.25*u);R.head.rotation.x=-0.35*u;R.body.position.y+=0.04*u;break}
  case'hold':both(-1.0,-0.2);R.head.rotation.x=0.4;break;
  case'drink':toMouth();R.head.rotation.x=-0.3*cl(ph*2);break;
  case'drinkbow':crouch(0.6);R.body.rotation.x+=0.35;both(-1.6,-0.35);R.head.rotation.x=0.2;break;
  case'eat':toMouth();R.armR.rotation.x+=sn(ph*9)*0.25;R.head.rotation.x=sn(ph*9)*0.08;break;
  case'read':both(-1.6,-0.15);R.head.rotation.x=0.12;R.head.rotation.y=sn(ph*1.3)*0.15;break;
  case'write':R.armL.rotation.x=-1.0;R.armL.rotation.z=0.2;R.armR.rotation.x=-1.15+sn(ph*16)*0.1;R.armR.rotation.y=sn(ph*9)*0.25;R.armR.rotation.z=-0.15;R.body.rotation.x=0.18;R.head.rotation.x=0.4;break;
  case'water':R.armR.rotation.x=-1.35+sn(ph*2.5)*0.08;R.body.rotation.x=0.12;R.head.rotation.x=0.3;R.armL.rotation.z=-0.5;break;
  case'hammer':crouch(0.4);R.armR.rotation.x=-1.7+sn(ph*11)*0.85;R.armL.rotation.x=-0.9;R.head.rotation.x=0.35;break;
  case'sweep':both(-0.9,-0.15);R.body.rotation.y=sn(ph*6)*0.45;R.body.rotation.x=0.15;R.head.rotation.x=0.3;break;
  case'pull':crouch(0.35);both(-1.45,-0.1);R.body.rotation.x=-0.25+sn(ph*5)*0.12;R.armR.rotation.x+=sn(ph*5)*0.25;R.armL.rotation.x+=sn(ph*5)*0.25;break;
  case'push':both(-1.5,-0.05);R.body.rotation.x=0.28;{const w=sn(ph*9)*0.5;R.legL.rotation.x=w;R.legR.rotation.x=-w}break;
  case'press':R.armR.rotation.x=-1.5-ab(sn(ph*7))*0.25;R.armR.rotation.z=-0.1;R.body.rotation.x=0.1*ab(sn(ph*7));break;
  case'type':both(-1.35,-0.2);R.armR.rotation.x+=sn(ph*22)*0.07;R.armL.rotation.x+=sn(ph*22+1.6)*0.07;R.head.rotation.x=0.25;break;
  case'ring':R.armR.rotation.x=-2.2;R.armR.rotation.z=0.9+sn(ph*24)*0.3;break;
  case'open':{const u=cl((ph-0.3)*2.5);both(-1.45+u*0.3,0.1+u*0.8);R.body.rotation.x=0.2-u*0.25;break}
  case'offer':{const u=cl((ph-0.2)*2);both(-1.4,0.05+u*0.7);break}
  case'dance':R.body.rotation.y=ph*4.5;R.body.position.y+=ab(sn(ph*9))*0.12;R.armR.rotation.z=2.2+sn(ph*9)*0.4;R.armL.rotation.z=-2.2+sn(ph*9)*0.4;R.legL.rotation.x=sn(ph*9)*0.5;R.legR.rotation.x=-sn(ph*9)*0.5;break;
  case'cheer':R.body.position.y+=ab(sn(ph*7))*0.18*cl(2-ph);R.armR.rotation.z=1.95+sn(ph*14)*0.2;R.armL.rotation.z=-1.95-sn(ph*14)*0.2;R.armR.rotation.x=R.armL.rotation.x=-0.35;R.head.rotation.x=-0.2;break;
  case'wave':R.armR.rotation.z=1.9+sn(ph*12)*0.35;R.armR.rotation.x=-0.3;break;
  case'shout':both(-1.85,-0.35);R.head.rotation.x=-0.35;R.body.rotation.x=-0.12;R.body.position.y+=ab(sn(ph*3))*0.03;break;
  case'listen':R.armR.rotation.x=-0.5;R.armR.rotation.z=2.2;R.head.rotation.z=0.25;R.head.rotation.x=sn(ph*2)*0.05;break;
  case'phone':R.armR.rotation.x=-0.5;R.armR.rotation.z=2.2;R.head.rotation.z=0.2;R.armL.rotation.z=-0.4+sn(ph*4)*0.2;break;
  case'phonetype':R.armR.rotation.x=-1.6;R.armR.rotation.z=-0.25;R.armL.rotation.x=-1.4+sn(ph*18)*0.06;R.armL.rotation.z=0.3;R.head.rotation.x=0.35;break;
  case'speak':R.armR.rotation.x=-1.8;R.armR.rotation.z=-0.25;R.head.rotation.x=sn(ph*8)*0.06;R.armL.rotation.z=-0.5+sn(ph*3)*0.3;break;
  case'describe':R.armR.rotation.x=-1.2+sn(ph*5)*0.3;R.armL.rotation.x=-1.0+sn(ph*4+1)*0.3;R.armR.rotation.z=0.4+sn(ph*3)*0.3;R.armL.rotation.z=-0.4-sn(ph*3)*0.3;R.head.rotation.x=sn(ph*8)*0.05;break;
  case'swim':R.body.rotation.x=1.1;R.body.position.y-=0.25;R.armR.rotation.x=-ph*7;R.armL.rotation.x=-ph*7+PI;R.legL.rotation.x=sn(ph*14)*0.4;R.legR.rotation.x=-sn(ph*14)*0.4;break;
  case'climb':R.armR.rotation.x=-2.5+sn(ph*6)*0.4;R.armL.rotation.x=-2.5-sn(ph*6)*0.4;R.armR.rotation.z=0.6;R.armL.rotation.z=-0.6;R.legL.rotation.x=-0.5+sn(ph*6)*0.5;R.legR.rotation.x=-0.5-sn(ph*6)*0.5;R.body.position.y+=0.05+ab(sn(ph*6))*0.06;R.head.rotation.x=-0.3;break;
  case'crouch':crouch(cl(ph*3));R.body.rotation.x+=0.2;R.armR.rotation.x=-0.8;R.head.rotation.x=0.45;break;
  case'touch':R.armR.rotation.x=-1.25;R.armR.rotation.z=-0.1;R.body.rotation.x=0.12;R.head.rotation.x=0.2;break;
  case'pet':crouch(0.5);R.armR.rotation.x=-1.15+sn(ph*7)*0.15;R.head.rotation.z=0.15;R.head.rotation.x=0.25;break;
  case'smell':R.body.rotation.x=0.4;crouch(0.3);R.head.rotation.x=0.15;R.armR.rotation.x=R.armL.rotation.x=0.25;R.body.position.y+=sn(ph*3)*0.01;break;
  case'scope':both(-1.9,-0.3);R.body.rotation.x=0.1;R.head.rotation.x=-0.05;break;
  case'fish':R.armR.rotation.x=-1.1+(ph>1.4?-ab(sn((ph-1.4)*6))*0.6:0);R.armL.rotation.x=-0.9;R.armL.rotation.z=0.2;R.body.rotation.x=0.05;break;
  case'tie':crouch(0.7);both(-0.95+sn(ph*8)*0.12,-0.2);R.armL.rotation.x+=sn(ph*8+PI)*0.12*2;R.head.rotation.x=0.4;break;
  case'wait':R.armL.rotation.x=-1.4;R.armL.rotation.z=0.25;R.head.rotation.x=0.3*(ph<1.1?1:0);R.legR.rotation.x=ab(sn(ph*8))*-0.15;R.head.rotation.y=ph>1.1?sn((ph-1.1)*3)*0.4:0;break;
  case'stroll':{const w=sn(ph*9)*0.5;R.legL.rotation.x=w;R.legR.rotation.x=-w;R.armL.rotation.x=-w*0.8;R.armR.rotation.x=w*0.8;R.body.position.y+=ab(sn(ph*9))*0.05;break}
  case'run':{const w=sn(ph*15)*0.8;R.legL.rotation.x=w;R.legR.rotation.x=-w;R.armL.rotation.x=-w;R.armR.rotation.x=w;R.body.position.y+=ab(sn(ph*15))*0.08;R.body.rotation.x=0.12;break}
  case'cross':R.head.rotation.y=ph<0.6?0.8:ph<1.2?-0.8:0;if(ph>1.2){const w=sn(ph*9)*0.5;R.legL.rotation.x=w;R.legR.rotation.x=-w}break;
  case'bow':{const b=sn(cl(ph/1.4)*PI);R.body.rotation.x=0.5*b;R.armR.rotation.x=R.armL.rotation.x=0.1*b;break}
  case'tiphat':{const b=sn(cl(ph/1.6)*PI);R.body.rotation.x=0.4*b;R.armR.rotation.z=0.25+1.7*cl(ph*3)*(ph<1.0?1:cl(1.6-(ph-1.0)*2));R.armR.rotation.x=-0.6;R.armL.rotation.z=-0.25-0.9*b;break}
  case'stretch':both(-0.2,2.0);R.body.rotation.z=sn(ph*3)*0.3;R.body.position.y+=0.03;break;
  case'weights':{const c=ab(sn(ph*4));both(-0.3-c*2.0,-0.1);R.body.position.y-=0.02*c;break}
  case'toast':R.armR.rotation.x=-2.3;R.armR.rotation.z=0.6;R.head.rotation.x=-0.25;R.armL.rotation.z=-0.6;break;
  case'throw':{const w=ph<0.6?-2.8*cl(ph/0.4):-2.8+cl((ph-0.6)/0.15)*1.9;R.armR.rotation.x=w;R.body.rotation.x=ph<0.6?-0.15:0.2;break}
  case'place':{const d=cl((ph-0.2)*2);crouch(0.5*d);both(-1.3+0.4*d,-0.15);R.head.rotation.x=0.35;break}
  case'show':R.armR.rotation.x=-1.65;R.armR.rotation.z=0;R.body.rotation.x=0.08;break;
  case'think':R.armR.rotation.x=-1.85;R.armR.rotation.z=-0.2;R.head.rotation.z=0.18;R.head.rotation.x=-0.1;R.armL.rotation.x=-0.7;R.armL.rotation.z=0.5;break;
  case'knock':R.armR.rotation.x=-1.6+ab(sn(ph*12))*0.3;R.armR.rotation.z=0;R.body.rotation.x=0.08;break;
  case'warm':both(-1.3,-0.15+sn(ph*12)*0.12);R.body.position.y+=sn(ph*24)*0.006;break;
  case'screw':R.armR.rotation.x=-1.3;R.armR.rotation.y=sn(ph*10)*0.7;R.armL.rotation.x=-1.0;R.armL.rotation.z=0.2;R.body.rotation.x=0.15;R.head.rotation.x=0.3;break;
  case'dress':R.armR.rotation.z=0.25+(1+sn(ph*5))*0.9;R.armL.rotation.z=-0.25-(1+sn(ph*5+1.5))*0.9;R.body.rotation.y=sn(ph*2.5)*0.25;break;
  case'pose':R.body.rotation.y=sn(ph*2.8)*0.6;R.armR.rotation.z=1.1;R.armR.rotation.x=0.3;R.armL.rotation.z=-0.5;R.head.rotation.x=-0.1;break;
  case'thermo':toMouth();R.head.rotation.x=0.1;R.armL.rotation.x=-0.2;break;
  case'surprised':R.armR.rotation.z=1.5;R.armL.rotation.z=-1.5;R.armR.rotation.x=R.armL.rotation.x=-0.4;R.head.rotation.x=-0.2;R.body.position.y+=ph<0.4?sn(ph/0.4*PI)*0.15:0;break;
  case'lean':R.body.rotation.x=0.28;both(-1.35,-0.15);R.head.rotation.x=-0.1;break;
  case'light':R.armR.rotation.x=-2.5;R.armR.rotation.z=0.55;R.body.position.y+=0.05;R.head.rotation.x=-0.45;break;
  case'reach':R.armR.rotation.x=-2.5;R.armR.rotation.z=0.55;R.body.position.y+=0.06+sn(ph*5)*0.02;R.head.rotation.x=-0.4;break;
  case'wash':both(-1.25,-0.25+sn(ph*14)*0.12);R.body.rotation.x=0.2;R.head.rotation.x=0.3;break;
  case'stir':R.armR.rotation.x=-1.3+sn(ph*7)*0.15;R.armR.rotation.y=Math.cos(ph*7)*0.3;R.armL.rotation.x=-0.9;R.head.rotation.x=0.35;R.body.rotation.x=0.1;break;
  case'cut':R.armR.rotation.x=-1.2+ab(sn(ph*9))*0.35;R.armL.rotation.x=-1.0;R.armL.rotation.z=0.25;R.head.rotation.x=0.4;R.body.rotation.x=0.15;break;
  case'count':R.armR.rotation.x=-1.6-ab(sn(ph*6))*0.6;R.armR.rotation.y=sn(ph*3)*0.4;R.head.rotation.x=-0.3;break;
  case'act':R.armR.rotation.x=-1.2+sn(t*10)*0.2;R.armL.rotation.x=-1.0;break}
 // kurze Chibi-Arme bei Aktionen etwas länger, sonst verschwinden die Hände hinter dem großen Kopf
 R.armR.scale.setScalar(1+0.45*io);R.armL.scale.setScalar(1+0.45*io);
 // weich ein- und ausblenden, damit nichts ruckt
 if(io<1){const f=io;R.armR.rotation.x*=f;R.armL.rotation.x*=f;R.armR.rotation.z=0.25+(R.armR.rotation.z-0.25)*f;R.armL.rotation.z=-0.25+(R.armL.rotation.z+0.25)*f;R.armR.rotation.y*=f;
  R.body.rotation.x*=f;R.body.rotation.y*=f;R.body.rotation.z*=f;R.head.rotation.x*=f;R.head.rotation.y*=f}}
// ---------- Aktion auslösen ----------
function actSpecFor(ob,act,stepKey){return (stepKey&&KEYPOSE[stepKey])||(act&&ACTPOSE[act])||(ob.o.act&&ACTPOSE[ob.o.act])||(ob.words&&ob.words.map(w=>KEYPOSE[w]).find(Boolean))||['point']}
function startAction(ob,act,stepKey){if(!player||!pRig)return;const t=clock3.elapsedTime;const spec=actSpecFor(ob,act,stepKey).slice();const pose=spec[0];
 sitting=false;lying=false;sitLift=0;
 // zum Ding drehen
 const dx=ob.x-player.position.x,dz=ob.z-player.position.z;if(Math.hypot(dx,dz)>0.3)player.userData.head=Math.atan2(dx,dz);
 if(pose==='sit'||pose==='sitground'||pose==='lie'){
  if(pose==='lie')lying=true;else sitting=true;actT=0;actPose='';setProp(null);
  // auf Bank/Stuhl richtig Platz nehmen
  if(pose==='sit'&&ob.g&&ob.o.face&&!ob.o.pad&&!ob.o.travel){const rr=ob.rect?Math.min(ob.rect[0],ob.rect[1])/2:(ob.r||0.4);const ry=ob.g.rotation.y;
   player.position.x=ob.x+Math.sin(ry)*Math.min(0.15,rr*0.3);player.position.z=ob.z+Math.cos(ry)*Math.min(0.15,rr*0.3);player.userData.head=ry;sitLift=0.3}
  fx('sparkle',objPos(ob),5);return}
 actPose=pose;actSpec=spec;actT0=t;actHit=-1;actT=t+(POSE_T[pose]||2.0);actKind=pose;
 spec.at=objPos(ob);setProp(spec[1],ob);
 if(spec[2]&&!['drops','sparks','dust','notes','splash'].includes(spec[2]))setTimeout(()=>fx(spec[2],objPos(ob)),450);
 if(spec[2]==='drops'&&pose==='drinkbow')setTimeout(()=>fx('drops',objPos(ob),8),300);
 if(spec[2]==='notes')fx('notes',player.position.clone().add(new THREE.Vector3(0,1.6,0)),4);
 if(spec[3]&&ob.g&&!OFX.some(f=>f.g===ob.g)){const box=new THREE.Box3().setFromObject(ob.g),sz=box.getSize(new THREE.Vector3());
  if(spec[3]==='hide'){if(Math.max(sz.x,sz.y,sz.z)<1.6)OFX.push({g:ob.g,kind:'hide',t0:t,s0:ob.g.scale.clone()})}
  else OFX.push({g:ob.g,kind:'shake',t0:t+(pose==='throw'?0.75:0.3),rz:ob.g.rotation.z,rx:ob.g.rotation.x})}}
if(typeof KEYPOSE3!=='undefined')Object.assign(KEYPOSE,KEYPOSE3);
