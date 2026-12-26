/* ============================================================
   البيانات الوهمية + قاموس الواجهة (عربي/إنجليزي)
   ============================================================ */

const STR = {
  ar: {
    app: 'خطوة أكاديمي', appSub: 'منصة تعليمية',
    home: 'الرئيسية', courses: 'الكورسات', packages: 'الباقات', store: 'المتجر', account: 'حسابي',
    instructors: 'المحاضرين', support: 'الدعم', settings: 'الإعدادات', wallet: 'المحفظة',
    login: 'تسجيل الدخول', signup: 'إنشاء حساب', logout: 'تسجيل الخروج',
    role: 'الدور', student: 'طالب', parent: 'ولي أمر', teacher: 'محاضر',
    email: 'البريد أو رقم الموبايل', password: 'كلمة السر', name: 'الاسم',
    enter: 'دخول', guest: 'الدخول كضيف', newHere: 'لسه جديد؟', haveAcc: 'عندك حساب؟',
    continueWatching: 'أكمل المشاهدة', continueBtn: 'متابعة',
    myCourses: 'كورساتي', saved: 'المحفوظات', notifications: 'الإشعارات', profile: 'الملف الشخصي',
    allCourses: 'كل الكورسات', viewAll: 'عرض الكل', course: 'كورس', coursesN: 'كورس',
    subscribe: 'اشترك في الكورس', subscribed: 'أنت مشترك', continueLearn: 'متابعة التعلم',
    chapters: 'الشابترات', lesson: 'الدرس', next: 'التالي', prev: 'السابق',
    locked: 'مقفول', unlocked: 'متاح', free: 'مجاني', price: 'السعر',
    attachments: 'المرفقات', quiz: 'كويز', notes: 'ملاحظاتي', rating: 'تقييم', rateThis: 'قيّم الدرس',
    instructor: 'المحاضر', aboutCourse: 'عن الكورس', reviews: 'التقييمات',
    start: 'ابدأ الكويز', submit: 'إنهاء الكويز', result: 'النتيجة', review: 'مراجعة الإجابات',
    retry: 'إعادة المحاولة', performance: 'الأداء', bestScore: 'أفضل نتيجة', attempts: 'المحاولات',
    correct: 'صح', wrong: 'غلط', question: 'سؤال', of: 'من',
    list: 'قائمة', grid: 'شبكة', search: 'بحث', filter: 'فلتر', sort: 'ترتيب',
    all: 'الكل', save: 'حفظ', send: 'إرسال', close: 'إغلاق', soon: 'قريبًا',
    darkMode: 'الوضع الداكن', accent: 'لون الأكسنت', language: 'اللغة', appearance: 'المظهر',
    balance: 'الرصيد', transactions: 'العمليات', topUp: 'شحن المحفظة',
    ticket: 'تذكرة جديدة', subject: 'الموضوع', message: 'الرسالة', contactUs: 'تواصل معنا',
    admin: 'لوحة الأدمن', students: 'طلاب', subscriptions: 'اشتراكات', revenue: 'إيراد الشهر',
    recentSubs: 'أحدث الاشتراكات', weekActivity: 'نشاط الأسبوع', courseStatus: 'حالة الكورسات',
    demo: 'بيانات وهمية — أي إيميل وكلمة سر بتدخّل',
    emptySaved: 'لسه محفظتش كورسات', emptyNotif: 'مفيش إشعارات جديدة',
    welcome: 'أهلاً', goodMorning: 'صباح الخير',
    hours: 'ساعة', lessons: 'درس', studentsN: 'طالب', ratingTxt: 'تقييم',
    chooseRole: 'اختار دورك', or: 'أو', stage: 'الصف الدراسي', grade: 'المرحلة',
    myNotes: 'ملاحظاتك بتتحفظ لوحدها على الجهاز',
    order: 'شراء', cart: 'السلة', addedToCart: 'اتضاف للسلة',
    subscribedMsg: 'تم تفعيل الاشتراك (وهمي)', paySoon: 'الدفع هيتفعّل قريبًا',
    savedMsg: 'اتحفظ في المحفوظات', removedMsg: 'اتشال من المحفوظات',
    markedDone: 'تم تسجيل الدرس كمكتمل', notesSaved: 'الملاحظات اتحفظت',
    ratedMsg: 'شكرًا على التقييم', ticketMsg: 'تم إرسال التذكرة',
    copyMsg: 'اتنسخ', shareMsg: 'اللينك اتنسخ',
    minutes: 'دقيقة', level: 'المستوى', beginner: 'مبتدئ', advanced: 'متقدم', intermediate: 'متوسط',
    lastLesson: 'آخر درس', continueFrom: 'كمّل من', completed: 'مكتمل', progress: 'التقدم',
    offers: 'العروض', bundle: 'باقة', details: 'تفاصيل', buy: 'اشتري',
    sessions: 'محاضرات', certificates: 'شهادات', support24: 'دعم 24/7',
    overview: 'نظرة عامة', startNow: 'يلا نبدأ', yourScore: 'نتيجتك',
    answered: 'اتجاوب', unanswered: 'لسه',
    q1: 'سؤال 1', of10: 'من 10', closeBtn: 'تمام',
    seeMore: 'شوف المزيد', noResults: 'مفيش نتائج مطابقة',
    aiNote: 'ده بروتوتايب تفاعلي — الدفع والفيديو والذكاء الاصطناعي وهميين.',
    allNotifications: 'اقرأ الكل', clearAll: 'مسح الكل',
    days: ['أحد','اتنين','تلات','أربع','خميس','جمعة','سبت'],
    months: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
  },
  en: {
    app: 'Khatwa Academy', appSub: 'Learning platform',
    home: 'Home', courses: 'Courses', packages: 'Packages', store: 'Store', account: 'Account',
    instructors: 'Instructors', support: 'Support', settings: 'Settings', wallet: 'Wallet',
    login: 'Sign in', signup: 'Create account', logout: 'Sign out',
    role: 'Role', student: 'Student', parent: 'Parent', teacher: 'Instructor',
    email: 'Email or mobile', password: 'Password', name: 'Name',
    enter: 'Sign in', guest: 'Continue as guest', newHere: 'New here?', haveAcc: 'Have an account?',
    continueWatching: 'Continue watching', continueBtn: 'Resume',
    myCourses: 'My courses', saved: 'Saved', notifications: 'Notifications', profile: 'Profile',
    allCourses: 'All courses', viewAll: 'View all', course: 'Course', coursesN: 'courses',
    subscribe: 'Subscribe', subscribed: 'Subscribed', continueLearn: 'Continue learning',
    chapters: 'Chapters', lesson: 'Lesson', next: 'Next', prev: 'Back',
    locked: 'Locked', unlocked: 'Available', free: 'Free', price: 'Price',
    attachments: 'Attachments', quiz: 'Quiz', notes: 'My notes', rating: 'Rating', rateThis: 'Rate this lesson',
    instructor: 'Instructor', aboutCourse: 'About', reviews: 'Reviews',
    start: 'Start quiz', submit: 'Finish quiz', result: 'Result', review: 'Review answers',
    retry: 'Try again', performance: 'Performance', bestScore: 'Best score', attempts: 'Attempts',
    correct: 'Correct', wrong: 'Wrong', question: 'Question', of: 'of',
    list: 'List', grid: 'Grid', search: 'Search', filter: 'Filter', sort: 'Sort',
    all: 'All', save: 'Save', send: 'Send', close: 'Close', soon: 'Soon',
    darkMode: 'Dark mode', accent: 'Accent colour', language: 'Language', appearance: 'Appearance',
    balance: 'Balance', transactions: 'Transactions', topUp: 'Top up',
    ticket: 'New ticket', subject: 'Subject', message: 'Message', contactUs: 'Contact us',
    admin: 'Admin panel', students: 'Students', subscriptions: 'Subscriptions', revenue: 'Revenue (month)',
    recentSubs: 'Recent subscriptions', weekActivity: 'This week', courseStatus: 'Course status',
    demo: 'Demo data — any email and password works',
    emptySaved: 'No saved courses yet', emptyNotif: 'Nothing new',
    welcome: 'Welcome', goodMorning: 'Good morning',
    hours: 'hrs', lessons: 'lessons', studentsN: 'students', ratingTxt: 'rating',
    chooseRole: 'Choose your role', or: 'or', stage: 'Grade', grade: 'Stage',
    myNotes: 'Notes save automatically on this device',
    order: 'Buy', cart: 'Cart', addedToCart: 'Added to cart',
    subscribedMsg: 'Subscription activated (demo)', paySoon: 'Payments coming soon',
    savedMsg: 'Saved', removedMsg: 'Removed from saved',
    markedDone: 'Lesson marked complete', notesSaved: 'Notes saved',
    ratedMsg: 'Thanks for rating', ticketMsg: 'Ticket sent',
    copyMsg: 'Copied', shareMsg: 'Link copied',
    minutes: 'min', level: 'Level', beginner: 'Beginner', advanced: 'Advanced', intermediate: 'Intermediate',
    lastLesson: 'Last lesson', continueFrom: 'Pick up at', completed: 'Completed', progress: 'Progress',
    offers: 'Offers', bundle: 'Bundle', details: 'Details', buy: 'Buy',
    sessions: 'Sessions', certificates: 'Certificates', support24: '24/7 support',
    overview: 'Overview', startNow: 'Get started', yourScore: 'Your score',
    answered: 'Answered', unanswered: 'Left',
    q1: 'Question 1', of10: 'of 10', closeBtn: 'Done',
    seeMore: 'See more', noResults: 'No matches',
    aiNote: 'Interactive prototype — payments, video and AI are mocked.',
    allNotifications: 'Mark all read', clearAll: 'Clear all',
    days: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
    months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  }
};

