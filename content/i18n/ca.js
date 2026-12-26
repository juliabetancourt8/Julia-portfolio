// Català. English text (exactly as in content/site.js, content/projects/ and the
// page labels in src/build.js) → translation. Pages live under /ca/.
// If an English text changes, its old line here stops matching and the build lists
// it as "still in English": update the key and the translation together.

export default {
  // Names and words that are the same in every language (no need to translate).
  same: [
    'Júlia Betancourt', 'Product & Brand Development', 'Barcelona', 'La Llotja (ESDAP)', 'Moodka Studio', 'Totparquet.cat',
    'Fedrigoni Self-Adhesives', 'Natulim', 'ESDAP La Llotja · Barcelona', 'La Salle Girona', 'B2', 'SMEG',
    'Adobe Creative Suite (Photoshop, Illustrator, InDesign, After Effects), Figma.', 'SolidWorks, KeyShot, AutoCAD.',
    'Microsoft Office, Google Workspace, Notion, CRM.',
    // Project titles stay in English: they are the names of the projects.
    'First Touch', 'Family Likeness', 'Freezer Habit', 'Box to Shelf', 'Smell First', 'New Look', 'Paper Weight', 'Stand Out', 'Calling Card',
  ],

  text: {
    // ---------- menu and labels ----------
    Home: 'Inici',
    Main: 'Principal',
    Language: 'Idioma',
    About: 'Sobre mi',
    Projects: 'Projectes',
    Contact: 'Contacte',
    Intro: 'Presentació',
    'Based in': 'Des de',
    '[Scroll to explore]': '[Llisca per explorar]',
    'Selected work': 'Projectes destacats',
    '[All projects]': '[Tots els projectes]',
    'See more': 'Veure més',
    'Coming soon': 'Molt aviat',
    Soon: 'Aviat',
    'View project': 'Veure projecte',
    'See projects': 'Veure projectes',
    'Download CV': 'Descarregar CV',
    'Sample image': 'Imatge de mostra',
    'About me': 'Sobre mi',
    '[How I got here ↓]': '[Com he arribat fins aquí ↓]',
    'How I got here': 'Com he arribat fins aquí',
    '[Hover or tap a stage]': '[Passa el cursor o toca una etapa]',
    Study: 'Estudis',
    Internships: 'Pràctiques',
    Work: 'Feina',
    Today: 'Avui',
    Experience: 'Experiència',
    'Tools & languages': 'Eines i idiomes',
    Education: 'Formació',
    'What I do': 'Què faig',
    Languages: 'Idiomes',
    'Campaign thinking, product thinking and social content projects by Júlia Betancourt.': 'Projectes de campanya, producte i contingut per a xarxes de Júlia Betancourt.',
    'Campaign thinking, product thinking and social content: what I made, and how I got there.': 'Campanya, producte i contingut per a xarxes: el que he fet i com hi he arribat.',
    'Filter by area': 'Filtrar per àrea',
    All: 'Tots',
    // project pages
    Context: 'Context',
    Type: 'Tipus',
    Year: 'Any',
    Area: 'Àrea',
    'Next project': 'Següent projecte',
    'How it came together': 'Com es va construir',
    Colourways: 'Colors',
    Previous: 'Anterior',
    Next: 'Següent',
    'The cup in {n} colourways': 'La tassa en {n} colors',

    // ---------- content/site.js ----------
    'Campaign thinking · Product thinking · Social content': 'Pensar la campanya · Pensar el producte · Contingut per a xarxes',
    'I connect brand and product: from the research and the idea to the pack on the shelf and the message that goes with it.':
      'Connecto marca i producte: des de la recerca i la idea fins al pack al lineal i el missatge que l’acompanya.',
    'Portrait of Júlia Betancourt, smiling, outdoors': 'Retrat de la Júlia Betancourt somrient, a l’aire lliure',
    "Hi, I'm Júlia!": 'Hola, soc la Júlia!',
    'A designer by choice, an overthinker by nature.': 'Dissenyadora per elecció, overthinker per naturalesa.',
    "This portfolio is a little collection of things I've worked on, things I've learned and ideas I've had way too much fun bringing to life.":
      'Aquest portfolio és una petita col·lecció de coses en què he treballat, coses que he après i idees amb què m’he divertit massa donant-los forma.',
    'From the idea': 'De la idea',
    'to the shelf': 'al lineal',
    'and the screen': 'i a la pantalla',
    'Research first, then the idea, then the thing. Each project shows how it got there.':
      'Primer la recerca, després la idea, després l’objecte. Cada projecte mostra com hi va arribar.',
    'Campaign thinking': 'Pensar la campanya',
    'Product thinking': 'Pensar el producte',
    'Social content': 'Contingut per a xarxes',
    'Insights, concepts and key messages. Looking at the brand and its competitors before deciding what to say and how.':
      'Insights, conceptes i missatges clau. Mirar la marca i la seva competència abans de decidir què dir i com.',
    'Product, packaging and brand experience: the object, the material, the claim and the moment someone picks it up.':
      'Producte, packaging i experiència de marca: l’objecte, el material, el claim i el moment en què algú l’agafa.',
    'Content and visual communication for brand channels, so the product says the same thing on screen as on the shelf.':
      'Contingut i comunicació visual per als canals de la marca, perquè el producte digui el mateix a la pantalla que al lineal.',

    // the ruler on About
    'Degree in Product Design · Barcelona': 'Grau en Disseny de Producte · Barcelona',
    'Training in form, colour and material. Packaging became my focus, where product, brand and people meet.':
      'Formació en forma, color i material. El packaging es va convertir en el meu focus: el punt on es troben producte, marca i persones.',
    'Render of a tall, tapered Danonino push-up pack in pink and white': 'Render d’un envàs push-up de Danonino, alt i estret, en rosa i blanc',
    'Danonino, the petit suisse we all froze as kids, sold as a push-up ice lolly. Entry to an awards competition organised by Danone.':
      'Danonino, el petit suisse que tots congelàvem de petits, convertit en un gelat push-up. Presentat a un concurs de premis organitzat per Danone.',
    'Feb–Jul 2023': 'Febr–Jul 2023',
    'Design intern · Sant Cugat': 'Dissenyadora en pràctiques · Sant Cugat',
    'Rebranding a brand, and where I learned to start with research: brand and competitor analysis before any campaign idea.':
      'El rebranding d’una marca, i on vaig aprendre a començar per la recerca: anàlisi de marca i competència abans de qualsevol idea de campanya.',
    'Dec 2023–Apr 2024': 'Des 2023–Abr 2024',
    'Materials advisor, intern · Barcelona': 'Assessora de materials en pràctiques · Barcelona',
    'Advising customers on materials and types of parquet for each problem, and looking after the look of the website.':
      'Assessorament a clients sobre materials i tipus de parquet segons cada problema, i cura de la imatge del web.',
    'Final degree project': 'Treball de fi de grau',
    'Academic project · Barcelona': 'Projecte acadèmic · Barcelona',
    'Family Likeness: cup, spoon and plate drawn from the SMEG universe. Not commissioned by SMEG.':
      'Family Likeness: tassa, cullera i plat inspirats en l’univers SMEG. No és un encàrrec de SMEG.',
    'Render of the cup, spoon and plate set next to a SMEG coffee machine': 'Render del conjunt de tassa, cullera i plat al costat d’una cafetera SMEG',
    'May 2024–Oct 2025': 'Maig 2024–Oct 2025',
    'Marketing & communication · Girona': 'Màrqueting i comunicació · Girona',
    'Telling a technical product in a creative way: product content, newsletters and trade fair materials about papers, textures and adhesives.':
      'Explicar un producte tècnic de manera creativa: contingut de producte, newsletters i materials per a fires sobre papers, textures i adhesius.',
    'Oct 2025–now': 'Oct 2025–ara',
    'Product team': 'Equip de producte',
    'From the brief to the shelf: product development, packaging, claims and in-store communication.':
      'Del brief al lineal: desenvolupament de producte, packaging, claims i comunicació al punt de venda.',
    'Natulim kēr starter kit: refillable dispenser and Sunrise shampoo can in a cardboard pack':
      'Starter kit kēr de Natulim: dispensador recarregable i llauna de xampú Sunrise en un pack de cartró',
    'Starter kit for retail.': 'Starter kit per a botiga.',
    'to be continued…': 'continuarà…',

    // CV on About
    'Product team · Barcelona': 'Equip de producte · Barcelona',
    'Product and packaging development, from concept to implementation.': 'Desenvolupament de producte i packaging, des de la conceptualització fins a la implementació.',
    'Product communication: key messages, differentiating attributes and consumer benefits.': 'Comunicació de producte: missatges clau, atributs diferencials i beneficis per al consumidor.',
    'Commercial and communication claims for packaging and brand materials.': 'Claims comercials i comunicatius per a packaging i materials de marca.',
    'Product content and messages aligned with the brand’s positioning and identity.': 'Continguts i missatges de producte alineats amb el posicionament i la identitat de la marca.',
    'Point-of-sale communication: displays, stoppers, flyers and other in-store pieces.': 'Comunicació al punt de venda: PLV, expositors, stoppers, flyers i altres suports.',
    'Creative briefs, working with design, sales and suppliers to bring projects to life.': 'Briefs creatius i coordinació amb disseny, comercial i proveïdors per materialitzar els projectes.',
    'Packaging follow-up: materials, formats, finishes and production needs.': 'Seguiment de packaging: materials, formats, acabats i necessitats de producció.',
    'Product communication for the self-adhesive range: product sheets, newsletters and content on its uses and creative possibilities.':
      'Comunicació de producte per a la gamma de materials autoadhesius: fitxes, newsletters i continguts sobre les seves aplicacions i possibilitats creatives.',
    'Product messages and visual content for the sales team, adapted to each client.': 'Missatges de producte i contingut visual per a l’equip de vendes, adaptats a cada client.',
    'Promotional materials for international trade fairs, from layout to production.': 'Materials promocionals per a fires internacionals, de la maquetació a la producció.',
    'Coordinating a small team and suppliers for printed materials.': 'Coordinació d’un equip petit i de proveïdors per a la producció de suports impresos.',
    'Rebranding of a brand, plus visual and content proposals for clients in different sectors.': 'Rebranding d’una marca i propostes visuals i de contingut per a clients de diferents sectors.',
    'Brand and competitor analysis for communication campaigns, and support on branding actions.': 'Anàlisi de marca i competència per a campanyes de comunicació, i suport en accions de branding.',
    'Degree in Product Design': 'Grau en Disseny de Producte',
    'Seminar in Communication': 'Seminari en Comunicació',
    'University of Girona': 'Universitat de Girona',
    'Baccalaureate in Humanities': 'Batxillerat d’Humanitats',
    Spanish: 'Castellà',
    Catalan: 'Català',
    English: 'Anglès',
    Native: 'Natiu',
    Design: 'Disseny',
    'Render & 3D': 'Render i 3D',
    AI: 'IA',
    Organisation: 'Organització',
    'Claude, ChatGPT, Midjourney, Adobe Firefly, for research, ideation and visualisation.': 'Claude, ChatGPT, Midjourney, Adobe Firefly, per a recerca, ideació i visualització.',
    "Let's talk.": 'Parlem.',

    // ---------- content/projects/ ----------
    Professional: 'Professional',
    Academic: 'Acadèmic',
    'My part': 'La meva part',
    Stage: 'Fase',
    Material: 'Material',
    Materials: 'Materials',
    Insight: 'Insight',
    Research: 'Recerca',
    Concept: 'Concepte',
    Development: 'Desenvolupament',

    // First Touch
    'Shampoo and dispenser kit': 'Kit de xampú i dispensador',
    'A shampoo and its dispenser, presented together as one kit for stores.': 'Un xampú i el seu dispensador, presentats junts com un únic kit per a botiga.',
    'The shampoo and its refillable dispenser presented together, as one kit for stores.': 'El xampú i el seu dispensador recarregable presentats junts, com un únic kit per a botiga.',

    // Family Likeness
    'Cup, spoon and plate': 'Tassa, cullera i plat',
    'Final degree project · La Llotja': 'Treball de fi de grau · La Llotja',
    'Three small objects that share one visual language, drawn from the SMEG universe.': 'Tres objectes petits que comparteixen un mateix llenguatge visual, inspirats en l’univers SMEG.',
    'Academic, conceptual project. Not commissioned, produced or endorsed by SMEG.': 'Projecte acadèmic i conceptual. No és un encàrrec de SMEG, ni l’ha produït o avalat SMEG.',
    Steel: 'Acer',
    'Render of the cup, spoon and plate set in every colourway, next to a SMEG coffee machine': 'Render del conjunt de tassa, cullera i plat en tots els colors, al costat d’una cafetera SMEG',
    'Cup, saucer and spoon': 'Tassa, platet i cullera',
    Black: 'Negre',
    Cream: 'Crema',
    'Pastel blue': 'Blau pastel',
    'Pastel green': 'Verd pastel',
    Pink: 'Rosa',
    Red: 'Vermell',
    White: 'Blanc',
    Pieces: 'Peces',
    'Cup, saucer, spoon': 'Tassa, platet, cullera',
    'Inspired by': 'Inspirat en',
    'The SMEG brand universe: its forms, colours and small details.': 'L’univers de marca de SMEG: les seves formes, els seus colors i els petits detalls.',
    'One visual language shared by three small objects, so they read as one family.': 'Un mateix llenguatge visual compartit per tres objectes petits, perquè es llegeixin com una família.',
    'Form, colour and material decided together: steel, seven colourways, renders of the whole set.': 'Forma, color i material decidits alhora: acer, set colors i renders de tot el conjunt.',
    'The spoon in seven colourways: black, cream, pastel blue, green, pink, red and white': 'La cullera en set colors: negre, crema, blau pastel, verd, rosa, vermell i blanc',
    'The spoon in all seven colourways.': 'La cullera en els seus set colors.',
    'Cup, saucer and spoon, drawn from the renders. Reconstructed.': 'Tassa, platet i cullera, dibuixats a partir dels renders. Reconstruït.',
    'The black cup on its square steel saucer with the spoon resting in its slot, seen from above': 'La tassa negra sobre el seu platet quadrat d’acer, amb la cullera a la seva ranura, vista des de dalt',
    'Two spoons, one with a pastel green tip and one with a pink tip': 'Dues culleres, una amb la punta verd pastel i l’altra amb la punta rosa',
    'The red cup lying on its side, showing its rounded steel base': 'La tassa vermella estirada de costat, que mostra la seva base arrodonida d’acer',
    'Cup, saucer and spoon. The spoon rests in its own slot on the saucer.': 'Tassa, platet i cullera. La cullera reposa a la seva pròpia ranura del platet.',
    'The whole family next to the SMEG coffee machine.': 'Tota la família al costat de la cafetera SMEG.',
    'Starting point: the SMEG brand universe.': 'Punt de partida: l’univers de marca de SMEG.',
    'Moodboard: the appliance curve, the seven colourways with hex codes, mirror and satin steel, the gloss colour band, a form study of the saucer and the cup profile, and render details of the base and spoon':
      'Moodboard: la corba de l’electrodomèstic, els set colors amb els seus codis hex, acer mirall i setinat, la banda de color brillant, un estudi de forma del platet i el perfil de la tassa, i detalls en render de la base i la cullera',
    'Moodboard: colours, materials, form and details. Reconstructed from the renders.': 'Moodboard: colors, materials, forma i detalls. Reconstruït a partir dels renders.',

    // Freezer Habit
    'Concept and packaging for a frozen Danonino': 'Concepte i packaging per a un Danonino congelat',
    'La Llotja · competition organised by Danone': 'La Llotja · concurs organitzat per Danone',
    'Danonino, the petit suisse we all froze as kids, sold as a push-up ice lolly.': 'Danonino, el petit suisse que tots congelàvem de petits, convertit en un gelat push-up.',
    'Academic project, entered in an awards competition organised by Danone. Not a Danone product.': 'Projecte acadèmic, presentat a un concurs de premis organitzat per Danone. No és un producte de Danone.',
    'Concept and renders': 'Concepte i renders',
    'Lots of us froze our Danonino as kids and ate it like an ice lolly. The habit was already there.': 'Molts congelàvem el Danonino de petits i ens el menjàvem com un gelat. L’hàbit ja hi era.',
    'Turn the habit into the product: a Danonino made to be frozen and eaten as a push-up.': 'Convertir l’hàbit en producte: un Danonino pensat per congelar-se i menjar-se com un push-up.',
    'A tall, tapered push-up pack in pink and white, shown in renders.': 'Un envàs push-up alt i estret, en rosa i blanc, presentat en renders.',
    'Two renders of the Danonino push-up pack, pink lid and dripping pink and yellow graphics': 'Dos renders de l’envàs push-up de Danonino, amb tapa rosa i gràfics de degoteig en rosa i groc',
    'Render of the push-up pack floating on a pale blue background: square pink lid, tapered white body with pink and yellow drips, banana and strawberry, refréscate con Danone':
      'Render de l’envàs push-up flotant sobre un fons blau pàl·lid: tapa quadrada rosa, cos blanc estret amb degotims rosa i grocs, plàtan i maduixa, refréscate con Danone',
    'The pack from the front and side, and the lid from above. Reconstructed.': 'L’envàs de cara i de costat, i la tapa vista des de dalt. Reconstruït.',
    'Two push-up packs side by side, turned at different angles, with the printed lid visible on the left one': 'Dos envasos push-up l’un al costat de l’altre, girats en angles diferents, amb la tapa impresa visible al de l’esquerra',
    'Rendered again in Blender from the original pack design. Reconstructed.': 'Renderitzat de nou amb Blender a partir del disseny original de l’envàs. Reconstruït.',
    'Moodboard: the original pack, the palette with hex codes, gloss lid, matte body and frost swatches, a form study from square to flat seal, the freeze, open and push-up sequence, and details of the 3D study':
      'Moodboard: l’envàs original, la paleta amb codis hex, mostres de tapa brillant, cos mat i gebre, un estudi de forma del quadrat al segellat pla, la seqüència congelar, obrir i empènyer, i detalls de l’estudi 3D',
    'Moodboard: palette, materials, form and use. Reconstructed.': 'Moodboard: paleta, materials, forma i ús. Reconstruït.',

    // Box to Shelf
    'A shipping box that becomes the display the moment it is opened.': 'Una caixa de transport que es converteix en expositor tan bon punt s’obre.',
    'Retail-ready boxes on a store shelf': 'Caixes a punt per al lineal, en una prestatgeria de botiga',
    'Shipped.': 'Enviada.',
    'Opened.': 'Oberta.',

    // Smell First
    'Scented sticker for point of sale': 'Adhesiu perfumat per al punt de venda',
    'Letting customers smell a shampoo before they buy it.': 'Que el client pugui olorar un xampú abans de comprar-lo.',
    'Close-up of the scented sticker': 'Primer pla de l’adhesiu perfumat',
    'Fragrance matters when choosing a shampoo, but it usually stays sealed until after purchase.': 'L’aroma importa a l’hora de triar un xampú, però normalment queda tancat fins després de la compra.',
    'Let people smell it before they buy it: a scented sticker right at the point of sale.': 'Que es pugui olorar abans de comprar-lo: un adhesiu perfumat al mateix punt de venda.',

    // New Look
    'Packaging redesigns': 'Redissenys de packaging',
    'Updating how a range of household products looks and feels on the shelf.': 'Actualitzar com es veu i es percep al lineal una gamma de productes per a la llar.',
    'Redesigned packaging range': 'Gamma de packaging redissenyada',
    'Before.': 'Abans.',
    'After.': 'Després.',

    // Paper Weight
    'Product communication': 'Comunicació de producte',
    'Showing what a self-adhesive paper can do, with the paper and the finish as part of the message.': 'Mostrar el que pot fer un paper autoadhesiu, amb el paper i l’acabat com a part del missatge.',
    'Papers & finishes': 'Papers i acabats',
    'Sample image: coloured paper sheets (test, not real work)': 'Imatge de mostra: fulls de paper de colors (prova, no és feina real)',

    // Stand Out
    'Point-of-sale display': 'Expositor per al punt de venda',
    'A display that gives the range its own place in the store.': 'Un expositor que dona a la gamma el seu propi lloc a la botiga.',
    'The point-of-sale display loaded with products': 'L’expositor de punt de venda ple de producte',
  },
};
