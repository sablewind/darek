/** Copy of the showcase page as approved in SCR-01: [English, Arabic]. */
export type Pair = [en: string, ar: string];
type Item = [title: Pair, body: Pair];

export const PAINS: Item[] = [
  [["Photos and prices you can't trust", "صور وأسعار لا يمكن الوثوق بها"], ["Listings that are fake, stale or priced at one dinar to catch attention.", "إعلانات وهمية أو قديمة، أو بسعر دينار واحد للفت الانتباه."]],
  [["No way to know who you're dealing with", "لا تعرف مع من تتعامل"], ["Anyone can post as an owner. Renters meet strangers and hope for the best.", "أي شخص يستطيع النشر كمالك، والمستأجر يقابل غرباء ويأمل خيراً."]],
  [["Fees and surprises that arrive late", "رسوم ومفاجآت تظهر متأخرة"], ["Newcomers, who don't know local laws or neighbourhoods, are the easiest to exploit.", "والقادمون الجدد، الذين لا يعرفون القوانين ولا الأحياء، هم الأسهل استغلالاً."]],
];

export const PATH: Item[] = [
  [["Find", "ابحث"], ["A list or a map, ranked for your situation, with the reason shown.", "قائمة أو خريطة، مرتبة حسب وضعك، مع ذكر السبب."]],
  [["Verify", "وثّق"], ["Sanad for locals, passport for visitors, title deed for owners.", "سند للمقيمين، جواز السفر للزوار، وسند التسجيل للملاك."]],
  [["Offer", "قدّم عرضك"], ["Pick your lease term on a calendar. The owner accepts or declines.", "اختر مدة الإيجار على التقويم، ويقبل المالك أو يرفض."]],
  [["Hand over", "استلم"], ["Agreement, documents and escrow payment, then the keys.", "الاتفاق والمستندات والدفع بالضمان، ثم المفاتيح."]],
];

export const AUDIENCES = [
  {
    id: "local",
    tab: ["Locals", "المقيمون"] as Pair,
    photo: "block",
    alt: ["Apartment building in Amman", "عمارة سكنية في عمّان"] as Pair,
    benefits: [
      ["A safe space, free from fraud, where deals are protected and facilitated by the app as a trusted third party", "مساحة آمنة خالية من الاحتيال، صفقاتها محمية ويسيّرها التطبيق كطرف ثالث موثوق"],
      ["Fast, relevant search instead of long, exhausting, random hunting", "بحث سريع ودقيق بدل التفتيش الطويل والمرهق والعشوائي"],
      ["Direct, protected access to owners, with the app handling the closing process end to end", "تواصل مباشر ومحمي مع المالك، والتطبيق يدير إتمام الصفقة من أولها لآخرها"],
    ] as Pair[],
    chips: [["Comparison", "المقارنة"], ["Property history", "سجل العقار"], ["Services and mortgage", "الخدمات وحاسبة القرض"], ["Favourite groups", "مجموعات المحفوظات"]] as Pair[],
  },
  {
    id: "visitor",
    tab: ["Foreigners and tourists", "الأجانب والسياح"] as Pair,
    photo: "sunset",
    alt: ["Amman at sunset", "عمّان عند الغروب"] as Pair,
    benefits: [
      ["Vetted rentals that protect you from anyone exploiting your unfamiliarity with local laws", "إيجارات مدققة تحميك ممن يستغل عدم معرفتك بالقوانين المحلية"],
      ["The cheapest housing that fits your budget, in the areas where you plan to spend your time", "أوفر سكن يناسب ميزانيتك، في المناطق التي تنوي قضاء وقتك فيها"],
      ["A real-estate tour guide from the first moment, with no need to vet who you're dealing with", "دليل عقاري من اللحظة الأولى، دون عناء التحقق ممن تتعامل معه"],
      ["Plan before you fly: which areas suit you, what's available, book your rental ahead and adjust your budget", "خطط قبل السفر: أي المناطق تناسبك وما المتاح، واحجز إيجارك مسبقاً واضبط ميزانيتك"],
    ] as Pair[],
    chips: [["Arabic and English", "العربية والإنجليزية"], ["Advance booking", "الحجز المسبق"], ["Assistant", "المساعد"], ["Satellite view", "صور القمر الصناعي"]] as Pair[],
  },
];

export const FEATURES: { route: string; title: Pair; body: Pair }[] = [
  { route: "compare", title: ["Compare up to four properties", "قارن حتى أربعة عقارات"], body: ["Price per square metre, space, floor and more, side by side. It works without internet.", "سعر المتر والمساحة والطابق وغيرها جنباً إلى جنب، وتعمل دون إنترنت."] },
  { route: "offer/p1", title: ["Make an offer on the calendar", "قدّم عرضك على التقويم"], body: ["Choose the lease term you want. The owner accepts or rejects it, and booked dates are blocked for everyone else.", "اختر مدة الإيجار التي تريدها، فيقبلها المالك أو يرفضها، وتُحجب الأيام المحجوزة عن غيرك."] },
  { route: "deals", title: ["Close the deal with protection", "أتمم صفقتك بحماية"], body: ["Agreement, documents, escrow payment and handover in order, with everything logged for later review.", "الاتفاق ثم المستندات ثم الدفع بالضمان ثم التسليم، وكل شيء مسجل للرجوع إليه."] },
];

