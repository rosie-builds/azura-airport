export const railServices = [
  {
    id: 'express',
    name: { en: 'AZURA Express', ar: 'أزورا إكسبريس' },
    desc: { en: 'Non-stop to Central Station, every 10 minutes, from platforms 1 and 2 below Terminal 3.', ar: 'مباشر إلى المحطة المركزية، كل ١٠ دقائق، من الرصيفين ١ و٢ أسفل الصالة ٣.' },
    journey: '24 min',
    fare: 6,
    frequency: '10 min',
    stops: [
      { en: 'Terminal 1', ar: 'الصالة ١' },
      { en: 'Terminal 3', ar: 'الصالة ٣' },
      { en: 'Central Station', ar: 'المحطة المركزية' },
    ],
    first: '04:50',
    last: '01:10',
  },
  {
    id: 'metro',
    name: { en: 'Metro Line 3', ar: 'خط المترو ٣' },
    desc: { en: 'City metro with eight stops, calling at the exhibition centre and the old town.', ar: 'مترو المدينة بثماني محطات، يمر بمركز المعارض والمدينة القديمة.' },
    journey: '31 min',
    fare: 2.5,
    frequency: '6 min',
    stops: [
      { en: 'Terminal 1', ar: 'الصالة ١' },
      { en: 'Terminal 2', ar: 'الصالة ٢' },
      { en: 'Exhibition Centre', ar: 'مركز المعارض' },
      { en: 'Old Town', ar: 'المدينة القديمة' },
    ],
    first: '05:10',
    last: '00:40',
  },
  {
    id: 'regional',
    name: { en: 'Regional Rail R4', ar: 'قطار R4 الإقليمي' },
    desc: { en: 'Twice hourly to the northern towns, with bicycle space in the last carriage.', ar: 'كل نصف ساعة إلى البلدات الشمالية، مع مساحة للدراجات في العربة الأخيرة.' },
    journey: '48 min',
    fare: 4,
    frequency: '30 min',
    stops: [
      { en: 'Terminal 3', ar: 'الصالة ٣' },
      { en: 'North Gate', ar: 'البوابة الشمالية' },
      { en: 'Harbour', ar: 'الميناء' },
    ],
    first: '05:30',
    last: '23:20',
  },
];

export function nextTrains(now = new Date()) {
  const out = [];
  railServices.forEach((s, si) => {
    const step = s.id === 'express' ? 10 : s.id === 'metro' ? 6 : 30;
    const base = new Date(now);
    base.setSeconds(0, 0);
    const m = base.getMinutes();
    const next = new Date(base);
    next.setMinutes(m + (step - (m % step)));
    for (let i = 0; i < 3; i++) {
      const t = new Date(next.getTime() + i * step * 60000);
      out.push({
        id: `${s.id}-${i}`,
        service: s,
        time: t,
        platform: s.id === 'express' ? (si % 2 === 0 ? '1' : '2') : s.id === 'metro' ? '3' : '4',
      });
    }
  });
  return out.sort((a, b) => a.time - b.time);
}

export const destinations = [
  { id: 'old-town', name: { en: 'Old Town', ar: 'المدينة القديمة' }, km: 14, minutes: 22, taxi: 18, metro: 2.5, note: { en: 'Best by metro line 3', ar: 'الأفضل بخط المترو ٣' } },
  { id: 'central', name: { en: 'Central Station', ar: 'المحطة المركزية' }, km: 19, minutes: 24, taxi: 24, metro: 6, note: { en: 'Non-stop by AZURA Express', ar: 'مباشر بقطار أزورا إكسبريس' } },
  { id: 'harbour', name: { en: 'Harbour district', ar: 'حي الميناء' }, km: 27, minutes: 33, taxi: 32, metro: 4, note: { en: 'Regional rail R4', ar: 'قطار R4 الإقليمي' } },
  { id: 'exhibition', name: { en: 'Exhibition Centre', ar: 'مركز المعارض' }, km: 11, minutes: 18, taxi: 15, metro: 2.5, note: { en: 'Two stops on line 3', ar: 'محطتان على الخط ٣' } },
  { id: 'university', name: { en: 'University quarter', ar: 'حي الجامعة' }, km: 22, minutes: 29, taxi: 27, metro: 3.5, note: { en: 'Metro plus a short walk', ar: 'المترو ثم مشي قصير' } },
  { id: 'north-gate', name: { en: 'North Gate', ar: 'البوابة الشمالية' }, km: 34, minutes: 38, taxi: 39, metro: 4, note: { en: 'Regional rail R4', ar: 'قطار R4 الإقليمي' } },
];

