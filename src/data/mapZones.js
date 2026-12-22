// Schematic airport map. Coordinates are in a 1000 x 620 viewBox.

export const mapZones = [
  {
    id: 'runway',
    type: 'runway',
    name: { en: 'Runway 09/27', ar: 'المدرج 09/27' },
    x: 40,
    y: 34,
    w: 920,
    h: 46,
    rx: 8,
    info: {
      desc: { en: 'Two parallel runways serve the airport. Runway 09/27 handles most widebody departures.', ar: 'مدرجان متوازيان يخدمان المطار. ويستقبل المدرج 09/27 معظم المغادرات العريضة.' },
      facts: [
        { k: { en: 'Length', ar: 'الطول' }, v: '4,100 m' },
        { k: { en: 'Use', ar: 'الاستخدام' }, v: { en: 'Departures, widebody', ar: 'المغادرة، طائرات عريضة' } },
      ],
    },
  },
  {
    id: 't1',
    type: 'terminal',
    name: { en: 'Terminal 1 · Al Noor', ar: 'الصالة 1 · النور' },
    x: 40,
    y: 120,
    w: 170,
    h: 150,
    rx: 14,
    info: {
      desc: { en: 'International full-service carriers to the Gulf, Levant and North Africa. 28 gates.', ar: 'شركات خدمات كاملة إلى الخليج والشام وشمال أفريقيا. 28 بوابة.' },
      facts: [
        { k: { en: 'Gates', ar: 'البوابات' }, v: 'A1–A28' },
        { k: { en: 'Walk from security', ar: 'المشي من الأمن' }, v: '4–9 min' },
        { k: { en: 'Rail', ar: 'القطار' }, v: { en: 'AZURA Express · 4 min to T3', ar: 'أزورا إكسبريس · 4 دقائق إلى الصالة 3' } },
      ],
    },
  },
  {
    id: 't2',
    type: 'terminal',
    name: { en: 'Terminal 2 · Marjan', ar: 'الصالة 2 · مرجان' },
    x: 240,
    y: 120,
    w: 200,
    h: 150,
    rx: 14,
    info: {
      desc: { en: 'Europe and the Americas. 24 gates and the shortest security-to-gate walk.', ar: 'أوروبا والأمريكتان. 24 بوابة وأقصر مسافة من الأمن إلى البوابة.' },
      facts: [
        { k: { en: 'Gates', ar: 'البوابات' }, v: 'B1–B24' },
        { k: { en: 'Walk from security', ar: 'المشي من الأمن' }, v: '3–11 min' },
        { k: { en: 'Rail', ar: 'القطار' }, v: { en: 'Metro line 3 · 6 min to T3', ar: 'المترو 3 · 6 دقائق إلى الصالة 3' } },
      ],
    },
  },
  {
    id: 't3',
    type: 'terminal',
    name: { en: 'Terminal 3 · Oasis', ar: 'الصالة 3 · الواحة' },
    x: 480,
    y: 106,
    w: 236,
    h: 210,
    rx: 16,
    info: {
      desc: { en: 'The hub: 34 gates, the national carrier, the largest duty free hall and the rail station underneath.', ar: 'المركز: 34 بوابة، والناقل الوطني، وأكبر صالة تجارة حرة، ومحطة القطار أسفل المبنى.' },
      facts: [
        { k: { en: 'Gates', ar: 'البوابات' }, v: 'C1–C34' },
        { k: { en: 'Walk from security', ar: 'المشي من الأمن' }, v: '6–14 min' },
        { k: { en: 'Rail', ar: 'القطار' }, v: { en: 'AZURA Express and metro, level 0', ar: 'أزورا إكسبريس والمترو، الطابق 0' } },
      ],
    },
  },
  {
    id: 't4',
    type: 'terminal',
    name: { en: 'Terminal 4 · Sidra', ar: 'الصالة 4 · سدرة' },
    x: 790,
    y: 120,
    w: 170,
    h: 140,
    rx: 14,
    info: {
      desc: { en: 'Satellite terminal for long-haul widebodies, reached by an automated people mover in four minutes.', ar: 'صالة تابعة للرحلات العريضة، يُوصل إليها بقطار آلي في أربع دقائق.' },
      facts: [
        { k: { en: 'Gates', ar: 'البوابات' }, v: 'D1–D18' },
        { k: { en: 'People mover', ar: 'القطار الآلي' }, v: { en: '4 min from T3', ar: '4 دقائق من الصالة 3' } },
        { k: { en: 'Landside access', ar: 'الوصول قبل الأمن' }, v: { en: 'None', ar: 'لا يوجد' } },
      ],
    },
  },
  {
    id: 't5',
    type: 'terminal',
    name: { en: 'Terminal 5 · Nakhla', ar: 'الصالة 5 · نخلة' },
    x: 480,
    y: 410,
    w: 200,
    h: 140,
    rx: 14,
    info: {
      desc: { en: 'Low-cost and regional carriers, 16 gates, a late-night food hall and the shortest kerb-to-gate walk.', ar: 'شركات اقتصادية وإقليمية، 16 بوابة، وصالة طعام ليلية، وأقصر مسافة من الرصيف إلى البوابة.' },
      facts: [
        { k: { en: 'Gates', ar: 'البوابات' }, v: 'E1–E16' },
        { k: { en: 'Walk from kerb', ar: 'المشي من الرصيف' }, v: '3–6 min' },
        { k: { en: 'Bus', ar: 'الحافلة' }, v: { en: 'Stands 1 and 5', ar: 'الموقفان 1 و5' } },
      ],
    },
  },
  {
    id: 'p1',
    type: 'parking',
    name: { en: 'Car park P1 · short stay', ar: 'موقف P1 · قصير الأمد' },
    x: 40,
    y: 320,
    w: 120,
    h: 74,
    rx: 12,
    info: {
      desc: { en: 'Covered short-stay parking for Terminal 1, two minutes from the departures hall.', ar: 'موقف مغطى قصير الأمد للصالة 1، على دقيقتين من صالة المغادرة.' },
      facts: [
        { k: { en: 'Spaces', ar: 'المواقف' }, v: '420' },
        { k: { en: 'Walk', ar: 'المشي' }, v: '2 min' },
        { k: { en: 'Height limit', ar: 'حد الارتفاع' }, v: '2.1 m' },
      ],
    },
  },
  {
    id: 'p3',
    type: 'parking',
    name: { en: 'Car park P3 · long stay', ar: 'موقف P3 · طويل الأمد' },
    x: 186,
    y: 320,
    w: 150,
    h: 74,
    rx: 12,
    info: {
      desc: { en: 'Long-stay parking with a shuttle every eight minutes to Terminals 2 and 3.', ar: 'موقف طويل الأمد بحافلة كل ثماني دقائق إلى الصالتين 2 و3.' },
      facts: [
        { k: { en: 'Spaces', ar: 'المواقف' }, v: '1,900' },
        { k: { en: 'Shuttle', ar: 'الحافلة' }, v: { en: 'Every 8 min', ar: 'كل 8 دقائق' } },
        { k: { en: 'Ride-hail zone', ar: 'منطقة تطبيقات النقل' }, v: 'P3' },
      ],
    },
  },
  {
    id: 'p5',
    type: 'parking',
    name: { en: 'Car park P5 · short stay', ar: 'موقف P5 · قصير الأمد' },
    x: 340,
    y: 410,
    w: 116,
    h: 74,
    rx: 12,
    info: {
      desc: { en: 'Short-stay parking for Terminal 5 under the solar canopy, with 40 ride-hail spaces.', ar: 'موقف قصير الأمد للصالة 5 تحت المظلة الشمسية، مع 40 موقفًا لتطبيقات النقل.' },
      facts: [
        { k: { en: 'Spaces', ar: 'المواقف' }, v: '420 under canopy' },
        { k: { en: 'Walk', ar: 'المشي' }, v: '2 min' },
        { k: { en: 'Ride-hail zone', ar: 'منطقة تطبيقات النقل' }, v: 'P5' },
      ],
    },
  },
  {
    id: 'rail',
    type: 'rail',
    name: { en: 'Rail station', ar: 'محطة القطار' },
    x: 498,
    y: 336,
    w: 200,
    h: 54,
    rx: 12,
    info: {
      desc: { en: 'AZURA Express and Metro Line 3, directly below Terminal 3 at level 0.', ar: 'أزورا إكسبريس وخط المترو 3، أسفل الصالة 3 مباشرة في الطابق 0.' },
      facts: [
        { k: { en: 'To Central Station', ar: 'إلى المحطة المركزية' }, v: '24 min' },
        { k: { en: 'Frequency', ar: 'التكرار' }, v: { en: 'Every 6–10 min', ar: 'كل 6–10 دقائق' } },
        { k: { en: 'Fare', ar: 'الأجرة' }, v: 'from $2.50' },
      ],
    },
  },
  {
    id: 'hotel',
    type: 'hotel',
    name: { en: 'Airport hotel', ar: 'فندق المطار' },
    x: 790,
    y: 320,
    w: 170,
    h: 120,
    rx: 14,
    info: {
      desc: { en: '88 rooms landside, a 24-hour gym and a day-use rate for connections over six hours.', ar: '88 غرفة قبل الأمن، وصالة رياضية 24 ساعة، وسعر استخدام نهاري للتحويلات التي تتجاوز ست ساعات.' },
      facts: [
        { k: { en: 'Rooms', ar: 'الغرف' }, v: '88' },
        { k: { en: 'Walk to T3', ar: 'المشي إلى الصالة 3' }, v: '9 min' },
        { k: { en: 'Day use', ar: 'الاستخدام النهاري' }, v: { en: '6-hour blocks', ar: 'فترات 6 ساعات' } },
      ],
    },
  },
  {
    id: 'bus',
    type: 'service',
    name: { en: 'Bus & coach station', ar: 'محطة الحافلات' },
    x: 186,
    y: 410,
    w: 150,
    h: 74,
    rx: 12,
    info: {
      desc: { en: 'City routes 41 and 62, the night bus and regional coaches.', ar: 'خطا المدينة 41 و62، وحافلة الليل، والحافلات الإقليمية.' },
      facts: [
        { k: { en: 'Stands', ar: 'المواقف' }, v: '1–6' },
        { k: { en: 'Night bus', ar: 'حافلة الليل' }, v: { en: 'N1 hourly', ar: 'N1 كل ساعة' } },
      ],
    },
  },
  {
    id: 'cargo',
    type: 'service',
    name: { en: 'Cargo & logistics', ar: 'الشحن والخدمات اللوجستية' },
    x: 40,
    y: 410,
    w: 120,
    h: 74,
    rx: 12,
    info: {
      desc: { en: 'Freight handling, customs brokers and the perishables centre, west of the passenger terminals.', ar: 'مناولة الشحن ووسطاء الجمارك ومركز المواد سريعة التلف، غرب صالات المسافرين.' },
      facts: [
        { k: { en: 'Access', ar: 'الوصول' }, v: { en: 'Staff and freight only', ar: 'للعاملين والشحن فقط' } },
        { k: { en: 'Customs', ar: 'الجمارك' }, v: { en: '24 hours', ar: '24 ساعة' } },
      ],
    },
  },
];

export const railLine = [
  { x: 125, y: 270 },
  { x: 340, y: 270 },
  { x: 598, y: 336 },
];

export const peopleMover = [
  { x: 716, y: 190 },
  { x: 790, y: 190 },
];
