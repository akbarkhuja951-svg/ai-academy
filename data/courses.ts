export type GoalKey = "ai-basics" | "python-ai" | "automation";
export type LevelKey = "beginner" | "basics" | "builder";
export type ProjectType = "weekly-plan" | "prompt-pack";

export type QuizItem = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type ModuleItem = {
  step: string;
  name: string;
  objective: string;
  lesson: string;
  example: string;
  practiceExercise: string;
  task: string;
  exerciseTip: string;
  samplePrompt: string;
  quiz: QuizItem;
};

export type CourseRoadmap = {
  title: string;
  subtitle: string;
  modules: ModuleItem[];
};

export const levelLabels: Record<LevelKey, string> = {
  beginner: "Noldan boshlayman (tajribam yo‘q)",
  basics: "Boshlang‘ich tushuncham bor",
  builder: "Ozroq kod / vositalar bilan ishlaganman",
};

export const capstoneTemplates: Record<GoalKey, Record<ProjectType, string>> = {
  "ai-basics": {
    "weekly-plan":
      "1-kun (Dushanba): AI kuchli tomonlari va cheklovlarini 3 ta misolda tekshirish.\n2-kun (Chorshanba): Kundalik vazifalar uchun rol + kontekst + format asosida 3 ta prompt yozish.\n3-kun (Juma): Katta matnni 5 ta asosiy fikrga ajratib, 3 qadamli reja tuzish.\n4-kun (Yakshanba): Haftalik rejalashtirish shablonini real vazifalarda sinash.",
    "prompt-pack":
      "1. Reja tuzuvchi prompt: «Sen o‘quv metodistisan. Menga 7 kunlik, kuniga 45 daqiqalik o‘quv jadvalini jadval ko‘rinishida tuzib ber.»\n2. Matn xulosalovchi prompt: «Quyidagi matndan 5 ta eng muhim fikrni ajrat va bugun bajariladigan 3 ta aniq qadam yoz.»\n3. Vazifa tartiblovchi prompt: «Quyidagi vazifalarimni Muhim / O‘rtacha / Keyinroq guruhlariga ajratib, 1-navbatdagi ishni ko‘rsat.»",
  },
  "python-ai": {
    "weekly-plan":
      "1-kun (Dushanba): `greet_learner(name, level)` funksiyasini yozib, 3 xil qiymat bilan terminalda tekshirish.\n2-kun (Chorshanba): `tasks.json` faylini UTF-8 formatda o‘qish va yangi element qo‘shib saqlash.\n3-kun (Juma): `.env` dan API kalit o‘qish va bo‘sh kirishni tekshiradigan skript skeletini yig‘ish.\n4-kun (Yakshanba): Matn kiritilganda 3 bandli xulosa chiqaruvchi mini-skriptni yakunlash.",
    "prompt-pack":
      "1. Funksiya yozish prompti: «Python’da ism va darajani qabul qilib, mos salomlashuv qaytaradigan sodda funksiya yoz va har qatorini izohla.»\n2. JSON skript prompti: «Python’da UTF-8 kodlash bilan JSON faylni o‘qib, yangi yozuv qo‘shadigan qisqa namuna kod ber.»\n3. Kod tekshirish prompti: «Quyidagi Python kodimda bo‘sh kirish yoki fayl topilmaganda xato chiqmasligi uchun qanday tekshiruv qo‘shay?»",
  },
  automation: {
    "weekly-plan":
      "1-kun (Dushanba): Kundalik 1 ta jarayon uchun Trigger -> Kirish -> AI -> Natija sxemasini yozish.\n2-kun (Chorshanba): 5 ta namuna xabarni O‘tkazish va Filtrlash guruhlariga ajratish.\n3-kun (Juma): Murojaatlarni Savol / Muammo / Taklifga ajratuvchi qat’iy formatli prompt tuzish.\n4-kun (Yakshanba): Ssenariyni oddiy, uzun va bo‘sh kirish bilan 3 ta test holatida sinash.",
    "prompt-pack":
      "1. Sxema tuzish prompti: «Yangi murojaat kelganda uni qabul qilib, qisqa xulosa chiqaradigan 4 bosqichli avtomatlashtirish sxemasini yoz.»\n2. Filtrlash qoidasi prompti: «Kiruvchi xabarlardan bo‘sh yoki keraksiz matnlarni ajratib olish uchun 3 ta oddiy filtr qoidasi tuz.»\n3. Tasniflash prompti: «Murojaatni Savol, Muammo yoki Taklif turiga ajratib, bir xil qolipda qisqa javob qoralamasi ber.»",
  },
};