export const taxiInfo = [
  { terminal: 't1', point: { en: 'Outside door 4, arrivals level', ar: 'خارج الباب ٤، طابق الوصول' }, note: { en: 'Metered, card accepted', ar: 'بالعداد، وتُقبل البطاقات' } },
  { terminal: 't2', point: { en: 'Rank at level 0, follow the green line', ar: 'الموقف في الطابق ٠، اتبع الخط الأخضر' }, note: { en: 'Metered, card accepted', ar: 'بالعداد، وتُقبل البطاقات' } },
  { terminal: 't3', point: { en: 'Rank at level 0, west exit', ar: 'الموقف في الطابق ٠، المخرج الغربي' }, note: { en: 'Largest rank, shortest wait', ar: 'أكبر موقف وأقصر انتظار' } },
  { terminal: 't4', point: { en: 'No landside access: take the people mover to T3', ar: 'لا وصول للمركبات: استخدم القطار الآلي إلى الصالة ٣' }, note: { en: 'Add 6 minutes', ar: 'أضف ٦ دقائق' } },
  { terminal: 't5', point: { en: 'Outside door 2, arrivals', ar: 'خارج الباب ٢، الوصول' }, note: { en: 'Metered, card accepted', ar: 'بالعداد، وتُقبل البطاقات' } },
];

export const ridehail = [
  { zone: 'P2', terminal: 't2', note: { en: 'Level 0, spaces 1–40', ar: 'الطابق ٠، المواقف ١–٤٠' } },
  { zone: 'P3', terminal: 't3', note: { en: 'Level 1, follow the blue signs', ar: 'الطابق ١، اتبع اللوحات الزرقاء' } },
  { zone: 'P5', terminal: 't5', note: { en: 'Ground level, north end', ar: 'الطابق الأرضي، الطرف الشمالي' } },
];

export const busRoutes = [
  {
    id: '41',
    name: { en: 'Route 41 · City centre', ar: 'الخط ٤١ · وسط المدينة' },
    stop: { en: 'Bus stand 2 (T2) and stand 5 (T5)', ar: 'موقف ٢ (الصالة ٢) وموقف ٥ (الصالة ٥)' },
    every: '20 min',
    fare: 1.5,
    first: '05:00',
    last: '23:30',
  },
  {
    id: '62',
    name: { en: 'Route 62 · Coastal towns', ar: 'الخط ٦٢ · البلدات الساحلية' },
    stop: { en: 'Bus stand 5 (T5)', ar: 'موقف ٥ (الصالة ٥)' },
    every: '40 min',
    fare: 2,
    first: '06:00',
    last: '22:00',
  },
  {
    id: 'night',
    name: { en: 'Night bus N1 · Central Station', ar: 'حافلة الليل N1 · المحطة المركزية' },
    stop: { en: 'Bus stand 1 (T1) and stand 5 (T5)', ar: 'موقف ١ (الصالة ١) وموقف ٥ (الصالة ٥)' },
    every: '60 min',
    fare: 3,
    first: '23:00',
    last: '04:30',
  },
];

export const carHire = [
  { name: { en: 'Northline Cars', ar: 'نورثلاين' }, desk: { en: 'Arrivals hall, T3', ar: 'صالة الوصول، الصالة ٣' }, hours: '24 hours' },
  { name: { en: 'Coast Auto', ar: 'كوست أوتو' }, desk: { en: 'Arrivals hall, T1', ar: 'صالة الوصول، الصالة ١' }, hours: '06:00 – 23:00' },
  { name: { en: 'Meridian Mobility', ar: 'ميريديان موبيليتي' }, desk: { en: 'Arrivals hall, T2', ar: 'صالة الوصول، الصالة ٢' }, hours: '06:00 – 00:00' },
  { name: { en: 'Sidra Wheels', ar: 'سدرة ويلز' }, desk: { en: 'Car park P3, level 1', ar: 'الموقف P3، الطابق ١' }, hours: '24 hours' },
  { name: { en: 'City Fleet', ar: 'سيتي فليت' }, desk: { en: 'Arrivals hall, T5', ar: 'صالة الوصول، الصالة ٥' }, hours: '07:00 – 22:00' },
];

export const hotelShuttles = [
  { name: { en: 'AZURA Airport Hotel', ar: 'فندق مطار أزورا' }, stop: { en: 'T3, door 6 · every 15 min', ar: 'الصالة ٣، الباب ٦ · كل ١٥ دقيقة' } },
  { name: { en: 'Coastline Suites', ar: 'كوستلاين سويتس' }, stop: { en: 'T1, door 1 · every 30 min', ar: 'الصالة ١، الباب ١ · كل ٣٠ دقيقة' } },
  { name: { en: 'The Dune Resort', ar: 'منتجع الكثبان' }, stop: { en: 'T5, door 3 · every 40 min', ar: 'الصالة ٥، الباب ٣ · كل ٤٠ دقيقة' } },
];
