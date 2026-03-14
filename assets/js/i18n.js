const LANGUAGE_STORAGE_KEY = 'age-calculator-language';

function canUseBrowserStorage() {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

const translations = {
  en: {
    eyebrow: 'Interview Project',
    pageTitle: 'Age Calculator',
    introText: 'Enter a valid birth date to calculate the exact age in years, months, and days.',
    formTitle: 'Birth date',
    formText: 'Use a real past date. The app checks empty fields, invalid dates, and future dates.',
    dayLabel: 'Day',
    monthLabel: 'Month',
    yearLabel: 'Year',
    resetButton: 'Reset',
    submitButton: 'Calculate age',
    resultTitle: 'Result',
    resultIdle: 'Fill in the form to see the result.',
    statusIdle: 'Ready for a new calculation.',
    statusLoading: 'Calculating the exact age...',
    statusSuccess: 'Calculation completed successfully.',
    statusReset: 'Form cleared and ready again.',
    statusError: 'Please fix the highlighted fields and try again.',
    statusCopied: 'Summary copied to the clipboard.',
    statusHistoryLoaded: 'Saved date loaded back into the form.',
    statusHistoryDeleted: 'Saved history item removed.',
    emptyState: 'Your age result will appear here after calculation.',
    yearsUnit: 'Years',
    monthsUnit: 'Months',
    daysUnit: 'Days',
    historyTitle: 'Recent calculations',
    clearHistory: 'Clear history',
    historyEmpty: 'No saved calculations yet.',
    featureTitle: 'What this version adds',
    featureOne: 'URL sharing for prefilled birth dates',
    featureTwo: 'Reusable history items with delete controls',
    featureThree: 'Toast feedback and copy interactions',
    featureFour: 'Analytics-ready event hooks and cleaner app flow',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
    languageButton: 'العربية',
    copySummary: 'Copy summary',
    shareLink: 'Copy share link',
    statusShareCopied: 'Share link copied to the clipboard.',
    statusAutoLoaded: 'Date loaded from the shared link.',
    statusCopiedFallback: 'Copy failed here. You can still copy it manually.',
    closeToast: 'Dismiss notification',
    useHistory: 'Use again',
    deleteHistory: 'Delete',
    shortcutEnter: 'Enter to calculate',
    shortcutEscape: 'Esc to reset',
    shortcutTheme: 'Alt + T theme',
    shortcutLanguage: 'Alt + L language',
    dayRequired: 'Day is required.',
    monthRequired: 'Month is required.',
    yearRequired: 'Year is required.',
    dayRange: 'Enter a valid day between 1 and 31.',
    monthRange: 'Enter a valid month between 1 and 12.',
    invalidYear: 'Enter a valid year between {minimumYear} and {currentYear}.',
    impossibleDay: 'This day does not exist in the selected month.',
    futureDate: 'Birth date cannot be in the future.',
    exactAge: 'Exact age: {years}, {months}, and {days}.',
    yearSingular: 'year',
    yearPlural: 'years',
    monthSingular: 'month',
    monthPlural: 'months',
    daySingular: 'day',
    dayPlural: 'days',
    historyItemDate: 'Born on {date}',
    clearHistoryLabel: 'Calculation history cleared.',
  },
  ar: {
    eyebrow: 'مشروع مقابلة',
    pageTitle: 'حاسبة العمر',
    introText: 'أدخل تاريخ ميلاد صحيح لحساب العمر بدقة بالسنوات والأشهر والأيام.',
    formTitle: 'تاريخ الميلاد',
    formText: 'استخدم تاريخًا حقيقيًا من الماضي. التطبيق يتحقق من الحقول الفارغة والتواريخ غير الصحيحة والمستقبلية.',
    dayLabel: 'اليوم',
    monthLabel: 'الشهر',
    yearLabel: 'السنة',
    resetButton: 'إعادة تعيين',
    submitButton: 'احسب العمر',
    resultTitle: 'النتيجة',
    resultIdle: 'املأ النموذج لعرض النتيجة.',
    statusIdle: 'جاهز لحساب جديد.',
    statusLoading: 'جارٍ حساب العمر بدقة...',
    statusSuccess: 'تم الحساب بنجاح.',
    statusReset: 'تم مسح النموذج وهو جاهز من جديد.',
    statusError: 'صحّح الحقول المظللة ثم جرّب مرة أخرى.',
    statusCopied: 'تم نسخ الملخص.',
    statusHistoryLoaded: 'تم تحميل التاريخ المحفوظ إلى النموذج.',
    statusHistoryDeleted: 'تم حذف عنصر من السجل.',
    emptyState: 'ستظهر نتيجة العمر هنا بعد تنفيذ الحساب.',
    yearsUnit: 'سنة',
    monthsUnit: 'شهر',
    daysUnit: 'يوم',
    historyTitle: 'آخر العمليات',
    clearHistory: 'مسح السجل',
    historyEmpty: 'لا توجد عمليات محفوظة بعد.',
    featureTitle: 'ما الذي تضيفه هذه النسخة',
    featureOne: 'مشاركة الرابط مع تعبئة تاريخ الميلاد تلقائيًا',
    featureTwo: 'إعادة استخدام عناصر السجل مع أزرار حذف',
    featureThree: 'رسائل Toast وعمليات نسخ أوضح',
    featureFour: 'أحداث جاهزة للـ analytics مع تدفق أنظف للتطبيق',
    themeDark: 'الوضع الداكن',
    themeLight: 'الوضع الفاتح',
    languageButton: 'English',
    copySummary: 'انسخ الملخص',
    shareLink: 'انسخ رابط المشاركة',
    statusShareCopied: 'تم نسخ رابط المشاركة.',
    statusAutoLoaded: 'تم تحميل التاريخ من الرابط المشترك.',
    statusCopiedFallback: 'تعذر النسخ هنا. يمكنك نسخه يدويًا.',
    closeToast: 'إغلاق الإشعار',
    useHistory: 'استخدم من جديد',
    deleteHistory: 'حذف',
    shortcutEnter: 'Enter للحساب',
    shortcutEscape: 'Esc لإعادة التعيين',
    shortcutTheme: 'Alt + T للمظهر',
    shortcutLanguage: 'Alt + L للغة',
    dayRequired: 'حقل اليوم مطلوب.',
    monthRequired: 'حقل الشهر مطلوب.',
    yearRequired: 'حقل السنة مطلوب.',
    dayRange: 'أدخل يومًا صحيحًا بين 1 و 31.',
    monthRange: 'أدخل شهرًا صحيحًا بين 1 و 12.',
    invalidYear: 'أدخل سنة صحيحة بين {minimumYear} و {currentYear}.',
    impossibleDay: 'هذا اليوم غير موجود في الشهر المحدد.',
    futureDate: 'لا يمكن أن يكون تاريخ الميلاد في المستقبل.',
    exactAge: 'العمر الدقيق: {years} و {months} و {days}.',
    yearSingular: 'سنة',
    yearPlural: 'سنوات',
    monthSingular: 'شهر',
    monthPlural: 'أشهر',
    daySingular: 'يوم',
    dayPlural: 'أيام',
    historyItemDate: 'تاريخ الميلاد {date}',
    clearHistoryLabel: 'تم مسح سجل الحسابات.',
  },
};

function interpolate(template, values = {}) {
  return Object.entries(values).reduce((result, [key, value]) => {
    return result.replaceAll(`{${key}}`, String(value));
  }, template);
}

export function getSavedLanguage() {
  if (!canUseBrowserStorage()) {
    return 'en';
  }

  const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return savedLanguage === 'ar' || savedLanguage === 'en' ? savedLanguage : 'en';
}

export function setLanguage(language) {
  if (typeof document === 'undefined') {
    return;
  }

  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.dataset.language = language;

  if (canUseBrowserStorage()) {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key] || key;
  });

  const languageText = document.querySelector('[data-language-text]');
  if (languageText) {
    languageText.textContent = translations[language].languageButton;
  }

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    element.setAttribute('aria-label', translations[language][key] || key);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    const key = element.dataset.i18nTitle;
    element.setAttribute('title', translations[language][key] || key);
  });
}