const CATS = [
  { id: 'all',  ar: 'الكل',        en: 'All' },
  { id: 'health', ar: 'صحة',       en: 'Health' },
  { id: 'sec',  ar: 'ثانوي',       en: 'Secondary' },
  { id: 'code', ar: 'برمجة',       en: 'Code' },
  { id: 'biz',  ar: 'إدارة',       en: 'Business' },
  { id: 'maps', ar: 'مساحة',       en: 'Surveying' },
  { id: 'lang', ar: 'لغات',        en: 'Languages' }
];

const TEACHERS = {
  t1: { id: 't1', ar: 'د. منى السيد',      en: 'Dr. Mona El-Sayed',   roleAr: 'أستاذ التمريض',        roleEn: 'Nursing',            cat: 'health', rating: 4.9, courses: 3, students: 820, years: 12, bioAr: 'دكتوراه تمريض بجامعة القاهرة، ١٢ سنة تدريس، مسؤولة التدريب الإكلينيكي بالمستشفى الجامعي.', bioEn: 'PhD in Nursing, Cairo University. 12 years teaching, clinical training lead.' },
  t2: { id: 't2', ar: 'أ. أحمد الشريف',    en: 'A. Ahmed El-Sherif',  roleAr: 'مدرس الفيزياء',        roleEn: 'Physics',            cat: 'sec',    rating: 4.9, courses: 2, students: 1540, years: 9,  bioAr: 'مدرس فيزياء للثانوية العامة، صاحب أعلى نسب درجات في السنوات الأخيرة.', bioEn: 'Secondary physics teacher with top exam results in recent years.' },
  t3: { id: 't3', ar: 'د. سارة عبد الله',  en: 'Dr. Sara Abdallah',   roleAr: 'مدرس الكيمياء',        roleEn: 'Chemistry',          cat: 'sec',    rating: 4.7, courses: 2, students: 640, years: 7,  bioAr: 'دكتوراه كيمياء عضوية، بتركز على الشرح بالرسم والتجارب.', bioEn: 'Organic chemistry PhD, visual and lab-first teaching.' },
  t4: { id: 't4', ar: 'م. طارق فهمي',      en: 'Eng. Tarek Fahmy',    roleAr: 'مدرس المساحة والخرائط', roleEn: 'Surveying & maps',   cat: 'maps',   rating: 4.6, courses: 1, students: 210, years: 6,  bioAr: 'مهندس مساحة، خبرة ميدانية ٦ سنين مع هيئة المساحة.', bioEn: 'Surveying engineer, 6 years field experience.' },
  t5: { id: 't5', ar: 'أ. هبة كامل',       en: 'A. Heba Kamel',       roleAr: 'مدرس الضيافة الجوية',   roleEn: 'Air hospitality',    cat: 'biz',    rating: 4.8, courses: 1, students: 305, years: 8,  bioAr: 'مضيفة جوية سابقة، مدربة معتمدة من IATA.', bioEn: 'Former cabin crew, IATA certified trainer.' },
  t6: { id: 't6', ar: 'د. عمرو حسن',       en: 'Dr. Amr Hassan',      roleAr: 'مدرس إدارة ونظم معلومات', roleEn: 'Business & IS',      cat: 'biz',    rating: 4.5, courses: 2, students: 470, years: 10, bioAr: 'دكتور إدارة أعمال، بيشرح بالأمثلة من السوق المصري.', bioEn: 'Business PhD, teaches with Egyptian market cases.' },
  t7: { id: 't7', ar: 'م. يوسف عادل',      en: 'Eng. Youssef Adel',   roleAr: 'مدرس البرمجة',         roleEn: 'Programming',        cat: 'code',   rating: 4.7, courses: 2, students: 690, years: 5,  bioAr: 'مهندس سوفتوير، بيشتغل على منتجات حقيقية وبيشرح من الصفر.', bioEn: 'Software engineer teaching from zero.' },
  t8: { id: 't8', ar: 'أ. نهى سمير',       en: 'A. Noha Samir',       roleAr: 'مدرس اللغة الإنجليزية', roleEn: 'English',           cat: 'lang',   rating: 4.4, courses: 1, students: 1120, years: 11, bioAr: 'مدرسة إنجليزي لمدارس اللغات، متخصصة في التأسيس.', bioEn: 'English teacher specialising in foundations.' }
};

