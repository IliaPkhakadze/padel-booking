import { createContext, useContext, useEffect, useState } from 'react'

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.courts': 'Courts',
    'nav.book': 'Book',
    'nav.bookings': 'Bookings',
    'nav.login': 'Login',
    'nav.signup': 'Sign up',
    'nav.logout': 'Logout',
    'nav.greeting': 'Hi, {name}',

    'home.eyebrow': 'BOOK · PLAY · WIN',
    'home.title1': 'Grab a court.',
    'home.title2': 'Bring your A-game.',
    'home.subtitle': 'Find an open padel court in Mziuri, pick your time slot, and lock it in. Fast, simple, no hassle.',
    'home.viewCourts': 'View Courts',
    'home.bookNow': 'Book Now',
    'home.getStarted': 'Get Started',
    'home.step1Title': 'Pick a court',
    'home.step1Text': 'Browse courts with location, price and details.',
    'home.step2Title': 'Choose your slot',
    'home.step2Text': 'Select a date, start time and how long you will play.',
    'home.step3Title': 'You are on court',
    'home.step3Text': 'Manage or cancel your bookings any time.',

    'courts.title': 'Available Courts',
    'courts.count': '{n} courts ready to play',
    'courts.book': 'Book this court',
    'courts.tag': 'PADEL',
    'courts.indoor': 'Indoor court with glass walls and night lighting.',
    'courts.outdoor': 'Open-air court surrounded by greenery.',
    'court.blue': 'Blue',
    'court.red': 'Red',
    'location.mziuri': 'Mziuri, Tbilisi',
    'unit.perHour': '/hr',
    'currency': '₾',

    'book.title': 'Book a Court',
    'book.subtitle': 'Lock in your slot in a few clicks',
    'book.court': 'Court',
    'book.selectCourt': '-- Select a court --',
    'book.name': 'Your name',
    'book.contact': 'Phone or email',
    'book.date': 'Date',
    'book.startTime': 'Start time',
    'book.duration': 'Duration (hours)',
    'book.total': 'Estimated total',
    'book.confirm': 'Pay & Confirm',
    'book.processing': 'Processing...',
    'book.success': 'Booking confirmed! See you on court.',

    'pay.title': 'Payment details',
    'pay.demo': 'Demo payment — no real charge is made.',
    'pay.cardNumber': 'Card number',
    'pay.cardName': 'Cardholder name',
    'pay.expiry': 'Expiry (MM/YY)',
    'pay.cvv': 'CVV',

    'bookings.title': 'All Bookings',
    'bookings.count': '{n} bookings so far',
    'bookings.guest': 'You are viewing as a guest. Log in to cancel bookings.',
    'bookings.empty': 'No bookings yet.',
    'bookings.makeFirst': 'Make the first one',
    'bookings.court': 'Court',
    'bookings.customer': 'Customer',
    'bookings.contact': 'Contact',
    'bookings.date': 'Date',
    'bookings.start': 'Start',
    'bookings.hrs': 'Hrs',
    'bookings.paid': 'Paid',
    'bookings.cancel': 'Cancel',

    'login.title': 'Welcome back',
    'login.subtitle': 'Log in to book and manage your courts.',
    'login.username': 'Username',
    'login.password': 'Password',
    'login.submit': 'Login',
    'login.loading': 'Logging in...',
    'login.switch': 'New here?',
    'login.switchLink': 'Create an account',

    'register.title': 'Create your account',
    'register.subtitle': 'Join and start booking courts in seconds.',
    'register.username': 'Username',
    'register.email': 'Email',
    'register.password': 'Password',
    'register.submit': 'Sign up',
    'register.loading': 'Creating account...',
    'register.switch': 'Already have an account?',
    'register.switchLink': 'Log in',

    'footer.contact': 'Contact us',
    'footer.tagline': 'Padel courts in Mziuri, Tbilisi',
    'footer.rights': 'University project',

    'loading.courts': 'Loading courts...',
    'loading.bookings': 'Loading bookings...',
    'loading.generic': 'Loading...',
    'error.courts': 'Could not load courts. Is the backend running?',
    'error.bookings': 'Could not load bookings. Is the backend running?',
    'error.cancel': 'Could not cancel the booking. Please make sure you are logged in.',
    'error.generic': 'Something went wrong. Please try again.',
    'confirm.cancel': 'Cancel this booking?',

    'valid.court': 'Please select a court.',
    'valid.name': 'Please enter your name.',
    'valid.contact': 'Please enter a phone number or email.',
    'valid.date': 'Please choose a date.',
    'valid.startTime': 'Please choose a start time.',
    'valid.duration': 'Duration must be at least 1 hour.',
    'valid.cardNumber': 'Please enter a valid card number.',
    'valid.cardName': 'Please enter the cardholder name.',
    'valid.expiry': 'Please enter a valid expiry date (MM/YY).',
    'valid.cvv': 'Please enter a valid CVV.',
    'valid.loginFields': 'Please enter your username and password.',
    'valid.usernameLen': 'Username must be at least 3 characters.',
    'valid.email': 'Please enter a valid email.',
    'valid.passwordLen': 'Password must be at least 6 characters.',
  },
  ka: {
    'nav.home': 'მთავარი',
    'nav.courts': 'კორტები',
    'nav.book': 'დაჯავშნა',
    'nav.bookings': 'ჯავშნები',
    'nav.login': 'შესვლა',
    'nav.signup': 'რეგისტრაცია',
    'nav.logout': 'გასვლა',
    'nav.greeting': 'გამარჯობა, {name}',

    'home.eyebrow': 'დაჯავშნე · ითამაშე · გაიმარჯვე',
    'home.title1': 'დაიკავე კორტი.',
    'home.title2': 'მოიყვანე საუკეთესო ფორმა.',
    'home.subtitle': 'იპოვე თავისუფალი პადელის კორტი მზიურში, აირჩიე დრო და დაჯავშნე. სწრაფად და მარტივად.',
    'home.viewCourts': 'კორტების ნახვა',
    'home.bookNow': 'დაჯავშნე ახლა',
    'home.getStarted': 'დაწყება',
    'home.step1Title': 'აირჩიე კორტი',
    'home.step1Text': 'დაათვალიერე კორტები მისამართით, ფასით და დეტალებით.',
    'home.step2Title': 'აირჩიე დრო',
    'home.step2Text': 'აირჩიე თარიღი, დაწყების დრო და ხანგრძლივობა.',
    'home.step3Title': 'შენ კორტზე ხარ',
    'home.step3Text': 'მართე ან გააუქმე ჯავშნები ნებისმიერ დროს.',

    'courts.title': 'ხელმისაწვდომი კორტები',
    'courts.count': '{n} კორტი მზადაა სათამაშოდ',
    'courts.book': 'დაჯავშნე ეს კორტი',
    'courts.tag': 'პადელი',
    'courts.indoor': 'დახურული კორტი მინის კედლებითა და განათებით.',
    'courts.outdoor': 'ღია კორტი მწვანე გარემოში.',
    'court.blue': 'ლურჯი',
    'court.red': 'წითელი',
    'location.mziuri': 'მზიური, თბილისი',
    'unit.perHour': '/სთ',
    'currency': '₾',

    'book.title': 'კორტის დაჯავშნა',
    'book.subtitle': 'დაჯავშნე რამდენიმე წამში',
    'book.court': 'კორტი',
    'book.selectCourt': '-- აირჩიე კორტი --',
    'book.name': 'თქვენი სახელი',
    'book.contact': 'ტელეფონი ან ელ. ფოსტა',
    'book.date': 'თარიღი',
    'book.startTime': 'დაწყების დრო',
    'book.duration': 'ხანგრძლივობა (საათი)',
    'book.total': 'სავარაუდო ჯამი',
    'book.confirm': 'გადახდა და დადასტურება',
    'book.processing': 'მუშავდება...',
    'book.success': 'ჯავშანი დადასტურდა! შევხვდებით კორტზე.',

    'pay.title': 'გადახდის დეტალები',
    'pay.demo': 'სადემონსტრაციო გადახდა — რეალური თანხა არ ჩამოიჭრება.',
    'pay.cardNumber': 'ბარათის ნომერი',
    'pay.cardName': 'ბარათის მფლობელი',
    'pay.expiry': 'ვადა (თთ/წწ)',
    'pay.cvv': 'CVV',

    'bookings.title': 'ყველა ჯავშანი',
    'bookings.count': 'სულ {n} ჯავშანი',
    'bookings.guest': 'თქვენ სტუმრის რეჟიმში ხართ. ჯავშნის გასაუქმებლად შედით სისტემაში.',
    'bookings.empty': 'ჯავშნები ჯერ არ არის.',
    'bookings.makeFirst': 'გააკეთე პირველი',
    'bookings.court': 'კორტი',
    'bookings.customer': 'მომხმარებელი',
    'bookings.contact': 'კონტაქტი',
    'bookings.date': 'თარიღი',
    'bookings.start': 'დაწყება',
    'bookings.hrs': 'საათი',
    'bookings.paid': 'გადახდილი',
    'bookings.cancel': 'გაუქმება',

    'login.title': 'კეთილი იყოს თქვენი დაბრუნება',
    'login.subtitle': 'შედით სისტემაში კორტების დასაჯავშნად.',
    'login.username': 'მომხმარებლის სახელი',
    'login.password': 'პაროლი',
    'login.submit': 'შესვლა',
    'login.loading': 'მიმდინარეობს შესვლა...',
    'login.switch': 'ახალი ხართ?',
    'login.switchLink': 'შექმენი ანგარიში',

    'register.title': 'შექმენი ანგარიში',
    'register.subtitle': 'დარეგისტრირდი და დაიწყე დაჯავშნა.',
    'register.username': 'მომხმარებლის სახელი',
    'register.email': 'ელ. ფოსტა',
    'register.password': 'პაროლი',
    'register.submit': 'რეგისტრაცია',
    'register.loading': 'ანგარიში იქმნება...',
    'register.switch': 'უკვე გაქვს ანგარიში?',
    'register.switchLink': 'შესვლა',

    'footer.contact': 'დაგვიკავშირდით',
    'footer.tagline': 'პადელის კორტები მზიურში, თბილისი',
    'footer.rights': 'საუნივერსიტეტო პროექტი',

    'loading.courts': 'იტვირთება კორტები...',
    'loading.bookings': 'იტვირთება ჯავშნები...',
    'loading.generic': 'იტვირთება...',
    'error.courts': 'კორტების ჩატვირთვა ვერ მოხერხდა. გაშვებულია თუ არა სერვერი?',
    'error.bookings': 'ჯავშნების ჩატვირთვა ვერ მოხერხდა. გაშვებულია თუ არა სერვერი?',
    'error.cancel': 'ჯავშნის გაუქმება ვერ მოხერხდა. დარწმუნდით, რომ შესული ხართ სისტემაში.',
    'error.generic': 'რაღაც ვერ მოხერხდა. სცადეთ თავიდან.',
    'confirm.cancel': 'გავაუქმოთ ეს ჯავშანი?',

    'valid.court': 'გთხოვთ აირჩიოთ კორტი.',
    'valid.name': 'გთხოვთ შეიყვანოთ სახელი.',
    'valid.contact': 'გთხოვთ შეიყვანოთ ტელეფონი ან ელ. ფოსტა.',
    'valid.date': 'გთხოვთ აირჩიოთ თარიღი.',
    'valid.startTime': 'გთხოვთ აირჩიოთ დაწყების დრო.',
    'valid.duration': 'ხანგრძლივობა მინიმუმ 1 საათი უნდა იყოს.',
    'valid.cardNumber': 'გთხოვთ შეიყვანოთ ბარათის სწორი ნომერი.',
    'valid.cardName': 'გთხოვთ შეიყვანოთ ბარათის მფლობელის სახელი.',
    'valid.expiry': 'გთხოვთ შეიყვანოთ ვადა (თთ/წწ).',
    'valid.cvv': 'გთხოვთ შეიყვანოთ სწორი CVV.',
    'valid.loginFields': 'გთხოვთ შეიყვანოთ მომხმარებლის სახელი და პაროლი.',
    'valid.usernameLen': 'მომხმარებლის სახელი მინიმუმ 3 სიმბოლო უნდა იყოს.',
    'valid.email': 'გთხოვთ შეიყვანოთ სწორი ელ. ფოსტა.',
    'valid.passwordLen': 'პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს.',
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (key, vars) => {
    let text = translations[lang][key] || translations.en[key] || key
    if (vars) {
      Object.keys(vars).forEach((k) => {
        text = text.replace('{' + k + '}', vars[k])
      })
    }
    return text
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