export function translate(key, values = {}, language = getSavedLanguage()) {
  const template = translations[language][key] || translations.en[key] || key;
  return interpolate(template, values);
}

export function formatUnit(value, unitKey, language = getSavedLanguage()) {
  const singularKey = `${unitKey}Singular`;
  const pluralKey = `${unitKey}Plural`;
  const unitLabel = value === 1 ? translate(singularKey, {}, language) : translate(pluralKey, {}, language);
  return `${value} ${unitLabel}`;
}

export function formatBirthDate(date, language = getSavedLanguage()) {
  const locale = language === 'ar' ? 'ar-EG' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function setupLanguageToggle(options = {}) {
  if (typeof document === 'undefined') {
    return {};
  }

  const languageButton = document.getElementById('language-toggle');
  if (!languageButton) {
    return {};
  }

  const requestedLanguage = options.initialLanguage;
  const initialLanguage = requestedLanguage === 'ar' || requestedLanguage === 'en' ? requestedLanguage : getSavedLanguage();
  setLanguage(initialLanguage);

  const toggleLanguage = () => {
    const nextLanguage = getSavedLanguage() === 'en' ? 'ar' : 'en';
    setLanguage(nextLanguage);
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { language: nextLanguage } }));
  };

  languageButton.addEventListener('click', toggleLanguage);

  return {
    toggleLanguage,
  };
}
