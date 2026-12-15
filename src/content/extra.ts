// Content for About, Projects, Contact, legal and 404 pages.
// Only facts from Al Danube's current website are used; anything unconfirmed is marked as pending.

const en = {
  about: {
    word: "ABOUT US",
    title: "About Al Danube",
    intro: "A Muscat-based company, established in 2004, working across Facilities Management, Mr. Fix, Danube Tech, Real Estate and Food & Beverage.",
    crumb: "About",
    overviewPill: "Company overview",
    overviewLead: "Established in 2004, Al Danube Trading & Technical Services LLC works in five areas.",
    overviewRest:
      " Facilities Management, Mr. Fix, Danube Tech, Real Estate and Food & Beverage each serve their own customers, while sharing one management team and one way of working: tailored, cost-competitive solutions and long-term relationships.",
    storyPill: "What we do today",
    storyTitle: "One company, five businesses",
    story: [
      {
        label: "2004",
        title: "Founded in Muscat",
        body: "Al Danube Trading & Technical Services LLC is established in the Sultanate of Oman.",
      },
      {
        label: "FM",
        title: "Facilities Management",
        body: "Electrical, mechanical, plumbing and HVAC maintenance, including annual maintenance contracts for villas and apartments at Al Mouj Muscat.",
      },
      {
        label: "FIX",
        title: "Mr. Fix",
        body: "On-call repairs and handyman services for homes and offices.",
      },
      {
        label: "TECH",
        title: "Danube Tech",
        body: "Al Danube Technology: smart home and smart office systems, from automation to security.",
      },
      {
        label: "RE",
        title: "Real Estate",
        body: "Real estate brokerage guided by knowledge of the local market and its laws and regulations.",
      },
      {
        label: "F&B",
        title: "Food & Beverage",
        body: "The On The Wood restaurants in Oman and in Ajman, UAE, serving Lebanese, Arabic and Mediterranean cuisine.",
      },
    ],
    peoplePill: "Leadership",
    peopleTitle: "Owner and management",
    ownerName: "Owner's name",
    ownerRole: "Owner and Managing Director",
    ownerBio: "A short introduction to the owner, their background and their role in building Al Danube since 2004 will appear here.",
    peopleBody:
      "Al Danube is run by a professional management team and a motivated workforce. Leadership profiles and the organisation chart will be published here once approved by the company.",
    peopleNote: "Profiles pending approval",
  },
  projects: {
    word: "PROJECTS",
    title: "Projects & Experience",
    intro: "A selection of the work our divisions carry out in Oman and the UAE.",
    crumb: "Projects",
    lead: "Our work is built on long-term relationships.",
    rest: " We work with clients in Oman and the UAE, and many of those relationships have lasted for years. Below is a selection of our experience, division by division.",
    labels: { division: "Division", location: "Location", scope: "Scope", role: "Our role" },
    items: [
      {
        title: "Annual maintenance contracts",
        client: "Al Mouj Muscat",
        division: "Facilities Management",
        location: "Muscat, Oman",
        scope: "Yearly maintenance for villas and apartments: electrical, mechanical, plumbing and HVAC.",
        role: "Maintenance contractor",
        image: "/images/fm-team.jpg",
      },
      {
        title: "On The Wood restaurants",
        client: "On The Wood",
        division: "Food & Beverage",
        location: "Oman and Ajman, UAE",
        scope: "Restaurants serving Lebanese, Arabic and Mediterranean cuisine.",
        role: "Operator",
        image: "/images/fb-grill.jpg",
      },
      {
        title: "Property brokerage",
        client: "",
        division: "Real Estate",
        location: "Oman",
        scope: "Brokerage and property guidance tailored to each client.",
        role: "Broker",
        image: "/images/re-villa.jpg",
      },
    ],
    pendingTitle: "More case studies coming soon",
    pendingBody: "Further project references and client names will be added once approved by Al Danube.",
  },
  contact: {
    word: "CONTACT",
    title: "Contact us",
    intro: "Call, write or send an enquiry. Choose the division you need and our team will get back to you.",
    crumb: "Contact",
    routesPill: "Enquiry routes",
    routesTitle: "Who would you like to reach?",
    routeCta: "Send an enquiry",
  },
  legal: {
    draft: "Draft for review. This text must be checked and approved by Al Danube before publication.",
    updated: "Last updated: December 2026",
    privacy: {
      title: "Privacy Policy",
      sections: [
        { h: "Who we are", p: "This website is operated by Al Danube Trading & Technical Services LLC, P.O. Box 198, P.C. 118, Muscat, Sultanate of Oman." },
        { h: "What we collect", p: "When you send an enquiry we collect the details you enter: your name, company, email address, phone number, the division you choose and your message." },
        { h: "How we use it", p: "We use these details only to reply to your enquiry and to follow up on it. We do not sell your details or use them for unrelated marketing." },
        { h: "How long we keep it", p: "We keep enquiry details only as long as needed to handle your request and meet our legal obligations." },
        { h: "Your choices", p: "You can ask us to see, correct or delete the details we hold about you by writing to info@aldanubeoman.com." },
      ],
    },
    terms: {
      title: "Terms & Conditions",
      sections: [
        { h: "Using this website", p: "This website provides general information about Al Danube and its divisions. By using it you agree to these terms." },
        { h: "Information on this site", p: "We try to keep information accurate and up to date, but it is provided for general guidance and may change without notice." },
        { h: "Images", p: "Some photographs on this website are illustrative and may not show Al Danube's own projects, properties or staff." },
        { h: "Contact", p: "Questions about these terms can be sent to info@aldanubeoman.com." },
      ],
    },
  },
  notFound: {
    title: "This page could not be found.",
    body: "The link may be out of date, or the page may have moved.",
    home: "Back to the homepage",
  },
};