/* شابترات جاهزة */
const CH = {
  c1: [
    { ar: 'مقدمة في التشريح', en: 'Intro to anatomy', n: 5 },
    { ar: 'الجهاز العضلي', en: 'Muscular system', n: 6 },
    { ar: 'الجهاز الدوري', en: 'Circulatory system', n: 7 },
    { ar: 'التطبيقات الإكلينيكية', en: 'Clinical practice', n: 6 }
  ],
  c2: [
    { ar: 'الحركة في خط مستقيم', en: 'Motion in a straight line', n: 6 },
    { ar: 'قوانين نيوتن', en: 'Newton\u2019s laws', n: 8 },
    { ar: 'الشغل والطاقة', en: 'Work and energy', n: 9 },
    { ar: 'المراجعة النهائية', en: 'Final revision', n: 9 }
  ],
  c3: [
    { ar: 'الهيدروكربونات', en: 'Hydrocarbons', n: 6 },
    { ar: 'الكحولات والإيثرات', en: 'Alcohols & ethers', n: 7 },
    { ar: 'مراجعة الباب', en: 'Chapter review', n: 7 }
  ],
  c7: [
    { ar: 'أساسيات الويب', en: 'Web basics', n: 5 },
    { ar: 'JavaScript من الصفر', en: 'JavaScript from zero', n: 5 },
    { ar: 'مشروع صغير', en: 'Mini project', n: 5 }
  ]
};

