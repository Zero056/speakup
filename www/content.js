/* Practice material. Every line is [Arabic, English, Spanish]. */
(function (root) {
  const TOPICS = [
    { id: 'meet', name: 'التعارف', lines: [
      ['أهلًا، تشرفت بمعرفتك.', 'Hi, nice to meet you.', 'Hola, mucho gusto.'],
      ['ما اسمك؟', 'What is your name?', '¿Cómo te llamas?'],
      ['أنا من مصر.', 'I am from Egypt.', 'Soy de Egipto.'],
      ['من أين أنت؟', 'Where are you from?', '¿De dónde eres?'],
      ['أتعلم اللغة منذ شهرين.', 'I have been learning for two months.', 'Llevo dos meses aprendiendo.'],
      ['ماذا تعمل؟', 'What do you do for work?', '¿A qué te dedicas?'],
      ['هل يمكنك التحدث ببطء من فضلك؟', 'Could you speak more slowly, please?', '¿Puedes hablar más despacio, por favor?'],
      ['سعدت بالحديث معك.', 'It was great talking to you.', 'Fue un placer hablar contigo.'],
    ] },
    { id: 'daily', name: 'الحياة اليومية', lines: [
      ['أستيقظ عادةً في السابعة.', 'I usually wake up at seven.', 'Normalmente me despierto a las siete.'],
      ['أذهب إلى العمل بالمترو.', 'I go to work by metro.', 'Voy al trabajo en metro.'],
      ['ماذا ستفعل الليلة؟', 'What are you doing tonight?', '¿Qué vas a hacer esta noche?'],
      ['أنا متعب قليلًا اليوم.', 'I am a little tired today.', 'Hoy estoy un poco cansado.'],
      ['الجو حار جدًا اليوم.', 'It is very hot today.', 'Hoy hace mucho calor.'],
      ['أحتاج أن أشتري بعض الخبز.', 'I need to buy some bread.', 'Necesito comprar pan.'],
      ['في وقت فراغي أحب القراءة.', 'In my free time I like to read.', 'En mi tiempo libre me gusta leer.'],
      ['أراك غدًا في نفس الموعد.', 'See you tomorrow at the same time.', 'Nos vemos mañana a la misma hora.'],
    ] },
    { id: 'food', name: 'المطعم والمقهى', lines: [
      ['طاولة لشخصين من فضلك.', 'A table for two, please.', 'Una mesa para dos, por favor.'],
      ['هل يمكنني رؤية قائمة الطعام؟', 'Can I see the menu, please?', '¿Puedo ver el menú, por favor?'],
      ['بماذا تنصحني؟', 'What do you recommend?', '¿Qué me recomienda?'],
      ['أريد قهوة بالحليب.', 'I would like a coffee with milk.', 'Quiero un café con leche.'],
      ['بدون سكر من فضلك.', 'No sugar, please.', 'Sin azúcar, por favor.'],
      ['عندي حساسية من المكسرات.', 'I am allergic to nuts.', 'Soy alérgico a los frutos secos.'],
      ['كان الطعام لذيذًا.', 'The food was delicious.', 'La comida estaba deliciosa.'],
      ['الحساب من فضلك.', 'Could we have the bill, please?', 'La cuenta, por favor.'],
    ] },
    { id: 'travel', name: 'السفر والمطار', lines: [
      ['أين بوابة الصعود؟', 'Where is the boarding gate?', '¿Dónde está la puerta de embarque?'],
      ['عندي حقيبة واحدة.', 'I have one suitcase.', 'Tengo una maleta.'],
      ['أنا هنا للسياحة.', 'I am here on vacation.', 'Estoy aquí de vacaciones.'],
      ['سأبقى لمدة أسبوع.', 'I am staying for a week.', 'Me quedo una semana.'],
      ['حقيبتي لم تصل.', 'My suitcase has not arrived.', 'Mi maleta no ha llegado.'],
      ['متى تقلع الرحلة؟', 'What time does the flight leave?', '¿A qué hora sale el vuelo?'],
      ['أريد مقعدًا بجوار النافذة.', 'I would like a window seat.', 'Quiero un asiento de ventana.'],
      ['أين يمكنني إيجاد تاكسي؟', 'Where can I find a taxi?', '¿Dónde puedo encontrar un taxi?'],
    ] },
    { id: 'city', name: 'الاتجاهات في المدينة', lines: [
      ['معذرة، كيف أصل إلى المحطة؟', 'Excuse me, how do I get to the station?', 'Perdón, ¿cómo llego a la estación?'],
      ['هل هو بعيد من هنا؟', 'Is it far from here?', '¿Está lejos de aquí?'],
      ['امشِ إلى الأمام ثم انعطف يسارًا.', 'Go straight and then turn left.', 'Siga recto y luego gire a la izquierda.'],
      ['إنه على اليمين بجوار البنك.', 'It is on the right, next to the bank.', 'Está a la derecha, al lado del banco.'],
      ['أعتقد أنني تائه.', 'I think I am lost.', 'Creo que estoy perdido.'],
      ['أي حافلة تذهب إلى وسط المدينة؟', 'Which bus goes to the city center?', '¿Qué autobús va al centro?'],
      ['هل يمكنك أن تريني على الخريطة؟', 'Can you show me on the map?', '¿Me lo puede mostrar en el mapa?'],
      ['شكرًا جزيلًا على مساعدتك.', 'Thank you so much for your help.', 'Muchas gracias por su ayuda.'],
    ] },
    { id: 'shop', name: 'التسوق', lines: [
      ['بكم هذا؟', 'How much is this?', '¿Cuánto cuesta esto?'],
      ['أنا فقط أتفرج، شكرًا.', 'I am just looking, thanks.', 'Solo estoy mirando, gracias.'],
      ['هل عندكم مقاس أكبر؟', 'Do you have a bigger size?', '¿Tiene una talla más grande?'],
      ['هل يمكنني تجربته؟', 'Can I try it on?', '¿Me lo puedo probar?'],
      ['إنه غالٍ قليلًا.', 'It is a bit expensive.', 'Es un poco caro.'],
      ['هل يمكنني الدفع بالبطاقة؟', 'Can I pay by card?', '¿Puedo pagar con tarjeta?'],
      ['سآخذ هذا.', 'I will take this one.', 'Me llevo este.'],
      ['أريد إرجاع هذا القميص.', 'I would like to return this shirt.', 'Quiero devolver esta camisa.'],
    ] },
    { id: 'health', name: 'عند الطبيب', lines: [
      ['لا أشعر أنني بخير.', 'I do not feel well.', 'No me siento bien.'],
      ['عندي صداع منذ أمس.', 'I have had a headache since yesterday.', 'Me duele la cabeza desde ayer.'],
      ['يؤلمني حلقي عندما أبلع.', 'My throat hurts when I swallow.', 'Me duele la garganta cuando trago.'],
      ['أحتاج إلى حجز موعد.', 'I need to make an appointment.', 'Necesito pedir una cita.'],
      ['كم مرة آخذ هذا الدواء؟', 'How often should I take this medicine?', '¿Cada cuánto tomo esta medicina?'],
      ['أين أقرب صيدلية؟', 'Where is the nearest pharmacy?', '¿Dónde está la farmacia más cercana?'],
      ['عندي حساسية من البنسلين.', 'I am allergic to penicillin.', 'Soy alérgico a la penicilina.'],
      ['أشعر بتحسن كبير الآن.', 'I feel much better now.', 'Ahora me siento mucho mejor.'],
    ] },
    { id: 'work', name: 'العمل والاجتماعات', lines: [
      ['هل يمكننا أن نبدأ الاجتماع؟', 'Can we start the meeting?', '¿Podemos empezar la reunión?'],
      ['أعمل على مشروع جديد.', 'I am working on a new project.', 'Estoy trabajando en un proyecto nuevo.'],
      ['سأرسل لك التقرير غدًا.', 'I will send you the report tomorrow.', 'Te envío el informe mañana.'],
      ['هل يمكنك أن تشرح ذلك مرة أخرى؟', 'Could you explain that again?', '¿Puedes explicarlo otra vez?'],
      ['أتفق معك تمامًا.', 'I completely agree with you.', 'Estoy totalmente de acuerdo contigo.'],
      ['نحتاج إلى مزيد من الوقت.', 'We need a little more time.', 'Necesitamos un poco más de tiempo.'],
      ['ما هو الموعد النهائي؟', 'What is the deadline?', '¿Cuál es la fecha límite?'],
      ['عندي خمس سنوات من الخبرة.', 'I have five years of experience.', 'Tengo cinco años de experiencia.'],
    ] },
    { id: 'phone', name: 'على الهاتف', lines: [
      ['مرحبًا، هل يمكنني التحدث مع سارة؟', 'Hello, may I speak to Sara?', 'Hola, ¿puedo hablar con Sara?'],
      ['من المتصل؟', 'Who is calling, please?', '¿De parte de quién?'],
      ['لحظة من فضلك.', 'One moment, please.', 'Un momento, por favor.'],
      ['الصوت غير واضح.', 'I cannot hear you very well.', 'No te oigo muy bien.'],
      ['هل يمكنك أن تكرر من فضلك؟', 'Could you repeat that, please?', '¿Puedes repetir, por favor?'],
      ['سأتصل بك لاحقًا.', 'I will call you back later.', 'Te llamo más tarde.'],
      ['هل تريد ترك رسالة؟', 'Would you like to leave a message?', '¿Quieres dejar un mensaje?'],
      ['أرسل لي رسالة عندما تصل.', 'Text me when you arrive.', 'Mándame un mensaje cuando llegues.'],
    ] },
    { id: 'opinion', name: 'الرأي والمشاعر', lines: [
      ['في رأيي، إنها فكرة جيدة.', 'In my opinion, it is a good idea.', 'En mi opinión, es una buena idea.'],
      ['لست متأكدًا من ذلك.', 'I am not sure about that.', 'No estoy seguro de eso.'],
      ['أفضّل البقاء في المنزل.', 'I prefer to stay at home.', 'Prefiero quedarme en casa.'],
      ['أنا فخور بك جدًا.', 'I am very proud of you.', 'Estoy muy orgulloso de ti.'],
      ['ماذا تعتقد؟', 'What do you think?', '¿Qué piensas?'],
      ['معك حق.', 'You are right.', 'Tienes razón.'],
      ['أشعر بالتوتر قبل الامتحان.', 'I feel nervous before the exam.', 'Me siento nervioso antes del examen.'],
      ['لو كان عندي وقت لسافرت أكثر.', 'If I had time, I would travel more.', 'Si tuviera tiempo, viajaría más.'],
    ] },
  ];

  /* A step is what the other person says plus the replies the learner can give.
     `to` names the next step; without it the talk moves to the following step.
     A step with no replies ends the talk. */
  const TALKS = [
    { id: 'cafe', name: 'طلب في المقهى', who: 'البائع', steps: [
      { say: ['صباح الخير! ماذا تحب أن تطلب؟', 'Good morning! What would you like?', '¡Buenos días! ¿Qué desea?'], replies: [
        { t: ['أريد قهوة بالحليب من فضلك.', 'I would like a coffee with milk, please.', 'Quiero un café con leche, por favor.'] },
        { t: ['شاي من فضلك.', 'A cup of tea, please.', 'Un té, por favor.'] },
        { t: ['بماذا تنصحني؟', 'What do you recommend?', '¿Qué me recomienda?'], to: 'advice' } ] },
      { id: 'size', say: ['بالتأكيد. حجم صغير أم كبير؟', 'Of course. Small or large?', 'Claro. ¿Pequeño o grande?'], replies: [
        { t: ['صغير من فضلك.', 'Small, please.', 'Pequeño, por favor.'], to: 'eat' },
        { t: ['كبير من فضلك.', 'Large, please.', 'Grande, por favor.'], to: 'eat' } ] },
      { id: 'advice', say: ['الشوكولاتة الساخنة رائعة. هل تريد تجربتها؟', 'The hot chocolate is great. Do you want to try it?', 'El chocolate caliente está muy rico. ¿Quiere probarlo?'], replies: [
        { t: ['نعم، سأجربها.', 'Yes, I will try it.', 'Sí, lo voy a probar.'], to: 'size' },
        { t: ['لا شكرًا، قهوة فقط.', 'No thanks, just a coffee.', 'No, gracias, solo un café.'], to: 'size' } ] },
      { id: 'eat', say: ['هل تريد شيئًا تأكله؟', 'Would you like anything to eat?', '¿Quiere algo de comer?'], replies: [
        { t: ['نعم، قطعة كعك من فضلك.', 'Yes, a piece of cake, please.', 'Sí, un trozo de pastel, por favor.'] },
        { t: ['لا، هذا كل شيء، شكرًا.', 'No, that is all, thank you.', 'No, eso es todo, gracias.'] } ] },
      { say: ['هل ستدفع نقدًا أم بالبطاقة؟', 'Will you pay by cash or card?', '¿Paga en efectivo o con tarjeta?'], replies: [
        { t: ['بالبطاقة من فضلك.', 'By card, please.', 'Con tarjeta, por favor.'] },
        { t: ['نقدًا. تفضل.', 'Cash. Here you are.', 'En efectivo. Aquí tiene.'] } ] },
      { say: ['شكرًا! أتمنى لك يومًا سعيدًا.', 'Thank you! Have a nice day.', '¡Gracias! Que tenga un buen día.'] },
    ] },
    { id: 'friend', name: 'صديق جديد', who: 'أليكس', steps: [
      { say: ['أهلًا! أنا أليكس. ما اسمك؟', 'Hi! I am Alex. What is your name?', '¡Hola! Soy Alex. ¿Cómo te llamas?'], replies: [
        { t: ['أهلًا أليكس، تشرفت بمعرفتك.', 'Hi Alex, nice to meet you.', 'Hola Alex, mucho gusto.'] },
        { t: ['اسمي آدم، وأنت كيف حالك؟', 'My name is Adam. How are you?', 'Me llamo Adam. ¿Cómo estás?'] } ] },
      { say: ['سعيد بمعرفتك! من أين أنت؟', 'Good to meet you! Where are you from?', '¡Encantado! ¿De dónde eres?'], replies: [
        { t: ['أنا من مصر.', 'I am from Egypt.', 'Soy de Egipto.'] },
        { t: ['أنا من القاهرة، وأنت؟', 'I am from Cairo. And you?', 'Soy de El Cairo. ¿Y tú?'] } ] },
      { say: ['رائع! أحب أن أزور الأهرامات. ماذا تفعل في وقت فراغك؟', 'Cool! I want to visit the pyramids. What do you do in your free time?', '¡Qué bien! Quiero visitar las pirámides. ¿Qué haces en tu tiempo libre?'], replies: [
        { t: ['أحب لعب كرة القدم.', 'I like to play football.', 'Me gusta jugar al fútbol.'] },
        { t: ['أحب مشاهدة الأفلام.', 'I like watching movies.', 'Me gusta ver películas.'], to: 'films' },
        { t: ['أتعلم اللغات.', 'I learn languages.', 'Aprendo idiomas.'] } ] },
      { id: 'out', say: ['وأنا أيضًا! هل نتناول القهوة يوم السبت؟', 'Me too! Shall we have a coffee on Saturday?', '¡Yo también! ¿Tomamos un café el sábado?'], replies: [
        { t: ['نعم، فكرة رائعة.', 'Yes, that is a great idea.', 'Sí, es una gran idea.'], to: 'end' },
        { t: ['آسف، أنا مشغول يوم السبت.', 'Sorry, I am busy on Saturday.', 'Lo siento, el sábado estoy ocupado.'], to: 'later' } ] },
      { id: 'films', say: ['أي نوع من الأفلام تفضل؟', 'What kind of movies do you prefer?', '¿Qué tipo de películas prefieres?'], replies: [
        { t: ['أفضّل الأفلام الكوميدية.', 'I prefer comedies.', 'Prefiero las comedias.'], to: 'out' },
        { t: ['أحب أفلام الأكشن.', 'I love action movies.', 'Me encantan las películas de acción.'], to: 'out' } ] },
      { id: 'later', say: ['لا مشكلة، في يوم آخر إذن. إلى اللقاء!', 'No problem, another day then. See you!', 'No pasa nada, otro día. ¡Hasta luego!'] },
      { id: 'end', say: ['ممتاز! أراك يوم السبت.', 'Perfect! See you on Saturday.', '¡Perfecto! Nos vemos el sábado.'] },
    ] },
    { id: 'hotel', name: 'الوصول إلى الفندق', who: 'موظف الاستقبال', steps: [
      { say: ['مساء الخير، كيف يمكنني مساعدتك؟', 'Good evening, how can I help you?', 'Buenas tardes, ¿en qué puedo ayudarle?'], replies: [
        { t: ['عندي حجز لليلتين.', 'I have a reservation for two nights.', 'Tengo una reserva para dos noches.'] },
        { t: ['هل عندكم غرف متاحة؟', 'Do you have any rooms available?', '¿Tiene habitaciones disponibles?'], to: 'room' } ] },
      { say: ['ممتاز. هل يمكنني رؤية جواز سفرك؟', 'Great. May I see your passport?', 'Perfecto. ¿Me permite su pasaporte?'], replies: [
        { t: ['بالطبع، تفضل.', 'Of course, here you are.', 'Claro, aquí tiene.'], to: 'key' },
        { t: ['لحظة من فضلك، إنه في حقيبتي.', 'One moment, please. It is in my bag.', 'Un momento, por favor. Está en mi bolso.'], to: 'key' } ] },
      { id: 'room', say: ['نعم. هل تريد غرفة فردية أم مزدوجة؟', 'Yes. Would you like a single or a double room?', 'Sí. ¿Quiere una habitación individual o doble?'], replies: [
        { t: ['غرفة فردية من فضلك.', 'A single room, please.', 'Una habitación individual, por favor.'] },
        { t: ['غرفة مزدوجة من فضلك.', 'A double room, please.', 'Una habitación doble, por favor.'] } ] },
      { id: 'key', say: ['هذا مفتاحك، غرفتك في الطابق الثالث. هل تحتاج شيئًا آخر؟', 'Here is your key. Your room is on the third floor. Do you need anything else?', 'Aquí tiene su llave. Su habitación está en el tercer piso. ¿Necesita algo más?'], replies: [
        { t: ['في أي ساعة الإفطار؟', 'What time is breakfast?', '¿A qué hora es el desayuno?'], to: 'food' },
        { t: ['ما كلمة سر الواي فاي؟', 'What is the wifi password?', '¿Cuál es la contraseña del wifi?'], to: 'wifi' },
        { t: ['لا، شكرًا جزيلًا.', 'No, thank you very much.', 'No, muchas gracias.'], to: 'end' } ] },
      { id: 'food', say: ['الإفطار من السابعة إلى العاشرة. إقامة سعيدة!', 'Breakfast is from seven to ten. Enjoy your stay!', 'El desayuno es de siete a diez. ¡Feliz estancia!'] },
      { id: 'wifi', say: ['ستجدها على بطاقة المفتاح. إقامة سعيدة!', 'It is on your key card. Enjoy your stay!', 'Está en la tarjeta de la llave. ¡Feliz estancia!'] },
      { id: 'end', say: ['على الرحب والسعة. إقامة سعيدة!', 'You are welcome. Enjoy your stay!', 'De nada. ¡Feliz estancia!'] },
    ] },
    { id: 'way', name: 'السؤال عن الطريق', who: 'أحد المارة', steps: [
      { say: ['مرحبًا، هل تحتاج مساعدة؟', 'Hello, do you need help?', 'Hola, ¿necesita ayuda?'], replies: [
        { t: ['نعم، كيف أصل إلى المتحف؟', 'Yes, how do I get to the museum?', 'Sí, ¿cómo llego al museo?'] },
        { t: ['نعم، أعتقد أنني تائه.', 'Yes, I think I am lost.', 'Sí, creo que estoy perdido.'], to: 'lost' } ] },
      { id: 'route', say: ['امشِ إلى الأمام ثم انعطف يمينًا عند البنك.', 'Go straight, then turn right at the bank.', 'Siga recto y gire a la derecha en el banco.'], replies: [
        { t: ['هل هو بعيد من هنا؟', 'Is it far from here?', '¿Está lejos de aquí?'], to: 'far' },
        { t: ['هل يمكنك أن تكرر من فضلك؟', 'Could you repeat that, please?', '¿Puede repetir, por favor?'], to: 'again' } ] },
      { id: 'lost', say: ['لا تقلق. إلى أين تريد أن تذهب؟', 'Do not worry. Where do you want to go?', 'No se preocupe. ¿Adónde quiere ir?'], replies: [
        { t: ['أريد الذهاب إلى المتحف.', 'I want to go to the museum.', 'Quiero ir al museo.'], to: 'route' },
        { t: ['أبحث عن محطة القطار.', 'I am looking for the train station.', 'Busco la estación de tren.'], to: 'route' } ] },
      { id: 'again', say: ['بالطبع: إلى الأمام، ثم يمينًا عند البنك.', 'Of course: go straight, then right at the bank.', 'Claro: recto y luego a la derecha en el banco.'], replies: [
        { t: ['فهمت الآن، شكرًا جزيلًا.', 'Now I understand, thank you so much.', 'Ahora entiendo, muchas gracias.'], to: 'end' },
        { t: ['هل يمكنني الذهاب سيرًا؟', 'Can I walk there?', '¿Puedo ir a pie?'], to: 'far' } ] },
      { id: 'far', say: ['يبعد حوالي عشر دقائق سيرًا على الأقدام.', 'It is about ten minutes on foot.', 'Está a unos diez minutos a pie.'], replies: [
        { t: ['ممتاز، شكرًا على مساعدتك.', 'Perfect, thank you for your help.', 'Perfecto, gracias por su ayuda.'], to: 'end' },
        { t: ['أفضّل أن آخذ تاكسي.', 'I prefer to take a taxi.', 'Prefiero tomar un taxi.'], to: 'taxi' } ] },
      { id: 'taxi', say: ['موقف التاكسي أمام البنك. رحلة سعيدة!', 'There is a taxi stop in front of the bank. Have a good trip!', 'Hay una parada de taxis enfrente del banco. ¡Buen viaje!'] },
      { id: 'end', say: ['على الرحب والسعة. رحلة سعيدة!', 'You are welcome. Have a good trip!', 'De nada. ¡Buen viaje!'] },
    ] },
    { id: 'doctor', name: 'زيارة الطبيب', who: 'الطبيبة', steps: [
      { say: ['مرحبًا، ما المشكلة؟', 'Hello, what seems to be the problem?', 'Hola, ¿qué le pasa?'], replies: [
        { t: ['عندي صداع شديد.', 'I have a bad headache.', 'Me duele mucho la cabeza.'] },
        { t: ['حلقي يؤلمني.', 'My throat hurts.', 'Me duele la garganta.'] },
        { t: ['لا أستطيع النوم جيدًا.', 'I cannot sleep well.', 'No puedo dormir bien.'] } ] },
      { say: ['منذ متى تشعر بهذا؟', 'How long have you felt like this?', '¿Desde cuándo se siente así?'], replies: [
        { t: ['منذ يومين.', 'For two days.', 'Desde hace dos días.'] },
        { t: ['منذ الأسبوع الماضي.', 'Since last week.', 'Desde la semana pasada.'] } ] },
      { say: ['هل عندك حرارة؟', 'Do you have a fever?', '¿Tiene fiebre?'], replies: [
        { t: ['نعم، قليلًا.', 'Yes, a little.', 'Sí, un poco.'] },
        { t: ['لا، لا أعتقد ذلك.', 'No, I do not think so.', 'No, creo que no.'] } ] },
      { say: ['هل عندك حساسية من أي دواء؟', 'Are you allergic to any medicine?', '¿Es alérgico a algún medicamento?'], replies: [
        { t: ['لا، ليس عندي حساسية.', 'No, I do not have any allergies.', 'No, no tengo alergias.'] },
        { t: ['نعم، من البنسلين.', 'Yes, to penicillin.', 'Sí, a la penicilina.'] } ] },
      { say: ['حسنًا. اشرب الكثير من الماء واسترح.', 'All right. Drink a lot of water and rest.', 'Muy bien. Beba mucha agua y descanse.'], replies: [
        { t: ['هل يجب أن أعود مرة أخرى؟', 'Should I come back again?', '¿Tengo que volver?'] },
        { t: ['شكرًا جزيلًا يا دكتورة.', 'Thank you very much, doctor.', 'Muchas gracias, doctora.'] } ] },
      { say: ['عد بعد أسبوع إذا لم تتحسن. سلامتك!', 'Come back in a week if you are not better. Take care!', 'Vuelva en una semana si no mejora. ¡Cuídese!'] },
    ] },
    { id: 'job', name: 'مقابلة عمل', who: 'مديرة التوظيف', steps: [
      { say: ['أهلًا بك. حدثني عن نفسك.', 'Welcome. Tell me about yourself.', 'Bienvenido. Hábleme de usted.'], replies: [
        { t: ['أنا مهندس وعندي خمس سنوات من الخبرة.', 'I am an engineer with five years of experience.', 'Soy ingeniero y tengo cinco años de experiencia.'] },
        { t: ['تخرجت حديثًا وأحب التعلم.', 'I graduated recently and I love learning.', 'Me gradué hace poco y me encanta aprender.'] } ] },
      { say: ['لماذا تريد العمل معنا؟', 'Why do you want to work with us?', '¿Por qué quiere trabajar con nosotros?'], replies: [
        { t: ['لأنني أريد أن أتطور مهنيًا.', 'Because I want to grow in my career.', 'Porque quiero crecer profesionalmente.'] },
        { t: ['تعجبني منتجات شركتكم.', 'I like the products of your company.', 'Me gustan los productos de su empresa.'] } ] },
      { say: ['ما هي أكبر نقاط قوتك؟', 'What is your greatest strength?', '¿Cuál es su mayor fortaleza?'], replies: [
        { t: ['أعمل جيدًا ضمن فريق.', 'I work well in a team.', 'Trabajo bien en equipo.'] },
        { t: ['أحل المشكلات بسرعة.', 'I solve problems quickly.', 'Resuelvo problemas rápidamente.'] } ] },
      { say: ['متى يمكنك أن تبدأ؟', 'When can you start?', '¿Cuándo puede empezar?'], replies: [
        { t: ['يمكنني البدء الشهر القادم.', 'I can start next month.', 'Puedo empezar el próximo mes.'] },
        { t: ['يمكنني البدء فورًا.', 'I can start immediately.', 'Puedo empezar inmediatamente.'] } ] },
      { say: ['هل عندك أي أسئلة لنا؟', 'Do you have any questions for us?', '¿Tiene alguna pregunta para nosotros?'], replies: [
        { t: ['كيف يبدو يوم العمل المعتاد؟', 'What does a typical day look like?', '¿Cómo es un día normal de trabajo?'] },
        { t: ['ما هي الخطوة التالية؟', 'What is the next step?', '¿Cuál es el siguiente paso?'] } ] },
      { say: ['سؤال جيد. سنرسل لك كل التفاصيل بالبريد. شكرًا لحضورك.', 'Good question. We will send you all the details by email. Thank you for coming.', 'Buena pregunta. Le enviaremos todos los detalles por correo. Gracias por venir.'] },
    ] },
  ];

  /* Free speaking: a question plus openers that help the learner begin. */
  const PROMPTS = [
    { id: 'self', q: ['تحدث عن نفسك وعن عائلتك.', 'Tell me about yourself and your family.', 'Háblame de ti y de tu familia.'],
      help: [['اسمي… وعمري…', 'My name is… and I am…', 'Me llamo… y tengo…'], ['أعيش في… مع…', 'I live in… with…', 'Vivo en… con…'], ['عائلتي…', 'My family is…', 'Mi familia es…']] },
    { id: 'yesterday', q: ['ماذا فعلت أمس؟', 'What did you do yesterday?', '¿Qué hiciste ayer?'],
      help: [['في الصباح…', 'In the morning I…', 'Por la mañana…'], ['بعد ذلك ذهبت إلى…', 'After that I went to…', 'Después fui a…'], ['في النهاية…', 'In the end…', 'Al final…']] },
    { id: 'city', q: ['صف مدينتك. ماذا تحب فيها؟', 'Describe your city. What do you like about it?', 'Describe tu ciudad. ¿Qué te gusta de ella?'],
      help: [['مدينتي مشهورة بـ…', 'My city is famous for…', 'Mi ciudad es famosa por…'], ['أفضل مكان هو…', 'The best place is…', 'El mejor lugar es…'], ['لا أحب…', 'I do not like…', 'No me gusta…']] },
    { id: 'food', q: ['ما أكلتك المفضلة؟ وكيف تُحضَّر؟', 'What is your favorite food? How do you make it?', '¿Cuál es tu comida favorita? ¿Cómo se prepara?'],
      help: [['أكلتي المفضلة هي…', 'My favorite food is…', 'Mi comida favorita es…'], ['أولًا تحتاج إلى…', 'First you need…', 'Primero necesitas…'], ['ثم…', 'Then you…', 'Luego…']] },
    { id: 'trip', q: ['احكِ عن رحلة لا تنساها.', 'Tell me about a trip you will never forget.', 'Cuéntame un viaje que nunca olvidarás.'],
      help: [['قبل سنتين سافرت إلى…', 'Two years ago I traveled to…', 'Hace dos años viajé a…'], ['كان الجو…', 'The weather was…', 'El tiempo era…'], ['أكثر ما أعجبني…', 'What I liked most was…', 'Lo que más me gustó fue…']] },
    { id: 'job', q: ['ما وظيفة أحلامك؟ ولماذا؟', 'What is your dream job, and why?', '¿Cuál es el trabajo de tus sueños y por qué?'],
      help: [['أحب أن أعمل…', 'I would like to work as…', 'Me gustaría trabajar de…'], ['لأن…', 'Because…', 'Porque…'], ['أنا جيد في…', 'I am good at…', 'Soy bueno en…']] },
    { id: 'phone', q: ['هل نستخدم الهاتف أكثر من اللازم؟', 'Do we use our phones too much?', '¿Usamos demasiado el móvil?'],
      help: [['في رأيي…', 'In my opinion…', 'En mi opinión…'], ['من ناحية… ومن ناحية أخرى…', 'On one hand… on the other hand…', 'Por un lado… por otro lado…'], ['على سبيل المثال…', 'For example…', 'Por ejemplo…']] },
    { id: 'future', q: ['أين ترى نفسك بعد خمس سنوات؟', 'Where do you see yourself in five years?', '¿Dónde te ves en cinco años?'],
      help: [['بعد خمس سنوات أريد…', 'In five years I want to…', 'En cinco años quiero…'], ['أخطط لـ…', 'I am planning to…', 'Pienso…'], ['أتمنى أن…', 'I hope that…', 'Espero que…']] },
  ];

  const api = { TOPICS, TALKS, PROMPTS };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Content = api;
})(this);
