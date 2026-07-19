/* ============ newsify — i18n (English · اردو · العربية) ============ */
import type { Article, CatId, CountryId, Lang, LangId } from './types'
import { CATS, CAT_META, COUNTRIES, para } from './data'

export const I18N_LANGS: Lang[] = [
  { id: 'en', native: 'English', dir: 'ltr' },
  { id: 'ur', native: 'اردو', dir: 'rtl' },
  { id: 'ar', native: 'العربية', dir: 'rtl' },
]

type UIStrings = Record<string, string | string[]>

/* ---------------- UI chrome strings ---------------- */
const UI_TR: Record<LangId, UIStrings> = {
  en: {
    home: 'Home', discover: 'Discover', swipe: 'Swipe', saved: 'Saved', you: 'You',
    searchNews: 'Search news…', breaking: 'BREAKING', region: 'REGION',
    trendingNow: 'TRENDING NOW', liveCoverage: 'LIVE COVERAGE', live: 'LIVE',
    swipeMode: 'Swipe Mode',
    swipePromo: 'Flick through today’s briefs one card at a time. Save what matters, skip the rest.',
    startSwiping: 'Start swiping',
    topStories: 'Top stories', latest: 'Latest', seeAll: 'See all',
    updatedLive: 'Updated live', updatedNow: 'Updated now',
    back: 'Back', share: 'Share', follow: 'Follow', followingSrc: 'Following {s}', readFull: 'Read full article',
    minRead: '{n} min read', minShort: '{n} min', timeAgo: '{t} ago',
    reportedLine: 'Reported {t} ago · {v} views', reading: 'reading',
    whatNext: 'What happens next', related: 'Related stories',
    saveStamp: 'SAVE', skipStamp: 'SKIP',
    caughtUp: 'You’re all caught up', everyBrief: 'You’ve been through every brief.', startOver: 'Start over',
    savedSub: '{n} stories saved to read later', readingList: 'Your reading list lives here',
    noSavedTitle: 'No saved stories yet',
    noSavedSub: 'Tap the bookmark on any story — or swipe right in Swipe Mode — to save it here.',
    nothingHere: 'Nothing here yet', tryAnother: 'Try another country or category.',
    removedSaved: 'Removed from saved', savedLater: 'Saved to read later', liked: 'Liked',
    linkCopied: 'Link copied to clipboard', noAlerts: 'No new alerts', alerts: 'Alerts', listening: 'Listening to article',
    authTitleSave: 'Sign in to save', authTitle: 'Welcome to newsify',
    authSub: 'Create an account or log in to keep your saved stories in sync.',
    signUp: 'Create account', logIn: 'Log in', haveAccount: 'I already have an account',
    needAccount: 'Create a new account', emailLabel: 'Email', passwordLabel: 'Password', nameLabel: 'Name (optional)',
    signOut: 'Log out', signedInAs: 'Signed in as', signInCta: 'Sign in / Sign up',
    errEmailTaken: 'That email is already registered — try logging in.',
    errBadCreds: 'Wrong email or password.', errBadInput: 'Enter a valid email and a password of at least 6 characters.',
    errOffline: 'Could not reach the server. Please try again.',
    readerSince: 'Reader since 2024', statSaved: 'Saved', statLiked: 'Liked', streak: 'Day streak',
    yourName: 'Your name', yourHandle: 'yourhandle',
    yourInterests: 'YOUR INTERESTS', preferences: 'PREFERENCES',
    appearance: 'Appearance', dark: 'Dark', light: 'Light',
    defaultRegion: 'Default region', dailyBrief: 'Daily brief', notifOn: 'Notifications on', notifOff: 'Notifications off',
    appLang: 'App language', newsLang: 'News language', langT: 'Language',
    trendingSearches: 'Trending searches', searchPlaceholder: 'Search world & local news…',
    noResults: 'No results for “{q}”', tryDifferent: 'Try a different keyword.',
    logoSub: 'LIVE · WORLDWIDE', syncing: 'Syncing…', liveFeed: 'Live', demoFeed: 'Demo',
    likeT: 'Like', saveT: 'Save', savedT: 'Saved', shareT: 'Share', notifT: 'Notifications', themeT: 'Toggle theme',
    suggestions: ['AI', 'Climate', 'Markets', 'Cricket', 'Crypto', 'Pakistan'],
  },
  ur: {
    home: 'ہوم', discover: 'دریافت', swipe: 'سوائپ', saved: 'محفوظ', you: 'آپ',
    searchNews: 'خبریں تلاش کریں…', breaking: 'تازہ ترین', region: 'خطہ',
    trendingNow: 'اس وقت مقبول', liveCoverage: 'براہِ راست کوریج', live: 'براہِ راست',
    swipeMode: 'سوائپ موڈ',
    swipePromo: 'آج کی خبریں ایک ایک کارڈ کر کے دیکھیں۔ اہم محفوظ کریں، باقی چھوڑ دیں۔',
    startSwiping: 'سوائپ شروع کریں',
    topStories: 'اہم خبریں', latest: 'تازہ خبریں', seeAll: 'سب دیکھیں',
    updatedLive: 'براہِ راست اپڈیٹ', updatedNow: 'ابھی اپڈیٹ ہوا',
    back: 'واپس', share: 'شیئر', follow: 'فالو کریں', followingSrc: '{s} کو فالو کیا', readFull: 'مکمل مضمون پڑھیں',
    minRead: '{n} منٹ کا مطالعہ', minShort: '{n} منٹ', timeAgo: '{t} پہلے',
    reportedLine: '{t} پہلے رپورٹ ہوئی · {v} مناظر', reading: 'پڑھ رہے ہیں',
    whatNext: 'آگے کیا ہوگا', related: 'متعلقہ خبریں',
    saveStamp: 'محفوظ', skipStamp: 'چھوڑیں',
    caughtUp: 'آپ نے سب دیکھ لیا', everyBrief: 'آپ تمام خبریں دیکھ چکے ہیں۔', startOver: 'دوبارہ شروع کریں',
    savedSub: '{n} خبریں بعد میں پڑھنے کے لیے محفوظ', readingList: 'آپ کی مطالعہ فہرست یہاں ہے',
    noSavedTitle: 'ابھی کوئی محفوظ خبر نہیں',
    noSavedSub: 'کسی بھی خبر پر بک مارک دبائیں — یا سوائپ موڈ میں دائیں سوائپ کریں۔',
    nothingHere: 'یہاں کچھ نہیں', tryAnother: 'کوئی اور ملک یا موضوع آزمائیں۔',
    removedSaved: 'محفوظ شدہ سے ہٹا دیا گیا', savedLater: 'بعد میں پڑھنے کے لیے محفوظ', liked: 'پسند کیا',
    linkCopied: 'لنک کاپی ہو گیا', noAlerts: 'کوئی نئی اطلاع نہیں', alerts: 'اطلاعات', listening: 'مضمون سنایا جا رہا ہے',
    authTitleSave: 'محفوظ کرنے کے لیے سائن اِن کریں', authTitle: 'newsify میں خوش آمدید',
    authSub: 'اپنی محفوظ خبریں سِنک رکھنے کے لیے اکاؤنٹ بنائیں یا لاگ اِن کریں۔',
    signUp: 'اکاؤنٹ بنائیں', logIn: 'لاگ اِن', haveAccount: 'میرے پاس پہلے سے اکاؤنٹ ہے',
    needAccount: 'نیا اکاؤنٹ بنائیں', emailLabel: 'ای میل', passwordLabel: 'پاس ورڈ', nameLabel: 'نام (اختیاری)',
    signOut: 'لاگ آؤٹ', signedInAs: 'سائن اِن بطور', signInCta: 'سائن اِن / سائن اپ',
    errEmailTaken: 'یہ ای میل پہلے سے رجسٹرڈ ہے — لاگ اِن کریں۔',
    errBadCreds: 'ای میل یا پاس ورڈ غلط ہے۔', errBadInput: 'درست ای میل اور کم از کم 6 حروف کا پاس ورڈ درج کریں۔',
    errOffline: 'سرور تک رسائی نہیں ہو سکی۔ دوبارہ کوشش کریں۔',
    readerSince: 'قاری از 2024', statSaved: 'محفوظ', statLiked: 'پسندیدہ', streak: 'دن کا سلسلہ',
    yourName: 'آپ کا نام', yourHandle: 'یوزرنیم',
    yourInterests: 'آپ کی دلچسپیاں', preferences: 'ترجیحات',
    appearance: 'ظاہری روپ', dark: 'ڈارک', light: 'لائٹ',
    defaultRegion: 'طے شدہ خطہ', dailyBrief: 'روزانہ خلاصہ', notifOn: 'اطلاعات آن', notifOff: 'اطلاعات آف',
    appLang: 'ایپ کی زبان', newsLang: 'خبروں کی زبان', langT: 'زبان',
    trendingSearches: 'مقبول تلاشیں', searchPlaceholder: 'عالمی اور مقامی خبریں تلاش کریں…',
    noResults: '“{q}” کے لیے کوئی نتیجہ نہیں', tryDifferent: 'کوئی اور لفظ آزمائیں۔',
    logoSub: 'براہِ راست · عالمی', syncing: 'اپڈیٹ ہو رہا ہے…', liveFeed: 'براہِ راست', demoFeed: 'نمونہ',
    likeT: 'پسند', saveT: 'محفوظ کریں', savedT: 'محفوظ', shareT: 'شیئر', notifT: 'اطلاعات', themeT: 'تھیم بدلیں',
    suggestions: ['اے آئی', 'ماحولیات', 'مارکیٹس', 'کرکٹ', 'کرپٹو', 'پاکستان'],
  },
  ar: {
    home: 'الرئيسية', discover: 'استكشف', swipe: 'تمرير', saved: 'المحفوظات', you: 'أنت',
    searchNews: 'ابحث في الأخبار…', breaking: 'عاجل', region: 'المنطقة',
    trendingNow: 'الرائج الآن', liveCoverage: 'تغطية مباشرة', live: 'مباشر',
    swipeMode: 'وضع التمرير',
    swipePromo: 'تصفّح موجز اليوم بطاقةً تلو الأخرى. احفظ المهم وتجاوز الباقي.',
    startSwiping: 'ابدأ التمرير',
    topStories: 'أبرز الأخبار', latest: 'الأحدث', seeAll: 'عرض الكل',
    updatedLive: 'يُحدَّث مباشرة', updatedNow: 'حُدِّث الآن',
    back: 'رجوع', share: 'مشاركة', follow: 'متابعة', followingSrc: 'تتابع الآن {s}', readFull: 'اقرأ المقال كاملاً',
    minRead: '{n} دقائق قراءة', minShort: '{n} دقائق', timeAgo: 'قبل {t}',
    reportedLine: 'نُشر قبل {t} · {v} مشاهدة', reading: 'يقرأون الآن',
    whatNext: 'ماذا بعد؟', related: 'أخبار ذات صلة',
    saveStamp: 'حفظ', skipStamp: 'تخطٍّ',
    caughtUp: 'أنهيت كل شيء', everyBrief: 'لقد اطّلعت على كل الموجزات.', startOver: 'ابدأ من جديد',
    savedSub: '{n} أخبار محفوظة للقراءة لاحقًا', readingList: 'قائمة قراءتك تعيش هنا',
    noSavedTitle: 'لا أخبار محفوظة بعد',
    noSavedSub: 'اضغط على أيقونة الحفظ في أي خبر — أو مرّر يمينًا في وضع التمرير.',
    nothingHere: 'لا شيء هنا بعد', tryAnother: 'جرّب دولة أو تصنيفًا آخر.',
    removedSaved: 'أُزيل من المحفوظات', savedLater: 'حُفظ للقراءة لاحقًا', liked: 'أعجبك',
    linkCopied: 'نُسخ الرابط', noAlerts: 'لا تنبيهات جديدة', alerts: 'التنبيهات', listening: 'جارٍ الاستماع إلى المقال',
    authTitleSave: 'سجّل الدخول للحفظ', authTitle: 'مرحبًا بك في newsify',
    authSub: 'أنشئ حسابًا أو سجّل الدخول للحفاظ على مقالاتك المحفوظة متزامنة.',
    signUp: 'إنشاء حساب', logIn: 'تسجيل الدخول', haveAccount: 'لدي حساب بالفعل',
    needAccount: 'إنشاء حساب جديد', emailLabel: 'البريد الإلكتروني', passwordLabel: 'كلمة المرور', nameLabel: 'الاسم (اختياري)',
    signOut: 'تسجيل الخروج', signedInAs: 'مسجّل الدخول باسم', signInCta: 'تسجيل الدخول / اشتراك',
    errEmailTaken: 'هذا البريد مسجّل بالفعل — حاول تسجيل الدخول.',
    errBadCreds: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', errBadInput: 'أدخل بريدًا صالحًا وكلمة مرور من 6 أحرف على الأقل.',
    errOffline: 'تعذّر الوصول إلى الخادم. حاول مرة أخرى.',
    readerSince: 'قارئ منذ 2024', statSaved: 'محفوظ', statLiked: 'إعجابات', streak: 'أيام متتالية',
    yourName: 'اسمك', yourHandle: 'المعرّف',
    yourInterests: 'اهتماماتك', preferences: 'التفضيلات',
    appearance: 'المظهر', dark: 'داكن', light: 'فاتح',
    defaultRegion: 'المنطقة الافتراضية', dailyBrief: 'الموجز اليومي', notifOn: 'الإشعارات مفعّلة', notifOff: 'الإشعارات متوقفة',
    appLang: 'لغة التطبيق', newsLang: 'لغة الأخبار', langT: 'اللغة',
    trendingSearches: 'عمليات البحث الرائجة', searchPlaceholder: 'ابحث في الأخبار العالمية والمحلية…',
    noResults: 'لا نتائج عن “{q}”', tryDifferent: 'جرّب كلمة أخرى.',
    logoSub: 'مباشر · حول العالم', syncing: 'جارٍ التحديث…', liveFeed: 'مباشر', demoFeed: 'تجريبي',
    likeT: 'إعجاب', saveT: 'حفظ', savedT: 'محفوظ', shareT: 'مشاركة', notifT: 'الإشعارات', themeT: 'تبديل المظهر',
    suggestions: ['ذكاء اصطناعي', 'مناخ', 'أسواق', 'كريكيت', 'كريبتو', 'باكستان'],
  },
}