const COURSES = [
  { id: 'c1', cat: 'health', t: 't1', price: 260, lessons: 24, hours: 13, rating: 4.8, votes: 214,
    ar: 'أساسيات التمريض — التشريح والفسيولوجيا', en: 'Nursing Foundations — Anatomy & Physiology',
    descAr: 'الكورس بيغطي التشريح والفسيولوجيا من الصفر بشكل عملي، مع تطبيقات إكلينيكية وأسئلة على كل باب. مناسب لأولى وثانية تمريض.',
    descEn: 'Anatomy and physiology from zero with clinical practice and a quiz per chapter.',
    level: 'beginner', chapters: 'c1', quiz: 'q2',
    atts: [{ ar: 'ملزمة التشريح — الفصل ١.pdf', en: 'Anatomy handout 1.pdf', s: '2.4 ميجا' }, { ar: 'خريطة الجهاز الدوري.png', en: 'Circulatory map.png', s: '860 كيلو' }] },
  { id: 'c2', cat: 'sec', t: 't2', price: 320, lessons: 32, hours: 18, rating: 4.9, votes: 486,
    ar: 'الفيزياء للثالث الثانوي — منهج كامل', en: 'Physics — Grade 12 full curriculum',
    descAr: 'شرح كامل لمنهج الفيزياء للثالث الثانوي، باب باب، مع حل مسائل امتحانات السنوات السابقة ومراجعة نهائية.',
    descEn: 'Full Grade 12 physics curriculum with past-paper practice and final revision.',
    level: 'advanced', chapters: 'c2', quiz: 'q1',
    atts: [{ ar: 'قوانين الفيزياء — ورقة واحدة.pdf', en: 'Physics formula sheet.pdf', s: '1.1 ميجا' }, { ar: 'امتحانات ٢٠٢٥.pdf', en: 'Exams 2025.pdf', s: '3.8 ميجا' }] },
  { id: 'c3', cat: 'sec', t: 't3', price: 280, lessons: 20, hours: 11, rating: 4.7, votes: 168,
    ar: 'الكيمياء العضوية — الثالث الثانوي', en: 'Organic Chemistry — Grade 12',
    descAr: 'الكيمياء العضوية بالرسم والتفاعلات خطوة بخطوة، مع تجارب مصورة ومراجعة على كل باب.',
    descEn: 'Organic chemistry step by step with illustrated reactions.',
    level: 'advanced', chapters: 'c3',
    atts: [{ ar: 'تفاعلات الكيمياء العضوية.pdf', en: 'Organic reactions.pdf', s: '1.7 ميجا' }] },
  { id: 'c4', cat: 'maps', t: 't4', price: 240, lessons: 18, hours: 9, rating: 4.6, votes: 92,
    ar: 'المساحة والخرائط — تدريب عملي', en: 'Surveying & Maps — Practical training',
    descAr: 'أساسيات المساحة، أجهزة القياس، وقراءة الخرائط، بأمثلة من شغل ميداني حقيقي.',
    descEn: 'Surveying basics, instruments and map reading with field examples.',
    level: 'beginner', chapters: 'c4' },
  { id: 'c5', cat: 'biz', t: 't5', price: 300, lessons: 16, hours: 8, rating: 4.8, votes: 134,
    ar: 'الضيافة الجوية — من التقديم للقبول', en: 'Air Hospitality — From application to offer',
    descAr: 'كل حاجة عن شغل الضيافة الجوية: الشكل، المقابلة، الإنجليزي، والتدريب على الخدمة.',
    descEn: 'Everything about cabin crew: appearance, interview, English and service training.',
    level: 'beginner', chapters: 'c5' },
  { id: 'c6', cat: 'biz', t: 't6', price: 220, lessons: 22, hours: 12, rating: 4.5, votes: 77,
    ar: 'إدارة الأعمال ونظم المعلومات', en: 'Business Administration & IS',
    descAr: 'مبادئ الإدارة، المحاسبة، ونظم المعلومات، بأمثلة من شركات مصرية.',
    descEn: 'Management, accounting and information systems with local case studies.',
    level: 'intermediate', chapters: 'c6' },
  { id: 'c7', cat: 'code', t: 't7', price: 180, lessons: 15, hours: 7, rating: 4.7, votes: 203,
    ar: 'البرمجة من الصفر — ويب', en: 'Programming from zero — Web',
    descAr: 'HTML وCSS وJavaScript من أول سطر كود، وتنتهي بمشروع صغير على النت.',
    descEn: 'HTML, CSS and JavaScript from the first line to a deployed mini project.',
    level: 'beginner', chapters: 'c7',
    atts: [{ ar: 'ملفات المشروع.zip', en: 'Project files.zip', s: '4.2 ميجا' }] },
  { id: 'c8', cat: 'lang', t: 't8', price: 0, lessons: 12, hours: 5, rating: 4.4, votes: 58,
    ar: 'تأسيس الإنجليزي — مجاني', en: 'English foundations — Free',
    descAr: 'كورس مجاني للتأسيس: القواعد الأساسية، النطق، وأهم ٥٠٠ كلمة.',
    descEn: 'Free foundations: core grammar, pronunciation and 500 words.',
    level: 'beginner', chapters: 'c8' }
];

