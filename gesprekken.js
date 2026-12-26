/* w = wijk (0-9). Stap: n = wat de ander zegt [es, nl]; k = kies (eerste is goed, de rest met uitleg); b = bouw de zin; t = typ de zin. */
window.GESPREKKEN = [
{ id: 'portal1', w: 0, t: 'In de lift', wie: 'Señora Carmen', kop: 1, plek: 'Je staat met je koffer in de lift. De buurvrouw stapt in en wil alles weten.', s: [
  { n: ['¡Buenas! ¿Acabas de llegar al edificio?', 'Hoi! Ben je net in het gebouw komen wonen?'], k: [['Sí, vivo en el segundo.', 'Ja, ik woon op de tweede.'], ['Sí, soy en el segundo.', '', 'Waar je bent is estar. Waar je woont is vivir.'], ['De nada, señora.', '', 'Dat is graag gedaan. Ze heeft je nog nergens voor bedankt.']] },
  { n: ['¡Qué bien! ¿Y cómo te llamas?', 'Wat leuk! En hoe heet je?'], k: [['Me llamo Sam. ¿Y usted?', 'Ik heet Sam. En u?'], ['Te llamas Sam.', '', 'Nu vertel je haar dat zíj Sam heet.'], ['Tengo Sam.', '', 'Je hebt geen Sam. Je heet zo: me llamo.']] },
  { n: ['Yo soy Carmen, del tercero. ¿De dónde eres?', 'Ik ben Carmen, van de derde. Waar kom je vandaan?'], b: ['Soy de los Países Bajos.', 'Ik kom uit Nederland.'] },
  { n: ['¡Uy, qué frío! ¿Y hablas español?', 'Oei, wat koud! En spreek je Spaans?'], b: ['Hablo un poco de español.', 'Ik spreek een beetje Spaans.'] },
  { n: ['Pues hablas muy bien. ¡Bueno, hasta luego!', 'Nou, je spreekt het heel goed. Goed, tot ziens!'], k: [['Gracias, hasta luego.', 'Bedankt, tot ziens.'], ['No hasta luego.', '', 'Zo klinkt het alsof je haar nooit meer wilt zien.'], ['Buenas noches, mañana.', '', 'Het is elf uur ’s ochtends.']] }
], slot: 'Carmen vertelt het nu aan het hele gebouw. Je bestaat.' },
{ id: 'portal2', w: 0, t: 'Pakketje voor de buren', wie: 'De bezorger', kop: 2, plek: 'De bel gaat. Iemand praat heel snel.', s: [
  { n: ['¡Buenas! Traigo un paquete para el cuarto, pero no hay nadie.', 'Hoi! Ik heb een pakket voor de vierde, maar er is niemand.'], k: [['Perdona, ¿puedes hablar más despacio?', 'Sorry, kun je langzamer praten?'], ['Vale, soy nadie.', '', 'Heel filosofisch. Maar hij wil gewoon een pakket kwijt.'], ['Encantado, soy un paquete.', '', 'Aangenaam, ik ben een pakket. Bijna.']] },
  { n: ['Claro, perdona. ¿Conoces al vecino del cuarto?', 'Natuurlijk, sorry. Ken je de buurman van de vierde?'], k: [['No, no sé quién es.', 'Nee, ik weet niet wie het is.'], ['No, no soy quién sabe.', '', 'De woorden kloppen, de volgorde niet: no sé quién es.'], ['Sí, es grande el pan.', '', 'Ja, het brood is groot. Mooi om te weten.']] },
  { n: ['¿Puedes coger tú el paquete?', 'Kun jij het pakket aannemen?'], b: ['Vale, no pasa nada.', 'Oké, geen probleem.'] },
  { n: ['¡Genial! ¿Cuándo estás en casa?', 'Top! Wanneer ben je thuis?'], b: ['Hoy estoy en casa por la tarde.', 'Vandaag ben ik ’s middags thuis.'] },
  { n: ['Perfecto. ¡Muchas gracias!', 'Perfect. Heel erg bedankt!'], t: ['De nada', 'Graag gedaan'] }
], slot: 'Het pakket weegt achttien kilo. Je hebt een vriend gemaakt en een hernia.' },
{ id: 'bar1', w: 1, t: 'Je eerste caña', wie: 'Manolo, de ober', kop: 3, plek: 'Een volle bar. De ober kijkt je aan. Dit is het moment.', s: [
  { n: ['¡Buenas! ¿Qué te pongo?', 'Hoi! Wat zal het zijn?'], k: [['¿Me pones una caña, por favor?', 'Mag ik een biertje, alsjeblieft?'], ['Yo soy una caña.', '', 'Je bent nu zelf het biertje.'], ['Quiero un cerveza grande ahora.', '', 'Het is una cerveza. En zo klinkt het als een bevel. Zeg: ¿me pones...?']] },
  { n: ['Marchando. ¿Algo para comer?', 'Komt eraan. Iets te eten?'], b: ['¿Tenéis tortilla con cebolla?', 'Hebben jullie tortilla met ui?'] },
  { n: ['Claro, como tiene que ser. ¿Dentro o en la terraza?', 'Natuurlijk, zoals het hoort. Binnen of op het terras?'], k: [['Fuera, por favor.', 'Buiten, alsjeblieft.'], ['Fuego, por favor.', '', 'Fuego is vuur. De ober zoekt nu de brandblusser.'], ['Fui, por favor.', '', 'Fui is ik ging. Buiten is fuera.']] },
  { n: ['Aquí tienes. ¿Algo más?', 'Alsjeblieft. Nog iets?'], t: ['Nada más, gracias', 'Verder niets, bedankt'] },
  { n: ['¿Qué tal la tortilla?', 'Hoe is de tortilla?'], b: ['Está muy rica, gracias.', 'Hij is heel lekker, bedankt.'] }
], slot: 'Manolo knikt. Dat is in deze bar een staande ovatie.' },
{ id: 'bar2', w: 1, t: 'Wie betaalt?', wie: 'Lucía', kop: 4, plek: 'Einde van de lunch. In Spanje begint nu een gevecht om de rekening.', s: [
  { n: ['¡Qué rico todo! ¿Quieres café?', 'Wat was alles lekker! Wil je koffie?'], b: ['Sí, un cortado, por favor.', 'Ja, een cortado, alsjeblieft.'] },
  { n: ['Yo quiero postre. ¿Compartimos una tarta?', 'Ik wil een toetje. Delen we een taart?'], k: [['Vale, compartimos.', 'Oké, we delen.'], ['Vale, comparto a ti.', '', 'Je deelt háár nu. We delen: compartimos.'], ['No, la tarta es mi amigo.', '', 'De taart is je vriend. Dan moet je hem niet opeten.']] },
  { n: ['Pide tú la cuenta, que yo no veo al camarero.', 'Vraag jij de rekening, want ik zie de ober niet.'], b: ['¿Nos traes la cuenta, por favor?', 'Breng je ons de rekening, alsjeblieft?'] },
  { n: ['¡Ni hablar! Hoy pago yo.', 'Geen sprake van! Vandaag betaal ik.'], k: [['No, no, hoy invito yo.', 'Nee nee, vandaag trakteer ik.'], ['Vale, adiós.', '', 'Kan. Maar je hoort minstens twee keer te protesteren.'], ['No, yo soy invitado.', '', 'Dat zegt: ik ben de gast. Dan betaal je juist niet.']] },
  { n: ['Bueno, vale. ¡La próxima me toca a mí!', 'Nou, oké. De volgende keer ben ik aan de beurt!'], t: ['Vale, gracias', 'Oké, bedankt'] }
], slot: 'Je hebt gewonnen. Dat kostte je 31 euro.' },
{ id: 'mercado1', w: 2, t: 'Bij de groentekraam', wie: 'Paqui', kop: 5, plek: 'Zaterdagochtend. Zes mensen, geen rij, wel regels.', s: [
  { n: ['¿Quién va ahora?', 'Wie is er nu aan de beurt?'], k: [['¿Quién es el último?', 'Wie is de laatste?'], ['¿Quién es el primero?', '', 'Iedereen zegt nu: ik. Vraag naar de laatste.'], ['Yo, yo, yo.', '', 'Zes omaatjes draaien zich om. Dit overleef je niet.']] },
  { n: ['Ahora sí, cariño. Dime.', 'Nu wel, schat. Zeg het maar.'], b: ['¿Me pones medio kilo de tomates?', 'Mag ik een halve kilo tomaten?'] },
  { n: ['¿Los quieres maduros?', 'Wil je rijpe?'], k: [['Sí, son para hoy.', 'Ja, ze zijn voor vandaag.'], ['Sí, soy maduro.', '', 'Je zegt dat jij zelf rijp bent. Gefeliciteerd.'], ['Sí, están por hoy.', '', 'Een doel of bestemming krijgt para.']] },
  { n: ['¿Algo más? Tengo unas fresas riquísimas.', 'Nog iets? Ik heb heerlijke aardbeien.'], b: ['¿Puedo probar una?', 'Mag ik er een proeven?'] },
  { n: ['Claro, cariño, prueba. ¿Te pongo un kilo?', 'Natuurlijk, proef maar. Doe ik je een kilo?'], k: [['No, con medio kilo tengo bastante.', 'Nee, een halve kilo is genoeg.'], ['No, con medio kilo soy bastante.', '', 'Genoeg hebben gaat met tener: tengo bastante.'], ['No, medio kilo me lleva.', '', 'Nu nemen de aardbeien jou mee.']] },
  { n: ['Pues son cuatro con cincuenta.', 'Dat is dan vier vijftig.'], b: ['¿Puedo pagar con tarjeta?', 'Kan ik met de kaart betalen?'] }
], slot: 'Paqui gooit er gratis peterselie bij. Je hoort erbij.' },
{ id: 'mercado2', w: 2, t: 'Past dit?', wie: 'De verkoper', kop: 6, plek: 'Een kledingwinkel in de uitverkoop. Je hebt één shirt gezien.', s: [
  { n: ['Hola, ¿te ayudo en algo?', 'Hoi, kan ik je ergens mee helpen?'], k: [['Gracias, solo estoy mirando.', 'Bedankt, ik kijk alleen even.'], ['Gracias, solo soy mirando.', '', 'Bezig zijn met iets: estar + -ando.'], ['Gracias, solo miro a ti.', '', 'Bedankt, ik kijk alleen naar jou. Oeps.']] },
  { n: ['Perfecto. Hoy todo está al cincuenta por ciento.', 'Prima. Vandaag is alles vijftig procent korting.'], b: ['¿Tenéis esta camisa en otro color?', 'Hebben jullie dit overhemd in een andere kleur?'] },
  { n: ['Sí, en azul y en verde. ¿Qué talla usas?', 'Ja, in blauw en groen. Welke maat heb je?'], b: ['Uso la talla mediana.', 'Ik heb maat medium.'] },
  { n: ['Toma. Los probadores están al fondo.', 'Alsjeblieft. De paskamers zijn achterin.'], k: [['Me queda un poco pequeña.', 'Hij is me een beetje te klein.'], ['Me quedo un poco pequeña.', '', 'Zo blijf je zelf een beetje klein. Het hemd: me queda.'], ['Soy pequeña en la camisa.', '', 'Kleren vallen met quedar: me queda pequeña.']] },
  { n: ['¿Te traigo una talla más?', 'Zal ik een maat groter halen?'], b: ['Sí, por favor. Me gusta mucho.', 'Ja, graag. Ik vind hem heel mooi.'] },
  { n: ['¡Ahora sí! Te queda genial.', 'Nu wel! Hij staat je geweldig.'], t: ['Me la llevo', 'Ik neem hem (het overhemd)'] }
], slot: 'Het was vijftig procent korting, dus je hebt geld verdiend. Zo werkt dat.' },
{ id: 'metro1', w: 3, t: 'Verdwaald in Madrid', wie: 'Een voorbijganger', kop: 7, plek: 'Je telefoon is leeg. Het museum is ergens. Je vraagt het gewoon.', s: [
  { n: ['¿Sí? ¿Te has perdido?', 'Ja? Ben je verdwaald?'], k: [['Sí, ¿por dónde se va al museo?', 'Ja, hoe kom ik bij het museum?'], ['Sí, he perdido el museo.', '', 'Je bent het museum kwijt. Dat is een zaak voor de politie.'], ['Sí, estoy una pérdida.', '', 'Je noemt jezelf een verlies. Zo erg is het niet.']] },
  { n: ['Uf, está un poco lejos. ¿Vas andando?', 'Oef, dat is best ver. Ga je lopend?'], b: ['¿Cuánto se tarda a pie?', 'Hoelang duurt het te voet?'] },
  { n: ['Media hora. Mejor coge la línea uno.', 'Een half uur. Neem liever lijn één.'], k: [['¿Y dónde está la parada?', 'En waar is de halte?'], ['¿Y dónde es la parada?', '', 'Waar iets staat, is estar: ¿dónde está?'], ['¿Y cuándo está la parada?', '', 'Je vraagt wannéér de halte is. Altijd, hoop ik.']] },
  { n: ['Sigue todo recto y gira a la izquierda.', 'Ga rechtdoor en sla linksaf.'], b: ['¿En qué parada me bajo?', 'Bij welke halte stap ik uit?'] },
  { n: ['En Atocha. Y al salir, a la derecha.', 'Bij Atocha. En als je naar buiten gaat, rechts.'], t: ['Muchas gracias', 'Heel erg bedankt'] }
], slot: 'Je bent er. Het is maandagmiddag en je hebt het zelf gevraagd, in het Spaans.' },
{ id: 'metro2', w: 3, t: 'Koffer kwijt', wie: 'De baliemedewerker', kop: 8, plek: 'De band draait. Alle koffers zijn weg. Die van jou was er nooit.', s: [
  { n: ['Buenas tardes, ¿qué ha pasado?', 'Goedemiddag, wat is er gebeurd?'], b: ['Mi maleta no ha llegado.', 'Mijn koffer is niet aangekomen.'] },
  { n: ['Vaya. ¿De dónde viene usted?', 'Och. Waar komt u vandaan?'], k: [['Vengo de Ámsterdam.', 'Ik kom uit Amsterdam.'], ['Voy de Ámsterdam.', '', 'Ergens vandaan komen is venir: vengo de.'], ['Soy Ámsterdam.', '', 'Aangenaam, ik ben Amsterdam.']] },
  { n: ['¿Cómo es la maleta?', 'Hoe ziet de koffer eruit?'], k: [['Es pequeña y verde.', 'Hij is klein en groen.'], ['Está pequeña y verde.', '', 'Hoe iets eruitziet, vast kenmerk: ser.'], ['Es muy simpática.', '', 'Hij is heel aardig. Dat helpt bij het zoeken niet.']] },
  { n: ['¿Dónde se aloja? Se la llevamos allí.', 'Waar verblijft u? We brengen hem daarheen.'], b: ['En un hotel en el centro.', 'In een hotel in het centrum.'] },
  { n: ['Perfecto. Mañana la tiene seguro.', 'Prima. Morgen heeft u hem zeker.'], k: [['¿A qué hora, más o menos?', 'Hoe laat ongeveer?'], ['¿Qué hora es la maleta?', '', 'Hoe laat is de koffer? Kwart voor twaalf.'], ['Mañana soy segura.', '', 'Je zegt dat je morgen veilig bent. Ook fijn.']] }
], slot: 'De koffer komt drie dagen later. Hij is in Oslo geweest. Hij zag er gelukkig uit.' },
{ id: 'piso1', w: 4, t: 'Kamer bekijken', wie: 'De huisbaas', kop: 9, plek: 'De advertentie zei: veel licht, veel karakter. Je ruikt het karakter al.', s: [
  { n: ['Pasa, pasa. Este es el salón. Tiene mucha luz.', 'Kom binnen. Dit is de woonkamer. Er is veel licht.'], k: [['¿Y dónde está la ventana?', 'En waar is het raam?'], ['¿Y dónde es la ventana?', '', 'Plaats van een ding: está.'], ['¿Y quién es la ventana?', '', 'Wie is het raam? Goede vraag, verkeerde vraag.']] },
  { n: ['Bueno... hay una en la cocina.', 'Nou... er is er een in de keuken.'], b: ['¿Cuánto es el alquiler?', 'Hoeveel is de huur?'] },
  { n: ['Quinientos al mes. Una ganga.', 'Vijfhonderd per maand. Een koopje.'], b: ['¿Los gastos están incluidos?', 'Zijn de kosten inbegrepen?'] },
  { n: ['La luz no, el agua sí. Y son dos meses de fianza.', 'Stroom niet, water wel. En het is twee maanden borg.'], k: [['¿Está amueblado el piso?', 'Is het appartement gemeubileerd?'], ['¿Es amueblado el piso?', '', 'Een toestand krijgt estar: está amueblado.'], ['¿Tiene fianza el sofá?', '', 'Heeft de bank borg? De huisbaas denkt erover na.']] },
  { n: ['Sí, con todo. La lavadora funciona... casi siempre.', 'Ja, met alles. De wasmachine werkt... bijna altijd.'], b: ['Me lo tengo que pensar.', 'Ik moet erover nadenken.'] }
], slot: 'Je bent ontsnapt. Zelfs in het Spaans.' },
{ id: 'piso2', w: 4, t: 'De afwas', wie: 'Je huisgenoot Dani', kop: 10, plek: 'Er groeit iets in de pan. Het is tijd voor een gesprek.', s: [
  { n: ['¡Hola! ¿Qué pasa? Tienes mala cara.', 'Hoi! Wat is er? Je kijkt niet blij.'], k: [['Oye, hay que limpiar la cocina.', 'Hé, de keuken moet schoongemaakt worden.'], ['Oye, hay que limpiar tú.', '', 'Hay que heeft geen persoon. Wel zo: tienes que limpiar.'], ['Oye, la cocina limpia.', '', 'De keuken maakt schoon. Was het maar waar.']] },
  { n: ['Ya, ya. Es que he tenido mucho lío.', 'Ja ja. Ik heb het gewoon heel druk gehad.'], b: ['Yo fregué los platos ayer.', 'Ik heb gisteren de afwas gedaan.'] },
  { n: ['¿Ayer? ¿Seguro que no fui yo?', 'Gisteren? Weet je zeker dat ik het niet was?'], k: [['Segurísimo. Hoy te toca a ti.', 'Heel zeker. Vandaag ben jij aan de beurt.'], ['Segurísimo. Hoy tú tocas.', '', 'Nu speelt hij een instrument. Aan de beurt zijn: te toca.'], ['Sí, quizás eres un plato.', '', 'Misschien ben jij een bord. Je begint te winnen.']] },
  { n: ['Vale, vale. ¿Y la basura?', 'Oké, oké. En het vuilnis?'], b: ['La basura la saco yo.', 'Het vuilnis zet ik wel buiten.'] },
  { n: ['Trato hecho. ¿Pedimos una pizza?', 'Afgesproken. Bestellen we een pizza?'], t: ['Vale, venga', 'Oké, vooruit'] }
], slot: 'De pan is weggegooid. Sommige dingen kun je niet redden.' },
{ id: 'plaza1', w: 5, t: 'Afspreken op z’n Spaans', wie: 'Marta', kop: 4, plek: 'Een spraakbericht van drie minuten. De kern: ze wil iets doen.', s: [
  { n: ['¡Oye, hace siglos que no te veo! ¿Quedamos?', 'Hé, ik heb je eeuwen niet gezien! Spreken we af?'], k: [['¡Venga! ¿Te apetece ir al cine?', 'Leuk! Heb je zin om naar de bios te gaan?'], ['¡Venga! ¿Te apetezco el cine?', '', 'Je vraagt nu of ze zin in jóu heeft. Het is ¿te apetece...?'], ['¡Venga! ¿Eres cine?', '', 'Ben jij bioscoop? Diep.']] },
  { n: ['Uf, paso de pelis. Mejor unas cañas.', 'Oef, geen zin in films. Liever een biertje.'], b: ['Me parece bien. ¿A qué hora quedamos?', 'Prima. Hoe laat spreken we af?'] },
  { n: ['A eso de las nueve, en la plaza.', 'Rond negen uur, op het plein.'], k: [['Vale, pero sé puntual.', 'Oké, maar wees op tijd.'], ['Vale, pero eres puntual.', '', 'Dat zegt dat ze al op tijd ís. Een opdracht: sé puntual.'], ['Vale, pero soy las nueve.', '', 'Je bent nu zelf negen uur.']] },
  { n: ['¿Yo? ¡Siempre! ¿Viene tu primo?', 'Ik? Altijd! Komt je neef ook?'], b: ['No sé, a lo mejor viene luego.', 'Ik weet het niet, misschien komt hij later.'] },
  { n: ['Es que me cae genial. ¡Nos vemos!', 'Ik vind hem gewoon heel leuk. Tot dan!'], t: ['¡Hasta luego!', 'Tot straks!'] }
], slot: 'Marta kwam om kwart voor tien. Voor haar doen was dat vroeg.' },
{ id: 'plaza2', w: 5, t: 'Een feest vol onbekenden', wie: 'Javi', kop: 11, plek: 'Een dakterras vol mensen. Jij kent alleen de schaal chips.', s: [
  { n: ['¡Hola! No nos conocemos, ¿no? Soy Javi.', 'Hoi! We kennen elkaar niet, toch? Ik ben Javi.'], k: [['Encantado, soy amigo de Marta.', 'Aangenaam, ik ben een vriend van Marta.'], ['Encantado, estoy amigo de Marta.', '', 'Wie je bent is ser: soy amigo.'], ['Encantado, conozco patatas.', '', 'Aangenaam, ik ken aardappels. Eerlijk is het wel.']] },
  { n: ['¡Qué guay! ¿Y de qué la conoces?', 'Wat leuk! En waar ken je haar van?'], b: ['La conocí en un viaje.', 'Ik heb haar op reis leren kennen.'] },
  { n: ['¿Lo estás pasando bien?', 'Heb je het naar je zin?'], b: ['Sí, me lo estoy pasando genial.', 'Ja, ik heb het geweldig naar mijn zin.'] },
  { n: ['¿Te gusta esta música?', 'Vind je deze muziek leuk?'], k: [['La verdad es que me mola mucho.', 'Eerlijk gezegd vind ik het heel tof.'], ['La verdad es que molo mucho.', '', 'Nu zeg je dat jij heel tof bent. Klopt, maar toch.'], ['La verdad es que me molan mucho.', '', 'La música is enkelvoud: me mola.']] },
  { n: ['¿Bailamos?', 'Dansen we?'], k: [['Venga, pero bailo fatal.', 'Vooruit, maar ik dans vreselijk.'], ['Venga, pero bailas fatal.', '', 'Je beledigt hem nu, voordat hij begonnen is.'], ['No, soy una silla.', '', 'Nee, ik ben een stoel. Creatief excuus.']] }
], slot: 'Je bent om vijf uur thuis. In Spanje heet dat: op tijd weg.' },
{ id: 'farmacia1', w: 6, t: 'Verbrand', wie: 'De apotheker', kop: 8, plek: 'Eén uurtje zon, dacht je. Je hebt nu de kleur van een gamba.', s: [
  { n: ['¡Madre mía! ¿Qué te ha pasado?', 'Lieve hemel! Wat is er met jou gebeurd?'], b: ['Me quedé dormido en la playa.', 'Ik ben op het strand in slaap gevallen.'] },
  { n: ['¿Te has echado crema?', 'Heb je je ingesmeerd?'], k: [['No, se me olvidó.', 'Nee, dat ben ik vergeten.'], ['No, me olvidó.', '', 'Dat zegt: hij is mij vergeten. Het is se me olvidó.'], ['Sí, en la tostada.', '', 'Ja, op mijn toast. Daar ging het mis.']] },
  { n: ['Ya veo. ¿Te duele mucho?', 'Dat zie ik. Doet het veel pijn?'], k: [['Me duelen los hombros.', 'Mijn schouders doen pijn.'], ['Me duele los hombros.', '', 'Los hombros is meervoud: me duelen.'], ['Duelo mis hombros.', '', 'Doler werkt als gustar: me duele, me duelen.']] },
  { n: ['Ponte esta crema cada seis horas.', 'Smeer deze crème elke zes uur.'], b: ['¿Tiene algo para el dolor?', 'Heeft u iets tegen de pijn?'] },
  { n: ['Sí. Bebe mucha agua y no tomes el sol.', 'Ja. Drink veel water en ga niet in de zon.'], b: ['Vale, no vuelvo a hacerlo.', 'Oké, ik doe het nooit meer.'] }
], slot: 'Morgen lig je er weer. Maar dan onder een sombrilla.' },
{ id: 'farmacia2', w: 6, t: 'Een vriend heeft het zwaar', wie: 'Álex', kop: 12, plek: 'Álex kijkt al tien minuten naar zijn koffie. Die is koud.', s: [
  { n: ['Perdona, es que estoy agobiado.', 'Sorry, ik zit er gewoon doorheen.'], k: [['¿Qué te pasa? Cuéntame.', 'Wat is er? Vertel.'], ['¿Qué pasas? Cuenta me.', '', 'Het is ¿qué te pasa? en cuéntame, aan elkaar.'], ['Qué bien, yo también.', '', 'Wat fijn, ik ook. Niet je beste moment als vriend.']] },
  { n: ['El trabajo, el piso, mi ex... todo.', 'Mijn werk, het huis, mijn ex... alles.'], b: ['Lo siento mucho. ¿Te puedo ayudar?', 'Wat erg voor je. Kan ik je helpen?'] },
  { n: ['No sé. Es que no duermo.', 'Ik weet het niet. Ik slaap gewoon niet.'], k: [['Quizás necesitas descansar.', 'Misschien heb je rust nodig.'], ['Quizás necesitas despedir.', '', 'Despedir is ontslaan. Uitrusten is descansar.'], ['Quizás eres un sueño.', '', 'Misschien ben jij een droom. Lief, maar te vroeg.']] },
  { n: ['Ya. Me da vergüenza hablar de esto.', 'Ja. Ik schaam me om hierover te praten.'], b: ['No te preocupes, para eso estamos.', 'Maak je geen zorgen, daar zijn we voor.'] },
  { n: ['Gracias, de verdad. Me siento mejor.', 'Echt bedankt. Ik voel me beter.'], t: ['Me alegro mucho', 'Daar ben ik heel blij om'] }
], slot: 'Hij bestelt een nieuwe koffie. En een stuk taart. Het komt goed.' },
{ id: 'estacion1', w: 7, t: 'Mijn slechtste vakantie', wie: 'Nuria', kop: 5, plek: 'Aan tafel vertelt iedereen zijn ergste reisverhaal. Jij bent.', s: [
  { n: ['Venga, cuenta. ¿Qué te pasó en Galicia?', 'Kom op, vertel. Wat is er in Galicië gebeurd?'], k: [['Llovía y perdimos el tren.', 'Het regende en we misten de trein.'], ['Llovió y perdíamos el tren.', '', 'De achtergrond is imperfecto (llovía), de gebeurtenis indefinido (perdimos).'], ['Llueve y perdemos tren ayer.', '', 'Het was toen. Dus llovía en perdimos.']] },
  { n: ['¡No me digas! ¿Y qué hicisteis?', 'Echt waar! En wat hebben jullie gedaan?'], b: ['Buscamos un hotel, pero estaba lleno.', 'We zochten een hotel, maar het zat vol.'] },
  { n: ['Madre mía. ¿Dónde dormisteis?', 'Lieve hemel. Waar hebben jullie geslapen?'], b: ['Al final dormimos en la estación.', 'Uiteindelijk sliepen we op het station.'] },
  { n: ['¿En el suelo?', 'Op de grond?'], k: [['Sí, mientras dormía me robaron la mochila.', 'Ja, terwijl ik sliep werd mijn rugzak gestolen.'], ['Sí, mientras dormí me robaban la mochila.', '', 'De lange actie is dormía, de plotselinge robaron.'], ['Sí, robé mi mochila.', '', 'Je hebt je eigen rugzak gestolen. Efficiënt.']] },
  { n: ['¡Qué mala suerte! ¿Y qué llevabas dentro?', 'Wat een pech! En wat zat erin?'], b: ['Por suerte solo había calcetines.', 'Gelukkig zaten er alleen sokken in.'] }
], slot: 'Je hebt een heel verhaal in de verleden tijd verteld. Dat is B1.' },
{ id: 'estacion2', w: 7, t: 'Aangifte', wie: 'De agente', kop: 1, plek: 'Politiebureau, 23.40 uur. Er brandt één tl-buis.', s: [
  { n: ['Dígame, ¿qué ha pasado?', 'Vertelt u maar, wat is er gebeurd?'], b: ['Me han robado la cartera.', 'Mijn portemonnee is gestolen.'] },
  { n: ['¿Dónde estaba usted?', 'Waar was u?'], k: [['Estaba en el metro, iba lleno.', 'Ik was in de metro, die zat vol.'], ['Estuve en el metro, fue lleno.', '', 'Je schetst de situatie. Dat is imperfecto: estaba, iba.'], ['Era un metro.', '', 'U was een metro. De agente noteert het.']] },
  { n: ['¿Vio a la persona?', 'Heeft u de persoon gezien?'], b: ['No me di cuenta de nada.', 'Ik heb niets gemerkt.'] },
  { n: ['¿Qué llevaba en la cartera?', 'Wat zat er in de portemonnee?'], k: [['El DNI, las tarjetas y veinte euros.', 'Mijn identiteitskaart, mijn passen en twintig euro.'], ['Mi casa y mis padres.', '', 'Mijn huis en mijn ouders. Grote portemonnee.'], ['Llevaba yo.', '', 'De vraag was wát erin zat.']] },
  { n: ['Firme aquí. ¿Ya ha cancelado las tarjetas?', 'Tekent u hier. Heeft u de passen al geblokkeerd?'], b: ['Acabo de llamar al banco.', 'Ik heb net de bank gebeld.'] }
], slot: 'Alles geregeld, midden in de nacht, in je derde taal.' },
{ id: 'azotea1', w: 8, t: 'Met of zonder ui', wie: 'Schoonvader Paco', kop: 9, plek: 'Zondagse lunch met de schoonfamilie. Er ligt een tortilla. De sfeer is gespannen.', s: [
  { n: ['A ver, ¿tú qué opinas? ¿Con cebolla o sin cebolla?', 'Eens kijken, wat vind jij? Met of zonder ui?'], k: [['En mi opinión, mejor con cebolla.', 'Naar mijn mening liever met ui.'], ['En mi opinión, soy cebolla.', '', 'Naar mijn mening ben ik een ui. Je hebt laagjes.'], ['Mi opinión es de acuerdo.', '', 'Het eens zijn: estoy de acuerdo.']] },
  { n: ['¡Por fin alguien con criterio! Mi hijo dice que sin.', 'Eindelijk iemand met verstand! Mijn zoon zegt zonder.'], k: [['No creo que tenga razón.', 'Ik denk niet dat hij gelijk heeft.'], ['No creo que tiene razón.', '', 'Na no creo que komt de subjuntivo: tenga.'], ['No creo que es razón.', '', 'Gelijk hebben is tener razón.']] },
  { n: ['¡Eso digo yo! ¿Te pongo más?', 'Dat zeg ik! Wil je nog wat?'], b: ['Está buenísima, pero no puedo más.', 'Het is heerlijk, maar ik kan niet meer.'] },
  { n: ['¡Si no has comido nada! Un trocito.', 'Je hebt niets gegeten! Een klein stukje.'], b: ['Bueno, vale, un poco más.', 'Nou, oké, nog een beetje.'] },
  { n: ['Así me gusta. ¿Y de política, qué piensas?', 'Zo mag ik het zien. En wat vind je van de politiek?'], k: [['Mejor cambiemos de tema.', 'Laten we liever van onderwerp veranderen.'], ['Mejor cambiamos la tortilla.', '', 'Aan de tortilla komt niemand.'], ['Pues mira, tengo tres horas.', '', 'Moedig. Je bent nooit meer uitgenodigd.']] }
], slot: 'Je kreeg vier porties. Je bent familie.' },
{ id: 'azotea2', w: 8, t: 'Het goedmaken', wie: 'Irene', kop: 11, plek: 'Je was haar verjaardag vergeten. Ze heeft je bericht gelezen. Twee blauwe vinkjes.', s: [
  { n: ['Hombre, qué sorpresa. ¿Qué quieres?', 'Kijk eens aan, wat een verrassing. Wat wil je?'], b: ['Quería pedirte perdón.', 'Ik wilde je mijn excuses aanbieden.'] },
  { n: ['Se te olvidó mi cumple.', 'Je bent mijn verjaardag vergeten.'], k: [['Tienes razón, metí la pata.', 'Je hebt gelijk, ik heb een blunder begaan.'], ['Estás razón, metí el pie.', '', 'Tener razón. En de uitdrukking heeft een poot: la pata.'], ['Es que tu cumple se fue.', '', 'Je verjaardag is weggegaan. Zij straks ook.']] },
  { n: ['Me sentó fatal, la verdad.', 'Ik vond het echt vervelend, eerlijk gezegd.'], k: [['Lo entiendo. No quiero que te enfades.', 'Dat snap ik. Ik wil niet dat je boos bent.'], ['Lo entiendo. No quiero que te enfadas.', '', 'Na quiero que komt de subjuntivo: te enfades.'], ['Lo entiendo. No quieres enfadarme.', '', 'Nu draai je de schuld om. Riskant.']] },
  { n: ['Bueno... ¿y cómo lo vas a arreglar?', 'Nou... en hoe ga je het goedmaken?'], b: ['Te invito a cenar esta noche.', 'Ik neem je vanavond mee uit eten.'] },
  { n: ['Vale. Pero elijo yo el sitio. Y tengo mucha hambre.', 'Oké. Maar ik kies de plek. En ik heb veel honger.'], t: ['Te lo prometo', 'Ik beloof het je'] }
], slot: 'Ze koos het restaurant met de linnen servetten. Eerlijk is eerlijk.' },
{ id: 'mirador1', w: 9, t: 'Sollicitatie', wie: 'Señora Vidal', kop: 8, plek: 'Een glazen kantoor. Je hebt je nette schoenen aan. Ze doen pijn.', s: [
  { n: ['Buenos días. Hábleme un poco de usted.', 'Goedemorgen. Vertelt u iets over uzelf.'], b: ['Llevo dos años viviendo en España.', 'Ik woon al twee jaar in Spanje.'] },
  { n: ['Muy bien. ¿Y por qué quiere trabajar aquí?', 'Heel goed. En waarom wilt u hier werken?'], k: [['Porque me gustan los retos.', 'Omdat ik van uitdagingen hou.'], ['Porque me gusta los retos.', '', 'Los retos is meervoud: me gustan.'], ['Porque el aire acondicionado funciona.', '', 'Omdat de airco werkt. Eerlijk, maar nee.']] },
  { n: ['¿Qué haría si un cliente se enfadara?', 'Wat zou u doen als een klant boos wordt?'], k: [['Intentaría hablar con tranquilidad.', 'Ik zou proberen rustig te praten.'], ['Intento hablaba tranquilo.', '', 'Zou proberen: intentaría, met een heel werkwoord erna.'], ['Lloraría en el baño.', '', 'Ik zou huilen op de wc. Grammaticaal perfect.']] },
  { n: ['¿Y dónde se ve dentro de cinco años?', 'En waar ziet u zichzelf over vijf jaar?'], b: ['Espero seguir aprendiendo cosas nuevas.', 'Ik hoop nieuwe dingen te blijven leren.'] },
  { n: ['Estupendo. ¿Tiene alguna pregunta?', 'Uitstekend. Heeft u nog vragen?'], b: ['¿Cuándo sabré algo?', 'Wanneer hoor ik iets?'] }
], slot: 'Je bent aangenomen. Begin maandag. Of dinsdag, want maandag is een feestdag.' },
{ id: 'mirador2', w: 9, t: 'Wat zou je doen?', wie: 'Marta', kop: 4, plek: 'De zon gaat onder boven de stad. Het moment voor grote plannen.', s: [
  { n: ['Si te tocara la lotería, ¿qué harías?', 'Als je de loterij won, wat zou je dan doen?'], k: [['Me compraría una casa en la playa.', 'Ik zou een huis aan het strand kopen.'], ['Me compré una casa en la playa.', '', 'Compré is ik kocht. Zou kopen: compraría.'], ['Me compraría la playa.', '', 'Ik zou het strand kopen. Niet vergeten te delen.']] },
  { n: ['¡Qué bonito! ¿Y dejarías el trabajo?', 'Wat mooi! En zou je stoppen met werken?'], b: ['Claro, dejaría de madrugar.', 'Natuurlijk, ik zou stoppen met vroeg opstaan.'] },
  { n: ['¿Sabes? Creo que hablas muy bien español.', 'Weet je? Ik vind dat je heel goed Spaans spreekt.'], b: ['Entiendo cada vez más.', 'Ik begrijp steeds meer.'] },
  { n: ['¿Te quedarás a vivir aquí?', 'Blijf je hier wonen?'], k: [['Ojalá pueda quedarme.', 'Hopelijk kan ik blijven.'], ['Ojalá puedo quedarme.', '', 'Na ojalá altijd subjuntivo: pueda.'], ['Ojalá me quede el piso.', '', 'Hier zeg je iets over hoe het appartement je past.']] },
  { n: ['Pues cuando quieras, aquí tienes tu casa.', 'Nou, wanneer je maar wilt, dit is jouw thuis.'], t: ['Gracias por todo', 'Bedankt voor alles'] }
], slot: 'De hele stad brandt. Elk licht is een woord dat jij kent.' }
];