/* ---------------- category + country names ---------------- */
const CAT_TR: Partial<Record<LangId, Record<string, string>>> = {
  ur: { all: 'آپ کے لیے', trend: 'ٹرینڈنگ', world: 'دنیا', biz: 'کاروبار', tech: 'ٹیکنالوجی', ai: 'اے آئی', sport: 'کھیل', crypto: 'کرپٹو', climate: 'ماحولیات', culture: 'ثقافت' },
  ar: { all: 'لك', trend: 'الرائج', world: 'العالم', biz: 'أعمال', tech: 'تقنية', ai: 'ذكاء اصطناعي', sport: 'رياضة', crypto: 'كريبتو', climate: 'مناخ', culture: 'ثقافة' },
}
const COUNTRY_TR: Partial<Record<LangId, Record<string, [string, string]>>> = {
  ur: { world: ['دنیا بھر', 'دنیا'], pk: ['پاکستان', 'پاکستان'], us: ['امریکہ', 'امریکہ'], gb: ['برطانیہ', 'برطانیہ'], in: ['بھارت', 'بھارت'], ae: ['متحدہ عرب امارات', 'امارات'], au: ['آسٹریلیا', 'آسٹریلیا'] },
  ar: { world: ['حول العالم', 'العالم'], pk: ['باكستان', 'باكستان'], us: ['الولايات المتحدة', 'أمريكا'], gb: ['المملكة المتحدة', 'بريطانيا'], in: ['الهند', 'الهند'], ae: ['الإمارات', 'الإمارات'], au: ['أستراليا', 'أستراليا'] },
}