/* دروس الكورس بتتولد من الشابترات */
function buildLessons(course) {
  const chs = CH[course.chapters] || [{ ar: 'محتوى الكورس', en: 'Course content', n: course.lessons }];
  const out = [];
  let i = 0;
  chs.forEach((ch, ci) => {
    for (let k = 0; k < ch.n; k++) {
      i++;
      out.push({
        id: course.id + '-l' + i,
        n: i,
        ch: ci,
        ar: (k === 0 ? ch.ar : ch.ar + ' — جزء ' + k),
        en: (k === 0 ? ch.en : ch.en + ' — part ' + k),
        dur: 6 + ((i * 7) % 26)
      });
    }
  });
  return out;
}
COURSES.forEach(c => { c.list = buildLessons(c); });

const QUIZZES = {
  q1: { id: 'q1', course: 'c2', ar: 'كويز قوانين نيوتن', en: 'Newton\u2019s laws quiz', pass: 60, qs: [
    { ar: 'الجسم الساكن يفضل ساكن طالما محصلش عليه قوة خارجية. ده قانون…', en: 'A body at rest stays at rest unless acted on. That is…',
      o: [['نيوتن الأول', 'Newton\u2019s first'], ['نيوتن التاني', 'Newton\u2019s second'], ['نيوتن التالت', 'Newton\u2019s third'], ['الجذب العام', 'Universal gravitation']], a: 0 },
    { ar: 'وحدة قياس القوة في النظام الدولي هي…', en: 'The SI unit of force is…',
      o: [['الجول', 'Joule'], ['النيوتن', 'Newton'], ['الواط', 'Watt'], ['الباسكال', 'Pascal']], a: 1 },
    { ar: 'لو زودت الكتلة والثابت هو نفسه، العجلة…', en: 'If mass doubles with the same force, acceleration…',
      o: [['بتزيد للضعف', 'doubles'], ['بتقل للنص', 'halves'], ['مبتتغيرش', 'stays the same'], ['بتقرب من الصفر بس', 'approaches zero only']], a: 1 },
    { ar: 'قانون الفعل ورد الفعل بيقول إن القوتين…', en: 'Action and reaction forces are…',
      o: [['متساويتين وفي نفس الاتجاه', 'equal, same direction'], ['متساويتين ومتعاكستين', 'equal and opposite'], ['مختلفتين في المقدار', 'different in magnitude'], ['بتشتغلوا على نفس الجسم', 'on the same body']], a: 1 },
    { ar: 'الشغل = القوة × المسافة ×…', en: 'Work = force × distance × …',
      o: [['الزمن', 'time'], ['جيب تمام الزاوية', 'cos of the angle'], ['الكتلة', 'mass'], ['السرعة', 'speed']], a: 1 }
  ]},
  q2: { id: 'q2', course: 'c1', ar: 'كويز الجهاز الدوري', en: 'Circulatory system quiz', pass: 60, qs: [
    { ar: 'عدد حجرات القلب البشري…', en: 'Chambers in the human heart:',
      o: [['٢', '2'], ['٣', '3'], ['٤', '4'], ['٥', '5']], a: 2 },
    { ar: 'الشريان اللي بيوصل الدم للرئتين اسمه…', en: 'The artery carrying blood to the lungs is…',
      o: [['الأورطي', 'aorta'], ['الرئوي', 'pulmonary'], ['السُباتي', 'carotid'], ['الكبدي', 'hepatic']], a: 1 },
    { ar: 'الدم المؤكسج لونه…', en: 'Oxygenated blood is…',
      o: [['غامق', 'dark'], ['فاتح', 'bright'], ['بلا لون', 'colourless'], ['بيختلف حسب العمر', 'age dependent']], a: 1 },
    { ar: 'أقل ضغط دم طبيعي للبالغ…', en: 'Typical adult systolic pressure:',
      o: [['٨٠', '80'], ['١٢٠', '120'], ['١٦٠', '160'], ['١٩٠', '190']], a: 1 },
    { ar: 'الصمام بين الأذين الأيسر والبطين الأيسر…', en: 'Valve between left atrium and ventricle:',
      o: [['ثلاثي الشرفات', 'tricuspid'], ['مترالي', 'mitral'], ['الرئوي', 'pulmonary'], ['الأورطي', 'aortic']], a: 1 }
  ]}
};

