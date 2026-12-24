// Extra questions, topics 01-05. They are appended after the original ones, so old question ids stay the same:
// only ever add at the end of a list.  q/o/a/e = choice question,  q/w/e = typed answer (w: accepted answers),
window.SITE_ADD = function (id, more) {
  var t = window.SITE_TOPICS.filter(function (x) { return x.id === id; })[0];
  (more.notes || []).forEach(function (n) { t.notes.push(n); });
  more.questions.forEach(function (q) { q.added = true; t.questions.push(q); });
};

window.SITE_ADD("01", { questions: [
  { q: "An online shop's system records orders, calculates totals, prints invoices, and uses customer complaints to improve the order form. Choose correct statement(s).",
    o: ["Recording the orders is input.", "Using the complaints to improve the form is feedback.", "Calculating the totals is processing.", "Printing the invoices is output.", "Printing the invoices is feedback, because customers read them."],
    a: "ABCD", e: "Input, processing və output ardıcıl gəlir. Nəticənin geri qayıdıb sistemi dəyişməsi isə feedback-dir. **E:** faktura sadəcə output-dur, sistemə qayıdıb heç nəyi dəyişmir." },
  { q: "The number 38.5 is written on a piece of paper. A nurse adds 'body temperature of patient A, 14:00', and a doctor then decides which medicine is needed. Choose correct statement(s).",
    o: ["The doctor's decision uses knowledge.", "The number alone is already knowledge.", "The number alone is data.", "After the nurse's note it becomes information.", "The added context changes the value of the number."],
    a: "ACD", e: "Tək rəqəm data-dır, kontekst onu information edir, həkim isə bilik əsasında qərar verir. **E:** kontekst rəqəmi yox, onun mənasını dəyişir." },
  { q: "Which statements compare a computer with a computer-based information system?",
    o: ["Telecommunications can connect the parts of the system.", "The computer is only one part of the system.", "The system can do its job without any data.", "People and procedures also belong to the system.", "Buying new hardware is enough to create a complete system."],
    a: "ABD", e: "CBIS altı hissədən ibarətdir: hardware, software, databases, telecommunications, people, procedures. **E:** hardware bu hissələrdən yalnız biridir." },
  { q: "Raw facts without any context, such as 18, 21 and 19, are called ___.", w: ["data", "raw data"], e: "Kontekst əlavə olunanda data information-a çevrilir." },
  { q: "'19' says little, but '19 °C in room A at 10:00' answers a question. The second one is no longer just data; it is ___.", w: ["information"], e: "Məsələn, «19 °C, otaq A, saat 10:00» artıq information-dur." },
  { q: "A set of connected parts that work together to reach a common goal is called a ___.", w: ["system"], e: "Hissələr, onların əlaqəsi və ortaq məqsəd birlikdə system deməkdir." },
  { q: "A part of the output returns to the system and is used to correct its next actions. This is called ___.", w: ["feedback", "feedback loop"], e: "Feedback sadəcə nəticə deyil, sistemin davranışını dəyişən nəticədir." },
  { q: "The study of control and communication in machines and living beings, founded by Norbert Wiener, is called ___.", w: ["cybernetics"], e: "Wiener bu ideyaya təyyarəni izləyən topçunun feedback-indən gəlib." },
  { q: "Hardware, software, databases, telecommunications, people and ___ are the six parts of a computer-based information system.", w: ["procedures", "procedure"], e: "Procedures: sistemin necə istifadə olunacağını deyən qaydalar və addımlar." },
  { q: "In a home heating system, the device that senses the temperature and switches the furnace on or off is called a ___.", w: ["thermostat"], e: "Thermostat real temperaturu seçilmiş temperaturla müqayisə edir və feedback verir. Soba isə process hissəsidir." }
] });