const ar: typeof en = {
  about: {
    word: "من نحن",
    title: "عن الدانوب",
    intro: "شركة مقرها مسقط تأسست عام 2004، تعمل في إدارة المرافق ومستر فكس والدانوب تك والعقارات والأغذية والمشروبات.",
    crumb: "من نحن",
    overviewPill: "نظرة عامة",
    overviewLead: "تأسست شركة الدانوب للتجارة والخدمات الفنية ش.م.م عام 2004، وتعمل في خمسة مجالات.",
    overviewRest:
      " يخدم كل من قطاع إدارة المرافق ومستر فكس والدانوب تك والعقارات والأغذية والمشروبات عملاءه، مع فريق إداري واحد وأسلوب عمل واحد: حلول مخصّصة بتكلفة تنافسية وعلاقات طويلة الأمد.",
    storyPill: "ما نقوم به اليوم",
    storyTitle: "شركة واحدة، خمسة أعمال",
    story: [
      { label: "2004", title: "التأسيس في مسقط", body: "تأسست شركة الدانوب للتجارة والخدمات الفنية ش.م.م في سلطنة عُمان." },
      {
        label: "FM",
        title: "إدارة المرافق",
        body: "صيانة الأنظمة الكهربائية والميكانيكية والسباكة والتكييف، بما في ذلك عقود الصيانة السنوية للفلل والشقق في الموج مسقط.",
      },
      { label: "FIX", title: "مستر فكس", body: "خدمات إصلاح وصيانة منزلية عند الطلب للمنازل والمكاتب." },
      { label: "TECH", title: "الدانوب تك", body: "تقنية الدانوب: أنظمة المنزل والمكتب الذكي، من الأتمتة إلى الأمن." },
      { label: "RE", title: "العقارات", body: "وساطة عقارية مستندة إلى معرفة السوق المحلي وقوانينه وأنظمته." },
      {
        label: "F&B",
        title: "الأغذية والمشروبات",
        body: "مطاعم «أون ذا وود» في سلطنة عُمان وعجمان بالإمارات، وتقدّم المأكولات اللبنانية والعربية والمتوسطية.",
      },
    ],
    peoplePill: "القيادة",
    peopleTitle: "المالك والإدارة",
    ownerName: "اسم المالك",
    ownerRole: "المالك والمدير العام",
    ownerBio: "ستظهر هنا نبذة قصيرة عن المالك وخبرته ودوره في بناء الدانوب منذ عام 2004.",
    peopleBody: "يدير الدانوب فريق إداري محترف وكوادر متحمسة. ستُنشر نبذات القيادة والهيكل التنظيمي هنا بعد اعتمادها من الشركة.",
    peopleNote: "بانتظار الاعتماد",
  },
  projects: {
    word: "المشاريع",
    title: "المشاريع والخبرات",
    intro: "مختارات من أعمال قطاعاتنا في سلطنة عُمان والإمارات.",
    crumb: "المشاريع",
    lead: "يقوم عملنا على علاقات طويلة الأمد.",
    rest: " نعمل مع عملاء في سلطنة عُمان والإمارات، وقد استمر كثير من هذه العلاقات لسنوات. فيما يلي مختارات من خبراتنا حسب كل قطاع.",
    labels: { division: "القطاع", location: "الموقع", scope: "نطاق العمل", role: "دورنا" },
    items: [
      {
        title: "عقود الصيانة السنوية",
        client: "الموج مسقط",
        division: "إدارة المرافق",
        location: "مسقط، سلطنة عُمان",
        scope: "صيانة سنوية للفلل والشقق: الكهرباء والميكانيكا والسباكة والتكييف.",
        role: "مقاول الصيانة",
        image: "/images/fm-team.jpg",
      },
      {
        title: "مطاعم أون ذا وود",
        client: "أون ذا وود",
        division: "الأغذية والمشروبات",
        location: "سلطنة عُمان وعجمان، الإمارات",
        scope: "مطاعم تقدّم المأكولات اللبنانية والعربية والمتوسطية.",
        role: "المشغّل",
        image: "/images/fb-grill.jpg",
      },
      {
        title: "الوساطة العقارية",
        client: "",
        division: "العقارات",
        location: "سلطنة عُمان",
        scope: "وساطة وإرشاد عقاري مصمّم لكل عميل.",
        role: "الوسيط",
        image: "/images/re-villa.jpg",
      },
    ],
    pendingTitle: "المزيد من دراسات الحالة قريبًا",
    pendingBody: "ستُضاف مراجع مشاريع وأسماء عملاء إضافية بعد اعتمادها من الدانوب.",
  },
  contact: {
    word: "تواصل",
    title: "تواصل معنا",
    intro: "اتصل بنا أو راسلنا أو أرسل استفسارًا. اختر القطاع الذي تحتاجه وسيتواصل معك فريقنا.",
    crumb: "تواصل معنا",
    routesPill: "قنوات الاستفسار",
    routesTitle: "بمن تودّ التواصل؟",
    routeCta: "أرسل استفسارًا",
  },
  legal: {
    draft: "مسودة للمراجعة. يجب أن تراجع الدانوب هذا النص وتعتمده قبل النشر.",
    updated: "آخر تحديث: ديسمبر 2026",
    privacy: {
      title: "سياسة الخصوصية",
      sections: [
        { h: "من نحن", p: "يدير هذا الموقع شركة الدانوب للتجارة والخدمات الفنية ش.م.م، ص.ب 198، الرمز البريدي 118، مسقط، سلطنة عُمان." },
        { h: "ما الذي نجمعه", p: "عند إرسال استفسار نجمع البيانات التي تُدخلها: الاسم والشركة والبريد الإلكتروني ورقم الهاتف والقطاع المختار ورسالتك." },
        { h: "كيف نستخدمها", p: "نستخدم هذه البيانات فقط للرد على استفسارك ومتابعته، ولا نبيعها أو نستخدمها لأغراض تسويقية غير ذات صلة." },
        { h: "مدة الاحتفاظ", p: "نحتفظ ببيانات الاستفسار فقط للمدة اللازمة لمعالجة طلبك والوفاء بالتزاماتنا القانونية." },
        { h: "خياراتك", p: "يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها بمراسلتنا على info@aldanubeoman.com." },
      ],
    },
    terms: {
      title: "الشروط والأحكام",
      sections: [
        { h: "استخدام الموقع", p: "يقدّم هذا الموقع معلومات عامة عن الدانوب وقطاعاتها، وباستخدامه فإنك توافق على هذه الشروط." },
        { h: "المعلومات في الموقع", p: "نسعى لإبقاء المعلومات دقيقة ومحدّثة، لكنها مقدّمة للإرشاد العام وقد تتغير دون إشعار." },
        { h: "الصور", p: "بعض الصور في هذا الموقع توضيحية وقد لا تُظهر مشاريع الدانوب أو عقاراتها أو موظفيها." },
        { h: "التواصل", p: "يمكن إرسال الأسئلة حول هذه الشروط إلى info@aldanubeoman.com." },
      ],
    },
  },
  notFound: {
    title: "تعذّر العثور على هذه الصفحة.",
    body: "قد يكون الرابط قديمًا أو ربما نُقلت الصفحة.",
    home: "العودة إلى الصفحة الرئيسية",
  },
};

export const extra = { en, ar };
export type Extra = typeof en;
