export const departments = [
  { id: 'all', name: { en: 'All departments', ar: 'كل الإدارات' } },
  { id: 'operations', name: { en: 'Operations', ar: 'التشغيل' } },
  { id: 'guest', name: { en: 'Guest experience', ar: 'تجربة الضيوف' } },
  { id: 'security', name: { en: 'Security', ar: 'الأمن' } },
  { id: 'engineering', name: { en: 'Engineering', ar: 'الهندسة' } },
  { id: 'commercial', name: { en: 'Commercial', ar: 'التجاري' } },
  { id: 'digital', name: { en: 'Digital & data', ar: 'الرقمي والبيانات' } },
  { id: 'people', name: { en: 'People & culture', ar: 'الموارد البشرية' } },
];

export const roles = [
  {
    id: 'duty-manager-t3',
    title: { en: 'Duty Terminal Manager, Terminal 3', ar: 'مدير مناوبة الصالة 3' },
    dept: 'operations',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Terminal 3 · shift pattern', ar: 'الصالة 3 · نظام مناوبات' },
    experience: { en: '5+ years in airport or airline operations', ar: '5 سنوات أو أكثر في تشغيل المطارات أو شركات الطيران' },
    summary: {
      en: 'Run the terminal floor on a rotating shift: gate allocation, disruption recovery and the daily handover to the next duty team.',
      ar: 'إدارة أرضية الصالة في مناوبات متغيرة: توزيع البوابات، ومعالجة الاضطرابات، وتسليم المناوبة لفريق العمل التالي.',
    },
    duties: [
      { en: 'Lead the terminal control room during peak and disruption', ar: 'قيادة غرفة التحكم في الصالة خلال الذروة والاضطرابات' },
      { en: 'Coordinate with airlines, ground handlers and immigration', ar: 'التنسيق مع الشركات ومناولي الأرض والجوازات' },
      { en: 'Own the daily capacity plan for 34 gates', ar: 'مسؤولية خطة السعة اليومية لـ34 بوابة' },
    ],
    skills: [
      { en: 'Incident command', ar: 'قيادة الحوادث' },
      { en: 'Resource planning', ar: 'تخطيط الموارد' },
      { en: 'Clear radio communication', ar: 'تواصل واضح عبر اللاسلكي' },
    ],
  },
  {
    id: 'guest-services-lead',
    title: { en: 'Guest Services Team Leader', ar: 'قائد فريق خدمات الضيوف' },
    dept: 'guest',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Terminal 1 · arrivals', ar: 'الصالة 1 · الوصول' },
    experience: { en: '2+ years leading a front-of-house team', ar: 'سنتان أو أكثر في قيادة فريق استقبال' },
    summary: {
      en: 'Lead a team of eleven on the arrivals floor, from meeting passengers to solving the problems that do not fit a script.',
      ar: 'قيادة فريق من أحد عشر شخصًا في طابق الوصول، من استقبال المسافرين إلى حل ما لا تدخله النصوص الجاهزة.',
    },
    duties: [
      { en: 'Set the daily rota and cover gaps', ar: 'إعداد الجدول اليومي وتغطية النقص' },
      { en: 'Handle escalations from the information desk', ar: 'التعامل مع الحالات المحوّلة من مكتب المعلومات' },
      { en: 'Coach new starters through their first month', ar: 'تدريب الموظفين الجدد خلال شهرهم الأول' },
    ],
    skills: [
      { en: 'Arabic and English', ar: 'العربية والإنجليزية' },
      { en: 'Calm under pressure', ar: 'هدوء تحت الضغط' },
      { en: 'Team coaching', ar: 'تدريب الفريق' },
    ],
  },
  {
    id: 'security-officer',
    title: { en: 'Security Screening Officer', ar: 'ضابط تفتيش أمني' },
    dept: 'security',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'All terminals · shift pattern', ar: 'كل الصالات · نظام مناوبات' },
    experience: { en: 'Training provided; certification required within 90 days', ar: 'التدريب متوفر؛ الشهادة مطلوبة خلال 90 يومًا' },
    summary: {
      en: 'Screen passengers and bags at the security lanes, with a focus on consistency and on explaining the process to people who are nervous.',
      ar: 'تفتيش المسافرين والحقائب في ممرات الأمن، مع التركيز على الثبات وشرح الإجراء لمن يشعر بالتوتر.',
    },
    duties: [
      { en: 'Operate X-ray and body scanners', ar: 'تشغيل أجهزة الأشعة والماسحات' },
      { en: 'Resolve alarms by hand search, respectfully', ar: 'حل الإنذارات بالتفتيش اليدوي باحترام' },
      { en: 'Record and report prohibited items', ar: 'تسجيل المواد الممنوعة والإبلاغ عنها' },
    ],
    skills: [
      { en: 'Attention to detail', ar: 'دقة الانتباه' },
      { en: 'Composure', ar: 'رباطة جأش' },
      { en: 'Clear instruction giving', ar: 'إعطاء تعليمات واضحة' },
    ],
  },
  {
    id: 'baggage-engineer',
    title: { en: 'Baggage Systems Engineer', ar: 'مهندس أنظمة الأمتعة' },
    dept: 'engineering',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Terminal 3 · baggage hall', ar: 'الصالة 3 · صالة الأمتعة' },
    experience: { en: '3+ years with conveyor or sortation systems', ar: '3 سنوات أو أكثر مع أنظمة السيور والفرز' },
    summary: {
      en: 'Keep 32 kilometres of conveyor and two sortation systems running, and find the fault before it becomes a delayed bag.',
      ar: 'الحفاظ على 32 كيلومترًا من السيور ونظامي فرز، واكتشاف العطل قبل أن يصبح حقيبة متأخرة.',
    },
    duties: [
      { en: 'Run preventive maintenance on the sortation line', ar: 'تنفيذ الصيانة الوقائية لخط الفرز' },
      { en: 'Diagnose faults with the control team', ar: 'تشخيص الأعطال مع فريق التحكم' },
      { en: 'Document every intervention', ar: 'توثيق كل تدخل' },
    ],
    skills: [
      { en: 'PLC and SCADA', ar: 'PLC وSCADA' },
      { en: 'Mechanical fault finding', ar: 'تحديد الأعطال الميكانيكية' },
      { en: 'Safe systems of work', ar: 'أنظمة العمل الآمنة' },
    ],
  },
  {
    id: 'retail-partnerships',
    title: { en: 'Retail Partnerships Manager', ar: 'مدير شراكات التجزئة' },
    dept: 'commercial',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Airport offices · hybrid', ar: 'مكاتب المطار · عمل مرن' },
    experience: { en: '4+ years in retail leasing or brand partnerships', ar: '4 سنوات أو أكثر في تأجير التجزئة أو شراكات العلامات' },
    summary: {
      en: 'Look after 80+ retail and food tenants, from lease renewals to the performance reviews that decide who stays.',
      ar: 'رعاية أكثر من 80 مستأجرًا في التجزئة والطعام، من تجديد العقود إلى مراجعات الأداء التي تحدد من يبقى.',
    },
    duties: [
      { en: 'Own the tenant performance review cycle', ar: 'مسؤولية دورة مراجعة أداء المستأجرين' },
      { en: 'Negotiate renewals with the commercial team', ar: 'التفاوض على التجديدات مع الفريق التجاري' },
      { en: 'Bring new regional brands into the terminals', ar: 'جذب علامات إقليمية جديدة إلى الصالات' },
    ],
    skills: [
      { en: 'Commercial negotiation', ar: 'تفاوض تجاري' },
      { en: 'Retail analytics', ar: 'تحليلات التجزئة' },
      { en: 'Relationship management', ar: 'إدارة العلاقات' },
    ],
  },
  {
    id: 'product-designer',
    title: { en: 'Product Designer, Passenger Apps', ar: 'مصمم منتج، تطبيقات المسافرين' },
    dept: 'digital',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Airport offices · hybrid', ar: 'مكاتب المطار · عمل مرن' },
    experience: { en: '3+ years designing consumer products', ar: '3 سنوات أو أكثر في تصميم منتجات للمستهلك' },
    summary: {
      en: 'Design the screens passengers use on the day they travel: flight status, wayfinding, parking and assistance requests.',
      ar: 'تصميم الشاشات التي يستخدمها المسافرون يوم السفر: حالة الرحلات، والإرشاد، والمواقف، وطلبات المساعدة.',
    },
    duties: [
      { en: 'Own flows from research to shipped interface', ar: 'مسؤولية المسارات من البحث إلى الواجهة المنشورة' },
      { en: 'Design in Arabic and English from the start', ar: 'التصميم بالعربية والإنجليزية من البداية' },
      { en: 'Test with passengers in the terminals', ar: 'الاختبار مع المسافرين في الصالات' },
    ],
    skills: [
      { en: 'Interaction design', ar: 'تصميم التفاعل' },
      { en: 'Bilingual typography', ar: 'طباعة ثنائية اللغة' },
      { en: 'Prototyping', ar: 'النماذج الأولية' },
    ],
  },
  {
    id: 'data-analyst',
    title: { en: 'Operations Data Analyst', ar: 'محلل بيانات تشغيلية' },
    dept: 'digital',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Airport offices', ar: 'مكاتب المطار' },
    experience: { en: '2+ years with SQL and dashboarding', ar: 'سنتان أو أكثر مع SQL ولوحات المعلومات' },
    summary: {
      en: 'Turn gate, queue and baggage data into the weekly picture that the operations team plans from.',
      ar: 'تحويل بيانات البوابات والطوابير والأمتعة إلى الصورة الأسبوعية التي يخطط منها فريق التشغيل.',
    },
    duties: [
      { en: 'Maintain the queue-time and gate-use models', ar: 'صيانة نماذج أوقات الانتظار واستخدام البوابات' },
      { en: 'Publish the weekly operations review', ar: 'نشر مراجعة التشغيل الأسبوعية' },
      { en: 'Work with the control room on live dashboards', ar: 'العمل مع غرفة التحكم على لوحات مباشرة' },
    ],
    skills: [
      { en: 'SQL', ar: 'SQL' },
      { en: 'Data visualisation', ar: 'تمثيل البيانات' },
      { en: 'Operational curiosity', ar: 'فضول تشغيلي' },
    ],
  },
  {
    id: 'assistance-coordinator',
    title: { en: 'Special Assistance Coordinator', ar: 'منسق مساعدة خاصة' },
    dept: 'guest',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Terminal 3 · assistance desk', ar: 'الصالة 3 · مكتب المساعدة' },
    experience: { en: 'Experience in care or accessible travel services', ar: 'خبرة في خدمات الرعاية أو السفر الميسر' },
    summary: {
      en: 'Coordinate assistance requests from booking to seat, and make sure the promised help is actually waiting when the passenger arrives.',
      ar: 'تنسيق طلبات المساعدة من الحجز حتى المقعد، والتأكد من أن المساعدة الموعودة موجودة فعلًا عند وصول المسافر.',
    },
    duties: [
      { en: 'Own the daily assistance manifest', ar: 'مسؤولية كشف المساعدة اليومي' },
      { en: 'Brief the assistance teams each shift', ar: 'إحاطة فرق المساعدة كل مناوبة' },
      { en: 'Follow up every complaint the same day', ar: 'متابعة كل شكوى في اليوم نفسه' },
    ],
    skills: [
      { en: 'Empathy and patience', ar: 'تعاطف وصبر' },
      { en: 'Process discipline', ar: 'انضباط في الإجراءات' },
      { en: 'Arabic and English', ar: 'العربية والإنجليزية' },
    ],
  },
  {
    id: 'sustainability-lead',
    title: { en: 'Sustainability Programme Lead', ar: 'قائد برنامج الاستدامة' },
    dept: 'engineering',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Airport offices · hybrid', ar: 'مكاتب المطار · عمل مرن' },
    experience: { en: '5+ years in energy or environmental programmes', ar: '5 سنوات أو أكثر في برامج الطاقة أو البيئة' },
    summary: {
      en: 'Run the airport’s energy and waste programmes, including the solar canopy rollout and the water recovery plan.',
      ar: 'إدارة برامج الطاقة والنفايات في المطار، بما فيها نشر المظلات الشمسية وخطة استعادة المياه.',
    },
    duties: [
      { en: 'Own the annual energy reduction plan', ar: 'مسؤولية خطة خفض الطاقة السنوية' },
      { en: 'Report progress to the airport board', ar: 'رفع تقارير التقدم لمجلس المطار' },
      { en: 'Work with tenants on shared targets', ar: 'العمل مع المستأجرين على أهداف مشتركة' },
    ],
    skills: [
      { en: 'Energy modelling', ar: 'نمذجة الطاقة' },
      { en: 'Programme management', ar: 'إدارة البرامج' },
      { en: 'Stakeholder reporting', ar: 'تقارير لأصحاب المصلحة' },
    ],
  },
  {
    id: 'people-partner',
    title: { en: 'People Partner, Operations', ar: 'شريك موارد بشرية، التشغيل' },
    dept: 'people',
    type: { en: 'Full-time', ar: 'دوام كامل' },
    location: { en: 'Airport offices · terminals', ar: 'مكاتب المطار · الصالات' },
    experience: { en: '3+ years in HR partnering for shift teams', ar: '3 سنوات أو أكثر كشريك موارد بشرية لفرق مناوبات' },
    summary: {
      en: 'Support the teams who work nights, weekends and holidays, with rosters, wellbeing and the small fixes that keep people.',
      ar: 'دعم الفرق التي تعمل ليلًا وفي عطلات نهاية الأسبوع والأعياد، بالجداول والرفاهية والإصلاحات الصغيرة التي تُبقي الناس.',
    },
    duties: [
      { en: 'Advise managers on shift-based people issues', ar: 'إرشاد المديرين في قضايا فرق المناوبات' },
      { en: 'Run the seasonal wellbeing programme', ar: 'إدارة برنامج الرفاهية الموسمي' },
      { en: 'Keep the rosters fair and published early', ar: 'إبقاء الجداول عادلة ومنشورة مبكرًا' },
    ],
    skills: [
      { en: 'Employee relations', ar: 'علاقات الموظفين' },
      { en: 'Coaching', ar: 'تدريب' },
      { en: 'HR analytics', ar: 'تحليلات الموارد البشرية' },
    ],
  },
];

export const roleById = (id) => roles.find((r) => r.id === id);