/* ---------------- article body paragraphs ---------------- */
const BODY_EN = [para(0), para(1), para(2)]
const BODY_TR: Partial<Record<LangId, string[]>> = {
  ur: [
    'حکام نے ہفتے کی صبح صحافیوں کو بریفنگ دی اور ایک ایسا خاکہ پیش کیا جس کے بارے میں مذاکرات کاروں کا کہنا ہے کہ اگر دونوں فریق طے شدہ ٹائم لائن پر قائم رہے تو کشیدگی کم ہو سکتی ہے۔ تجزیہ کاروں نے خبردار کیا کہ تفصیلات ابھی غیر حتمی ہیں۔',
    'یہ اعلان سفارت کاری کے ایک مصروف ہفتے کے دوران سامنے آیا، جب کئی وفود ایسے مذاکرات کے لیے پہنچ رہے ہیں جو ویک اینڈ تک جاری رہنے کی توقع ہے۔ مارکیٹوں نے خبر پر محتاط ردعمل دیا۔',
    'حامیوں نے اس اقدام کو دیر سے اٹھایا گیا مگر خوش آئند قرار دیا، جبکہ ناقدین نے سوال اٹھایا کہ اس کے لیے مالی وسائل کہاں سے آئیں گے۔ غیر جانب دار مبصرین کے مطابق آنے والے مہینے اس منصوبے کے عزائم کا اصل امتحان ہوں گے۔',
  ],
  ar: [
    'قدّم المسؤولون إحاطة للصحفيين صباح السبت، عرضوا فيها إطارًا يقول المفاوضون إنه قد يخفف التوترات إذا التزم الطرفان بالجدول الزمني المتفق عليه. وحذّر المحللون من أن التفاصيل لا تزال غير نهائية.',
    'يأتي الإعلان وسط أسبوع دبلوماسي حافل، مع وصول عدة وفود لمحادثات يُتوقع أن تمتد حتى نهاية الأسبوع. وتفاعلت الأسواق مع الخبر بحذر.',
    'رحّب المؤيدون بالخطوة واعتبروها متأخرة، فيما تساءل المنتقدون عن مصادر تمويلها. ويقول مراقبون مستقلون إن الأشهر المقبلة ستكون اختبارًا حقيقيًا لطموحات الخطة.',
  ],
}

