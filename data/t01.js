window.SITE_TOPICS = window.SITE_TOPICS || [];
window.SITE_TOPICS.push({
  id: "01",
  title: "Introduction",
  sub: "Data, information, knowledge və sistemlər",
  weeks: "Həftə 1–2",
  notes: [
    { h: "Engineering və Technology", items: [
      "**Engineering** (lat. ingenium – cleverness): **scientific principles**-in yaradıcı tətbiqi. Məqsəd struktur, maşın, proses və sistemləri dizayn etmək, qurmaq, idarə etmək və davranışını proqnozlaşdırmaqdır; **safe və efficient** şəkildə, konkret **objective** üçün.",
      "**Technology** (techne + logia): techniques, skills, methods və processes tətbiq edib **goods and services** istehsal etmək və ya konkret məqsədə çatmaq."
    ]},
    { h: "Data, Information, Knowledge", items: [
      "**Data**: kontekstsiz xam faktlar, rəqəmlər, simvollar. Təkbaşına mənası azdır.",
      "**Information**: emal olunmuş, təşkil edilmiş, kontekst və məna qazanmış data.",
      "**Knowledge**: information-ı şərh və tətbiq etməkdən yaranan anlayış və təcrübə.",
      "Misal: `30, 32, 31` data-dır. 'Üç günün temperaturu 30, 32, 31°C olub' information-dır. '30°C-dən yuxarıda buxarlanma artır, ona görə bitkiləri səhər tezdən suvarmaq daha effektivdir' knowledge-dir.",
      "**Context**: data-ya məna verən fon və şərait. `1, 4, 9, 16, 25` kvadratlara oxşayır, amma kontekst 'beş gündə satılan dondurma sayı' ola bilər. Kontekstsiz pattern tanımaq aldada bilər."
    ]},
    { h: "Cybernetics", items: [
      "**Cybernetics**: sistemlərdə control, communication və feedback-i öyrənən sahə. Banisi **Norbert Wiener**-dir.",
      "Gun–pilot sistemi feedback system-dir: sabit plana görə yox, **error və delay**-ə görə daim düzəliş edir.",
      "Wiener bu fikri maşınlardan canlı sistemlərə də genişləndirdi. AI və deep learning-də error-dan gələn feedback daxili **parameters**-i düzəldir."
    ]},
    { h: "System və Control system", items: [
      "**System**: ortaq məqsədə işləyən, bir-biri ilə əlaqəli komponentlər. **Input** qəbul edir, **process** edir, **output** verir.",
      "**Control system**: output-u daim izləyir və **feedback** ilə input-u və ya process-i düzəldir ki, sistem istənilən vəziyyətdə sabit qalsın.",
      "**Input**: sistemə daxil olan resurslar (data, material, enerji). **Process**: input-u output-a çevirən mexanizm. **Output**: sistemin nəticəsi. **Feedback**: output-dan geri qayıdan və gələcək input-a və ya process-ə təsir edən məlumat.",
      "Ev isitmə sistemi: istənilən temperatur = input, sobanın havanı qızdırması = process, evdə dövr edən isti hava = output, termostatın real temperaturu ölçüb sobanı açıb-bağlaması = feedback.",
      "Brooklyn Bridge (John Roebling): systems thinking nümunəsi. Bir subsystem (qüsurlu kabellər) sıradan çıxanda **redundancy** sistemi dayanıqlı saxladı. Etibarlılığı komponentlər və onların qarşılıqlı təsiri müəyyən edir."
    ]},
    { h: "Information system", items: [
      "**Information system**: data və information-ı **collect, process, store, disseminate** edən komponentlər toplusu. Üstəlik işini izləmək və idarə etmək üçün **feedback** mexanizmi var.",
      "Kitabxana sistemi: kitabların qeydi = input, kataloqlaşdırma = process, axtarış nəticələri = output, borrowing-ə görə qeydlərin yenilənməsi = feedback.",
      "**Computer-Based Information System (CBIS)** 6 komponentdən ibarətdir: hardware, software, databases, telecommunications, people, procedures.",
      "Online banking: transaction request = input, secure software = process, balans və ya təsdiq = output, error alert = feedback."
    ]}
  ],
  questions: [
    { q: "A sensor log contains only the values 18, 21 and 19. Choose correct statement(s).",
      o: ["The three values are already knowledge because they are accurate.", "Without context, the values are data.", "Data becomes knowledge as soon as it is saved in a file.", "Saying 'Baku's temperature over three days was 18°C, 21°C and 19°C' turns them into information.", "The values are information, because they were produced by a sensor."],
      a: "BD", e: "Kontekstsiz rəqəmlər data-dır, kontekst əlavə olunanda information olur. Knowledge isə information-ı şərh və tətbiq etməkdən yaranır; dəqiqlik və ya faylda saxlamaq onu knowledge etmir. **E:** sensordan gəlmək kontekst vermir, rəqəmlər yenə data-dır." },
    { q: "Which examples show knowledge rather than only information?",
      o: ["Sales were 120, 95 and 140 units in January, February and March.", "Because sales fall every February, the shop should order less stock for that month.", "The value 140.", "Since temperatures above 30°C increase evaporation, it is better to water plants early in the morning.", "The servers overheat at 35°C, so the team decides to switch on extra cooling at 32°C."],
      a: "BDE", e: "Knowledge information-ı tətbiq edib qərar çıxarmaqdır (B, D). A sadəcə kontekstli faktdır (information), C isə xam data-dır. **E:** information qərar üçün tətbiq olunur, bu knowledge-dir." },
    { q: "A student sees the numbers 1, 4, 9, 16, 25 and assumes they are squares. Later she learns they are the numbers of ice creams sold on five days. Choose correct statement(s).",
      o: ["Context gave the same data a different meaning.", "The numbers stopped being data once she noticed a pattern.", "Quick pattern recognition without context can mislead.", "Data carries its full meaning on its own, so the context was unnecessary.", "Her first guess was knowledge, because she was confident about it."],
      a: "AC", e: "Qeydlərdəki misaldır: eyni rəqəmlərə əsl mənanı kontekst verir, kontekstsiz pattern axtarmaq isə yanlış nəticəyə apara bilər. **E:** əminlik təxmini knowledge etmir." },
    { q: "What does context do for data?",
      o: ["It guarantees that every interpretation of the data is correct.", "It provides the background and circumstances that give the data meaning.", "It converts the data into binary.", "It deletes the values that do not fit a pattern.", "It removes the need to process the data."],
      a: "B", e: "Context data-ya məna verən fon və şəraitdir. 'Guarantees' kimi mütləq ifadə burada tələdir. **E:** context emalı əvəz etmir, məna verir." },
    { q: "Which statements describe a system?",
      o: ["Any collection of unrelated parts kept in the same place", "Something that must contain a computer", "Something that accepts inputs, processes them and produces outputs", "Interrelated components working together toward a common goal", "Something like a home heating system, whose parts cooperate to keep a room warm"],
      a: "CDE", e: "System bir-biri ilə əlaqəli komponentlərdir, ortaq məqsədə işləyir və input → process → output ardıcıllığı ilə çalışır. Kompüter şərt deyil (isitmə sistemi, körpü). **E:** hissələr ortaq məqsəd üçün birlikdə işləyir." },
    { q: "A home heating system is set to 22°C. The thermostat senses 19°C and switches the furnace on. Choose correct statement(s).",
      o: ["The furnace heating the air is the process.", "The 22°C setting is the feedback.", "The thermostat sensing the actual temperature provides feedback.", "The warm air circulating through the house is the output.", "The thermostat is the process, because it heats the air."],
      a: "ACD", e: "22°C istənilən vəziyyətdir, yəni input (hədəf). Feedback isə ölçülən real temperaturun sistemə qayıtmasıdır. B hədəfi feedback kimi göstərən rol dəyişməsi tələsidir. **E:** havanı soba qızdırır, termostat yalnız ölçür və siqnal verir." },
    { q: "Which statement describes feedback?",
      o: ["The resources that enter the system", "Information from the output that is sent back to influence future inputs or the process", "The transformation mechanism that converts input into output", "The final result produced by the system", "The goal the system was designed to reach"],
      a: "B", e: "A input-un, C process-in, D output-un tərifidir. Feedback output-dan geri qayıdan məlumatdır. **E:** bu, məqsəddir (objective), feedback deyil." },
    { q: "Which statements describe a control system?",
      o: ["It follows a fixed plan and never checks the result.", "It continuously monitors its outputs.", "It uses feedback to adjust inputs or processes.", "It works only when no feedback is available.", "Its purpose is to keep performance stable and close to the desired state."],
      a: "BCE", e: "Control system output-u izləyir və feedback ilə düzəliş edir. Sabit plan üzrə, nəticəyə baxmadan işləmək bunun əksidir. **E:** control system məhz sabitlik üçün düzəliş edir." },
    { q: "A car's cruise control is set to 90 km/h. The speed sensor reports 84 km/h, so the controller increases engine power. Choose correct statement(s).",
      o: ["The 84 km/h reading returned to the controller is feedback.", "The 90 km/h setting reports the car's current speed.", "The 90 km/h setting tells the controller the desired speed.", "Increasing engine power is the feedback measurement.", "If the car later reaches 95 km/h, the same feedback loop can reduce the power."],
      a: "ACE", e: "90 km/h hədəfdir, 84 km/h ölçmədir (feedback). Mühərrik gücünün artırılması feedback deyil, ona əsasən görülən təsirdir. **E:** feedback hər iki istiqamətdə düzəliş etməyə imkan verir." },
    { q: "During WWII Norbert Wiener studied how a gunner tracks an enemy aircraft. Choose correct statement(s).",
      o: ["The gun–pilot system keeps correcting its actions based on error and delay.", "The system works by following a fixed plan that ignores errors.", "Cybernetics studies control, communication and feedback in systems.", "Cybernetics applies only to machines, never to living systems.", "Wiener's insight emphasized self-regulation and adaptation under uncertainty."],
      a: "ACE", e: "Wiener gördü ki, sistem sabit plana görə yox, error-a görə daim düzəliş edir. O, bu fikri canlı sistemlərə də genişləndirdi, ona görə D səhvdir. **E:** bu, cybernetics-in əsas fikridir." },
    { q: "How do the notes connect cybernetics to deep learning?",
      o: ["Parameters are never changed after the first prediction.", "Deep learning removes feedback from the system.", "Feedback from errors is used to adjust internal parameters and improve performance.", "Deep learning follows a fixed plan written by Wiener.", "Cybernetics is a type of neural network."],
      a: "C", e: "Deep learning-də də error-dan gələn feedback modelin parametrlərini düzəldir. Bu, cybernetics-dəki feedback fikrinin davamıdır. **E:** cybernetics sistemlərdə control və feedback-i öyrənən sahədir." },
    { q: "Which statements describe engineering?",
      o: ["Raw facts and figures without interpretation", "The creative application of scientific principles to design, build and operate systems", "Work aimed at achieving a specific objective in a safe and efficient manner", "The application of techniques, skills, methods and processes to produce goods and services", "The understanding gained from interpreting information"],
      a: "BC", e: "A data-nın tərifidir. D isə qonşu anlayışın, yəni technology-nin tərifidir. Engineering-in açar sözləri: scientific principles, safe, efficient, objective. **E:** bu, knowledge-in tərifidir." },
    { q: "Roebling designed the Brooklyn Bridge so that it stayed stable even when some faulty cables were discovered. Choose correct statement(s).",
      o: ["Built-in redundancy kept the system stable when one subsystem failed.", "Redundancy means removing extra components to reduce cost.", "A system is reliable only if none of its components can ever fail.", "The components of a system and their interactions determine its reliability.", "Adding redundancy guarantees that a system never fails."],
      a: "AD", e: "Redundancy ehtiyat tutum deməkdir: bir hissə sıradan çıxanda sistem dayanmır. Etibarlılıq komponentlərdən və onların qarşılıqlı təsirindən asılıdır. **E:** redundancy riski azaldır, zəmanət vermir." },
    { q: "Which statements describe an information system?",
      o: ["It collects, processes, stores and disseminates data and information.", "It provides a feedback mechanism to monitor and control its operation.", "It has no goals or objectives of its own.", "It is another name for a single database table.", "It only stores data and never distributes it."],
      a: "AB", e: "Tərifin iki hissəsi var: collect, process, store, disseminate və feedback mexanizmi. Feedback sistemin öz goals və objectives-inə çatmasını təmin edir. **E:** disseminate (yaymaq) tərifin bir hissəsidir." },
    { q: "Which of the following are components of a computer-based information system (CBIS)?",
      o: ["Scientific principles", "Telecommunications", "People", "Procedures", "Databases"],
      a: "BCDE", e: "CBIS-in 6 komponenti: hardware, software, databases, telecommunications, people, procedures. 'Scientific principles' engineering tərifindən gətirilmiş tələdir. **E:** databases CBIS-in altı komponentindən biridir." },
    { q: "A library information system records new books, catalogs them, shows search results to users and updates its records based on borrowing activity. Choose correct statement(s).",
      o: ["Organizing and cataloging the books is the process.", "Recording the books is the output.", "Updating records based on borrowing activity is feedback.", "The search results shown to users are the input.", "Borrowing activity has no effect on the system."],
      a: "AC", e: "Kitabların qeydi input, kataloqlaşdırma process, axtarış nəticələri output, borrowing-ə görə yenilənmə feedback-dir. B və D rolları tərsinə verir. **E:** borrowing məlumatı feedback kimi qeydləri yeniləyir." },
    { q: "In an online banking system, a customer submits a transfer request and receives a confirmation. An error alert later helps the bank improve future transactions. Choose correct statement(s).",
      o: ["The transfer request is an output.", "The error alert acts as feedback.", "The secure software that handles the request is the input.", "The confirmation is an output.", "The account balance shown to the customer is also an output."],
      a: "BDE", e: "Transaction request input, onu emal edən secure software process, təsdiq output, error alert isə feedback-dir. **E:** balans da sistemin verdiyi nəticədir." },
    { q: "A clinic buys new computers and a patient-records program, connects them to a network, and trains the nurses to follow a written step-by-step routine for entering data. Which pairings are correct?",
      o: ["Computers – hardware", "Patient-records program – procedures", "Written step-by-step routine – procedures", "Nurses – people", "Network connecting the computers – telecommunications"],
      a: "ACDE", e: "Proqram software-dir. Procedures isə insanların sistemi necə istifadə etməsini müəyyən edən qaydalardır. **E:** şəbəkə əlaqəsi telecommunications komponentidir." }
  ]
});
