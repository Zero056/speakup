/* Practice material. Every line is [Arabic, English, Spanish, Dutch, Turkish]. */
(function (root) {
  const TOPICS = [
    { id: 'meet', name: 'التعارف', lines: [
      ['أهلًا، تشرفت بمعرفتك.', 'Hi, nice to meet you.', 'Hola, mucho gusto.', 'Hallo, leuk je te ontmoeten.', 'Merhaba, tanıştığımıza memnun oldum.'],
      ['ما اسمك؟', 'What is your name?', '¿Cómo te llamas?', 'Hoe heet je?', 'Adın ne?'],
      ['أنا من مصر.', 'I am from Egypt.', 'Soy de Egipto.', 'Ik kom uit Egypte.', 'Ben Mısırlıyım.'],
      ['من أين أنت؟', 'Where are you from?', '¿De dónde eres?', 'Waar kom je vandaan?', 'Nerelisin?'],
      ['أتعلم اللغة منذ شهرين.', 'I have been learning for two months.', 'Llevo dos meses aprendiendo.', 'Ik leer nu twee maanden.', 'İki aydır öğreniyorum.'],
      ['ماذا تعمل؟', 'What do you do for work?', '¿A qué te dedicas?', 'Wat voor werk doe je?', 'Ne iş yapıyorsun?'],
      ['هل يمكنك التحدث ببطء من فضلك؟', 'Could you speak more slowly, please?', '¿Puedes hablar más despacio, por favor?', 'Kun je alsjeblieft wat langzamer praten?', 'Biraz daha yavaş konuşabilir misin, lütfen?'],
      ['سعدت بالحديث معك.', 'It was great talking to you.', 'Fue un placer hablar contigo.', 'Het was leuk om met je te praten.', 'Seninle konuşmak çok güzeldi.'],
    ] },
    { id: 'daily', name: 'الحياة اليومية', lines: [
      ['أستيقظ عادةً في السابعة.', 'I usually wake up at seven.', 'Normalmente me despierto a las siete.', 'Ik word meestal om zeven uur wakker.', 'Genellikle saat yedide uyanırım.'],
      ['أذهب إلى العمل بالمترو.', 'I go to work by metro.', 'Voy al trabajo en metro.', 'Ik ga met de metro naar mijn werk.', 'İşe metroyla gidiyorum.'],
      ['ماذا ستفعل الليلة؟', 'What are you doing tonight?', '¿Qué vas a hacer esta noche?', 'Wat ga je vanavond doen?', 'Bu akşam ne yapıyorsun?'],
      ['أنا متعب قليلًا اليوم.', 'I am a little tired today.', 'Hoy estoy un poco cansado.', 'Ik ben vandaag een beetje moe.', 'Bugün biraz yorgunum.'],
      ['الجو حار جدًا اليوم.', 'It is very hot today.', 'Hoy hace mucho calor.', 'Het is vandaag erg warm.', 'Bugün hava çok sıcak.'],
      ['أحتاج أن أشتري بعض الخبز.', 'I need to buy some bread.', 'Necesito comprar pan.', 'Ik moet brood kopen.', 'Ekmek almam lazım.'],
      ['في وقت فراغي أحب القراءة.', 'In my free time I like to read.', 'En mi tiempo libre me gusta leer.', 'In mijn vrije tijd lees ik graag.', 'Boş zamanlarımda kitap okumayı severim.'],
      ['أراك غدًا في نفس الموعد.', 'See you tomorrow at the same time.', 'Nos vemos mañana a la misma hora.', 'Tot morgen, zelfde tijd.', 'Yarın aynı saatte görüşürüz.'],
    ] },
    { id: 'food', name: 'المطعم والمقهى', lines: [
      ['طاولة لشخصين من فضلك.', 'A table for two, please.', 'Una mesa para dos, por favor.', 'Een tafel voor twee, alstublieft.', 'İki kişilik bir masa, lütfen.'],
      ['هل يمكنني رؤية قائمة الطعام؟', 'Can I see the menu, please?', '¿Puedo ver el menú, por favor?', 'Mag ik de menukaart zien, alstublieft?', 'Menüyü görebilir miyim, lütfen?'],
      ['بماذا تنصحني؟', 'What do you recommend?', '¿Qué me recomienda?', 'Wat raadt u aan?', 'Ne tavsiye edersiniz?'],
      ['أريد قهوة بالحليب.', 'I would like a coffee with milk.', 'Quiero un café con leche.', 'Ik wil graag een koffie met melk.', 'Sütlü bir kahve istiyorum.'],
      ['بدون سكر من فضلك.', 'No sugar, please.', 'Sin azúcar, por favor.', 'Zonder suiker, alstublieft.', 'Şekersiz olsun, lütfen.'],
      ['عندي حساسية من المكسرات.', 'I am allergic to nuts.', 'Soy alérgico a los frutos secos.', 'Ik ben allergisch voor noten.', 'Kuruyemişe alerjim var.'],
      ['كان الطعام لذيذًا.', 'The food was delicious.', 'La comida estaba deliciosa.', 'Het eten was heerlijk.', 'Yemek çok lezzetliydi.'],
      ['الحساب من فضلك.', 'Could we have the bill, please?', 'La cuenta, por favor.', 'Mogen we de rekening, alstublieft?', 'Hesabı alabilir miyiz, lütfen?'],
    ] },
    { id: 'travel', name: 'السفر والمطار', lines: [
      ['أين بوابة الصعود؟', 'Where is the boarding gate?', '¿Dónde está la puerta de embarque?', 'Waar is de gate?', 'Biniş kapısı nerede?'],
      ['عندي حقيبة واحدة.', 'I have one suitcase.', 'Tengo una maleta.', 'Ik heb één koffer.', 'Bir valizim var.'],
      ['أنا هنا للسياحة.', 'I am here on vacation.', 'Estoy aquí de vacaciones.', 'Ik ben hier op vakantie.', 'Buraya tatil için geldim.'],
      ['سأبقى لمدة أسبوع.', 'I am staying for a week.', 'Me quedo una semana.', 'Ik blijf een week.', 'Bir hafta kalacağım.'],
      ['حقيبتي لم تصل.', 'My suitcase has not arrived.', 'Mi maleta no ha llegado.', 'Mijn koffer is niet aangekomen.', 'Valizim gelmedi.'],
      ['متى تقلع الرحلة؟', 'What time does the flight leave?', '¿A qué hora sale el vuelo?', 'Hoe laat vertrekt de vlucht?', 'Uçak saat kaçta kalkıyor?'],
      ['أريد مقعدًا بجوار النافذة.', 'I would like a window seat.', 'Quiero un asiento de ventana.', 'Ik wil graag een plaats bij het raam.', 'Pencere kenarında bir koltuk istiyorum.'],
      ['أين يمكنني إيجاد تاكسي؟', 'Where can I find a taxi?', '¿Dónde puedo encontrar un taxi?', 'Waar kan ik een taxi vinden?', 'Nerede taksi bulabilirim?'],
    ] },
    { id: 'city', name: 'الاتجاهات في المدينة', lines: [
      ['معذرة، كيف أصل إلى المحطة؟', 'Excuse me, how do I get to the station?', 'Perdón, ¿cómo llego a la estación?', 'Pardon, hoe kom ik bij het station?', 'Affedersiniz, istasyona nasıl gidebilirim?'],
      ['هل هو بعيد من هنا؟', 'Is it far from here?', '¿Está lejos de aquí?', 'Is het ver hiervandaan?', 'Buradan uzak mı?'],
      ['امشِ إلى الأمام ثم انعطف يسارًا.', 'Go straight and then turn left.', 'Siga recto y luego gire a la izquierda.', 'Ga rechtdoor en sla dan linksaf.', 'Düz gidin, sonra sola dönün.'],
      ['إنه على اليمين بجوار البنك.', 'It is on the right, next to the bank.', 'Está a la derecha, al lado del banco.', 'Het is aan de rechterkant, naast de bank.', 'Sağ tarafta, bankanın yanında.'],
      ['أعتقد أنني تائه.', 'I think I am lost.', 'Creo que estoy perdido.', 'Ik denk dat ik verdwaald ben.', 'Sanırım kayboldum.'],
      ['أي حافلة تذهب إلى وسط المدينة؟', 'Which bus goes to the city center?', '¿Qué autobús va al centro?', 'Welke bus gaat naar het centrum?', 'Şehir merkezine hangi otobüs gidiyor?'],
      ['هل يمكنك أن تريني على الخريطة؟', 'Can you show me on the map?', '¿Me lo puede mostrar en el mapa?', 'Kunt u het op de kaart laten zien?', 'Haritada gösterebilir misiniz?'],
      ['شكرًا جزيلًا على مساعدتك.', 'Thank you so much for your help.', 'Muchas gracias por su ayuda.', 'Heel erg bedankt voor uw hulp.', 'Yardımınız için çok teşekkür ederim.'],
    ] },
    { id: 'shop', name: 'التسوق', lines: [
      ['بكم هذا؟', 'How much is this?', '¿Cuánto cuesta esto?', 'Hoeveel kost dit?', 'Bu ne kadar?'],
      ['أنا فقط أتفرج، شكرًا.', 'I am just looking, thanks.', 'Solo estoy mirando, gracias.', 'Ik kijk alleen even rond, bedankt.', 'Sadece bakıyorum, teşekkürler.'],
      ['هل عندكم مقاس أكبر؟', 'Do you have a bigger size?', '¿Tiene una talla más grande?', 'Heeft u een grotere maat?', 'Daha büyük bedeni var mı?'],
      ['هل يمكنني تجربته؟', 'Can I try it on?', '¿Me lo puedo probar?', 'Mag ik het passen?', 'Deneyebilir miyim?'],
      ['إنه غالٍ قليلًا.', 'It is a bit expensive.', 'Es un poco caro.', 'Het is een beetje duur.', 'Biraz pahalı.'],
      ['هل يمكنني الدفع بالبطاقة؟', 'Can I pay by card?', '¿Puedo pagar con tarjeta?', 'Kan ik met de kaart betalen?', 'Kartla ödeyebilir miyim?'],
      ['سآخذ هذا.', 'I will take this one.', 'Me llevo este.', 'Ik neem deze.', 'Bunu alıyorum.'],
      ['أريد إرجاع هذا القميص.', 'I would like to return this shirt.', 'Quiero devolver esta camisa.', 'Ik wil dit overhemd graag terugbrengen.', 'Bu gömleği iade etmek istiyorum.'],
    ] },
    { id: 'health', name: 'عند الطبيب', lines: [
      ['لا أشعر أنني بخير.', 'I do not feel well.', 'No me siento bien.', 'Ik voel me niet goed.', 'Kendimi iyi hissetmiyorum.'],
      ['عندي صداع منذ أمس.', 'I have had a headache since yesterday.', 'Me duele la cabeza desde ayer.', 'Ik heb sinds gisteren hoofdpijn.', 'Dünden beri başım ağrıyor.'],
      ['يؤلمني حلقي عندما أبلع.', 'My throat hurts when I swallow.', 'Me duele la garganta cuando trago.', 'Mijn keel doet pijn als ik slik.', 'Yutkunurken boğazım ağrıyor.'],
      ['أحتاج إلى حجز موعد.', 'I need to make an appointment.', 'Necesito pedir una cita.', 'Ik wil graag een afspraak maken.', 'Randevu almam gerekiyor.'],
      ['كم مرة آخذ هذا الدواء؟', 'How often should I take this medicine?', '¿Cada cuánto tomo esta medicina?', 'Hoe vaak moet ik dit medicijn innemen?', 'Bu ilacı ne sıklıkla almalıyım?'],
      ['أين أقرب صيدلية؟', 'Where is the nearest pharmacy?', '¿Dónde está la farmacia más cercana?', 'Waar is de dichtstbijzijnde apotheek?', 'En yakın eczane nerede?'],
      ['عندي حساسية من البنسلين.', 'I am allergic to penicillin.', 'Soy alérgico a la penicilina.', 'Ik ben allergisch voor penicilline.', 'Penisiline alerjim var.'],
      ['أشعر بتحسن كبير الآن.', 'I feel much better now.', 'Ahora me siento mucho mejor.', 'Ik voel me nu veel beter.', 'Şimdi kendimi çok daha iyi hissediyorum.'],
    ] },
    { id: 'work', name: 'العمل والاجتماعات', lines: [
      ['هل يمكننا أن نبدأ الاجتماع؟', 'Can we start the meeting?', '¿Podemos empezar la reunión?', 'Kunnen we de vergadering beginnen?', 'Toplantıya başlayabilir miyiz?'],
      ['أعمل على مشروع جديد.', 'I am working on a new project.', 'Estoy trabajando en un proyecto nuevo.', 'Ik werk aan een nieuw project.', 'Yeni bir proje üzerinde çalışıyorum.'],
      ['سأرسل لك التقرير غدًا.', 'I will send you the report tomorrow.', 'Te envío el informe mañana.', 'Ik stuur je morgen het verslag.', 'Raporu sana yarın göndereceğim.'],
      ['هل يمكنك أن تشرح ذلك مرة أخرى؟', 'Could you explain that again?', '¿Puedes explicarlo otra vez?', 'Kun je dat nog een keer uitleggen?', 'Bunu tekrar açıklayabilir misin?'],
      ['أتفق معك تمامًا.', 'I completely agree with you.', 'Estoy totalmente de acuerdo contigo.', 'Ik ben het helemaal met je eens.', 'Sana tamamen katılıyorum.'],
      ['نحتاج إلى مزيد من الوقت.', 'We need a little more time.', 'Necesitamos un poco más de tiempo.', 'We hebben wat meer tijd nodig.', 'Biraz daha zamana ihtiyacımız var.'],
      ['ما هو الموعد النهائي؟', 'What is the deadline?', '¿Cuál es la fecha límite?', 'Wat is de deadline?', 'Son teslim tarihi ne zaman?'],
      ['عندي خمس سنوات من الخبرة.', 'I have five years of experience.', 'Tengo cinco años de experiencia.', 'Ik heb vijf jaar ervaring.', 'Beş yıllık deneyimim var.'],
    ] },
    { id: 'phone', name: 'على الهاتف', lines: [
      ['مرحبًا، هل يمكنني التحدث مع سارة؟', 'Hello, may I speak to Sara?', 'Hola, ¿puedo hablar con Sara?', 'Hallo, mag ik Sara spreken?', 'Merhaba, Sara ile görüşebilir miyim?'],
      ['من المتصل؟', 'Who is calling, please?', '¿De parte de quién?', 'Met wie spreek ik?', 'Kim arıyor, lütfen?'],
      ['لحظة من فضلك.', 'One moment, please.', 'Un momento, por favor.', 'Een moment, alstublieft.', 'Bir dakika, lütfen.'],
      ['الصوت غير واضح.', 'I cannot hear you very well.', 'No te oigo muy bien.', 'Ik kan je niet goed horen.', 'Seni pek iyi duyamıyorum.'],
      ['هل يمكنك أن تكرر من فضلك؟', 'Could you repeat that, please?', '¿Puedes repetir, por favor?', 'Kunt u dat herhalen, alstublieft?', 'Tekrar eder misiniz, lütfen?'],
      ['سأتصل بك لاحقًا.', 'I will call you back later.', 'Te llamo más tarde.', 'Ik bel je later terug.', 'Seni sonra ararım.'],
      ['هل تريد ترك رسالة؟', 'Would you like to leave a message?', '¿Quieres dejar un mensaje?', 'Wilt u een bericht achterlaten?', 'Mesaj bırakmak ister misiniz?'],
      ['أرسل لي رسالة عندما تصل.', 'Text me when you arrive.', 'Mándame un mensaje cuando llegues.', 'Stuur me een berichtje als je er bent.', 'Varınca bana mesaj at.'],
    ] },
    { id: 'opinion', name: 'الرأي والمشاعر', lines: [
      ['في رأيي، إنها فكرة جيدة.', 'In my opinion, it is a good idea.', 'En mi opinión, es una buena idea.', 'Volgens mij is het een goed idee.', 'Bence bu iyi bir fikir.'],
      ['لست متأكدًا من ذلك.', 'I am not sure about that.', 'No estoy seguro de eso.', 'Daar ben ik niet zeker van.', 'Bundan emin değilim.'],
      ['أفضّل البقاء في المنزل.', 'I prefer to stay at home.', 'Prefiero quedarme en casa.', 'Ik blijf liever thuis.', 'Evde kalmayı tercih ederim.'],
      ['أنا فخور بك جدًا.', 'I am very proud of you.', 'Estoy muy orgulloso de ti.', 'Ik ben heel trots op je.', 'Seninle gurur duyuyorum.'],
      ['ماذا تعتقد؟', 'What do you think?', '¿Qué piensas?', 'Wat denk je?', 'Ne düşünüyorsun?'],
      ['معك حق.', 'You are right.', 'Tienes razón.', 'Je hebt gelijk.', 'Haklısın.'],
      ['أشعر بالتوتر قبل الامتحان.', 'I feel nervous before the exam.', 'Me siento nervioso antes del examen.', 'Ik ben zenuwachtig voor het examen.', 'Sınavdan önce gergin hissediyorum.'],
      ['لو كان عندي وقت لسافرت أكثر.', 'If I had time, I would travel more.', 'Si tuviera tiempo, viajaría más.', 'Als ik tijd had, zou ik meer reizen.', 'Zamanım olsaydı daha çok seyahat ederdim.'],
    ] },
    { id: 'problem', name: 'الشكاوى وحل المشكلات', lines: [
      ['طلبت هذا قبل أسبوعين ولم يصل بعد.', 'I ordered this two weeks ago and it still has not arrived.', 'Pedí esto hace dos semanas y todavía no ha llegado.', 'Ik heb dit twee weken geleden besteld en het is nog steeds niet aangekomen.', 'Bunu iki hafta önce sipariş ettim ama hâlâ gelmedi.'],
      ['أخشى أن هناك خطأ في الفاتورة.', 'I am afraid there is a mistake in the bill.', 'Me temo que hay un error en la factura.', 'Ik ben bang dat er een fout in de rekening zit.', 'Korkarım faturada bir hata var.'],
      ['هل يمكنني التحدث مع المدير من فضلك؟', 'Could I speak to the manager, please?', '¿Podría hablar con el encargado, por favor?', 'Zou ik de manager kunnen spreken, alstublieft?', 'Müdürle görüşebilir miyim, lütfen?'],
      ['التكييف في غرفتي لا يعمل منذ الصباح.', 'The air conditioning in my room has not worked since this morning.', 'El aire acondicionado de mi habitación no funciona desde esta mañana.', 'De airconditioning in mijn kamer werkt sinds vanochtend niet.', 'Odamdaki klima sabahtan beri çalışmıyor.'],
      ['أفضّل استرداد نقودي على استبداله.', 'I would rather get my money back than exchange it.', 'Prefiero que me devuelvan el dinero a cambiarlo.', 'Ik krijg liever mijn geld terug dan dat ik het ruil.', 'Değiştirmek yerine paramı geri almayı tercih ederim.'],
      ['ماذا يمكننا أن نفعل لحل هذه المشكلة؟', 'What can we do to solve this problem?', '¿Qué podemos hacer para resolver este problema?', 'Wat kunnen we doen om dit probleem op te lossen?', 'Bu sorunu çözmek için ne yapabiliriz?'],
      ['وعدتموني بأن يكون جاهزًا اليوم.', 'You promised me that it would be ready today.', 'Me prometieron que estaría listo hoy.', 'U had me beloofd dat het vandaag klaar zou zijn.', 'Bugün hazır olacağına söz vermiştiniz.'],
      ['أقدّر صبرك ومساعدتك.', 'I really appreciate your patience and your help.', 'Le agradezco mucho su paciencia y su ayuda.', 'Ik waardeer uw geduld en uw hulp enorm.', 'Sabrınız ve yardımınız için gerçekten minnettarım.'],
    ] },
    { id: 'story', name: 'حكاية موقف حدث لك', lines: [
      ['كنت أمشي إلى البيت عندما بدأ المطر.', 'I was walking home when it started to rain.', 'Iba caminando a casa cuando empezó a llover.', 'Ik liep naar huis toen het begon te regenen.', 'Eve yürürken yağmur yağmaya başladı.'],
      ['لن تصدق ما حدث لي أمس.', 'You will not believe what happened to me yesterday.', 'No vas a creer lo que me pasó ayer.', 'Je gelooft nooit wat me gisteren is overkomen.', 'Dün başıma gelenlere inanamayacaksın.'],
      ['عندما وصلت كان القطار قد غادر.', 'When I arrived, the train had already left.', 'Cuando llegué, el tren ya había salido.', 'Toen ik aankwam, was de trein al vertrokken.', 'Ben vardığımda tren çoktan kalkmıştı.'],
      ['في البداية ظننت أنها مزحة.', 'At first I thought it was a joke.', 'Al principio pensé que era una broma.', 'Eerst dacht ik dat het een grap was.', 'İlk başta bunun bir şaka olduğunu sandım.'],
      ['فجأة سمعت شخصًا ينادي اسمي.', 'Suddenly I heard someone calling my name.', 'De repente oí a alguien llamándome por mi nombre.', 'Plotseling hoorde ik iemand mijn naam roepen.', 'Birden birinin adımı seslendiğini duydum.'],
      ['لحسن الحظ لم يُصب أحد.', 'Fortunately, nobody was hurt.', 'Por suerte, nadie resultó herido.', 'Gelukkig raakte niemand gewond.', 'Neyse ki kimse yaralanmadı.'],
      ['كان يجب أن أستمع إلى نصيحتك.', 'I should have listened to your advice.', 'Debería haber escuchado tu consejo.', 'Ik had naar je advies moeten luisteren.', 'Tavsiyeni dinlemeliydim.'],
      ['لم أضحك هكذا منذ زمن طويل.', 'I had not laughed like that for a long time.', 'Hacía mucho tiempo que no me reía así.', 'Ik had al heel lang niet zo gelachen.', 'Uzun zamandır böyle gülmemiştim.'],
    ] },
    { id: 'debate', name: 'النقاش والإقناع', lines: [
      ['أفهم وجهة نظرك، لكنني لا أتفق معك.', 'I see your point, but I do not agree with you.', 'Entiendo tu punto de vista, pero no estoy de acuerdo contigo.', 'Ik begrijp je standpunt, maar ik ben het niet met je eens.', 'Ne demek istediğini anlıyorum ama sana katılmıyorum.'],
      ['هذا يعتمد على الموقف.', 'It depends on the situation.', 'Depende de la situación.', 'Het hangt van de situatie af.', 'Bu duruma göre değişir.'],
      ['من ناحية أخرى، سيكلف ذلك أكثر بكثير.', 'On the other hand, it would cost much more.', 'Por otro lado, costaría mucho más.', 'Aan de andere kant zou het veel meer kosten.', 'Öte yandan, bu çok daha pahalıya mal olur.'],
      ['دعني أعطيك مثالًا واضحًا.', 'Let me give you a clear example.', 'Déjame darte un ejemplo claro.', 'Laat me je een duidelijk voorbeeld geven.', 'Sana açık bir örnek vereyim.'],
      ['السبب الرئيسي هو أننا لا نملك وقتًا كافيًا.', 'The main reason is that we do not have enough time.', 'La razón principal es que no tenemos suficiente tiempo.', 'De belangrijkste reden is dat we niet genoeg tijd hebben.', 'Asıl sebep, yeterince zamanımızın olmaması.'],
      ['كلما تدربت أكثر أصبح الأمر أسهل.', 'The more you practice, the easier it becomes.', 'Cuanto más practicas, más fácil se vuelve.', 'Hoe meer je oefent, hoe makkelijker het wordt.', 'Ne kadar çok pratik yaparsan, o kadar kolaylaşır.'],
      ['هل فكرت في حل آخر؟', 'Have you thought about another solution?', '¿Has pensado en otra solución?', 'Heb je over een andere oplossing nagedacht?', 'Başka bir çözüm düşündün mü?'],
      ['لقد أقنعتني، لنجرب فكرتك.', 'You have convinced me, let us try your idea.', 'Me has convencido, probemos tu idea.', 'Je hebt me overtuigd, laten we jouw idee proberen.', 'Beni ikna ettin, senin fikrini deneyelim.'],
    ] },
    { id: 'plans', name: 'الخطط والافتراضات', lines: [
      ['إذا انتهيت مبكرًا فسأتصل بك.', 'If I finish early, I will call you.', 'Si termino temprano, te llamaré.', 'Als ik vroeg klaar ben, bel ik je.', 'Erken bitirirsem seni ararım.'],
      ['لو كنت مكانك لقبلت العرض.', 'If I were you, I would accept the offer.', 'Si yo fuera tú, aceptaría la oferta.', 'Als ik jou was, zou ik het aanbod aannemen.', 'Senin yerinde olsam teklifi kabul ederdim.'],
      ['لو علمت بذلك لجئت مبكرًا.', 'If I had known, I would have come earlier.', 'Si lo hubiera sabido, habría venido antes.', 'Als ik het had geweten, was ik eerder gekomen.', 'Bilseydim daha erken gelirdim.'],
      ['أتطلع إلى العمل معكم.', 'I am looking forward to working with you.', 'Tengo muchas ganas de trabajar con ustedes.', 'Ik kijk ernaar uit om met u samen te werken.', 'Sizinle çalışmayı dört gözle bekliyorum.'],
      ['أفكر في الانتقال إلى بلد آخر.', 'I am thinking about moving to another country.', 'Estoy pensando en mudarme a otro país.', 'Ik denk erover om naar een ander land te verhuizen.', 'Başka bir ülkeye taşınmayı düşünüyorum.'],
      ['سأستمر في التعلم حتى أتحدث بطلاقة.', 'I will keep learning until I speak fluently.', 'Seguiré aprendiendo hasta hablar con fluidez.', 'Ik blijf leren tot ik vloeiend spreek.', 'Akıcı konuşana kadar öğrenmeye devam edeceğim.'],
      ['على الرغم من صعوبته فإنه يستحق المحاولة.', 'Although it is difficult, it is worth trying.', 'Aunque es difícil, vale la pena intentarlo.', 'Hoewel het moeilijk is, is het de moeite waard om te proberen.', 'Zor olsa da denemeye değer.'],
      ['بحلول الصيف سأكون قد وفرت مالًا كافيًا.', 'By summer I will have saved enough money.', 'Para el verano habré ahorrado suficiente dinero.', 'Tegen de zomer heb ik genoeg geld gespaard.', 'Yaza kadar yeterince para biriktirmiş olacağım.'],
    ] },
  ];

  /* A step is what the other person says plus the replies the learner can give.
     `to` names the next step; without it the talk moves to the following step.
     A step with no replies ends the talk. */
  const TALKS = [
    { id: 'cafe', name: 'طلب في المقهى', who: 'البائع', steps: [
      { say: ['صباح الخير! ماذا تحب أن تطلب؟', 'Good morning! What would you like?', '¡Buenos días! ¿Qué desea?', 'Goedemorgen! Wat wilt u bestellen?', 'Günaydın! Ne istersiniz?'], replies: [
        { t: ['أريد قهوة بالحليب من فضلك.', 'I would like a coffee with milk, please.', 'Quiero un café con leche, por favor.', 'Ik wil graag een koffie met melk, alstublieft.', 'Sütlü bir kahve istiyorum, lütfen.'] },
        { t: ['شاي من فضلك.', 'A cup of tea, please.', 'Un té, por favor.', 'Een kopje thee, alstublieft.', 'Bir bardak çay, lütfen.'] },
        { t: ['بماذا تنصحني؟', 'What do you recommend?', '¿Qué me recomienda?', 'Wat raadt u aan?', 'Ne tavsiye edersiniz?'], to: 'advice' } ] },
      { id: 'size', say: ['بالتأكيد. حجم صغير أم كبير؟', 'Of course. Small or large?', 'Claro. ¿Pequeño o grande?', 'Natuurlijk. Klein of groot?', 'Tabii. Küçük mü, büyük mü?'], replies: [
        { t: ['صغير من فضلك.', 'Small, please.', 'Pequeño, por favor.', 'Klein, alstublieft.', 'Küçük, lütfen.'], to: 'eat' },
        { t: ['كبير من فضلك.', 'Large, please.', 'Grande, por favor.', 'Groot, alstublieft.', 'Büyük, lütfen.'], to: 'eat' } ] },
      { id: 'advice', say: ['الشوكولاتة الساخنة رائعة. هل تريد تجربتها؟', 'The hot chocolate is great. Do you want to try it?', 'El chocolate caliente está muy rico. ¿Quiere probarlo?', 'De warme chocolademelk is heerlijk. Wilt u die proberen?', 'Sıcak çikolata harika. Denemek ister misiniz?'], replies: [
        { t: ['نعم، سأجربها.', 'Yes, I will try it.', 'Sí, lo voy a probar.', 'Ja, die wil ik proberen.', 'Evet, deneyeceğim.'], to: 'size' },
        { t: ['لا شكرًا، قهوة فقط.', 'No thanks, just a coffee.', 'No, gracias, solo un café.', 'Nee, bedankt, alleen een koffie.', 'Hayır, teşekkürler, sadece bir kahve.'], to: 'size' } ] },
      { id: 'eat', say: ['هل تريد شيئًا تأكله؟', 'Would you like anything to eat?', '¿Quiere algo de comer?', 'Wilt u iets eten?', 'Yiyecek bir şey ister misiniz?'], replies: [
        { t: ['نعم، قطعة كعك من فضلك.', 'Yes, a piece of cake, please.', 'Sí, un trozo de pastel, por favor.', 'Ja, een stuk taart, alstublieft.', 'Evet, bir dilim pasta, lütfen.'] },
        { t: ['لا، هذا كل شيء، شكرًا.', 'No, that is all, thank you.', 'No, eso es todo, gracias.', 'Nee, dat is alles, dank u.', 'Hayır, hepsi bu, teşekkür ederim.'] } ] },
      { say: ['هل ستدفع نقدًا أم بالبطاقة؟', 'Will you pay by cash or card?', '¿Paga en efectivo o con tarjeta?', 'Betaalt u contant of met de kaart?', 'Nakit mi, kartla mı ödeyeceksiniz?'], replies: [
        { t: ['بالبطاقة من فضلك.', 'By card, please.', 'Con tarjeta, por favor.', 'Met de kaart, alstublieft.', 'Kartla, lütfen.'] },
        { t: ['نقدًا. تفضل.', 'Cash. Here you are.', 'En efectivo. Aquí tiene.', 'Contant. Alstublieft.', 'Nakit. Buyurun.'] } ] },
      { say: ['شكرًا! أتمنى لك يومًا سعيدًا.', 'Thank you! Have a nice day.', '¡Gracias! Que tenga un buen día.', 'Dank u wel! Fijne dag nog.', 'Teşekkürler! İyi günler.'] },
    ] },
    { id: 'friend', name: 'صديق جديد', who: 'أليكس', steps: [
      { say: ['أهلًا! أنا أليكس. ما اسمك؟', 'Hi! I am Alex. What is your name?', '¡Hola! Soy Alex. ¿Cómo te llamas?', 'Hoi! Ik ben Alex. Hoe heet je?', 'Selam! Ben Alex. Senin adın ne?'], replies: [
        { t: ['أهلًا أليكس، تشرفت بمعرفتك.', 'Hi Alex, nice to meet you.', 'Hola Alex, mucho gusto.', 'Hoi Alex, leuk je te ontmoeten.', 'Selam Alex, tanıştığımıza memnun oldum.'] },
        { t: ['اسمي آدم، وأنت كيف حالك؟', 'My name is Adam. How are you?', 'Me llamo Adam. ¿Cómo estás?', 'Ik heet Adam. Hoe gaat het met je?', 'Benim adım Adem. Nasılsın?'] } ] },
      { say: ['سعيد بمعرفتك! من أين أنت؟', 'Good to meet you! Where are you from?', '¡Encantado! ¿De dónde eres?', 'Leuk je te ontmoeten! Waar kom je vandaan?', 'Ben de memnun oldum! Nerelisin?'], replies: [
        { t: ['أنا من مصر.', 'I am from Egypt.', 'Soy de Egipto.', 'Ik kom uit Egypte.', 'Ben Mısırlıyım.'] },
        { t: ['أنا من القاهرة، وأنت؟', 'I am from Cairo. And you?', 'Soy de El Cairo. ¿Y tú?', 'Ik kom uit Caïro. En jij?', 'Kahireliyim. Ya sen?'] } ] },
      { say: ['رائع! أحب أن أزور الأهرامات. ماذا تفعل في وقت فراغك؟', 'Cool! I want to visit the pyramids. What do you do in your free time?', '¡Qué bien! Quiero visitar las pirámides. ¿Qué haces en tu tiempo libre?', 'Leuk! Ik wil de piramides bezoeken. Wat doe je in je vrije tijd?', 'Harika! Piramitleri ziyaret etmek istiyorum. Boş zamanlarında ne yaparsın?'], replies: [
        { t: ['أحب لعب كرة القدم.', 'I like to play football.', 'Me gusta jugar al fútbol.', 'Ik voetbal graag.', 'Futbol oynamayı severim.'] },
        { t: ['أحب مشاهدة الأفلام.', 'I like watching movies.', 'Me gusta ver películas.', 'Ik kijk graag films.', 'Film izlemeyi severim.'], to: 'films' },
        { t: ['أتعلم اللغات.', 'I learn languages.', 'Aprendo idiomas.', 'Ik leer talen.', 'Dil öğreniyorum.'] } ] },
      { id: 'out', say: ['وأنا أيضًا! هل نتناول القهوة يوم السبت؟', 'Me too! Shall we have a coffee on Saturday?', '¡Yo también! ¿Tomamos un café el sábado?', 'Ik ook! Zullen we zaterdag koffie drinken?', 'Ben de! Cumartesi günü kahve içelim mi?'], replies: [
        { t: ['نعم، فكرة رائعة.', 'Yes, that is a great idea.', 'Sí, es una gran idea.', 'Ja, dat is een geweldig idee.', 'Evet, bu harika bir fikir.'], to: 'end' },
        { t: ['آسف، أنا مشغول يوم السبت.', 'Sorry, I am busy on Saturday.', 'Lo siento, el sábado estoy ocupado.', 'Sorry, zaterdag heb ik het druk.', 'Üzgünüm, cumartesi günü meşgulüm.'], to: 'later' } ] },
      { id: 'films', say: ['أي نوع من الأفلام تفضل؟', 'What kind of movies do you prefer?', '¿Qué tipo de películas prefieres?', 'Wat voor films vind je het leukst?', 'Ne tür filmleri tercih edersin?'], replies: [
        { t: ['أفضّل الأفلام الكوميدية.', 'I prefer comedies.', 'Prefiero las comedias.', 'Ik kijk het liefst komedies.', 'Komedi filmlerini tercih ederim.'], to: 'out' },
        { t: ['أحب أفلام الأكشن.', 'I love action movies.', 'Me encantan las películas de acción.', 'Ik ben dol op actiefilms.', 'Aksiyon filmlerine bayılırım.'], to: 'out' } ] },
      { id: 'later', say: ['لا مشكلة، في يوم آخر إذن. إلى اللقاء!', 'No problem, another day then. See you!', 'No pasa nada, otro día. ¡Hasta luego!', 'Geen probleem, een andere keer dan. Tot ziens!', 'Sorun değil, başka bir gün o zaman. Görüşürüz!'] },
      { id: 'end', say: ['ممتاز! أراك يوم السبت.', 'Perfect! See you on Saturday.', '¡Perfecto! Nos vemos el sábado.', 'Perfect! Tot zaterdag.', 'Mükemmel! Cumartesi görüşürüz.'] },
    ] },
    { id: 'hotel', name: 'الوصول إلى الفندق', who: 'موظف الاستقبال', steps: [
      { say: ['مساء الخير، كيف يمكنني مساعدتك؟', 'Good evening, how can I help you?', 'Buenas tardes, ¿en qué puedo ayudarle?', 'Goedenavond, hoe kan ik u helpen?', 'İyi akşamlar, size nasıl yardımcı olabilirim?'], replies: [
        { t: ['عندي حجز لليلتين.', 'I have a reservation for two nights.', 'Tengo una reserva para dos noches.', 'Ik heb een reservering voor twee nachten.', 'İki gecelik rezervasyonum var.'] },
        { t: ['هل عندكم غرف متاحة؟', 'Do you have any rooms available?', '¿Tiene habitaciones disponibles?', 'Heeft u nog kamers vrij?', 'Boş odanız var mı?'], to: 'room' } ] },
      { say: ['ممتاز. هل يمكنني رؤية جواز سفرك؟', 'Great. May I see your passport?', 'Perfecto. ¿Me permite su pasaporte?', 'Prima. Mag ik uw paspoort zien?', 'Harika. Pasaportunuzu görebilir miyim?'], replies: [
        { t: ['بالطبع، تفضل.', 'Of course, here you are.', 'Claro, aquí tiene.', 'Natuurlijk, alstublieft.', 'Tabii, buyurun.'], to: 'key' },
        { t: ['لحظة من فضلك، إنه في حقيبتي.', 'One moment, please. It is in my bag.', 'Un momento, por favor. Está en mi bolso.', 'Een moment, alstublieft. Het zit in mijn tas.', 'Bir dakika, lütfen. Çantamda.'], to: 'key' } ] },
      { id: 'room', say: ['نعم. هل تريد غرفة فردية أم مزدوجة؟', 'Yes. Would you like a single or a double room?', 'Sí. ¿Quiere una habitación individual o doble?', 'Ja. Wilt u een eenpersoonskamer of een tweepersoonskamer?', 'Evet. Tek kişilik mi, çift kişilik mi oda istersiniz?'], replies: [
        { t: ['غرفة فردية من فضلك.', 'A single room, please.', 'Una habitación individual, por favor.', 'Een eenpersoonskamer, alstublieft.', 'Tek kişilik bir oda, lütfen.'] },
        { t: ['غرفة مزدوجة من فضلك.', 'A double room, please.', 'Una habitación doble, por favor.', 'Een tweepersoonskamer, alstublieft.', 'Çift kişilik bir oda, lütfen.'] } ] },
      { id: 'key', say: ['هذا مفتاحك، غرفتك في الطابق الثالث. هل تحتاج شيئًا آخر؟', 'Here is your key. Your room is on the third floor. Do you need anything else?', 'Aquí tiene su llave. Su habitación está en el tercer piso. ¿Necesita algo más?', 'Hier is uw sleutel. Uw kamer is op de derde verdieping. Heeft u verder nog iets nodig?', 'Anahtarınız burada. Odanız üçüncü katta. Başka bir şeye ihtiyacınız var mı?'], replies: [
        { t: ['في أي ساعة الإفطار؟', 'What time is breakfast?', '¿A qué hora es el desayuno?', 'Hoe laat is het ontbijt?', 'Kahvaltı saat kaçta?'], to: 'food' },
        { t: ['ما كلمة سر الواي فاي؟', 'What is the wifi password?', '¿Cuál es la contraseña del wifi?', 'Wat is het wifi-wachtwoord?', 'Wi-Fi şifresi nedir?'], to: 'wifi' },
        { t: ['لا، شكرًا جزيلًا.', 'No, thank you very much.', 'No, muchas gracias.', 'Nee, heel erg bedankt.', 'Hayır, çok teşekkür ederim.'], to: 'end' } ] },
      { id: 'food', say: ['الإفطار من السابعة إلى العاشرة. إقامة سعيدة!', 'Breakfast is from seven to ten. Enjoy your stay!', 'El desayuno es de siete a diez. ¡Feliz estancia!', 'Het ontbijt is van zeven tot tien. Prettig verblijf!', 'Kahvaltı yediden ona kadar. İyi konaklamalar!'] },
      { id: 'wifi', say: ['ستجدها على بطاقة المفتاح. إقامة سعيدة!', 'It is on your key card. Enjoy your stay!', 'Está en la tarjeta de la llave. ¡Feliz estancia!', 'Het staat op uw sleutelkaart. Prettig verblijf!', 'Oda kartınızın üzerinde yazıyor. İyi konaklamalar!'] },
      { id: 'end', say: ['على الرحب والسعة. إقامة سعيدة!', 'You are welcome. Enjoy your stay!', 'De nada. ¡Feliz estancia!', 'Graag gedaan. Prettig verblijf!', 'Rica ederim. İyi konaklamalar!'] },
    ] },
    { id: 'way', name: 'السؤال عن الطريق', who: 'أحد المارة', steps: [
      { say: ['مرحبًا، هل تحتاج مساعدة؟', 'Hello, do you need help?', 'Hola, ¿necesita ayuda?', 'Hallo, heeft u hulp nodig?', 'Merhaba, yardıma ihtiyacınız var mı?'], replies: [
        { t: ['نعم، كيف أصل إلى المتحف؟', 'Yes, how do I get to the museum?', 'Sí, ¿cómo llego al museo?', 'Ja, hoe kom ik bij het museum?', 'Evet, müzeye nasıl gidebilirim?'] },
        { t: ['نعم، أعتقد أنني تائه.', 'Yes, I think I am lost.', 'Sí, creo que estoy perdido.', 'Ja, ik denk dat ik verdwaald ben.', 'Evet, sanırım kayboldum.'], to: 'lost' } ] },
      { id: 'route', say: ['امشِ إلى الأمام ثم انعطف يمينًا عند البنك.', 'Go straight, then turn right at the bank.', 'Siga recto y gire a la derecha en el banco.', 'Ga rechtdoor en sla bij de bank rechtsaf.', 'Düz gidin, sonra bankadan sağa dönün.'], replies: [
        { t: ['هل هو بعيد من هنا؟', 'Is it far from here?', '¿Está lejos de aquí?', 'Is het ver hiervandaan?', 'Buradan uzak mı?'], to: 'far' },
        { t: ['هل يمكنك أن تكرر من فضلك؟', 'Could you repeat that, please?', '¿Puede repetir, por favor?', 'Kunt u dat herhalen, alstublieft?', 'Tekrar eder misiniz, lütfen?'], to: 'again' } ] },
      { id: 'lost', say: ['لا تقلق. إلى أين تريد أن تذهب؟', 'Do not worry. Where do you want to go?', 'No se preocupe. ¿Adónde quiere ir?', 'Maakt u zich geen zorgen. Waar wilt u naartoe?', 'Merak etmeyin. Nereye gitmek istiyorsunuz?'], replies: [
        { t: ['أريد الذهاب إلى المتحف.', 'I want to go to the museum.', 'Quiero ir al museo.', 'Ik wil naar het museum.', 'Müzeye gitmek istiyorum.'], to: 'route' },
        { t: ['أبحث عن محطة القطار.', 'I am looking for the train station.', 'Busco la estación de tren.', 'Ik zoek het treinstation.', 'Tren istasyonunu arıyorum.'], to: 'route' } ] },
      { id: 'again', say: ['بالطبع: إلى الأمام، ثم يمينًا عند البنك.', 'Of course: go straight, then right at the bank.', 'Claro: recto y luego a la derecha en el banco.', 'Natuurlijk: rechtdoor en dan bij de bank rechtsaf.', 'Tabii: düz gidin, sonra bankadan sağa.'], replies: [
        { t: ['فهمت الآن، شكرًا جزيلًا.', 'Now I understand, thank you so much.', 'Ahora entiendo, muchas gracias.', 'Nu begrijp ik het, heel erg bedankt.', 'Şimdi anladım, çok teşekkür ederim.'], to: 'end' },
        { t: ['هل يمكنني الذهاب سيرًا؟', 'Can I walk there?', '¿Puedo ir a pie?', 'Kan ik erheen lopen?', 'Oraya yürüyerek gidebilir miyim?'], to: 'far' } ] },
      { id: 'far', say: ['يبعد حوالي عشر دقائق سيرًا على الأقدام.', 'It is about ten minutes on foot.', 'Está a unos diez minutos a pie.', 'Het is ongeveer tien minuten lopen.', 'Yürüyerek yaklaşık on dakika.'], replies: [
        { t: ['ممتاز، شكرًا على مساعدتك.', 'Perfect, thank you for your help.', 'Perfecto, gracias por su ayuda.', 'Perfect, bedankt voor uw hulp.', 'Mükemmel, yardımınız için teşekkürler.'], to: 'end' },
        { t: ['أفضّل أن آخذ تاكسي.', 'I prefer to take a taxi.', 'Prefiero tomar un taxi.', 'Ik neem liever een taxi.', 'Taksiye binmeyi tercih ederim.'], to: 'taxi' } ] },
      { id: 'taxi', say: ['موقف التاكسي أمام البنك. رحلة سعيدة!', 'There is a taxi stop in front of the bank. Have a good trip!', 'Hay una parada de taxis enfrente del banco. ¡Buen viaje!', 'Er is een taxistandplaats voor de bank. Goede reis!', 'Bankanın önünde bir taksi durağı var. İyi yolculuklar!'] },
      { id: 'end', say: ['على الرحب والسعة. رحلة سعيدة!', 'You are welcome. Have a good trip!', 'De nada. ¡Buen viaje!', 'Graag gedaan. Goede reis!', 'Rica ederim. İyi yolculuklar!'] },
    ] },
    { id: 'doctor', name: 'زيارة الطبيب', who: 'الطبيبة', steps: [
      { say: ['مرحبًا، ما المشكلة؟', 'Hello, what seems to be the problem?', 'Hola, ¿qué le pasa?', 'Hallo, wat zijn de klachten?', 'Merhaba, şikâyetiniz nedir?'], replies: [
        { t: ['عندي صداع شديد.', 'I have a bad headache.', 'Me duele mucho la cabeza.', 'Ik heb erge hoofdpijn.', 'Başım çok ağrıyor.'] },
        { t: ['حلقي يؤلمني.', 'My throat hurts.', 'Me duele la garganta.', 'Mijn keel doet pijn.', 'Boğazım ağrıyor.'] },
        { t: ['لا أستطيع النوم جيدًا.', 'I cannot sleep well.', 'No puedo dormir bien.', 'Ik kan niet goed slapen.', 'İyi uyuyamıyorum.'] } ] },
      { say: ['منذ متى تشعر بهذا؟', 'How long have you felt like this?', '¿Desde cuándo se siente así?', 'Hoelang voelt u zich al zo?', 'Ne zamandır böyle hissediyorsunuz?'], replies: [
        { t: ['منذ يومين.', 'For two days.', 'Desde hace dos días.', 'Al twee dagen.', 'İki gündür.'] },
        { t: ['منذ الأسبوع الماضي.', 'Since last week.', 'Desde la semana pasada.', 'Sinds vorige week.', 'Geçen haftadan beri.'] } ] },
      { say: ['هل عندك حرارة؟', 'Do you have a fever?', '¿Tiene fiebre?', 'Heeft u koorts?', 'Ateşiniz var mı?'], replies: [
        { t: ['نعم، قليلًا.', 'Yes, a little.', 'Sí, un poco.', 'Ja, een beetje.', 'Evet, biraz.'] },
        { t: ['لا، لا أعتقد ذلك.', 'No, I do not think so.', 'No, creo que no.', 'Nee, ik denk het niet.', 'Hayır, sanmıyorum.'] } ] },
      { say: ['هل عندك حساسية من أي دواء؟', 'Are you allergic to any medicine?', '¿Es alérgico a algún medicamento?', 'Bent u allergisch voor medicijnen?', 'Herhangi bir ilaca alerjiniz var mı?'], replies: [
        { t: ['لا، ليس عندي حساسية.', 'No, I do not have any allergies.', 'No, no tengo alergias.', 'Nee, ik heb geen allergieën.', 'Hayır, alerjim yok.'] },
        { t: ['نعم، من البنسلين.', 'Yes, to penicillin.', 'Sí, a la penicilina.', 'Ja, voor penicilline.', 'Evet, penisiline.'] } ] },
      { say: ['حسنًا. اشرب الكثير من الماء واسترح.', 'All right. Drink a lot of water and rest.', 'Muy bien. Beba mucha agua y descanse.', 'Goed. Drink veel water en neem rust.', 'Tamam. Bol su için ve dinlenin.'], replies: [
        { t: ['هل يجب أن أعود مرة أخرى؟', 'Should I come back again?', '¿Tengo que volver?', 'Moet ik nog een keer terugkomen?', 'Tekrar gelmem gerekiyor mu?'] },
        { t: ['شكرًا جزيلًا يا دكتورة.', 'Thank you very much, doctor.', 'Muchas gracias, doctora.', 'Heel erg bedankt, dokter.', 'Çok teşekkür ederim, doktor hanım.'] } ] },
      { say: ['عد بعد أسبوع إذا لم تتحسن. سلامتك!', 'Come back in a week if you are not better. Take care!', 'Vuelva en una semana si no mejora. ¡Cuídese!', 'Kom over een week terug als het niet beter gaat. Beterschap!', 'İyileşmezseniz bir hafta sonra tekrar gelin. Geçmiş olsun!'] },
    ] },
    { id: 'job', name: 'مقابلة عمل', who: 'مديرة التوظيف', steps: [
      { say: ['أهلًا بك. حدثني عن نفسك.', 'Welcome. Tell me about yourself.', 'Bienvenido. Hábleme de usted.', 'Welkom. Vertel eens iets over uzelf.', 'Hoş geldiniz. Bana kendinizden bahsedin.'], replies: [
        { t: ['أنا مهندس وعندي خمس سنوات من الخبرة.', 'I am an engineer with five years of experience.', 'Soy ingeniero y tengo cinco años de experiencia.', 'Ik ben ingenieur met vijf jaar ervaring.', 'Beş yıllık deneyime sahip bir mühendisim.'] },
        { t: ['تخرجت حديثًا وأحب التعلم.', 'I graduated recently and I love learning.', 'Me gradué hace poco y me encanta aprender.', 'Ik ben net afgestudeerd en ik leer graag.', 'Yeni mezun oldum ve öğrenmeyi çok seviyorum.'] } ] },
      { say: ['لماذا تريد العمل معنا؟', 'Why do you want to work with us?', '¿Por qué quiere trabajar con nosotros?', 'Waarom wilt u bij ons werken?', 'Neden bizimle çalışmak istiyorsunuz?'], replies: [
        { t: ['لأنني أريد أن أتطور مهنيًا.', 'Because I want to grow in my career.', 'Porque quiero crecer profesionalmente.', 'Omdat ik wil groeien in mijn carrière.', 'Çünkü kariyerimde ilerlemek istiyorum.'] },
        { t: ['تعجبني منتجات شركتكم.', 'I like the products of your company.', 'Me gustan los productos de su empresa.', 'Ik vind de producten van uw bedrijf goed.', 'Şirketinizin ürünlerini beğeniyorum.'] } ] },
      { say: ['ما هي أكبر نقاط قوتك؟', 'What is your greatest strength?', '¿Cuál es su mayor fortaleza?', 'Wat is uw sterkste punt?', 'En güçlü yönünüz nedir?'], replies: [
        { t: ['أعمل جيدًا ضمن فريق.', 'I work well in a team.', 'Trabajo bien en equipo.', 'Ik werk goed in een team.', 'Ekip içinde iyi çalışırım.'] },
        { t: ['أحل المشكلات بسرعة.', 'I solve problems quickly.', 'Resuelvo problemas rápidamente.', 'Ik los problemen snel op.', 'Sorunları hızlı çözerim.'] } ] },
      { say: ['متى يمكنك أن تبدأ؟', 'When can you start?', '¿Cuándo puede empezar?', 'Wanneer kunt u beginnen?', 'Ne zaman başlayabilirsiniz?'], replies: [
        { t: ['يمكنني البدء الشهر القادم.', 'I can start next month.', 'Puedo empezar el próximo mes.', 'Ik kan volgende maand beginnen.', 'Gelecek ay başlayabilirim.'] },
        { t: ['يمكنني البدء فورًا.', 'I can start immediately.', 'Puedo empezar inmediatamente.', 'Ik kan meteen beginnen.', 'Hemen başlayabilirim.'] } ] },
      { say: ['هل عندك أي أسئلة لنا؟', 'Do you have any questions for us?', '¿Tiene alguna pregunta para nosotros?', 'Heeft u nog vragen voor ons?', 'Bize sormak istediğiniz bir şey var mı?'], replies: [
        { t: ['كيف يبدو يوم العمل المعتاد؟', 'What does a typical day look like?', '¿Cómo es un día normal de trabajo?', 'Hoe ziet een gewone werkdag eruit?', 'Tipik bir iş günü nasıl geçiyor?'] },
        { t: ['ما هي الخطوة التالية؟', 'What is the next step?', '¿Cuál es el siguiente paso?', 'Wat is de volgende stap?', 'Bir sonraki adım nedir?'] } ] },
      { say: ['سؤال جيد. سنرسل لك كل التفاصيل بالبريد. شكرًا لحضورك.', 'Good question. We will send you all the details by email. Thank you for coming.', 'Buena pregunta. Le enviaremos todos los detalles por correo. Gracias por venir.', 'Goede vraag. We sturen u alle details per e-mail. Bedankt voor uw komst.', 'Güzel soru. Size tüm ayrıntıları e-postayla göndereceğiz. Geldiğiniz için teşekkürler.'] },
    ] },
    { id: 'refund', name: 'شكوى في المتجر', who: 'موظف خدمة العملاء', steps: [
      { say: ['خدمة العملاء، ما المشكلة التي تواجهها؟', 'Customer service. What problem are you having?', 'Atención al cliente. ¿Qué problema tiene?', 'Klantenservice. Wat is het probleem?', 'Müşteri hizmetleri. Nasıl bir sorun yaşıyorsunuz?'], replies: [
        { t: ['اشتريت هذا الهاتف أمس وهو لا يعمل.', 'I bought this phone yesterday and it does not work.', 'Compré este teléfono ayer y no funciona.', 'Ik heb deze telefoon gisteren gekocht en hij werkt niet.', 'Bu telefonu dün aldım ama çalışmıyor.'] },
        { t: ['طلبي وصل متأخرًا والعلبة مكسورة.', 'My order arrived late and the box was broken.', 'Mi pedido llegó tarde y la caja estaba rota.', 'Mijn bestelling kwam te laat en de doos was kapot.', 'Siparişim geç geldi ve kutusu kırıktı.'] } ] },
      { say: ['أعتذر عن ذلك. هل معك إيصال الشراء؟', 'I am sorry about that. Do you have the receipt?', 'Lo siento mucho. ¿Tiene el recibo?', 'Dat spijt me. Heeft u de bon?', 'Bunun için özür dilerim. Fişiniz var mı?'], replies: [
        { t: ['نعم، ها هو الإيصال.', 'Yes, here is the receipt.', 'Sí, aquí está el recibo.', 'Ja, hier is de bon.', 'Evet, fiş burada.'], to: 'choice' },
        { t: ['لا، لكن يمكنني أن أريك رسالة التأكيد.', 'No, but I can show you the confirmation email.', 'No, pero puedo mostrarle el correo de confirmación.', 'Nee, maar ik kan u de bevestigingsmail laten zien.', 'Hayır, ama onay e-postasını gösterebilirim.'], to: 'choice' } ] },
      { id: 'choice', say: ['شكرًا. هل تفضل استبداله أم استرداد نقودك؟', 'Thank you. Would you prefer an exchange or a refund?', 'Gracias. ¿Prefiere un cambio o un reembolso?', 'Dank u. Wilt u het liever ruilen of uw geld terug?', 'Teşekkürler. Değişim mi, para iadesi mi istersiniz?'], replies: [
        { t: ['أفضّل استرداد نقودي من فضلك.', 'I would prefer a refund, please.', 'Prefiero un reembolso, por favor.', 'Ik wil liever mijn geld terug, alstublieft.', 'Para iadesini tercih ederim, lütfen.'], to: 'money' },
        { t: ['أريد استبداله بواحد جديد.', 'I would like to exchange it for a new one.', 'Quiero cambiarlo por uno nuevo.', 'Ik wil het graag ruilen voor een nieuwe.', 'Yenisiyle değiştirmek istiyorum.'], to: 'stock' } ] },
      { id: 'stock', say: ['لن يتوفر واحد جديد قبل الأسبوع القادم. هل يمكنك الانتظار؟', 'We will not have a new one until next week. Can you wait?', 'No tendremos uno nuevo hasta la próxima semana. ¿Puede esperar?', 'We hebben pas volgende week een nieuwe. Kunt u wachten?', 'Yenisi ancak gelecek hafta gelecek. Bekleyebilir misiniz?'], replies: [
        { t: ['نعم، اتصل بي عندما يصل.', 'Yes, please call me when it arrives.', 'Sí, llámeme cuando llegue, por favor.', 'Ja, bel me alstublieft als hij er is.', 'Evet, gelince beni arayın lütfen.'], to: 'end' },
        { t: ['لا، أحتاجه هذا الأسبوع، لذا أريد نقودي.', 'No, I need it this week, so I want my money back.', 'No, lo necesito esta semana, así que quiero mi dinero.', 'Nee, ik heb het deze week nodig, dus ik wil mijn geld terug.', 'Hayır, bu hafta lazım, o yüzden paramı geri istiyorum.'], to: 'money' } ] },
      { id: 'money', say: ['بالتأكيد. سيصل المبلغ إلى حسابك خلال خمسة أيام. هل هذا مناسب؟', 'Certainly. The money will be in your account within five days. Is that all right?', 'Por supuesto. El dinero estará en su cuenta en cinco días. ¿Le parece bien?', 'Zeker. Het geld staat binnen vijf dagen op uw rekening. Is dat goed?', 'Elbette. Para beş gün içinde hesabınıza geçecek. Sizin için uygun mu?'], replies: [
        { t: ['نعم، هذا مناسب. شكرًا لتفهمك.', 'Yes, that is fine. Thank you for understanding.', 'Sí, está bien. Gracias por su comprensión.', 'Ja, dat is prima. Bedankt voor uw begrip.', 'Evet, uygun. Anlayışınız için teşekkürler.'], to: 'end' },
        { t: ['هل يمكنك إرسال تأكيد مكتوب لي؟', 'Could you send me a written confirmation?', '¿Podría enviarme una confirmación por escrito?', 'Kunt u me een schriftelijke bevestiging sturen?', 'Bana yazılı bir onay gönderebilir misiniz?'], to: 'end' } ] },
      { id: 'end', say: ['بكل سرور. نعتذر مرة أخرى عن الإزعاج.', 'With pleasure. We apologize again for the trouble.', 'Con mucho gusto. Disculpe de nuevo las molestias.', 'Met plezier. Nogmaals excuses voor het ongemak.', 'Memnuniyetle. Verdiğimiz rahatsızlık için tekrar özür dileriz.'] },
    ] },
  ];

  /* Free speaking: a question plus openers that help the learner begin. */
  const PROMPTS = [
    { id: 'self', q: ['تحدث عن نفسك وعن عائلتك.', 'Tell me about yourself and your family.', 'Háblame de ti y de tu familia.', 'Vertel iets over jezelf en je familie.', 'Bana kendinden ve ailenden bahset.'],
      help: [['اسمي… وعمري…', 'My name is… and I am…', 'Me llamo… y tengo…', 'Ik heet… en ik ben…', 'Adım… ve … yaşındayım.'], ['أعيش في… مع…', 'I live in… with…', 'Vivo en… con…', 'Ik woon in… met…', '… ile birlikte …’da yaşıyorum.'], ['عائلتي…', 'My family is…', 'Mi familia es…', 'Mijn familie is…', 'Ailem…']] },
    { id: 'yesterday', q: ['ماذا فعلت أمس؟', 'What did you do yesterday?', '¿Qué hiciste ayer?', 'Wat heb je gisteren gedaan?', 'Dün ne yaptın?'],
      help: [['في الصباح…', 'In the morning I…', 'Por la mañana…', '’s Ochtends heb ik…', 'Sabahleyin…'], ['بعد ذلك ذهبت إلى…', 'After that I went to…', 'Después fui a…', 'Daarna ging ik naar…', 'Ondan sonra … gittim.'], ['في النهاية…', 'In the end…', 'Al final…', 'Uiteindelijk…', 'Sonunda…']] },
    { id: 'city', q: ['صف مدينتك. ماذا تحب فيها؟', 'Describe your city. What do you like about it?', 'Describe tu ciudad. ¿Qué te gusta de ella?', 'Beschrijf je stad. Wat vind je er leuk aan?', 'Şehrini anlat. Nesini seviyorsun?'],
      help: [['مدينتي مشهورة بـ…', 'My city is famous for…', 'Mi ciudad es famosa por…', 'Mijn stad staat bekend om…', 'Şehrim … ile ünlüdür.'], ['أفضل مكان هو…', 'The best place is…', 'El mejor lugar es…', 'De mooiste plek is…', 'En güzel yer…'], ['لا أحب…', 'I do not like…', 'No me gusta…', 'Ik hou niet van…', '… sevmiyorum.']] },
    { id: 'food', q: ['ما أكلتك المفضلة؟ وكيف تُحضَّر؟', 'What is your favorite food? How do you make it?', '¿Cuál es tu comida favorita? ¿Cómo se prepara?', 'Wat is je lievelingseten? Hoe maak je het?', 'En sevdiğin yemek ne? Nasıl yapılır?'],
      help: [['أكلتي المفضلة هي…', 'My favorite food is…', 'Mi comida favorita es…', 'Mijn lievelingseten is…', 'En sevdiğim yemek…'], ['أولًا تحتاج إلى…', 'First you need…', 'Primero necesitas…', 'Eerst heb je … nodig.', 'Önce … lazım.'], ['ثم…', 'Then you…', 'Luego…', 'Daarna…', 'Sonra…']] },
    { id: 'trip', q: ['احكِ عن رحلة لا تنساها.', 'Tell me about a trip you will never forget.', 'Cuéntame un viaje que nunca olvidarás.', 'Vertel over een reis die je nooit zult vergeten.', 'Hiç unutamayacağın bir yolculuğu anlat.'],
      help: [['قبل سنتين سافرت إلى…', 'Two years ago I traveled to…', 'Hace dos años viajé a…', 'Twee jaar geleden reisde ik naar…', 'İki yıl önce … gittim.'], ['كان الجو…', 'The weather was…', 'El tiempo era…', 'Het weer was…', 'Hava…'], ['أكثر ما أعجبني…', 'What I liked most was…', 'Lo que más me gustó fue…', 'Wat ik het leukst vond, was…', 'En çok hoşuma giden şey…']] },
    { id: 'job', q: ['ما وظيفة أحلامك؟ ولماذا؟', 'What is your dream job, and why?', '¿Cuál es el trabajo de tus sueños y por qué?', 'Wat is je droombaan, en waarom?', 'Hayalindeki iş ne ve neden?'],
      help: [['أحب أن أعمل…', 'I would like to work as…', 'Me gustaría trabajar de…', 'Ik zou graag werken als…', '… olarak çalışmak isterim.'], ['لأن…', 'Because…', 'Porque…', 'Omdat…', 'Çünkü…'], ['أنا جيد في…', 'I am good at…', 'Soy bueno en…', 'Ik ben goed in…', '… konusunda iyiyim.']] },
    { id: 'phone', q: ['هل نستخدم الهاتف أكثر من اللازم؟', 'Do we use our phones too much?', '¿Usamos demasiado el móvil?', 'Gebruiken we onze telefoon te veel?', 'Telefonlarımızı çok mu fazla kullanıyoruz?'],
      help: [['في رأيي…', 'In my opinion…', 'En mi opinión…', 'Volgens mij…', 'Bence…'], ['من ناحية… ومن ناحية أخرى…', 'On one hand… on the other hand…', 'Por un lado… por otro lado…', 'Aan de ene kant… aan de andere kant…', 'Bir yandan… öte yandan…'], ['على سبيل المثال…', 'For example…', 'Por ejemplo…', 'Bijvoorbeeld…', 'Örneğin…']] },
    { id: 'future', q: ['أين ترى نفسك بعد خمس سنوات؟', 'Where do you see yourself in five years?', '¿Dónde te ves en cinco años?', 'Waar zie je jezelf over vijf jaar?', 'Beş yıl sonra kendini nerede görüyorsun?'],
      help: [['بعد خمس سنوات أريد…', 'In five years I want to…', 'En cinco años quiero…', 'Over vijf jaar wil ik…', 'Beş yıl sonra … istiyorum.'], ['أخطط لـ…', 'I am planning to…', 'Pienso…', 'Ik ben van plan om…', '… planlıyorum.'], ['أتمنى أن…', 'I hope that…', 'Espero que…', 'Ik hoop dat…', 'Umarım…']] },
    { id: 'change', q: ['لو استطعت تغيير شيء واحد في العالم، فماذا سيكون؟ ولماذا؟', 'If you could change one thing in the world, what would it be, and why?', 'Si pudieras cambiar una cosa en el mundo, ¿qué sería y por qué?', 'Als je één ding in de wereld kon veranderen, wat zou dat zijn en waarom?', 'Dünyada tek bir şeyi değiştirebilseydin, bu ne olurdu ve neden?'],
      help: [['لو استطعت لغيّرت…', 'If I could, I would change…', 'Si pudiera, cambiaría…', 'Als ik kon, zou ik … veranderen.', 'Elimden gelse … değiştirirdim.'], ['هذا مهم لأن…', 'This is important because…', 'Es importante porque…', 'Dit is belangrijk, omdat…', 'Bu önemli, çünkü…'], ['نتيجة لذلك…', 'As a result…', 'Como resultado…', 'Daardoor…', 'Bunun sonucunda…']] },
  ];

  /* The four-week course. Each week raises the bar:
     pass     score a sentence needs to count as mastered
     reply    score a spoken reply needs to be accepted in a conversation
     words    length of a free answer (see Core.wordGoal)
     hidden   text starts hidden, so the learner speaks from the Arabic meaning
     The last week is the exam. */
  const COURSE = [
    { name: 'الأساسيات', pass: 80, reply: 55, words: 20, hidden: false,
      topics: ['meet', 'daily', 'food', 'city'], talks: ['cafe', 'friend'], prompts: ['self', 'food'] },
    { name: 'مواقف حقيقية', pass: 85, reply: 65, words: 35, hidden: false,
      topics: ['travel', 'shop', 'health', 'phone'], talks: ['hotel', 'way', 'doctor'], prompts: ['yesterday', 'city', 'trip'] },
    { name: 'كلام متقدم من الذاكرة', pass: 90, reply: 70, words: 50, hidden: true,
      topics: ['work', 'opinion', 'problem', 'story', 'debate', 'plans'], talks: ['job', 'refund'], prompts: ['job', 'phone', 'future', 'change'] },
  ];

  const api = { TOPICS, TALKS, PROMPTS, COURSE };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Content = api;
})(this);