/** The feature list in short lines, for the side panel. */
export const FEATURE_LIST: Pair[] = [
  ["Rent or buy homes, villas and land", "استئجار أو شراء البيوت والفلل والأراضي"],
  ["Offer your lease dates on a calendar", "قدّم عرضك بمواعيد الإيجار على التقويم"],
  ["Compare up to four properties, also offline", "قارن حتى أربعة عقارات، حتى دون إنترنت"],
  ["History of each property: sales, rentals, services, disputes", "سجل كل عقار: البيع والإيجار والخدمات والنزاعات"],
  ["A protected deal with every step logged", "صفقة محمية وكل خطوة فيها مسجّلة"],
  ["Recommendations that fit your life", "ترشيحات تناسب حياتك"],
  ["Photo reels: swipe from one home to the next", "ريلز بالصور: اسحب من بيت إلى التالي"],
  ["Ask the assistant in your own words", "اسأل المساعد بكلماتك"],
  ["Map, list and satellite views", "عرض خريطة وقائمة وصور القمر الصناعي"],
  ["Saved groups, made by you or suggested", "مجموعات محفوظات من صنعك أو مقترحة"],
  ["Valuation, inspection, photography, legal, moving and mortgage", "التقييم والفحص والتصوير والقانون والنقل وحاسبة القرض"],
  ["Arabic and English", "العربية والإنجليزية"],
];

export const CROPS: { route: string; title: Pair; body: Pair }[] = [
  { route: "history/p1", title: ["Property history", "سجل العقار"], body: ["Past sales, rentals, services and disputes, available offline.", "البيع والإيجار والخدمات والنزاعات السابقة، متاحة دون إنترنت."] },
  { route: "search", title: ["Map and list", "خريطة وقائمة"], body: ["See where it is and what surrounds it, with satellite views.", "اعرف موقعه وما حوله، مع صور جوية."] },
  { route: "assistant", title: ["Ask the assistant", "اسأل المساعد"], body: ["Say what you want in your own words and get matching homes.", "قل ما تريده بكلماتك واحصل على ما يناسبك."] },
];

export const MORE: Item[] = [
  [["Recommendations that fit you", "توصيات تناسبك"], ["Student, employee, tourist, single or married: the ranking changes and says why.", "طالب أو موظف أو سائح، أعزب أو متزوج: يتغير الترتيب ويبيّن السبب."]],
  [["Real-estate services", "خدمات عقارية"], ["Valuation, inspection, photography, legal work, moving and a mortgage calculator.", "تقييم وفحص وتصوير وخدمات قانونية ونقل وحاسبة قرض."]],
  [["Saved groups and two languages", "مجموعات ولغتان"], ["Group favourites by hand or by suggestion, in Arabic or English.", "رتّب محفوظاتك يدوياً أو باقتراح، بالعربية أو الإنجليزية."]],
];

export const TRY: Pair[] = [
  ["Open a property and pick your lease dates.", "افتح عقاراً واختر مدة إيجارك."],
  ["Switch to the owner and accept the offer.", "انتقل إلى حساب المالك واقبل العرض."],
  ["Change who you are and watch the ranking change.", "غيّر صفتك وشاهد الترتيب يتغير."],
];

export const EARNINGS: [stage: Pair, title: Pair, body: Pair][] = [
  [["Find", "ابحث"], ["Featured listings", "الإعلانات المميزة"], ["Owners pay to be seen, after passing checks.", "يدفع المالك للظهور بعد اجتياز الفحص."]],
  [["Verify", "وثّق"], ["Service referrals", "إحالات الخدمات"], ["A share from valuation, inspection and other partners.", "حصة من شركاء التقييم والفحص وغيرهم."]],
  [["Offer", "قدّم عرضك"], ["Booking fee", "رسوم الحجز"], ["On advance rental bookings by visitors.", "على الحجوزات المسبقة للزوار."]],
  [["Hand over", "استلم"], ["Deal commission", "عمولة الصفقات"], ["On deals closed through the app.", "على الصفقات المتممة عبر التطبيق."]],
];

export const COMPARISON: [point: Pair, darek: Pair, others: Pair][] = [
  [["Owner identity checked", "التحقق من هوية المالك"], ["Yes", "نعم"], ["No", "لا"]],
  [["Listings reviewed before going live", "مراجعة الإعلان قبل نشره"], ["Yes", "نعم"], ["Not on two of three", "لا في موقعين من ثلاثة"]],
  [["Official property records shown", "عرض سجلات العقار الرسمية"], ["Yes", "نعم"], ["One of three", "في موقع من ثلاثة"]],
  [["Payment held until handover", "حجز الدفعة حتى التسليم"], ["Yes", "نعم"], ["No", "لا"]],
];

export const PARTNERS: Item[] = [
  [["Investors", "المستثمرون"], ["A working demo to judge the idea by, and a say in what gets built first.", "عرض عملي تحكم من خلاله على الفكرة، ورأي في أولويات البناء."]],
  [["Service partners", "شركاء الخدمات"], ["Appraisers, inspectors, photographers, lawyers and movers receive booked requests.", "المقيّمون والفاحصون والمصورون والمحامون وشركات النقل تصلهم طلبات محجوزة."]],
  [["Payment and identity partners", "شركاء الدفع والتوثيق"], ["A new channel for protected payments and verified identity in property deals.", "قناة جديدة للدفع المحمي والهوية الموثقة في الصفقات العقارية."]],
];