/* ---------------- article titles + summaries [title, summary] ---------------- */
const ART_TR: Partial<Record<LangId, Record<string, [string, string]>>> = {
  ur: {
    a0: ['ماحولیاتی مندوبین کا آخری لمحات میں کلین انرجی فنڈ بڑھانے پر معاہدہ', 'دو روزہ مذاکرات کے بعد مالیاتی پیکیج پر اتفاق، ابھرتی معیشتوں میں توانائی کی منتقلی کے لیے اربوں ڈالر جاری ہوں گے۔'],
    a1: ['مرکزی بینک کے نرم اشارے پر مارکیٹیں مستحکم', 'چیئر کے محتاط لہجے اور کم ہوتی مہنگائی کے اعداد و شمار کے بعد سرمایہ کاروں نے مزید اضافے کی توقعات گھٹا دیں۔'],
    a2: ['نیا اوپن ماڈل ایک لیپ ٹاپ پر چل کر بینچ مارکس میں سرِفہرست', 'محققین کے مطابق یہ چھوٹا نظام استدلال کے کاموں میں کہیں بڑے ماڈلز کے برابر ہے، جس سے کارکردگی کی بحث پھر چھڑ گئی۔'],
    a3: ['قومی ٹیم نے روشنیوں میں ریکارڈ رن چیز کے ساتھ سیریز جیت لی', 'ایک پُرسکون سنچری نے اننگز کو سہارا دیا اور ٹیم نے مشکل ہدف تین اوورز پہلے حاصل کر لیا۔'],
    a4: ['شہر کا دریا کنارے دس لاکھ درخت لگانے کا منصوبہ', 'دس سالہ منصوبے کا مقصد محلوں کو ٹھنڈا رکھنا اور سیلاب کم کرنا ہے؛ پہلے پودے اگلے مہینے لگیں گے۔'],
    a5: ['ٹیک کمپنیوں کا نوعمر اکاؤنٹس کے لیے نئے تحفظات کا وعدہ', 'تبدیلیوں کے تحت کم عمر صارفین خودکار طور پر سخت پرائیویسی سیٹنگز میں ہوں گے اور رات گئے اطلاعات محدود ہوں گی۔'],
    a6: ['ای ٹی ایف سرمایہ کاری لوٹنے پر بٹ کوائن اہم سطح کے قریب مستحکم', 'ڈیجیٹل اثاثوں کے لیے ہنگامہ خیز دو ہفتوں کے بعد تاجروں کی نظریں اداراتی خریداری کی نئی لہر پر ہیں۔'],
    a7: ['تاریخی میوزیم پانچ سالہ بحالی کے بعد دوبارہ کھل گیا', 'زائرین نے تازہ شدہ گیلریوں اور اصل عمارت کے گرد بنے بلند نئے ایٹریم کی پہلی جھلک دیکھی۔'],
    a8: ['سیلابی پانی اترنے لگا، امدادی ٹیمیں محصور وادیوں تک پہنچ گئیں', 'امدادی قافلے کئی دن سے کٹی بستیوں تک سامان لے گئے، جبکہ محکمہ موسمیات نے مزید بارش کا انتباہ دیا۔'],
    a9: ['اسٹارٹ اپ کی سالڈ اسٹیٹ بیٹری کا 600 میل رینج کا وعدہ', 'کمپنی کے مطابق پائلٹ سیل منٹوں میں چارج ہوتے ہیں اور ہزاروں سائیکل نبھاتے ہیں؛ روڈ ٹیسٹ اگلے سال متوقع۔'],
    a10: ['لیگ کا دو نئے شہروں میں توسیعی کلبوں کا اعلان', 'اس فیصلے سے ہزاروں نئی نشستیں شامل ہوں گی اور تیزی سے بڑھتے خطوں تک اعلیٰ درجے کا فٹبال پہنچے گا۔'],
    a11: ['دارالحکومت میں تجارتی مذاکرات کا نیا دور شروع', 'دونوں فریقوں نے ماحول کو مثبت قرار دیا؛ ایجنڈے پر ٹیرف اور سپلائی چین سرِفہرست رہے۔'],
    a12: ['مہنگائی تین سال کی کم ترین سطح پر، گھریلو اعتماد بحال', 'خوراک اور ایندھن کی گرتی قیمتوں نے کمی کو آگے بڑھایا، تاہم بڑے شہروں میں کرائے بدستور بلند ہیں۔'],
    a13: ['محققین نے مون سون بارشوں کو تشکیل دینے والی سمندری رو کا نقشہ بنا لیا', 'یہ دریافت خطے کے کروڑوں لوگوں کے لیے موسمی پیش گوئیاں بہتر بنا سکتی ہے۔'],
    a14: ['انڈی فلم نے فیسٹیول کے تینوں بڑے ایوارڈ جیت لیے', 'کم بجٹ ڈرامے نے ناقدین اور ناظرین دونوں کے دل جیتے اور نئے ہدایت کار کے لیے بڑی کامیابی ثابت ہوا۔'],
    a15: ['ریگولیٹرز نے صحت میں اے آئی کے لیے پہلا ضابطہ تیار کر لیا', 'مجوزہ فریم ورک کے تحت ٹولز کلینک پہنچنے سے پہلے آڈٹ اور واضح لیبلنگ لازم ہوگی۔'],
    a16: ['صحرائی شہر کی میٹرو مکمل طور پر شمسی توانائی پر منتقل', 'حکام کے مطابق نیٹ ورک اب دن کے اوقات میں قابلِ تجدید توانائی پر چلتا ہے — خطے میں پہلی مثال۔'],
    a17: ['ایکسچینج نے ٹوکنائزڈ ٹریژری مصنوعات کی نئی لہر لسٹ کر دی', 'یہ لانچ روایتی مالیات اور کرپٹو کے درمیان حد دھندلا دیتی ہے، جس پر دلچسپی اور جانچ دونوں بڑھ رہی ہیں۔'],
    a18: ['کرکٹ بورڈ کی ہوم سیزن کے لیے ڈے نائٹ ٹیسٹس کی منظوری', 'مقصد شام کے بڑے مجمعے کھینچنا اور نوجوان شائقین میں فارمیٹ کی کشش بڑھانا ہے۔'],
    a19: ['وائلڈ لائف کوریڈور نے دو نیشنل پارکس کو دوبارہ جوڑ دیا', 'ماہرینِ تحفظ نے اس رابطے کو نئی تعمیرات میں گھری مہاجر گلہوں کے لیے لائف لائن قرار دیا۔'],
    a20: ['کوانٹم لیب کا مستحکم کیوبٹ سنگِ میل کا دعویٰ', 'ٹیم کے مطابق غلطی کی شرح نمایاں گھٹی — ایسی مشینوں کی جانب قدم جو آج کی بہترین سے آگے نکل سکتی ہیں۔'],
    a21: ['دارالحکومت کی نئی رنگ روڈ مہینوں پہلے کھل گئی', 'طویل تاخیر کا شکار بائی پاس بالآخر مشرقی مضافات کو جوڑ گیا؛ مسافروں کو مختصر سفر کی امید۔'],
    a22: ['اسٹریمنگ کمپنی کا انٹرایکٹو لائیو شوز پر بڑا داؤ', 'فارمیٹ ناظرین کو حقیقی وقت میں ووٹ دینے دیتا ہے — نوجوان ناظرین کو اسکرین سے جوڑے رکھنے کا جوا۔'],
    a23: ['مارکیٹوں میں اعتماد لوٹنے پر اسمال کیپ ریلی وسیع', 'تجزیہ کاروں کے مطابق یہ اشارہ ہے کہ سرمایہ کار سال بھر آگے رہنے والی میگا کیپس سے آگے دیکھ رہے ہیں۔'],
    a24: ['یونیورسٹی ٹیم کا ڈرون دور دراز کلینکس تک ویکسین پہنچانے لگا', 'پائلٹ نے پہاڑی دیہات کے جھرمٹ میں ترسیل کا وقت گھنٹوں سے منٹوں تک گھٹا دیا۔'],
    a25: ['گرمی کی لہر کے ریکارڈ ٹوٹنے پر شہروں میں کول رُوف قواعد کی آزمائش', 'نئے بلڈنگ کوڈز عکاس سطحوں اور سائے کو فروغ دیتے ہیں کیونکہ گرمیاں طویل اور شدید ہوتی جا رہی ہیں۔'],
  },
  ar: {
    a0: ['مبعوثو المناخ يتوصلون إلى اتفاق في اللحظة الأخيرة لتوسيع صندوق الطاقة النظيفة', 'اتفق المفاوضون على حزمة تمويل بعد يومين من المحادثات، بما يوفّر مليارات لتحول الطاقة في الاقتصادات الناشئة.'],
    a1: ['استقرار الأسواق بعد إشارة البنك المركزي إلى مسار أبطأ للفائدة', 'قلّص المستثمرون رهاناتهم على مزيد من الرفع بعد نبرة متزنة من المحافظ وبيانات تضخم آخذة في التباطؤ.'],
    a2: ['نموذج مفتوح جديد يتصدر الاختبارات وهو يعمل على حاسوب محمول واحد', 'يقول الباحثون إن النظام المدمج يضاهي نماذج أكبر بكثير في مهام الاستدلال، ما يعيد إشعال نقاش الكفاءة.'],
    a3: ['المنتخب يحسم السلسلة بمطاردة أهداف قياسية تحت الأضواء', 'قادت مئوية هادئة الأدوار حتى تجاوز الفريق هدفًا صعبًا قبل ثلاثة أشواط من النهاية.'],
    a4: ['المدينة تكشف عن خطة لزراعة مليون شجرة على ضفاف النهر', 'يهدف المشروع الممتد لعقد إلى تبريد الأحياء والحد من الفيضانات، وتُغرس الشتلات الأولى الشهر المقبل.'],
    a5: ['شركات التقنية الكبرى تتعهد بضمانات جديدة لحسابات المراهقين', 'تضع التغييرات المستخدمين الأصغر تلقائيًا في إعدادات خصوصية أكثر صرامة وتحدّ من إشعارات وقت متأخر من الليل.'],
    a6: ['بيتكوين تستقر قرب مستوى مهم مع عودة تدفقات صناديق المؤشرات', 'يترقب المتداولون موجة جديدة من الشراء المؤسسي بعد أسبوعين متقلبين للأصول الرقمية.'],
    a7: ['إعادة افتتاح متحف بارز بعد ترميم استمر خمس سنوات', 'شاهد الزوار للمرة الأولى صالات العرض المجدّدة وردهة شاهقة بُنيت حول الواجهة الأصلية.'],
    a8: ['انحسار الفيضانات مع وصول فرق الإغاثة إلى الوديان المعزولة', 'أوصلت قوافل المساعدات الإمدادات إلى مجتمعات ظلت معزولة لأيام، فيما حذّر خبراء الأرصاد من مزيد من الأمطار.'],
    a9: ['بطارية الحالة الصلبة لشركة ناشئة تعد بمدى 600 ميل', 'تقول الشركة إن الخلايا التجريبية تُشحن في دقائق وتصمد آلاف الدورات، مع اختبارات طرق العام المقبل.'],
    a10: ['الدوري يعلن أندية توسّع في مدينتين جديدتين', 'تضيف الخطوة عشرات آلاف المقاعد وتجلب كرة القدم من الدرجة الأولى إلى مناطق سريعة النمو.'],
    a11: ['الدبلوماسيون يفتتحون جولة جديدة من محادثات التجارة في العاصمة', 'وصف الطرفان الأجواء بالبنّاءة، وتصدّرت الرسوم الجمركية وسلاسل الإمداد جدول الأعمال.'],
    a12: ['التضخم يتراجع إلى أدنى مستوى في ثلاث سنوات ويرفع معنويات الأسر', 'قاد انخفاض أسعار الغذاء والوقود التباطؤ، غير أن الإيجارات ما تزال مرتفعة في المدن الكبرى.'],
    a13: ['باحثون يرسمون خريطة تيار محيطي يشكّل أمطار الموسميات', 'قد تُحسّن النتائج التوقعات الموسمية لمئات الملايين في المنطقة.'],
    a14: ['فيلم مستقل يكتسح الجوائز الثلاث الكبرى للمهرجان', 'أسر الفيلم منخفض الميزانية النقاد والجمهور معًا، في انطلاقة لافتة لمخرجه في تجربته الأولى.'],
    a15: ['الجهات التنظيمية تعدّ أول قواعد للذكاء الاصطناعي في الرعاية الصحية', 'يشترط الإطار المقترح تدقيقات ووسمًا واضحًا قبل وصول الأدوات إلى العيادات.'],
    a16: ['مدينة صحراوية تحوّل مترو أنفاقها بالكامل إلى الطاقة الشمسية', 'يقول المسؤولون إن الشبكة تعمل الآن على الطاقة المتجددة في ساعات النهار — سابقة إقليمية.'],
    a17: ['البورصة تدرج موجة جديدة من منتجات سندات الخزانة المرمّزة', 'يطمس الإطلاق الحد بين التمويل التقليدي ومسارات الكريبتو، مثيرًا الاهتمام والتدقيق معًا.'],
    a18: ['مجلس الكريكيت يقرّ اختبارات ليلية نهارية للموسم المحلي', 'يهدف التحول إلى جذب جماهير مسائية أكبر وتوسيع جاذبية النمط بين المشجعين الشباب.'],
    a19: ['ممر بري يعيد وصل محميتين وطنيتين', 'رحّب دعاة الحفاظ بالممر بوصفه شريان حياة للقطعان المهاجرة التي تحاصرها التنمية الجديدة.'],
    a20: ['مختبر كمّي يعلن إنجازًا في استقرار الكيوبت', 'يقول الفريق إن معدلات الخطأ هبطت بحدة، خطوة نحو آلات قد تتفوق على الأفضل اليوم.'],
    a21: ['افتتاح الطريق الدائري الجديد للعاصمة قبل موعده بأشهر', 'يتوقع الركاب رحلات أقصر بعدما وصل الالتفافي المتأخر طويلًا الضواحي الشرقية أخيرًا.'],
    a22: ['عملاق البث يراهن بقوة على العروض الحية التفاعلية', 'يتيح النمط للمشاهدين التصويت لحظيًا، في رهان على إبقاء الجمهور الأصغر أمام الشاشة.'],
    a23: ['اتساع صعود الأسهم الصغيرة مع عودة الثقة إلى الأسواق', 'يقول المحللون إن التحرك يشير إلى أن المستثمرين يتطلعون إلى ما وراء الشركات العملاقة التي قادت مكاسب العام.'],
    a24: ['طائرة مسيّرة لفريق جامعي توصل اللقاحات إلى عيادات نائية', 'قلّصت التجربة زمن التوصيل من ساعات إلى دقائق عبر مجموعة من القرى الجبلية.'],
    a25: ['تساقط أرقام موجات الحر القياسية والمدن تجرّب قواعد الأسطح الباردة', 'تدفع أكواد البناء الجديدة نحو الأسطح العاكسة والظل مع صيف أطول وأشد.'],
  },
}