const PACKAGES = [
  { id: 'p1', ar: 'باقة الثانوي الكاملة', en: 'Full secondary bundle', price: 950, old: 1400, n: 3, tagAr: 'باقة', tagEn: 'Bundle',
    featsAr: ['فيزياء + كيمياء + رياضيات', 'مراجعات نهائية مباشرة', 'بنك أسئلة لكل باب', 'شهادة إتمام'],
    featsEn: ['Physics + chemistry + maths', 'Live final revisions', 'Question bank per chapter', 'Certificate'] },
  { id: 'p2', ar: 'باقة التمريض', en: 'Nursing bundle', price: 690, old: 980, n: 3, tagAr: 'باقة', tagEn: 'Bundle',
    featsAr: ['تشريح + فسيولوجيا + إكلينيكي', 'مذكرات PDF', 'تدريب على الحالات', 'دعم مباشر من د. منى'],
    featsEn: ['Anatomy + physiology + clinical', 'PDF handouts', 'Case training', 'Direct support'] },
  { id: 'p3', ar: 'باقة المهارات', en: 'Skills bundle', price: 480, old: 640, n: 2, tagAr: 'باقة', tagEn: 'Bundle',
    featsAr: ['برمجة + إنجليزي', 'مشروع تطبيقي', 'مقابلات عمل', 'شهادة إتمام'],
    featsEn: ['Programming + English', 'Applied project', 'Job interviews', 'Certificate'] }
];

