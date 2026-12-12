import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: {
    home:'Home', movies:'Movies', cinemas:'Cinemas', about:'About me', profile:'My profile', login:'Login', logout:'Logout',
    heroEyebrow:'THE MAGIC STARTS HERE', heroTitle:'Movies feel better\\non the big screen.', heroText:'Discover unforgettable stories and book your perfect seat in seconds.',
    explore:'Explore movies', nowShowing:'Now showing', viewAll:'View all', bookNow:'Book now', chooseHall:'Choose your cinema hall',
    halls:'Cinema halls', imax:'IMAX', vip:'VIP', standard:'Standard', seats:'Seats', selected:'Selected', occupied:'Occupied', available:'Available',
    continue:'Continue to payment', payment:'Payment', cardName:'Name on card', cardNumber:'Card number', expiry:'Expiry date', cvv:'CVV',
    pay:'Pay securely (demo)', success:'Booking confirmed!', successText:'Your movie night is officially on. Your ticket is waiting in your profile.',
    goProfile:'Go to profile', myBookings:'My bookings', noBookings:'No bookings yet', upcoming:'Your upcoming movie nights',
    aboutTitle:'A little about me', aboutText:'Frontend developer who loves crafting immersive digital experiences.', location:'Location',
    email:'Email address', password:'Password', fullName:'Full name', createAccount:'Create account', welcome:'Welcome back',
    register:'Create account', noAccount:'New to CineVerse?', haveAccount:'Already have an account?', demoNote:'Demo account — stored only in this browser.',
    hall:'Hall', date:'Date', time:'Showtime', total:'Total', selectSeats:'Select your seats', language:'Language',
    empty:'Pick a movie, choose your seats, and let the show begin.'
  }},
  ar: { translation: {
    home:'الرئيسية', movies:'الأفلام', cinemas:'القاعات', about:'من أنا', profile:'حسابي', login:'دخول', logout:'تسجيل الخروج',
    heroEyebrow:'السحر يبدأ من هنا', heroTitle:'الأفلام لها متعة\\nمختلفة على الشاشة الكبيرة.', heroText:'اكتشف حكايات لا تُنسى واحجز مقعدك المثالي في ثوانٍ.',
    explore:'اكتشف الأفلام', nowShowing:'يعرض الآن', viewAll:'عرض الكل', bookNow:'احجز الآن', chooseHall:'اختر قاعة السينما',
    halls:'قاعات السينما', imax:'آيماكس', vip:'كبار الزوار', standard:'عادية', seats:'المقاعد', selected:'محدد', occupied:'محجوز', available:'متاح',
    continue:'المتابعة للدفع', payment:'الدفع', cardName:'الاسم على البطاقة', cardNumber:'رقم البطاقة', expiry:'تاريخ الانتهاء', cvv:'رمز الأمان',
    pay:'ادفع بأمان (تجريبي)', success:'تم تأكيد الحجز!', successText:'ليلة الفيلم أصبحت جاهزة! تذكرتك موجودة في حسابك.',
    goProfile:'اذهب إلى حسابي', myBookings:'حجوزاتي', noBookings:'لا توجد حجوزات بعد', upcoming:'لياليك السينمائية القادمة',
    aboutTitle:'نبذة عني', aboutText:'مطور واجهات أمامية أحب بناء تجارب رقمية مميزة.', location:'الموقع',
    email:'البريد الإلكتروني', password:'كلمة المرور', fullName:'الاسم بالكامل', createAccount:'إنشاء حساب', welcome:'مرحباً بعودتك',
    register:'إنشاء حساب', noAccount:'جديد في CineVerse؟', haveAccount:'لديك حساب بالفعل؟', demoNote:'حساب تجريبي — يتم حفظه على هذا المتصفح فقط.',
    hall:'القاعة', date:'التاريخ', time:'موعد العرض', total:'الإجمالي', selectSeats:'اختر مقاعدك', language:'اللغة',
    empty:'اختر فيلماً ومقاعدك، ودع العرض يبدأ.'
  }},
  de: { translation: {
    home:'Startseite', movies:'Filme', cinemas:'Kinos', about:'Über mich', profile:'Profil', login:'Anmelden', logout:'Abmelden',
    heroEyebrow:'DIE MAGIE BEGINNT HIER', heroTitle:'Filme sind auf der\\n großen Leinwand besser.', heroText:'Entdecke unvergessliche Geschichten und buche deinen perfekten Platz.',
    explore:'Filme entdecken', nowShowing:'Jetzt im Kino', viewAll:'Alle ansehen', bookNow:'Jetzt buchen', chooseHall:'Kinosaal wählen',
    halls:'Kinosäle', imax:'IMAX', vip:'VIP', standard:'Standard', seats:'Sitze', selected:'Ausgewählt', occupied:'Belegt', available:'Frei',
    continue:'Weiter zur Zahlung', payment:'Zahlung', cardName:'Name auf der Karte', cardNumber:'Kartennummer', expiry:'Ablaufdatum', cvv:'CVV',
    pay:'Sicher bezahlen (Demo)', success:'Buchung bestätigt!', successText:'Dein Kinoabend ist bereit. Dein Ticket findest du in deinem Profil.',
    goProfile:'Zum Profil', myBookings:'Meine Buchungen', noBookings:'Noch keine Buchungen', upcoming:'Deine nächsten Kinoabende',
    aboutTitle:'Über mich', aboutText:'Frontend-Entwickler mit Leidenschaft für immersive digitale Erlebnisse.', location:'Standort',
    email:'E-Mail-Adresse', password:'Passwort', fullName:'Vollständiger Name', createAccount:'Konto erstellen', welcome:'Willkommen zurück',
    register:'Konto erstellen', noAccount:'Neu bei CineVerse?', haveAccount:'Du hast bereits ein Konto?', demoNote:'Demo-Konto — nur in diesem Browser gespeichert.',
    hall:'Saal', date:'Datum', time:'Vorstellung', total:'Gesamt', selectSeats:'Wähle deine Plätze', language:'Sprache',
    empty:'Wähle einen Film und deine Plätze — der Film kann beginnen.'
  }}
}
i18n.use(initReactI18next).init({ resources, lng: localStorage.getItem('cv-language') || 'en', fallbackLng:'en', interpolation:{escapeValue:false} })
export default i18n