/* ---------------- runtime state + helpers ---------------- */
let I18N_CUR: { ui: LangId; news: LangId } = { ui: 'en', news: 'en' }

export function setI18n(ui: LangId, news: LangId): void {
  I18N_CUR = { ui, news }
}

export function t(key: string): string {
  const d = UI_TR[I18N_CUR.ui] || UI_TR.en
  const v = d[key] !== undefined ? d[key] : UI_TR.en[key] !== undefined ? UI_TR.en[key] : key
  return typeof v === 'string' ? v : key
}

/** List-valued strings (e.g. search suggestions). */
export function tList(key: string): string[] {
  const d = UI_TR[I18N_CUR.ui] || UI_TR.en
  const v = d[key] !== undefined ? d[key] : UI_TR.en[key]
  return Array.isArray(v) ? v : []
}

export function tf(key: string, vars?: Record<string, string | number>): string {
  let s = t(key)
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]))
  return s
}

export function catLabel(id: string): string {
  const tr = CAT_TR[I18N_CUR.ui]
  if (I18N_CUR.ui !== 'en' && tr && tr[id]) return tr[id]
  const m = CATS.find((x) => x.id === (id as CatId)) || CAT_META[id]
  return m ? m.label : id
}

export function countryName(id: string): string {
  const tr = COUNTRY_TR[I18N_CUR.ui]
  if (I18N_CUR.ui !== 'en' && tr && tr[id]) return tr[id][0]
  return COUNTRIES.find((x) => x.id === (id as CountryId))?.name || id
}

export function countryShort(id: string): string {
  const tr = COUNTRY_TR[I18N_CUR.ui]
  if (I18N_CUR.ui !== 'en' && tr && tr[id]) return tr[id][1]
  return COUNTRIES.find((x) => x.id === (id as CountryId))?.short || id
}

export function locArticle(a: Article): Article {
  if (I18N_CUR.news === 'en') return a
  const tr = ART_TR[I18N_CUR.news]?.[a.id]
  if (!tr) return a
  const bt = BODY_TR[I18N_CUR.news]!
  return {
    ...a,
    title: tr[0],
    summary: tr[1],
    body: a.body.map((p) => {
      const i = BODY_EN.indexOf(p)
      return i >= 0 ? bt[i] : p
    }),
  }
}

export function paraT(seed: number): string {
  return I18N_CUR.news === 'en' ? para(seed) : BODY_TR[I18N_CUR.news]![seed % 3]
}