export const roadmaps: Record<GoalKey, CourseRoadmap> = {
  "ai-basics": {
    title: "AI Asoslari va Amaliy Prompt / Ish oqimlari",
    subtitle:
      "Kundalik vazifalar, matn, tahlil va rejalashtirishda AI vositalaridan samarali foydalanish.",
    modules: [
      {
        step: "1-modul",
        name: "AI qanday ishlaydi va asosiy tushunchalar",
        objective:
          "AI modelining kuchli tomonlari va cheklovlarini farqlash hamda javoblarni xavfsiz tekshirish odatini shakllantirish.",
        lesson:
          "Til modellari matndagi naqsh va ehtimolliklarga tayanib javob tuzadi. Ular g‘oya berish, qoralama yozish va matnni qayta ishlashda juda tez ishlaydi, lekin fakt, sana, raqam yoki huquqiy/tibbiy jihatlarni tekshirish har doim sizning vazifangizdir.",
        example:
          "AI sizga 5 kunlik o‘qish jadvalini 10 soniyada tuzib beradi, lekin undagi imtihon sanasi yoki manba havolasini asl manbadan o‘zingiz tekshirib tasdiqlaysiz.",
        practiceExercise:
          "Bitta kundalik mavzuda (masalan, o‘qish yoki sayohat rejasini tuzish) AI’dan javob oling, keyin undagi 2 ta da’voning qaysi qismi umumiy maslahat-u, qaysi qismi tekshirishni talab qilishini yozing.",
        task: "AI’dan 1 ta mavzu bo‘yicha javob oling va uning 2 ta jihatini (foydali qoralama vs. tekshirilishi kerak bo‘lgan fakt) ajratib yozing.",
        exerciseTip:
          "AI javobini tayyor haqiqat emas, balki tez tayyorlanadigan qoralama deb ko‘ring va muhim faktlarni albatta tekshiring.",
        samplePrompt:
          "Menga sun'iy intellektning 3 ta kuchli tomoni va 3 ta cheklovini oddiy kundalik misollar bilan tushuntirib ber. Har birini 2 gapdan oshirma.",
        quiz: {
          question:
            "AI bergan muhim fakt yoki sanani ishlatishdan oldin nima qilish eng to‘g‘ri?",
          options: [
            "Darhol ishonchli manba sifatida to‘g‘ridan-to‘g‘ri ishlatish",
            "Asl manba yoki ishonchli ma’lumot bilan tekshirib ko‘rish",
            "Savolni faqat boshqa rangda qayta yozish",
          ],
          correctIndex: 1,
          explanation:
            "To‘g‘ri! Modellarda xato yoki taxmin ehtimoli bo‘lishi mumkin, shuning uchun muhim ma’lumotlarni tekshirish muhim.",
        },
      },
      {
        step: "2-modul",
        name: "Aniq va natijador prompt yozish",
        objective:
          "Promptga rol, vaziyat/chegara va kerakli format berib, birinchi urinishdayoq aniq va tartibli natija olish.",
        lesson:
          "Samarali promptda uchta tayanch bo‘ladi: kim bo‘lib javob berish (rol), vaziyat va maqsad (kontekst) hamda javob ko‘rinishi (jadval, ro‘yxat, qisqa xulosa). Savol qanchalik aniq bo‘lsa, qayta so‘rashga shuncha kam vaqt ketadi.",
        example:
          "«Reja tuzib ber» o‘rniga: «Sen o‘quv metodistisan; 7 kunlik o‘qish rejasini har kuni 45 daqiqaga mo‘ljallab jadval ko‘rinishida yoz».",
        practiceExercise:
          "Avval oddiy qisqa so‘rov yuboring, keyin unga rol, muddat va format qo‘shib ikkinchi prompt yozing va ikki javobning farqini solishtiring.",
        task: "1 ta vazifa uchun oddiy prompt va aniq (rol + kontekst + format) prompt yozib, natijalarini solishtiring.",
        exerciseTip:
          "Promptda rol, vaziyat va javob formatini (jadval, ro‘yxat, qisqa matn) aniq ayting.",
        samplePrompt:
          "Sen o‘quv metodisti bo‘lib ishlagin. Men o‘rganish jadvali tuzmoqchiman. 1 haftalik sodda o‘quv rejasini jadval ko‘rinishida yozib ber.",
        quiz: {
          question: "Qaysi prompt natijani aniq va foydaliroq qiladi?",
          options: [
            "«Menga yordam ber»",
            "«Sen o‘quv metodistisan; 1 haftalik o‘qish rejasini jadval ko‘rinishida, har kuni 45 daqiqaga mo‘ljallab yoz»",
            "«Batafsilroq qilib hammasini ayt»",
          ],
          correctIndex: 1,
          explanation:
            "To‘g‘ri! Rol, vaqt chegarasi va javob formati aniq ko‘rsatilganda natija ancha aniq chiqadi.",
        },
      },
      {
        step: "3-modul",
        name: "Tahlil, xulosa va ish oqimlari",
        objective:
          "Katta matn yoki ma’lumotni ikki bosqichda (asosiy fikrlar -> harakat rejasiga) tartiblab ishlashni o‘rganish.",
        lesson:
          "Uzun maqola, hisobot yoki eslatmalarni biryo‘la barcha savollarga javob berishga majburlash o‘rniga jarayonni ikki bosqichga bo‘ling: 1) asosiy fikrlarni ajratib olish, 2) ulardan aniq harakat rejasini tuzish.",
        example:
          "20 qatorlik dars konspektidan avval 5 ta tayanch fikrni chiqarasiz, keyin faqat shu fikrlarga tayangan 3 ta bugungi mashqni belgilaysiz.",
        practiceExercise:
          "Taxminan 15–20 qatorlik matn yoki eslatmani oling; avval 5 ta asosiy fikrni chiqartiring, keyin faqat shu fikrlarga tayangan 3 ta amaliy qadam yozdiring.",
        task: "1 ta matn yoki konspekt asosida avval 5 ta asosiy fikr, keyin 3 ta harakat qadamini hosil qiling.",
        exerciseTip:
          "Katta ma’lumotni biryo‘la tashlash o‘rniga avval asosiy g‘oyalarni ajratib oling, keyin harakat rejasiga aylantiring.",
        samplePrompt:
          "Quyidagi matndan 5 ta eng muhim fikrni ajratib ol va ularga asoslanib bugun bajarish mumkin bo‘lgan 3 ta aniq qadam yoz: [matnni shu yerga qo‘ying]",
        quiz: {
          question:
            "Katta matn bilan ishlashda qanday ketma-ketlik samaraliroq?",
          options: [
            "Avval asosiy g‘oyalarni ajratish, keyin ulardan amaliy reja tuzish",
            "Matnni umuman o‘qimasdan faqat tasodifiy jumlani olish",
            "Barcha gaplarni bir xil uzunlikda qayta yozishni so‘rash",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Bosqichma-bosqich tahlil va xulosa olish muhim fikrlarning yo‘qolmasligini ta’minlaydi.",
        },
      },
      {
        step: "4-modul",
        name: "Yakuniy amaliy mini-loyiha",
        objective:
          "Haftalik vazifalar yoki o‘qish rejasini tartiblash uchun qayta ishlatish mumkin bo‘lgan tayyor shablon yaratish.",
        lesson:
          "Haqiqiy ko‘nikma bir martalik yaxshi javobda emas, balki har hafta takror ishlatish mumkin bo‘lgan tayyor ish oqimida (shablonda) ko‘rinadi. Qoidani bir marta aniqlang va kamida ikki xil vazifalar ro‘yxati bilan sinab ko‘ring.",
        example:
          "Har dushanba 8 ta vazifani tashlaysiz, prompt shabloni esa ularni «Bugun», «Shu hafta» va «Keyinroq» guruhlariga bo‘lib, 1-navbatdagi ishni ko‘rsatadi.",
        practiceExercise:
          "Haftalik vazifalaringizni tartiblash uchun tayyor prompt shablonini saqlab qo‘ying va uni kamida 2 marta turli vazifalar ro‘yxati bilan ishlatib ko‘ring.",
        task: "Haftalik vazifalarni tartiblaydigan shablon prompt tuzing va uni 2 xil ro‘yxat bilan tekshiring.",
        exerciseTip:
          "Bir marta ishlaydigan prompt emas, balki har hafta qayta ishlata oladigan tayyor shablon yarating.",
        samplePrompt:
          "Mening haftalik vazifalarimni tartiblash uchun yordamchi bo‘l. Men senga vazifalar ro‘yxatini yuboraman, sen ularni muhimlik bo‘yicha 3 guruhga bo‘lib, bugungi 1-navbatdagi ishni ko‘rsat.",
        quiz: {
          question: "Mini-loyihani yakunlashning eng yaxshi mezoni nima?",
          options: [
            "Faqat bir marta sinab, keyin unutish",
            "O‘zingizning real vazifangizda ishlaydigan va qayta qo‘llash mumkin bo‘lgan shablon hosil qilish",
            "Imkon qadar uzun matn yozish",
          ],
          correctIndex: 1,
          explanation:
            "To‘g‘ri! Real vazifada sinab ko‘rilgan va qayta ishlatish mumkin bo‘lgan shablon amaliy qiymat beradi.",
        },
      },
    ],
  },
  "python-ai": {
    title: "Python + AI Ilovalar",
    subtitle:
      "Python dasturlash asoslari va AI imkoniyatlarini birlashtirib foydali dasturlar qurish.",
    modules: [
      {
        step: "1-modul",
        name: "Python asoslari va muhit",
        objective:
          "O‘zgaruvchi, shart va funksiyalar yordamida kichik, qayta ishlatiladigan Python mantiqini yozish.",
        lesson:
          "O‘zgaruvchilar, shartlar (`if/else`), ro‘yxatlar va funksiyalar (`def`) har qanday Python dasturining asosidir. Kichik funksiyani alohida yozib tekshirib olish keyinchalik kattaroq ilovadagi xatolarni tez topishga yordam beradi.",
        example:
          "`greet_learner(\"Ali\", \"beginner\")` funksiyasini chaqirganda «Salom, Ali! Noldan boshlash bosqichidasiz» kabi aniq matn qaytadi.",
        practiceExercise:
          "Ism va darajani qabul qilib, mos matn qaytaradigan `greet_learner(name, level)` funksiyasini yozing va uni 3 xil qiymat (`beginner`, `basics`, `builder`) bilan sinab ko‘ring.",
        task: "Ism va daraja asosida salomlashuv qaytaradigan funksiya yozing va 3 xil qiymat bilan tekshiring.",
        exerciseTip:
          "Avval kichik funksiyalar yozib, ularni alohida sinab ko‘ring — keyin ularni bitta dasturga birlashtiring.",
        samplePrompt:
          "Menga Python’da foydalanuvchi ismini va darajasini qabul qilib, unga mos salomlashuv qaytaradigan sodda funksiya yozib ber va har bir qatorini izohla.",
        quiz: {
          question:
            "Nima uchun dasturni kichik funksiyalarga bo‘lib yozish foydali?",
          options: [
            "Har bir bo‘lakni alohida sinash va xatoni topish oson bo‘ladi",
            "Kod faqat uzunroq ko‘rinishi uchun",
            "Funksiyalar dasturni avtomatik tarjima qiladi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Kichik funksiyalar kodni o‘qish, tekshirish va qayta ishlatishni ancha osonlashtiradi.",
        },
      },
      {
        step: "2-modul",
        name: "Ma’lumotlar va fayllar bilan ishlash",
        objective:
          "UTF-8 kodlashda JSON yoki matnli fayllardagi ma’lumotlarni o‘qish, yangilash va xavfsiz saqlash.",
        lesson:
          "Amaliy skriptlar ko‘pincha `.txt` yoki `.json` fayllardagi ma’lumotlarni o‘qiydi, o‘zgartiradi va qayta saqlaydi. Fayl strukturasini tartibli tutish va UTF-8 kodlashni ishlatish matn buzilmasligini ta’minlaydi.",
        example:
          "`tasks.json` faylidagi vazifalar ro‘yxatini o‘qib, yangi vazifa qo‘shasiz va o‘zbekcha harflar buzilmasdan `encoding=\"utf-8\"` bilan qayta saqlaysiz.",
        practiceExercise:
          "3 ta qisqa eslatma yoki vazifadan iborat `tasks.json` fayl yarating, uni Python orqali o‘qing, yangi vazifa qo‘shing va faylga qayta yozib qo‘ying.",
        task: "JSON faylni o‘qiydigan, yangi element qo‘shadigan va UTF-8 formatda saqlaydigan skript tayyorlang.",
        exerciseTip:
          "Fayl o‘qish va yozishda xatolar yuz bermasligi uchun UTF-8 kodlash va sodda strukturalardan boshlang.",
        samplePrompt:
          "Python’da oddiy JSON ro‘yxatni o‘qib, ichidagi elementlarni ekranga chiqaradigan va yangi yozuv qo‘shadigan qisqa namuna kod yoz.",
        quiz: {
          question:
            "Matnli fayllar bilan ishlashda UTF-8 kodlash nima uchun tavsiya etiladi?",
          options: [
            "Har xil tillardagi harflar (jumladan o‘zbekcha belgilar) buzilmasligi uchun",
            "Faylni avtomatik o‘chirish uchun",
            "Faqat raqamlarni saqlash uchun",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! UTF-8 turli alifbodagi harflarning to‘g‘ri saqlanishi va o‘qilishini ta’minlaydi.",
        },
      },
      {
        step: "3-modul",
        name: "AI API’ga ulanish",
        objective:
          "API kalitni muhit o‘zgaruvchisidan xavfsiz o‘qib, AI’ga so‘rov yuborish va bo‘sh/xato holatlarni boshqarish.",
        lesson:
          "Python dasturini AI modelga ulashda API kalitni muhit o‘zgaruvchisidan (`os.getenv` yoki `.env`) olish, kiruvchi matn bo‘sh emasligini tekshirish va javob kelmasa xatoni chiroyli qayta ishlash muhim.",
        example:
          "Kodda kalit yozish o‘rniga `os.getenv(\"GEMINI_API_KEY\")` ishlatasiz; agar matn bo‘sh bo‘lsa, API’ga so‘rov yubormasdan foydalanuvchiga xabar chiqarasiz.",
        practiceExercise:
          "Foydalanuvchidan qisqa savol oladigan, kalit bor-yo‘qligini tekshiradigan va AI javobini ekranga chiqaradigan kichik skript skeletini yozib, bo‘sh matn yuborilganda nima bo‘lishini sinang.",
        task: "Kalitni muhit o‘zgaruvchisidan oladigan va bo‘sh kirishni tekshiradigan minimal skript tuzilmasini yozing.",
        exerciseTip:
          "API kalitni kod ichida qoldirmang, muhit o‘zgaruvchisi (env) orqali o‘qing va javob kelmasa xatoni chiroyli ushlang.",
        samplePrompt:
          "Python’da foydalanuvchidan savol olib, uni AI modelga yuboradigan va qisqa javobni terminalga chiqaradigan minimal skript tuzilmasini tushuntir.",
        quiz: {
          question:
            "API kalitni to‘g‘ridan-to‘g‘ri kod ichiga yozib qo‘yish nima uchun tavsiya etilmaydi?",
          options: [
            "Kod boshqalarga ko‘ringanda yoki GitHub’ga tushganda kalit oshkor bo‘lib qolishi mumkin",
            "Python faqat bitta kalitni taniydi",
            "Kalit kodni sekinlashtiradi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Maxfiy kalitlarni muhit o‘zgaruvchilarida saqlash xavfsizlikni ta’minlaydi.",
        },
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        objective:
          "Bitta aniq kirish va bitta aniq natija bilan ishlaydigan minimal matn xulosalovchi yoki savol-javob skriptini yig‘ish.",
        lesson:
          "Yangi AI ilovani bir urinishda katta tizim qilib qurish o‘rniga, avval bitta aniq vazifani (masalan, matnni 3 bandda xulosalash) bajaradigan eng sodda ishlaydigan versiyani yig‘ing, keyin foydalanuvchi qulayligini qo‘shing.",
        example:
          "1-versiyada faqat bitta uzun matnni berib, 3 ta qisqa xulosa nuqtasini oluvchi funksiya qilasiz; ishga tushgach, natijani faylga saqlashni qo‘shasiz.",
        practiceExercise:
          "Matn kiritilganda qisqa xulosa chiqaradigan kichik loyiha uchun 3–4 bosqichli reja tuzing va asosiy kirish-chiqish funksiyasini yozib ko‘ring.",
        task: "1 ta kirish matni olib, 3 ta asosiy xulosa qaytaradigan mini-loyiha skeletini va ishga tushirish rejasini tayyorlang.",
        exerciseTip:
          "Avval eng sodda ishlaydigan versiyani qiling (1 ta input va 1 ta javob), keyin yaxshilashga o‘ting.",
        samplePrompt:
          "Kichik matn tahlil qiluvchi loyiha uchun 4 bosqichli arxitektura va birinchi ishga tushirish rejasini tuzib ber.",
        quiz: {
          question:
            "Yangi mini-loyihani boshlashda qaysi yondashuv eng qulay?",
          options: [
            "Avval minimal ishlaydigan versiyani qurish, keyin bosqichma-bosqich kengaytirish",
            "Hamma funksiyani bir kunda tugatishga urinib, sinamasdan qoldirish",
            "Faqat dizayn chizib, ishga tushirmaslik",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Minimal ishlaydigan versiya tez natija ko‘rsatish va xatolarni erta aniqlashga yordam beradi.",
        },
      },
    ],
  },
  automation: {
    title: "AI Avtomatlashtirish va Agentlar",
    subtitle:
      "Takrorlanuvchi vazifalarni avtomatlashtirish va aqlli ketma-ketliklar (workflow) qurish.",
    modules: [
      {
        step: "1-modul",
        name: "Avtomatlashtirish mantiqi va triggerlar",
        objective:
          "Jarayonni ishga tushiradigan trigger va ketma-ket qadamlarni aniq sxema ko‘rinishida ajratib olish.",
        lesson:
          "Har bir avtomatlashtirish oqimi boshlanish nuqtasiga — triggerga (masalan, yangi xabar, so‘rov yoki belgilangan vaqt) va aniq ketma-ket bosqichlarga tayanadi. Qadamlar aniq bo‘lsa, jarayonni boshqarish va tekshirish oson bo‘ladi.",
        example:
          "Trigger: yangi murojaat keldi -> 2-qadam: matnni o‘qi -> 3-qadam: AI qisqa xulosa yozsin -> 4-qadam: mas’ulga yuborilsin.",
        practiceExercise:
          "Kundalik takrorlanadigan 1 ta jarayonni oling va uni «Trigger -> Kiruvchi ma’lumot -> AI ishlovi -> Natija» ko‘rinishida 4 bosqichli sxema qilib yozing.",
        task: "1 ta jarayon uchun trigger va 4 ta ketma-ket bosqichdan iborat sxema yozing.",
        exerciseTip:
          "Har bir avtomatlashtirishni «Agar [hodisa] bo‘lsa -> [ma’lumotni ol] -> [AI ishlasin] -> [natijani yubor]» ko‘rinishida yozing.",
        samplePrompt:
          "Yangi so‘rov kelganda uni qabul qilib, qisqa xulosa tayyorlaydigan avtomatlashtirish ssenariysining 4 ta bosqichini yozib ber.",
        quiz: {
          question: "Avtomatlashtirishda «trigger» nimani bildiradi?",
          options: [
            "Jarayonni ishga tushiradigan boshlang‘ich hodisa yoki shart",
            "Yakuniy hisobot fayli",
            "Serverni o‘chirish tugmasi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Trigger jarayon qachon boshlanishini belgilaydi.",
        },
      },
      {
        step: "2-modul",
        name: "Ma’lumot oqimi va filtrlash",
        objective:
          "Bo‘sh yoki keraksiz kiruvchi ma’lumotlarni oldindan ajratib, faqat foydali ma’lumotni keyingi bosqichga o‘tkazish.",
        lesson:
          "Avtomatlashtirilgan oqimga keladigan ma’lumotlar doim ham toza yoki foydali bo‘lavermaydi. Bo‘sh xabarlar, ortiqcha belgilar yoki keraksiz yozuvlarni oldindan filtrlash keyingi bosqichlarning aniq va barqaror ishlashini ta’minlaydi.",
        example:
          "Faqat «...» yoki bo‘sh satrdan iborat xabar darhol to‘xtatiladi, mazmunli savol yoki murojaat esa AI bosqichiga yuboriladi.",
        practiceExercise:
          "5 ta namuna xabar (bo‘sh matn, faqat belgi, foydali savol, uzun murojaat, takroriy xabar) tuzib, qaysilarini o‘tkazib, qaysilarini filtrlash kerakligini belgilang.",
        task: "5 ta namuna xabarni «O‘tkazish» va «Filtrlash» guruhlariga ajratib, qoidasini yozing.",
        exerciseTip:
          "Bo‘sh yoki keraksiz ma’lumotlarni oldindan filtrlash ortiqcha ishlov va xatolarni kamaytiradi.",
        samplePrompt:
          "Kiruvchi foydalanuvchi xabarlaridan spam yoki bo‘sh matnlarni ajratib olish uchun qanday filtrlash qoidalarini qo‘yish mumkinligini ayt.",
        quiz: {
          question:
            "Ma’lumotni AI bosqichiga yuborishdan oldin filtrlash nima beradi?",
          options: [
            "Keraksiz ma’lumotni kamaytirib, natijani aniqroq qiladi",
            "Barcha matnlarni o‘chirib tashlaydi",
            "Filtrlash faqat rangni o‘zgartiradi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Toza va saralangan ma’lumot ishlov berishni soddalashtiradi.",
        },
      },
      {
        step: "3-modul",
        name: "AI bosqichini jarayonga qo‘shish",
        objective:
          "Avtomatlashtirilgan oqimda AI’dan bir xil tuzilmada (masalan, toifa + qisqa javob) javob olish.",
        lesson:
          "Oqim ichida AI’dan aniq vazifa (masalan, murojaat turini aniqlash yoki qisqa javob tayyorlash) so‘ralganda, chiqish formatini oldindan belgilash natijani keyingi bosqichda yoki odam o‘qiganda tushunarli qiladi.",
        example:
          "Har bir murojaatga javoban AI: «Toifa: Muammo | Qisqa javob: ...» ko‘rinishida bir xil qolipda javob qaytaradi.",
        practiceExercise:
          "3 xil foydalanuvchi murojaati bilan promptni sinab ko‘ring va javob har safar bir xil tuzilmada (masalan, Toifa + Qisqa javob) chiqayotganini tekshiring.",
        task: "3 xil murojaatni «Savol / Muammo / Taklif»ga ajratib, bir xil formatda javob beradigan promptni sinang.",
        exerciseTip:
          "AI javobi qat’iy formatda (masalan, kategoriya + qisqa javob) chiqishi uchun aniq ko‘rsatma bering.",
        samplePrompt:
          "Mijoz murojaatini 'Savol', 'Muammo' yoki 'Taklif' turiga ajratib, mos javob qoralamasini chiqaradigan ko‘rsatma (prompt) yozib ber.",
        quiz: {
          question:
            "Avtomatlashtirishda AI javob formatini aniq ko‘rsatish nima uchun muhim?",
          options: [
            "Keyingi bosqich natijani osongina o‘qishi va tartibli ishlatishi uchun",
            "Format ko‘rsatish javobni bekor qiladi",
            "Bu faqat rasm chizish uchun kerak",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Belgilangan format natijani keyingi qadamda to‘g‘ri ishlatishga yordam beradi.",
        },
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        objective:
          "Tayyor ssenariyni kamida 3 xil test holatida tekshirib, kutilmagan xatolarni oldindan aniqlash.",
        lesson:
          "Tayyor ssenariyni bir nechta sinov holatida (oddiy holat, uzun matn yoki bo‘sh/noto‘g‘ri kirish) tekshirib ko‘rish jarayonning ishonchliligini oshiradi va real ishga tushirishdan oldin kutilmagan xatolarni ko‘rsatadi.",
        example:
          "Ssenariyni 1) oddiy savol, 2) 15 qatorlik matn va 3) bo‘sh xabar bilan qo‘lda sinab, qaysi holatda javob o‘zgarishini ko‘rasiz.",
        practiceExercise:
          "Ssenariy uchun 3 ta test holatini yozing va har birida kutilgan natija bilan haqiqiy natijani solishtiring.",
        task: "Oddiy, uzun va bo‘sh/noto‘g‘ri kirish uchun 3 ta test holati tayyorlab, ssenariyni tekshiring.",
        exerciseTip:
          "Avval 1 ta test ma’lumot bilan qo‘lda sinang, keyin takroriy ishga tushirishga o‘tkazing.",
        samplePrompt:
          "Boshlang‘ich avtomatlashtirish loyihasini sinash uchun 3 ta test holati (oddiy holat, uzun matn, noto‘g‘ri kirish) tayyorlab ber.",
        quiz: {
          question:
            "Ssenariyni ishga tushirishdan oldin turli test holatlarida sinash nimaga yordam beradi?",
          options: [
            "Kutilmagan kirish ma’lumotlarida yuzaga kelishi mumkin bo‘lgan xatolarni oldindan ko‘rishga",
            "Test qilish faqat vaqt ketkazadi",
            "Sinov faqat dizaynni o‘zgartiradi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Turli holatlarda tekshirish jarayonni ancha barqaror qiladi.",
        },
      },
    ],
  },
};