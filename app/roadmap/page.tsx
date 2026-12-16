"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

type GoalKey = "ai-basics" | "python-ai" | "automation";
type LevelKey = "beginner" | "basics" | "builder";
type ProjectType = "weekly-plan" | "prompt-pack";

type QuizItem = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type ModuleItem = {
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

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const CAPSTONE_KEY = "ai_academy_capstone_v1";

const levelLabels: Record<LevelKey, string> = {
  beginner: "Noldan boshlayman (tajribam yo‘q)",
  basics: "Boshlang‘ich tushuncham bor",
  builder: "Ozroq kod / vositalar bilan ishlaganman",
};

const capstoneTemplates: Record<GoalKey, Record<ProjectType, string>> = {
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

const roadmaps: Record<
  GoalKey,
  {
    title: string;
    subtitle: string;
    modules: ModuleItem[];
  }
> = {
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

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function RoadmapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawGoal = searchParams.get("goal");
  const rawLevel = searchParams.get("level");

  const [goal, setGoal] = useState<GoalKey>(
    isGoalKey(rawGoal) ? rawGoal : "ai-basics"
  );
  const [level, setLevel] = useState<LevelKey>(
    isLevelKey(rawLevel) ? rawLevel : "beginner"
  );
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [openExerciseIdx, setOpenExerciseIdx] = useState<number | null>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );

  const [projectType, setProjectType] = useState<ProjectType>("weekly-plan");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectContent, setProjectContent] = useState("");
  const [projectSaved, setProjectSaved] = useState(false);
  const [projectCopied, setProjectCopied] = useState(false);

  const saveCompletedToStorage = (nextIds: string[]) => {
    try {
      window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(nextIds));
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  useEffect(() => {
    let savedGoal: GoalKey | null = null;
    let savedLevel: LevelKey | null = null;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { goal?: string; level?: string };
        if (isGoalKey(parsed.goal)) savedGoal = parsed.goal;
        if (isLevelKey(parsed.level)) savedLevel = parsed.level;
      }

      const savedCompleted = window.localStorage.getItem(COMPLETED_KEY);
      if (savedCompleted) {
        const parsedIds = JSON.parse(savedCompleted);
        if (Array.isArray(parsedIds)) {
          setCompletedIds(
            parsedIds.filter((item): item is string => typeof item === "string")
          );
        }
      }
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }

    if (isGoalKey(rawGoal)) {
      setGoal(rawGoal);
    } else if (savedGoal) {
      setGoal(savedGoal);
    }

    if (isLevelKey(rawLevel)) {
      setLevel(rawLevel);
    } else if (savedLevel) {
      setLevel(savedLevel);
    }
  }, [rawGoal, rawLevel]);

  useEffect(() => {
    try {
      const rawCapstone = window.localStorage.getItem(CAPSTONE_KEY);
      if (!rawCapstone) {
        setProjectTitle("");
        setProjectContent("");
        return;
      }
      const allProjects = JSON.parse(rawCapstone) as Record<
        string,
        {
          type?: ProjectType;
          title?: string;
          content?: string;
        }
      >;
      const savedForGoal = allProjects[goal];
      if (savedForGoal) {
        setProjectType(
          savedForGoal.type === "prompt-pack" ? "prompt-pack" : "weekly-plan"
        );
        setProjectTitle(savedForGoal.title || "");
        setProjectContent(savedForGoal.content || "");
      } else {
        setProjectTitle("");
        setProjectContent("");
      }
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  }, [goal]);

  const current = roadmaps[goal];

  const toggleModule = (moduleKey: string) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(moduleKey);
      const next = exists
        ? prev.filter((item) => item !== moduleKey)
        : [...prev, moduleKey];

      saveCompletedToStorage(next);
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
    setSelectedAnswers({});
    setProjectTitle("");
    setProjectContent("");
    try {
      window.localStorage.removeItem(COMPLETED_KEY);
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(CAPSTONE_KEY);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
    router.push("/assessment");
  };

  const handleCopyPrompt = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // clipboard ruxsati bo'lmasa jim o'tkazib yuboramiz
    }
  };

  const handleSelectAnswer = (
    moduleKey: string,
    optionIdx: number,
    correctIndex: number
  ) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [moduleKey]: optionIdx,
    }));

    if (optionIdx === correctIndex) {
      setCompletedIds((prev) => {
        if (prev.includes(moduleKey)) return prev;
        const next = [...prev, moduleKey];
        saveCompletedToStorage(next);
        return next;
      });
    }
  };

  const handleLoadTemplate = () => {
    setProjectTitle(
      projectType === "weekly-plan"
        ? `${current.title} — Mening 1 haftalik rejam`
        : `${current.title} — Shaxsiy promptlar to‘plamim`
    );
    setProjectContent(capstoneTemplates[goal][projectType]);
    setProjectSaved(false);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existingRaw = window.localStorage.getItem(CAPSTONE_KEY);
      const existing = existingRaw
        ? (JSON.parse(existingRaw) as Record<string, unknown>)
        : {};
      existing[goal] = {
        type: projectType,
        title: projectTitle.trim(),
        content: projectContent.trim(),
      };
      window.localStorage.setItem(CAPSTONE_KEY, JSON.stringify(existing));
      setProjectSaved(true);
      setTimeout(() => setProjectSaved(false), 2500);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  const handleCopyProject = async () => {
    const fullText = `${projectTitle ? projectTitle + "\n\n" : ""}${projectContent}`;
    if (!fullText.trim()) return;
    try {
      await navigator.clipboard.writeText(fullText);
      setProjectCopied(true);
      setTimeout(() => setProjectCopied(false), 1800);
    } catch {
      // clipboard ruxsati bo'lmasa jim o'tkazib yuboramiz
    }
  };

  const currentCompletedCount = current.modules.filter((_, idx) =>
    completedIds.includes(`${goal}-${idx}`)
  ).length;

  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          O‘quv yo‘l xaritasi (MVP)
        </span>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="/assessment"
            className="text-indigo-300 transition hover:text-indigo-200"
          >
            ← Darajani qayta aniqlash
          </Link>
          <button
            type="button"
            onClick={handleResetProgress}
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
          >
            Natijani tozalash va qayta boshlash
          </button>
        </div>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {current.title}
      </h1>
      <p className="mt-3 leading-relaxed text-slate-400">{current.subtitle}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="inline-block rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs text-slate-300">
          Tanlangan daraja:{" "}
          <span className="font-semibold text-white">{levelLabels[level]}</span>
        </div>
        <div className="inline-block rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-200">
          Bajarildi: {currentCompletedCount} / {current.modules.length} modul
        </div>
      </div>

      <div className="mt-8 grid gap-4">
        {current.modules.map((mod, idx) => {
          const moduleKey = `${goal}-${idx}`;
          const isDone = completedIds.includes(moduleKey);
          const isExerciseOpen = openExerciseIdx === idx;
          const chosenOption = selectedAnswers[moduleKey];
          const hasAnswered = typeof chosenOption === "number";
          const isCorrect =
            hasAnswered && chosenOption === mod.quiz.correctIndex;

          return (
            <div
              key={mod.step}
              className={`rounded-2xl border p-6 transition ${
                isDone
                  ? "border-emerald-500/40 bg-emerald-950/20"
                  : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isDone ? "text-emerald-400" : "text-indigo-400"
                  }`}
                >
                  {mod.step} {isDone ? "• Bajarilgan" : ""}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenExerciseIdx(isExerciseOpen ? null : idx)
                    }
                    className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                  >
                    {isExerciseOpen
                      ? "Mashq va testni yopish"
                      : "Dars, mashq va tekshiruv"}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleModule(moduleKey)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      isDone
                        ? "bg-emerald-600 text-white hover:bg-emerald-500"
                        : "border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-indigo-500 hover:text-white"
                    }`}
                  >
                    {isDone ? "✓ Bajarildi" : "Bajarildi deb belgilash"}
                  </button>
                </div>
              </div>

              <h2 className="mt-2 text-xl font-bold text-white">{mod.name}</h2>
              <p className="mt-2 rounded-lg border border-slate-800/80 bg-slate-950/50 px-3.5 py-2 text-xs leading-relaxed text-indigo-200 sm:text-sm">
                <strong>Modul maqsadi:</strong> {mod.objective}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                <strong>Dars (tushuntirish):</strong> {mod.lesson}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Sodda misol:</strong> {mod.example}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Amaliy mashq:</strong> {mod.practiceExercise}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Bajariladigan vazifa:</strong> {mod.task}
              </p>

              {isExerciseOpen && (
                <div className="mt-4 space-y-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm">
                  <p className="text-slate-300">
                    <strong className="text-indigo-300">
                      Amaliy mashq ko‘rsatmasi:
                    </strong>{" "}
                    {mod.exerciseTip}
                  </p>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-400">
                        Sinash uchun tayyor prompt:
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(mod.samplePrompt, idx)}
                        className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                      >
                        {copiedIdx === idx ? "Nusxalandi!" : "Nusxalash"}
                      </button>
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-indigo-100">
                      {mod.samplePrompt}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                      Bilimni tekshiradigan savol
                    </p>
                    <p className="mt-1.5 font-medium text-white">
                      {mod.quiz.question}
                    </p>

                    <div className="mt-3 grid gap-2">
                      {mod.quiz.options.map((opt, optIdx) => {
                        const isPicked = chosenOption === optIdx;
                        return (
                          <button
                            type="button"
                            key={opt}
                            onClick={() =>
                              handleSelectAnswer(
                                moduleKey,
                                optIdx,
                                mod.quiz.correctIndex
                              )
                            }
                            className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition ${
                              isPicked
                                ? optIdx === mod.quiz.correctIndex
                                  ? "border-emerald-500 bg-emerald-600/20 text-emerald-100"
                                  : "border-rose-500 bg-rose-600/20 text-rose-100"
                                : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div
                        className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-200"
                            : "border-amber-500/40 bg-amber-950/30 text-amber-200"
                        }`}
                      >
                        <strong>
                          {isCorrect
                            ? "Natija: To‘g‘ri! Modul bajarilgan sifatida saqlandi."
                            : "Natija: Qayta urinib ko‘ring."}
                        </strong>{" "}
                        {mod.quiz.explanation}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 4-qadam: Sayt ichidagi yakuniy amaliy loyiha */}
      <div className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
              Yakuniy amaliy loyiha (sayt ichida)
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              O‘zingiz uchun haftalik reja yoki promptlar to‘plamini yarating
            </h2>
          </div>

          <button
            type="button"
            onClick={handleLoadTemplate}
            className="rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-4 py-2 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25"
          >
            Tayyor shablonni yuklash
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Modullarda o‘rganganlaringizni mustahkamlash uchun o‘zingizga mos
          haftalik o‘quv/ish rejasini yoki qayta ishlatiladigan promptlar
          to‘plamini yozing. Natija brauzeringizda saqlanadi.
        </p>

        <form onSubmit={handleSaveProject} className="mt-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setProjectType("weekly-plan");
                setProjectSaved(false);
              }}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                projectType === "weekly-plan"
                  ? "border-indigo-500 bg-indigo-600/25 text-white"
                  : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
              }`}
            >
              1. Haftalik AI reja
            </button>
            <button
              type="button"
              onClick={() => {
                setProjectType("prompt-pack");
                setProjectSaved(false);
              }}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                projectType === "prompt-pack"
                  ? "border-indigo-500 bg-indigo-600/25 text-white"
                  : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
              }`}
            >
              2. Shaxsiy promptlar to‘plami
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300">
              Loyiha nomi
            </label>
            <input
              type="text"
              value={projectTitle}
              onChange={(e) => {
                setProjectTitle(e.target.value);
                setProjectSaved(false);
              }}
              placeholder="Masalan: Mening haftalik AI o‘quv va ish rejam"
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300">
              Reja yoki promptlar matni
            </label>
            <textarea
              rows={6}
              value={projectContent}
              onChange={(e) => {
                setProjectContent(e.target.value);
                setProjectSaved(false);
              }}
              placeholder="Bu yerga haftalik rejangizni yoki 3–5 ta shaxsiy prompt shabloningizni yozing (yoki yuqoridan «Tayyor shablonni yuklash» tugmasini bosing)..."
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
            >
              Loyihani brauzerda saqlash
            </button>
            <button
              type="button"
              onClick={handleCopyProject}
              className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
            >
              {projectCopied ? "Nusxalandi!" : "Loyihani nusxalash"}
            </button>
            {projectSaved && (
              <span className="text-xs font-semibold text-emerald-300">
                ✓ Loyiha saqlandi!
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/assessment" className="text-slate-300 hover:text-white">
              Assessment
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              Bosh sahifa
            </Link>
          </div>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-6 py-14 text-slate-400">
            Yo‘l xaritasi yuklanmoqda...
          </div>
        }
      >
        <RoadmapContent />
      </Suspense>
    </main>
  );
}