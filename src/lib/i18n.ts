export type Locale = "ar" | "en";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export function normalizeLocale(value: string | null | undefined): Locale {
  return value === "en" ? "en" : "ar";
}

export function localeDir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export type Dict = Record<string, string>;

const ar: Dict = {
  "brand.sub": "متجر الكورسات",
  "common.free": "مجاني",
  "common.priceEgp": "{price} ج.م",
  "common.flexible": "مرن",

  // Navbar
  "nav.home": "الرئيسية",
  "nav.courses": "الكورسات",
  "nav.tracks": "المسارات",
  "nav.myCourses": "كورساتي ({n})",
  "nav.searchPlaceholder": "ابحث عن كورس أو تقنية",
  "nav.searchAria": "البحث في الكورسات",
  "nav.download": "تحميل المنصة",
  "nav.signOut": "تسجيل الخروج",
  "nav.account": "حسابي",
  "nav.login": "دخول",
  "nav.signup": "حساب جديد",
  "nav.menu": "القائمة",
  "theme.toLight": "الوضع الفاتح",
  "theme.toDark": "الوضع الداكن",
  "theme.ariaLight": "التبديل إلى الوضع الفاتح",
  "theme.ariaDark": "التبديل إلى الوضع الداكن",
  "locale.switchToEn": "English",
  "locale.switchToAr": "العربية",
  "locale.aria": "تغيير اللغة",

  // Auth errors
  "auth.errInvalidCredential": "البريد الإلكتروني أو كلمة المرور غير صحيحة",
  "auth.errWrongPassword": "كلمة المرور غير صحيحة",
  "auth.errInvalidEmail": "صيغة البريد الإلكتروني غير صالحة",
  "auth.errUserDisabled": "تم تعطيل هذا الحساب، يرجى التواصل مع الدعم",
  "auth.errEmailInUse": "هذا البريد الإلكتروني مسجل بالفعل",
  "auth.errWeakPassword": "كلمة المرور ضعيفة جداً (يجب أن تكون 6 أحرف على الأقل)",
  "auth.errTooManyRequests": "تم إجراء محاولات كثيرة، يرجى المحاولة لاحقاً",
  "auth.errNetwork": "تحقق من اتصالك بالإنترنت وحاول مرة أخرى",
  "auth.errGeneric": "حدث خطأ أثناء العملية، حاول مرة أخرى",

  // Favorites
  "fav.loginRequired": "الرجاء تسجيل الدخول أولاً لإضافة الكورس للمفضلة",
  "fav.removed": "تمت إزالة الكورس من المفضلة",
  "fav.added": "تمت إضافة الكورس إلى المفضلة",
  "fav.error": "حدث خطأ أثناء تحديث المفضلة",

  // Compare
  "compare.add": "أضف للمقارنة",
  "compare.remove": "إزالة من المقارنة",
  "compare.added": "تمت الإضافة للمقارنة",
  "compare.removedMsg": "تمت الإزالة من المقارنة",
  "compare.max": "الحد الأقصى 3 كورسات للمقارنة",
  "compare.bar": "{n} للمقارنة",
  "compare.go": "قارن الآن",
  "compare.clear": "مسح الكل",
  "compare.kicker": "قارن بذكاء",
  "compare.title": "مقارنة الكورسات",
  "compare.subtitle": "اختار من 2 لـ 3 كورسات وشوف الفروق بينهم في جدول واحد.",
  "compare.emptyTitle": "لسه مفيش كورسات للمقارنة.",
  "compare.emptyHint": "روح للكورسات واضغط أيقونة المقارنة على كورسين أو تلاتة.",
  "compare.browse": "تصفّح الكورسات",
  "compare.needTwo": "اختار كورسين على الأقل للمقارنة.",
  "compare.row.price": "السعر",
  "compare.row.lessons": "عدد الدروس",
  "compare.row.duration": "المدة",
  "compare.row.views": "المشاهدات",
  "compare.row.description": "الوصف",
  "compare.viewCourse": "تفاصيل الكورس",

  // Footer
  "footer.about":
    "استعراض الكورسات والمسارات التعليمية. الاشتراك ومشاهدة الدروس متاحان من خلال تطبيق Codex Academy بنفس الحساب.",
  "footer.nav": "تنقّل",
  "footer.home": "الرئيسية",
  "footer.courses": "الكورسات",
  "footer.tracks": "المسارات",
  "footer.myCourses": "كورساتي",
  "footer.contact": "تواصل معنا",
  "footer.app": "التطبيق",
  "footer.appDesc": "حمّل التطبيق للاشتراك ومشاهدة الدروس في أي وقت.",
  "footer.download": "تحميل المنصة",
  "footer.rights": "© {year} Codex Academy — جميع الحقوق محفوظة.",
  "footer.made": "صُنع بعناية لمتعلّمي البرمجة العرب.",

  // Back to top
  "backToTop": "الرجوع إلى الأعلى",

  // Home
  "home.badge": "منصة تعليمية للبرمجة والتصميم",
  "home.titleLine1": "تعلّم البرمجة بمحتوى",
  "home.titleAccent": "عربي عملي",
  "home.subtitle":
    "تصفّح الكورسات والمسارات، واشترك من التطبيق. التفاصيل والأسعار وعدد الدروس هنا، والمشاهدة بنفس حساب تطبيق Codex Academy.",
  "home.searchAria": "البحث عن كورس",
  "home.searchPlaceholder": "اسم الكورس أو التقنية",
  "home.search": "بحث",
  "home.browseAll": "تصفّح كل الكورسات",
  "home.stat.courses": "كورس تدريبي",
  "home.stat.tracks": "مسار تعليمي",
  "home.stat.lessons": "درس عملي",
  "home.stat.views": "مشاهدة",
  "home.trendingKicker": "الأكثر رواجاً",
  "home.trendingTitle": "الأكثر مشاهدة",
  "home.exploreKicker": "استكشف",
  "home.coursesTitle": "الكورسات",
  "home.viewAll": "عرض الكل",
  "home.noCourses": "لا توجد كورسات متاحة حالياً.",
  "home.tracksKicker": "تعلّم متسلسل",
  "home.tracksTitle": "المسارات",
  "home.allTracks": "كل المسارات",
  "home.faqKicker": "أسئلة متكرّرة",
  "home.faqTitle": "الأسئلة الشائعة",

  "faq.q1": "إزاي أشترك في كورس؟",
  "faq.a1":
    "الاشتراك والدفع والمشاهدة كلها من تطبيق Codex Academy على جوجل بلاي، والموقع هنا لعرض تفاصيل الكورسات والمناهج والأسعار.",
  "faq.q2": "هل الدروس بتتفرّج عليها من الموقع؟",
  "faq.a2":
    "المشاهدة من داخل التطبيق بنفس حسابك. الموقع مخصص للاستعراض ومعرفة تفاصيل الكورس وحالة اشتراكك.",
  "faq.q3": "إيه اللي بيظهر في حسابي على الموقع؟",
  "faq.a3":
    "بتشوف الكورسات المشترك بها، ورصيد المحفظة، والنقاط، وكمان الكورسات اللي ضفتها للمفضلة.",
  "faq.q4": "هل فيه كورسات أو مسارات مجانية؟",
  "faq.a4":
    "أيوه، بعض الكورسات والمسارات بتظهر كـ «مجاني» وتقدر تلاقيها بسهولة في قائمة الكورسات.",
  "faq.q5": "نفس الحساب بين الموقع والتطبيق؟",
  "faq.a5":
    "أيوه، بتسجّل الدخول بنفس البريد الإلكتروني والكلمة السر، فحالة اشتراكك بتتزامن بين الموقع والتطبيق.",

  // Courses catalog
  "catalog.kicker": "المكتبة التعليمية",
  "catalog.loading": "جاري تحميل الكورسات...",
  "catalog.title": "الكورسات",
  "catalog.favoritesTitle": "المفضلة",
  "catalog.count": "{n} كورس متاح",
  "catalog.favorites": "المفضلة",
  "catalog.searchPlaceholder": "ابحث باسم الكورس أو التقنية",
  "catalog.searchAria": "البحث في الكورسات",
  "catalog.clearSearch": "مسح البحث",
  "catalog.filter.all": "الكل",
  "catalog.filter.free": "مجاني",
  "catalog.filter.paid": "مدفوع",
  "catalog.sortAria": "ترتيب الكورسات",
  "catalog.sort.default": "الافتراضي",
  "catalog.sort.views": "الأكثر مشاهدة",
  "catalog.sort.priceAsc": "الأقل سعراً",
  "catalog.sort.priceDesc": "الأعلى سعراً",
  "catalog.sort.name": "أبجدياً",
  "catalog.history": "آخر عمليات البحث",
  "catalog.clearHistory": "مسح السجل",
  "catalog.emptyFav": "لا توجد كورسات في المفضلة",
  "catalog.emptySearch": "لا توجد نتائج مطابقة",
  "catalog.emptyHint": "جرّب كلمة أخرى، أو غيّر الفلتر، أو اعرض كل الكورسات.",
  "catalog.loginToFav": "الرجاء تسجيل الدخول أولاً لعرض المفضلة",

  // Course card
  "card.noImage": "لا توجد صورة",
  "card.subscribed": "مشترك",
  "card.addFav": "إضافة للمفضلة",
  "card.lessons": "{n} درس",

  // Course detail
  "detail.courses": "الكورسات",
  "detail.share": "مشاركة الكورس",
  "detail.addFav": "إضافة للمفضلة",
  "detail.readMore": "اقرأ المزيد",
  "detail.showLess": "عرض أقل",
  "detail.duration": "المدة",
  "detail.lessons": "الدروس",
  "detail.views": "المشاهدات",
  "detail.content": "المحتوى",
  "detail.previewOnly": "عرض المنهج فقط",
  "detail.noLessons": "قائمة الدروس هتتضاف قريباً.",
  "detail.copied": "تم نسخ رابط الكورس",

  // Tracks
  "tracks.kicker": "تعلّم متسلسل",
  "tracks.title": "المسارات",
  "tracks.count": "{n} مسار متاح",
  "tracks.empty": "لا توجد مسارات متاحة حالياً.",

  // Login
  "login.title": "تسجيل الدخول",
  "login.sub": "نفس حساب تطبيق Codex Academy.",
  "login.needEmail": "الرجاء إدخال البريد الإلكتروني وكلمة المرور",
  "login.email": "البريد الإلكتروني",
  "login.password": "كلمة المرور",
  "login.forgot": "نسيت كلمة المرور؟",
  "login.showPassword": "إظهار كلمة المرور",
  "login.loading": "جاري تسجيل الدخول...",
  "login.submit": "دخول",
  "login.noAccount": "ليس لديك حساب؟",
  "login.createAccount": "إنشاء حساب",
  "login.resetTitle": "إعادة تعيين كلمة المرور",
  "login.resetDesc": "أدخل بريدك وسنرسل رابط إعادة التعيين.",
  "login.cancel": "إلغاء",
  "login.sending": "جاري الإرسال...",
  "login.send": "إرسال",
  "login.resetSent":
    "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني بنجاح",
  "login.close": "إغلاق",

  // Signup
  "signup.titleForm": "إنشاء حساب",
  "signup.titleOtp": "تأكيد البريد",
  "signup.subForm": "حساب واحد للمتجر والتطبيق.",
  "signup.subOtp": "أدخل الكود المرسل إلى {email}",
  "signup.nameLabel": "الاسم الكامل (بحد أقصى 12 حرفاً)",
  "signup.namePlaceholder": "أدخل اسمك",
  "signup.email": "البريد الإلكتروني",
  "signup.password": "كلمة المرور",
  "signup.showPassword": "إظهار كلمة المرور",
  "signup.strength": "قوة كلمة المرور: {label}",
  "signup.strengthWeak": "ضعيفة",
  "signup.strengthMedium": "متوسطة",
  "signup.strengthGood": "جيدة",
  "signup.strengthStrong": "قوية",
  "signup.terms": "أوافق على شروط الاستخدام وسياسة الخصوصية",
  "signup.sendingCode": "جاري إرسال الكود...",
  "signup.continue": "متابعة",
  "signup.creating": "جاري إنشاء الحساب...",
  "signup.verifyCreate": "تأكيد وإنشاء الحساب",
  "signup.editData": "تعديل البيانات",
  "signup.resendIn": "إعادة الإرسال ({n}ث)",
  "signup.resend": "إعادة إرسال الكود",
  "signup.otpAria": "كود التأكيد",
  "signup.haveAccount": "لديك حساب؟",
  "signup.login": "تسجيل الدخول",
  "signup.errName": "الاسم الكامل مطلوب وبحد أقصى 12 حرفاً",
  "signup.errEmailPass": "أدخل بريداً صالحاً وكلمة مرور من 6 أحرف على الأقل",
  "signup.errTerms": "يجب الموافقة على شروط الاستخدام للمتابعة",
  "signup.errSendOtp": "فشل إرسال كود التأكيد، حاول مرة أخرى",
  "signup.errSendFailed": "تعذر إرسال كود التأكيد",
  "signup.otpSent": "تم إرسال كود التأكيد إلى {email}",
  "signup.otpExpired": "كود التأكيد منتهي الصلاحية، أعد الإرسال",
  "signup.otpWrong": "كود التأكيد غير صحيح",

  // My courses
  "my.loading": "جاري تحميل الحساب...",
  "my.signInTitle": "سجّل الدخول لعرض اشتراكاتك",
  "my.signInDesc":
    "نفس حساب التطبيق. من هنا تشوف الكورسات المشترك بها والرصيد والنقاط.",
  "my.login": "تسجيل الدخول",
  "my.createAccount": "إنشاء حساب",
  "my.subscribed": "مشترك بها",
  "my.wallet": "المحفظة",
  "my.points": "النقاط",
  "my.kicker": "حسابي",
  "my.subscriptions": "الاشتراكات",
  "my.watchInApp": "المشاهدة في التطبيق",
  "my.emptyTitle": "لسه مشتركتش في كورس.",
  "my.emptyDesc": "تصفّح الكورسات هنا، والاشتراك من التطبيق.",
  "my.browse": "تصفّح الكورسات",
  "my.favorites": "المفضلة",

  // Contact
  "contact.kicker": "الدعم",
  "contact.title": "تواصل معنا",
  "contact.desc":
    "عندك سؤال أو محتاج مساعدة في الاشتراك أو تشغيل الدروس؟ تقدر تتواصل معانا بالطرق دي.",
  "contact.supportTech": "الدعم الفني",
  "contact.supportTechDesc":
    "أسرع طريقة للمساعدة هي من داخل تطبيق Codex Academy بنفس حسابك، من قسم الدعم/الإعدادات.",
  "contact.contactSupport": "تواصل مع الدعم",
  "contact.beforeAsk": "قبل ما تسأل",
  "contact.beforeAskDesc":
    "معظم الأسئلة الشائعة عن الاشتراك والمشاهدة موجودة في الصفحة الرئيسية.",
  "contact.faq": "الأسئلة الشائعة",
  "contact.emailTitle": "البريد الإلكتروني",
  "contact.emailDesc": "للاستفسارات العامة والشراكات.",
  "contact.downloadTitle": "حمّل التطبيق",
  "contact.downloadDesc": "الاشتراك ومشاهدة الدروس كلها من تطبيق Codex Academy.",
  "contact.downloadBtn": "تحميل من Google Play",

  // Error
  "error.title": "حصلت مشكلة غير متوقعة",
  "error.desc":
    "جرّب تحديث الصفحة تاني. لو المشكلة لسه موجودة، ارجع للرئيسية وكمل من هناك.",
  "error.retry": "إعادة المحاولة",
  "error.home": "الرئيسية",

  // Not found
  "nf.title": "الصفحة غير موجودة",
  "nf.desc":
    "الرابط اللي فتحته مش متاح أو اتغيّر. ترجع للرئيسية أو تتصفّح الكورسات والمسارات.",
  "nf.home": "الرئيسية",
  "nf.browse": "تصفّح الكورسات",
};