const PRODUCTS = [
  { id: 's1', ar: 'تيشيرت الخطوة', en: 'Khatwa tee', price: 350, catAr: 'ملابس', catEn: 'Apparel', icon: 'shirt' },
  { id: 's2', ar: 'هودي الأكاديمية', en: 'Academy hoodie', price: 550, catAr: 'ملابس', catEn: 'Apparel', icon: 'shirt' },
  { id: 's3', ar: 'مذكرة التمريض — مطبوعة', en: 'Nursing handout — print', price: 120, catAr: 'مذكرات', catEn: 'Handouts', icon: 'book' },
  { id: 's4', ar: 'ميدالية التفوق', en: 'Honours medal', price: 200, catAr: 'هدايا', catEn: 'Gifts', icon: 'medal' },
  { id: 's5', ar: 'شنطة اللابتوب', en: 'Laptop bag', price: 480, catAr: 'ملابس', catEn: 'Apparel', icon: 'bag' },
  { id: 's6', ar: 'دفتر ملاحظات الخطوة', en: 'Khatwa notebook', price: 90, catAr: 'مذكرات', catEn: 'Handouts', icon: 'book' }
];

const NOTIFS = [
  { id: 'n1', ar: 'الدرس الجديد في الفيزياء نزل: الشغل والطاقة — جزء ٣', en: 'New physics lesson: Work & energy — part 3', at: 'من ساعتين', atEn: '2h ago', unread: true },
  { id: 'n2', ar: 'فاتورة اشتراك باقة التمريض اتجدّدت — ٦٩٠ ج.م', en: 'Nursing bundle renewed — EGP 690', at: 'امبارح', atEn: 'Yesterday', unread: true },
  { id: 'n3', ar: 'د. منى السيد ردت على سؤالك في الدرس ٨', en: 'Dr. Mona replied to your question in lesson 8', at: 'امبارح', atEn: 'Yesterday', unread: true },
  { id: 'n4', ar: 'خصم ٢٠٪ على باقة الثانوي لحد آخر الشهر', en: '20% off the secondary bundle until month end', at: 'قبل ٣ أيام', atEn: '3d ago', unread: false },
  { id: 'n5', ar: 'اتقفل الكويز بتاعك: ٤ من ٥ — نتيجة ممتازة', en: 'Quiz submitted: 4 of 5 — nice work', at: 'قبل ٥ أيام', atEn: '5d ago', unread: false }
];

