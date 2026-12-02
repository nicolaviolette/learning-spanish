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
