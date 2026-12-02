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