const TXS = [
  { id: 'x1', ar: 'شحن المحفظة', en: 'Wallet top-up', v: 500, at: '٢٤ ديسمبر', atEn: 'Dec 24', dir: 'in' },
  { id: 'x2', ar: 'اشتراك: الفيزياء للثالث الثانوي', en: 'Subscription: Physics G12', v: -320, at: '٢١ ديسمبر', atEn: 'Dec 21', dir: 'out' },
  { id: 'x3', ar: 'شراء: مذكرة التمريض', en: 'Purchase: nursing handout', v: -120, at: '١٨ ديسمبر', atEn: 'Dec 18', dir: 'out' },
  { id: 'x4', ar: 'مكافأة إتمام ٧ أيام', en: '7-day streak reward', v: 50, at: '١٥ ديسمبر', atEn: 'Dec 15', dir: 'in' },
  { id: 'x5', ar: 'اشتراك: إدارة الأعمال', en: 'Subscription: Business & IS', v: -220, at: '١٠ ديسمبر', atEn: 'Dec 10', dir: 'out' }
];

const ADMIN = {
  stats: { students: 1284, subs: 312, revenue: 48600, courses: 12 },
  chart: [42, 58, 37, 71, 64, 88, 53],
  rows: [
    { ar: 'زياد الشيع', en: 'Ziad Elshiekh', course: 'الفيزياء — الثالث الثانوي', courseEn: 'Physics G12', price: 320, at: '٧:١٢ ص', atEn: '07:12', st: 'paid' },
    { ar: 'مريم عبد الرحمن', en: 'Mariam Abdelrahman', course: 'أساسيات التمريض', courseEn: 'Nursing foundations', price: 260, at: '٦:٤٠ ص', atEn: '06:40', st: 'paid' },
    { ar: 'حسن محمود', en: 'Hassan Mahmoud', course: 'باقة الثانوي الكاملة', courseEn: 'Secondary bundle', price: 950, at: 'أمس', atEn: 'Yesterday', st: 'paid' },
    { ar: 'نور خالد', en: 'Nour Khaled', course: 'الكيمياء العضوية', courseEn: 'Organic chemistry', price: 280, at: 'أمس', atEn: 'Yesterday', st: 'pending' },
    { ar: 'أدهم سامي', en: 'Adham Samy', course: 'البرمجة من الصفر', courseEn: 'Programming from zero', price: 180, at: 'أمس', atEn: 'Yesterday', st: 'paid' },
    { ar: 'سلمى فؤاد', en: 'Salma Fouad', course: 'الضيافة الجوية', courseEn: 'Air hospitality', price: 300, at: 'قبل يومين', atEn: '2d ago', st: 'refund' }
  ]
};

const STAGES = [
  { id: 'g1', ar: 'أولى ثانوي', en: 'Grade 10' },
  { id: 'g2', ar: 'تانية ثانوي', en: 'Grade 11' },
  { id: 'g3', ar: 'تالتة ثانوي', en: 'Grade 12' },
  { id: 'uni', ar: 'جامعة / معهد', en: 'University' }
];