window.SITE_ADD("02", { questions: [
  { q: "Consider the unsigned binary number `1101`. Choose correct statement(s).",
    o: ["Its hexadecimal form is D.", "Adding 1 gives `1110`.", "Its decimal value is 13.", "It can be stored in 3 bits.", "Without its last digit it is `110`, which is 6 in decimal."],
    a: "ABCE", e: "8 + 4 + 0 + 1 = 13, hex-də D. 13 + 1 = 14, yəni `1110`. 3 bit ən çox 7-ni saxlayır. **E:** sağdan bir rəqəmi atmaq 2-yə tam bölmək kimidir: 13 → 6." },
  { q: "The pattern `1001` is stored in 4 bits. Choose correct statement(s).",
    o: ["The same bits can stand for different numbers.", "Read in two's complement it is −7.", "Read as an unsigned number it is 9.", "Read in two's complement it is −1.", "In 4-bit two's complement the largest value is 7."],
    a: "ABCE", e: "Two's complement-də birinci bitin çəkisi −8-dir: −8 + 1 = −7. −1 isə `1111`-dir. **E:** 4 bitdə aralıq −8-dən +7-yə qədərdir." },
  { q: "The output of one gate is 1 only when both of its inputs are 1. A second gate then inverts this output. Choose correct statement(s).",
    o: ["The second gate is NOT.", "The first gate is AND.", "If both inputs are 0, the final output is 0.", "If both inputs are 1, the final output is 0.", "The first gate is OR."],
    a: "ABD", e: "Hər iki giriş 1 olanda AND 1 verir, NOT onu 0 edir. Girişlər 0 olanda AND 0 verir, NOT isə 1. **E:** OR üçün bir ədəd 1 kifayətdir." },
  { q: "What is the binary number `10110` in decimal? ___", w: ["22"], e: "16 + 0 + 4 + 2 + 0 = 22." },
  { q: "Write the decimal number 29 in binary: ___", w: ["11101", "011101", "00011101"], e: "29 = 16 + 8 + 4 + 0 + 1, yəni `11101`." },
  { q: "What is the hexadecimal number `3F` in decimal? ___", w: ["63"], e: "3 · 16 + 15 = 63, çünki F = 15." },
  { q: "Calculate in binary: `0110 + 0011` = ___", w: ["1001", "01001"], e: "6 + 3 = 9, yəni `1001`. İkinci sütunda 1 + 1 = 10 olur, 1 yadda qalır." },
  { q: "How many different values can be represented with 6 bits? ___", w: ["64"], e: "2⁶ = 64. Ən böyük unsigned dəyər isə 63-dür, çünki saymaq 0-dan başlayır." },
  { q: "Take `0101` (5), flip every bit and add 1. Which 4-bit pattern stands for −5? ___", w: ["1011"], e: "`0101` → çevir: `1010` → 1 əlavə et: `1011`. Yoxlama: −8 + 2 + 1 = −5." },
  { q: "The gate whose output is 1 only when its two inputs are different is called ___.", w: ["XOR", "exclusive or", "XOR gate", "EXOR"], e: "0,1 və 1,0 üçün 1, eyni girişlər üçün 0 verir." }
] });