const en: Dict = {
  "brand.sub": "Course Store",
  "common.free": "Free",
  "common.priceEgp": "EGP {price}",
  "common.flexible": "Flexible",

  // Navbar
  "nav.home": "Home",
  "nav.courses": "Courses",
  "nav.tracks": "Tracks",
  "nav.myCourses": "My Courses ({n})",
  "nav.searchPlaceholder": "Search for a course or technology",
  "nav.searchAria": "Search courses",
  "nav.download": "Get the Platform",
  "nav.signOut": "Sign out",
  "nav.account": "My Account",
  "nav.login": "Log in",
  "nav.signup": "Sign up",
  "nav.menu": "Menu",
  "theme.toLight": "Light mode",
  "theme.toDark": "Dark mode",
  "theme.ariaLight": "Switch to light mode",
  "theme.ariaDark": "Switch to dark mode",
  "locale.switchToEn": "English",
  "locale.switchToAr": "العربية",
  "locale.aria": "Change language",

  // Auth errors
  "auth.errInvalidCredential": "Incorrect email or password",
  "auth.errWrongPassword": "Incorrect password",
  "auth.errInvalidEmail": "Invalid email format",
  "auth.errUserDisabled": "This account is disabled, please contact support",
  "auth.errEmailInUse": "This email is already registered",
  "auth.errWeakPassword": "Password is too weak (at least 6 characters)",
  "auth.errTooManyRequests": "Too many attempts, please try again later",
  "auth.errNetwork": "Check your internet connection and try again",
  "auth.errGeneric": "Something went wrong, please try again",

  // Favorites
  "fav.loginRequired": "Please log in first to add the course to favorites",
  "fav.removed": "Course removed from favorites",
  "fav.added": "Course added to favorites",
  "fav.error": "An error occurred while updating favorites",

  // Compare
  "compare.add": "Add to compare",
  "compare.remove": "Remove from compare",
  "compare.added": "Added to compare",
  "compare.removedMsg": "Removed from compare",
  "compare.max": "You can compare up to 3 courses",
  "compare.bar": "{n} to compare",
  "compare.go": "Compare now",
  "compare.clear": "Clear all",
  "compare.kicker": "Compare smartly",
  "compare.title": "Compare courses",
  "compare.subtitle": "Pick 2-3 courses and see the differences in one table.",
  "compare.emptyTitle": "No courses to compare yet.",
  "compare.emptyHint": "Go to courses and tap the compare icon on two or three courses.",
  "compare.browse": "Browse courses",
  "compare.needTwo": "Select at least two courses to compare.",
  "compare.row.price": "Price",
  "compare.row.lessons": "Lessons",
  "compare.row.duration": "Duration",
  "compare.row.views": "Views",
  "compare.row.description": "Description",
  "compare.viewCourse": "Course details",

  // Footer
  "footer.about":
    "Browse courses and learning tracks. Subscription and lesson watching are available through the Codex Academy app with the same account.",
  "footer.nav": "Navigation",
  "footer.home": "Home",
  "footer.courses": "Courses",
  "footer.tracks": "Tracks",
  "footer.myCourses": "My Courses",
  "footer.contact": "Contact us",
  "footer.app": "App",
  "footer.appDesc":
    "Download the app to subscribe and watch lessons anytime.",
  "footer.download": "Get the Platform",
  "footer.rights": "© {year} Codex Academy — All rights reserved.",
  "footer.made": "Crafted with care for Arab developers.",

  // Back to top
  "backToTop": "Back to top",

  // Home
  "home.badge": "A learning platform for programming & design",
  "home.titleLine1": "Learn programming with",
  "home.titleAccent": "practical Arabic content",
  "home.subtitle":
    "Browse courses and tracks, and subscribe from the app. Details, prices and lesson counts are here, and watching uses the same Codex Academy app account.",
  "home.searchAria": "Search for a course",
  "home.searchPlaceholder": "Course or technology name",
  "home.search": "Search",
  "home.browseAll": "Browse all courses",
  "home.stat.courses": "Training courses",
  "home.stat.tracks": "Learning tracks",
  "home.stat.lessons": "Practical lessons",
  "home.stat.views": "Views",
  "home.trendingKicker": "Trending",
  "home.trendingTitle": "Most viewed",
  "home.exploreKicker": "Explore",
  "home.coursesTitle": "Courses",
  "home.viewAll": "View all",
  "home.noCourses": "No courses available right now.",
  "home.tracksKicker": "Sequential learning",
  "home.tracksTitle": "Tracks",
  "home.allTracks": "All tracks",
  "home.faqKicker": "FAQ",
  "home.faqTitle": "Frequently asked questions",

  "faq.q1": "How do I subscribe to a course?",
  "faq.a1":
    "Subscription, payment and watching all happen in the Codex Academy app on Google Play. This website is for viewing course details, curricula and prices.",
  "faq.q2": "Can I watch lessons from the website?",
  "faq.a2":
    "Watching happens inside the app with your account. The website is for browsing course details and checking your subscription status.",
  "faq.q3": "What appears in my account on the website?",
  "faq.a3":
    "You can see your subscribed courses, wallet balance, points, and the courses you added to favorites.",
  "faq.q4": "Are there free courses or tracks?",
  "faq.a4":
    "Yes. Some courses and tracks appear as “Free” and you can easily find them in the courses list.",
  "faq.q5": "Is it the same account across the website and app?",
  "faq.a5":
    "Yes. You log in with the same email and password, so your subscription status stays in sync between the website and app.",

  // Courses catalog
  "catalog.kicker": "Learning library",
  "catalog.loading": "Loading courses...",
  "catalog.title": "Courses",
  "catalog.favoritesTitle": "Favorites",
  "catalog.count": "{n} courses available",
  "catalog.favorites": "Favorites",
  "catalog.searchPlaceholder": "Search by course or technology name",
  "catalog.searchAria": "Search courses",
  "catalog.clearSearch": "Clear search",
  "catalog.filter.all": "All",
  "catalog.filter.free": "Free",
  "catalog.filter.paid": "Paid",
  "catalog.sortAria": "Sort courses",
  "catalog.sort.default": "Default",
  "catalog.sort.views": "Most viewed",
  "catalog.sort.priceAsc": "Lowest price",
  "catalog.sort.priceDesc": "Highest price",
  "catalog.sort.name": "Alphabetical",
  "catalog.history": "Recent searches",
  "catalog.clearHistory": "Clear history",
  "catalog.emptyFav": "No courses in favorites",
  "catalog.emptySearch": "No matching results",
  "catalog.emptyHint":
    "Try another keyword, change the filter, or view all courses.",
  "catalog.loginToFav": "Please log in first to view favorites",

  // Course card
  "card.noImage": "No image",
  "card.subscribed": "Subscribed",
  "card.addFav": "Add to favorites",
  "card.lessons": "{n} lessons",

  // Course detail
  "detail.courses": "Courses",
  "detail.share": "Share course",
  "detail.addFav": "Add to favorites",
  "detail.readMore": "Read more",
  "detail.showLess": "Show less",
  "detail.duration": "Duration",
  "detail.lessons": "Lessons",
  "detail.views": "Views",
  "detail.content": "Content",
  "detail.previewOnly": "Curriculum preview only",
  "detail.noLessons": "The lesson list will be added soon.",
  "detail.copied": "Course link copied",

  // Tracks
  "tracks.kicker": "Sequential learning",
  "tracks.title": "Tracks",
  "tracks.count": "{n} tracks available",
  "tracks.empty": "No tracks available right now.",

  // Login
  "login.title": "Log in",
  "login.sub": "Same account as the Codex Academy app.",
  "login.needEmail": "Please enter your email and password",
  "login.email": "Email",
  "login.password": "Password",
  "login.forgot": "Forgot password?",
  "login.showPassword": "Show password",
  "login.loading": "Signing in...",
  "login.submit": "Log in",
  "login.noAccount": "Don't have an account?",
  "login.createAccount": "Create account",
  "login.resetTitle": "Reset password",
  "login.resetDesc": "Enter your email and we'll send a reset link.",
  "login.cancel": "Cancel",
  "login.sending": "Sending...",
  "login.send": "Send",
  "login.resetSent":
    "A password reset link has been sent to your email successfully",
  "login.close": "Close",

  // Signup
  "signup.titleForm": "Create account",
  "signup.titleOtp": "Verify email",
  "signup.subForm": "One account for the store and the app.",
  "signup.subOtp": "Enter the code sent to {email}",
  "signup.nameLabel": "Full name (max 12 characters)",
  "signup.namePlaceholder": "Enter your name",
  "signup.email": "Email",
  "signup.password": "Password",
  "signup.showPassword": "Show password",
  "signup.strength": "Password strength: {label}",
  "signup.strengthWeak": "Weak",
  "signup.strengthMedium": "Medium",
  "signup.strengthGood": "Good",
  "signup.strengthStrong": "Strong",
  "signup.terms": "I agree to the terms of use and privacy policy",
  "signup.sendingCode": "Sending code...",
  "signup.continue": "Continue",
  "signup.creating": "Creating account...",
  "signup.verifyCreate": "Verify & create account",
  "signup.editData": "Edit details",
  "signup.resendIn": "Resend ({n}s)",
  "signup.resend": "Resend code",
  "signup.otpAria": "Verification code",
  "signup.haveAccount": "Already have an account?",
  "signup.login": "Log in",
  "signup.errName": "Full name is required (max 12 characters)",
  "signup.errEmailPass":
    "Enter a valid email and a password of at least 6 characters",
  "signup.errTerms": "You must accept the terms of use to continue",
  "signup.errSendOtp": "Failed to send the verification code, try again",
  "signup.errSendFailed": "Could not send the verification code",
  "signup.otpSent": "A verification code was sent to {email}",
  "signup.otpExpired": "The verification code expired, resend it",
  "signup.otpWrong": "The verification code is incorrect",

  // My courses
  "my.loading": "Loading your account...",
  "my.signInTitle": "Log in to view your subscriptions",
  "my.signInDesc":
    "Same as your app account. Here you can see your subscribed courses, balance and points.",
  "my.login": "Log in",
  "my.createAccount": "Create account",
  "my.subscribed": "Subscribed",
  "my.wallet": "Wallet",
  "my.points": "Points",
  "my.kicker": "My account",
  "my.subscriptions": "Subscriptions",
  "my.watchInApp": "Watch in the app",
  "my.emptyTitle": "You haven't subscribed to a course yet.",
  "my.emptyDesc": "Browse courses here, and subscribe from the app.",
  "my.browse": "Browse courses",
  "my.favorites": "Favorites",

  // Contact
  "contact.kicker": "Support",
  "contact.title": "Contact us",
  "contact.desc":
    "Have a question or need help with subscribing or playing lessons? You can reach us in the following ways.",
  "contact.supportTech": "Technical support",
  "contact.supportTechDesc":
    "The fastest way to get help is inside the Codex Academy app with your account, from the support/settings section.",
  "contact.contactSupport": "Contact support",
  "contact.beforeAsk": "Before you ask",
  "contact.beforeAskDesc":
    "Most common questions about subscribing and watching are answered on the home page.",
  "contact.faq": "Frequently asked questions",
  "contact.emailTitle": "Email",
  "contact.emailDesc": "For general inquiries and partnerships.",
  "contact.downloadTitle": "Download the app",
  "contact.downloadDesc":
    "Subscribing and watching lessons all happen in the Codex Academy app.",
  "contact.downloadBtn": "Download on Google Play",

  // Error
  "error.title": "Something went wrong",
  "error.desc":
    "Try refreshing the page again. If the problem persists, go back home and continue from there.",
  "error.retry": "Try again",
  "error.home": "Home",

  // Not found
  "nf.title": "Page not found",
  "nf.desc":
    "The link you opened is unavailable or has changed. Go back home or browse the courses and tracks.",
  "nf.home": "Home",
  "nf.browse": "Browse courses",
};

export const dictionaries: Record<Locale, Dict> = { ar, en };

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const template = dictionaries[locale][key] ?? dictionaries.ar[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    name in vars ? String(vars[name]) : `{${name}}`
  );
}