window.SITE_ADD("03", { questions: [
  { q: "One part of the computer is small, very fast, and keeps copies of data that the processor will probably need again. Choose correct statement(s).",
    o: ["It makes the processor wait longer for main memory.", "It is cache memory.", "It keeps its content without power.", "It is usually built from SRAM.", "It is larger than main memory."],
    a: "BD", e: "Təsvir cache-ə aiddir. O da RAM kimi volatile-dir, cərəyan kəsiləndə silinir. **E:** cache main memory-dən çox kiçikdir, ona görə yalnız lazım olan hissəni saxlayır." },
  { q: "The processor repeats the same steps for every instruction. Choose correct statement(s).",
    o: ["The store step comes before the decode step.", "In the decode step the processor finds out what has to be done.", "In the fetch step the instruction is brought from memory.", "The ALU can work during the execute step.", "The control unit directs these steps."],
    a: "BCDE", e: "Sıra belədir: fetch → decode → execute → store. Nəticə yalnız əməliyyatdan sonra yazıla bilər. **E:** control unit hesablamır, addımları idarə edir." },
  { q: "A computer becomes slow because the active programs no longer fit into main memory. Choose correct statement(s).",
    o: ["RAM keeps the open files after the computer is switched off.", "A hard disk with more space gives the same improvement as more RAM.", "Main memory is faster than secondary storage.", "Adding RAM can help.", "The active programs and their data are held in RAM."],
    a: "CDE", e: "Problem işlək yaddaşın azlığıdır. Böyük disk daha çox fayl saxlayır, amma RAM-ı əvəz etmir. **E:** CPU proqramla işləmək üçün onu RAM-da saxlayır." },
  { q: "The part of the CPU that performs calculations and comparisons is called the arithmetic logic ___.", w: ["unit"], e: "ALU: Arithmetic Logic Unit. Əmrləri idarə edən hissə isə control unit-dir." },
  { q: "The smallest and fastest storage places, located inside the CPU itself, are called ___.", w: ["registers", "register", "CPU registers"], e: "Piramidanın zirvəsi register-lərdir, sonra cache, sonra RAM gəlir." },
  { q: "After a power cut, everything that was only in RAM is gone. For this reason RAM is described as ___ memory.", w: ["volatile"], e: "RAM və cache volatile-dir; ROM, SSD və HDD non-volatile-dir." },
  { q: "Complete the machine cycle: fetch, ___, execute, store.", w: ["decode", "decoding"], e: "Decode addımında CPU gətirilən əmrin nə tələb etdiyini müəyyən edir." },
  { q: "A processor has a clock speed of 2.5 GHz. How many billion clock cycles does it make in one second? ___", w: ["2.5", "2,5", "2.5 billion"], e: "1 GHz = saniyədə 1 milyard cycle. Bu, 2.5 milyard əmr demək deyil: bir əmr bir neçə cycle çəkə bilər." },
  { q: "The processor with thousands of simple cores, designed for many similar calculations at the same time, is called the ___.", w: ["GPU", "graphics processing unit"], e: "GPU parallel işlərdə güclüdür. CPU-nun nüvələri azdır, amma hər biri daha çevikdir." },
  { q: "A storage device that has no moving parts and uses flash memory is called a solid-state ___.", w: ["drive", "disk"], e: "SSD: hərəkətli hissə yoxdur, ona görə HDD-dən sürətli və zərbəyə davamlıdır." }
] });

window.SITE_ADD("04", { questions: [
  { q: "An algorithm sets `x = 3` and then repeats `x = x + 2` four times. Choose correct statement(s).",
    o: ["In each step the name x is bound to a new value.", "At the end, x is 11.", "The algorithm uses recursion.", "The algorithm uses repetition.", "After the second repetition, x is 7."],
    a: "ABDE", e: "Dəyərlər: 5, 7, 9, 11. Bu, loop-dur; heç bir funksiya özünü çağırmır. **E:** 3 → 5 → 7, yəni ikinci təkrardan sonra 7-dir." },
  { q: "A function is defined as `f(n) = 2 * f(n - 1)` with `f(0) = 1`. Choose correct statement(s).",
    o: ["`f(0) = 1` is the base case.", "`f(3)` can be calculated without calling the function again.", "`f(-1)` also reaches the base case.", "`f(3)` is 8.", "`f(4)` is 8."],
    a: "AD", e: "f(1) = 2, f(2) = 4, f(3) = 8. f(−1) isə −2, −3… istiqamətində gedir və 0-a heç vaxt çatmır. **E:** f(4) = 16." },
  { q: "A list has n items, and an algorithm compares every item with every other item. Choose correct statement(s).",
    o: ["For large lists it is faster than an O(n) algorithm.", "Its complexity is O(n²).", "If n becomes two times larger, the work becomes about four times larger.", "If n becomes two times larger, only one more step is needed.", "It is an O(1) algorithm, because each comparison is short."],
    a: "BC", e: "Təxminən n · n müqayisə lazımdır. (2n)² = 4n², yəni iş 4 dəfə artır. **E:** bir müqayisənin qısa olması onların sayını azaltmır." },
  { q: "A finite sequence of clear steps that solves a problem is called an ___.", w: ["algorithm"], e: "Əsas şərtlər: addımlar aydın olmalı və proses sona çatmalıdır." },
  { q: "To calculate `sum(5)`, a function first asks for `sum(4)`, that call asks for `sum(3)`, and so on. This technique is called ___.", w: ["recursion"], e: "Loop eyni addımı təkrarlayır, recursion isə problemi kiçildib özünü çağırır." },
  { q: "The condition that stops a function from calling itself forever is called the ___.", w: ["base case", "base", "base condition", "stopping condition"], e: "Məsələn, factorial üçün n = 1 və ya n = 0. Olmasa, çağırışlar bitmir." },
  { q: "`factorial(n)` returns 1 for n = 1, otherwise `n * factorial(n - 1)`. What is `factorial(4)`? ___", w: ["24"], e: "4 · 3 · 2 · 1 = 24." },
  { q: "Dividing a large program into smaller parts that can be written and tested separately is called ___.", w: ["modularization", "modularisation", "modularity"], e: "Hər modulun aydın bir işi olur, onu ayrıca dəyişmək və yenidən işlətmək olar." },
  { q: "Roads: A–B = 2, A–C = 6, B–C = 3. What is the length of the shortest path from A to C? ___", w: ["5"], e: "A → B → C = 2 + 3 = 5, birbaşa yol isə 6-dır. Dijkstra-da bu, relaxation addımıdır." }
] });

window.SITE_ADD("05", { questions: [
  { q: "A program reads source code line by line and carries out each line immediately. Choose correct statement(s).",
    o: ["It is no longer needed when the code runs.", "Lines before an error may already have been carried out.", "It first creates a separate executable file.", "It is an interpreter.", "Its programs always run faster than compiled programs."],
    a: "BD", e: "Interpreter sətri oxuyur və dərhal icra edir, ona görə xətaya qədərki sətirlər işləmiş olur. Ayrıca executable faylı compiler yaradır. **E:** adətən əksinədir, compiled proqram daha sürətlidir." },
  { q: "Which tasks belong to the operating system?",
    o: ["Sharing processor time between running programs", "Writing the text of a user's essay", "Working with devices through drivers", "Giving memory to programs", "Organizing files and folders"],
    a: "ACDE", e: "Operating system resursları idarə edir: CPU vaxtı, yaddaş, cihazlar, fayllar. Mətn yazmaq application software-in işidir. **E:** file system də OS-in hissəsidir." },
  { q: "The source code of a program is public, and anyone may change it and share the changed version. Choose correct statement(s).",
    o: ["Users can examine how it works.", "It is open-source software.", "Such software has no license at all.", "The license can still set rules for sharing.", "The opposite type is proprietary software."],
    a: "ABDE", e: "Open-source proqramın da license-i var, sadəcə istifadə, dəyişdirmə və paylaşmaya icazə verir. **E:** proprietary proqramın kodu bağlıdır və sahibinə məxsusdur." },
  { q: "A program that translates the whole source code into machine code before it is run is called a ___.", w: ["compiler"], e: "Compiler əvvəlcə hamısını tərcümə edir, interpreter isə sətir-sətir icra edir." },
  { q: "The central part of an operating system, which controls memory, processes and devices, is called the ___.", w: ["kernel", "OS kernel"], e: "Ubuntu və Android eyni Linux kernel-dən istifadə edir, amma üst qatları fərqlidir." },
  { q: "A program that lets the operating system communicate with one particular device, such as a printer, is called a ___.", w: ["driver", "device driver", "printer driver"], e: "Driver OS-in ümumi əmrini cihazın başa düşdüyü əmrə çevirir." },
  { q: "Word processors, browsers and games help users with their own tasks. They are called ___ software.", w: ["application", "applications", "app"], e: "System software kompüteri idarə edir, application software isə istifadəçinin işini görür." },
  { q: "A missing bracket breaks the grammar rules of a programming language. This is a ___ error.", w: ["syntax"], e: "Syntax quruluş, semantics isə məna deməkdir." },
  { q: "A program runs without a message, but it adds two numbers where it should multiply them. This is a ___ error.", w: ["semantic", "semantics", "logic", "logical"], e: "Grammatika düzgündür, məna səhvdir. Belə səhvi compiler tapmır, nəticəni özün yoxlamalısan." },
  { q: "The low-level language that uses short words such as `MOV` and `ADD` instead of 0s and 1s is called ___ language.", w: ["assembly", "assembler"], e: "İkinci nəsil dildir. Onu machine code-a assembler çevirir." }
] });
