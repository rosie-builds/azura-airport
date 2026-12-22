// Deterministic demo flight board for a fictional airport.
// Times are generated relative to "now" so the board always looks live.

const airlines = [
  { code: 'EK', name: { en: 'Emirates', ar: 'طيران الإمارات' }, terminal: 't1' },
  { code: 'QR', name: { en: 'Qatar Airways', ar: 'القطرية' }, terminal: 't1' },
  { code: 'EY', name: { en: 'Etihad Airways', ar: 'الاتحاد' }, terminal: 't1' },
  { code: 'SV', name: { en: 'Saudia', ar: 'السعودية' }, terminal: 't1' },
  { code: 'RJ', name: { en: 'Royal Jordanian', ar: 'الملكية الأردنية' }, terminal: 't1' },
  { code: 'GF', name: { en: 'Gulf Air', ar: 'طيران الخليج' }, terminal: 't1' },
  { code: 'KU', name: { en: 'Kuwait Airways', ar: 'الكويتية' }, terminal: 't1' },
  { code: 'WY', name: { en: 'Oman Air', ar: 'العمانية' }, terminal: 't1' },
  { code: 'BA', name: { en: 'British Airways', ar: 'بريتيش إيرويز' }, terminal: 't2' },
  { code: 'LH', name: { en: 'Lufthansa', ar: 'لوفتهانزا' }, terminal: 't2' },
  { code: 'AF', name: { en: 'Air France', ar: 'إير فرانس' }, terminal: 't2' },
  { code: 'KL', name: { en: 'KLM', ar: 'كي إل إم' }, terminal: 't2' },
  { code: 'IB', name: { en: 'Iberia', ar: 'إيبيريا' }, terminal: 't2' },
  { code: 'AZ', name: { en: 'ITA Airways', ar: 'إيتا' }, terminal: 't2' },
  { code: 'LX', name: { en: 'SWISS', ar: 'سويس' }, terminal: 't2' },
  { code: 'OS', name: { en: 'Austrian Airlines', ar: 'النمساوية' }, terminal: 't2' },
  { code: 'AC', name: { en: 'Air Canada', ar: 'إير كندا' }, terminal: 't2' },
  { code: 'UA', name: { en: 'United Airlines', ar: 'يونايتد' }, terminal: 't2' },
  { code: 'AZR', name: { en: 'AZURA Air', ar: 'أزورا للطيران' }, terminal: 't3' },
  { code: 'SQ', name: { en: 'Singapore Airlines', ar: 'السنغافورية' }, terminal: 't3' },
  { code: 'CX', name: { en: 'Cathay Pacific', ar: 'كاثاي باسيفيك' }, terminal: 't3' },
  { code: 'KE', name: { en: 'Korean Air', ar: 'الكورية' }, terminal: 't3' },
  { code: 'JL', name: { en: 'Japan Airlines', ar: 'اليابانية' }, terminal: 't3' },
  { code: 'QF', name: { en: 'Qantas', ar: 'كانتاس' }, terminal: 't3' },
  { code: 'TG', name: { en: 'Thai Airways', ar: 'التايلاندية' }, terminal: 't3' },
  { code: 'MH', name: { en: 'Malaysia Airlines', ar: 'الماليزية' }, terminal: 't3' },
  { code: 'ET', name: { en: 'Ethiopian Airlines', ar: 'الإثيوبية' }, terminal: 't4' },
  { code: 'KQ', name: { en: 'Kenya Airways', ar: 'الكينية' }, terminal: 't4' },
  { code: 'AT', name: { en: 'Royal Air Maroc', ar: 'الملكية المغربية' }, terminal: 't4' },
  { code: 'AI', name: { en: 'Air India', ar: 'إير إنديا' }, terminal: 't4' },
  { code: 'TK', name: { en: 'Turkish Airlines', ar: 'التركية' }, terminal: 't4' },
  { code: 'SU', name: { en: 'Aeroflot', ar: 'إيروفلوت' }, terminal: 't4' },
  { code: 'LY', name: { en: 'El Al', ar: 'إل عال' }, terminal: 't4' },
  { code: 'MS', name: { en: 'EgyptAir', ar: 'مصر للطيران' }, terminal: 't4' },
  { code: 'FZ', name: { en: 'flydubai', ar: 'فلاي دبي' }, terminal: 't5' },
  { code: 'G9', name: { en: 'Air Arabia', ar: 'العربية للطيران' }, terminal: 't5' },
  { code: 'J9', name: { en: 'Jazeera Airways', ar: 'طيران الجزيرة' }, terminal: 't5' },
  { code: 'XY', name: { en: 'flynas', ar: 'طيران ناس' }, terminal: 't5' },
  { code: 'PC', name: { en: 'Pegasus Airlines', ar: 'بيغاسوس' }, terminal: 't5' },
  { code: 'W6', name: { en: 'Wizz Air', ar: 'ويز إير' }, terminal: 't5' },
  { code: 'SM', name: { en: 'Air Cairo', ar: 'إير كايرو' }, terminal: 't5' },
  { code: 'NP', name: { en: 'Nile Air', ar: 'نايل إير' }, terminal: 't5' },
];

const cities = [
  { en: 'Dubai', ar: 'دبي', code: 'DXB' },
  { en: 'Doha', ar: 'الدوحة', code: 'DOH' },
  { en: 'Riyadh', ar: 'الرياض', code: 'RUH' },
  { en: 'Jeddah', ar: 'جدة', code: 'JED' },
  { en: 'Abu Dhabi', ar: 'أبوظبي', code: 'AUH' },
  { en: 'Kuwait City', ar: 'مدينة الكويت', code: 'KWI' },
  { en: 'Muscat', ar: 'مسقط', code: 'MCT' },
  { en: 'Manama', ar: 'المنامة', code: 'BAH' },
  { en: 'Amman', ar: 'عمّان', code: 'AMM' },
  { en: 'Beirut', ar: 'بيروت', code: 'BEY' },
  { en: 'Istanbul', ar: 'إسطنبول', code: 'IST' },
  { en: 'Athens', ar: 'أثينا', code: 'ATH' },
  { en: 'Rome', ar: 'روما', code: 'FCO' },
  { en: 'Milan', ar: 'ميلانو', code: 'MXP' },
  { en: 'Paris', ar: 'باريس', code: 'CDG' },
  { en: 'London', ar: 'لندن', code: 'LHR' },
  { en: 'Manchester', ar: 'مانشستر', code: 'MAN' },
  { en: 'Frankfurt', ar: 'فرانكفورت', code: 'FRA' },
  { en: 'Munich', ar: 'ميونخ', code: 'MUC' },
  { en: 'Amsterdam', ar: 'أمستردام', code: 'AMS' },
  { en: 'Madrid', ar: 'مدريد', code: 'MAD' },
  { en: 'Barcelona', ar: 'برشلونة', code: 'BCN' },
  { en: 'Zurich', ar: 'زيوريخ', code: 'ZRH' },
  { en: 'Vienna', ar: 'فيينا', code: 'VIE' },
  { en: 'Moscow', ar: 'موسكو', code: 'SVO' },
  { en: 'Delhi', ar: 'دلهي', code: 'DEL' },
  { en: 'Mumbai', ar: 'مومباي', code: 'BOM' },
  { en: 'Singapore', ar: 'سنغافورة', code: 'SIN' },
  { en: 'Hong Kong', ar: 'هونغ كونغ', code: 'HKG' },
  { en: 'Seoul', ar: 'سيول', code: 'ICN' },
  { en: 'Tokyo', ar: 'طوكيو', code: 'NRT' },
  { en: 'Bangkok', ar: 'بانكوك', code: 'BKK' },
  { en: 'Kuala Lumpur', ar: 'كوالالمبور', code: 'KUL' },
  { en: 'Sydney', ar: 'سيدني', code: 'SYD' },
  { en: 'Nairobi', ar: 'نيروبي', code: 'NBO' },
  { en: 'Addis Ababa', ar: 'أديس أبابا', code: 'ADD' },
  { en: 'Casablanca', ar: 'الدار البيضاء', code: 'CMN' },
  { en: 'Tunis', ar: 'تونس', code: 'TUN' },
  { en: 'Algiers', ar: 'الجزائر', code: 'ALG' },
  { en: 'Cairo', ar: 'القاهرة', code: 'CAI' },
  { en: 'Lagos', ar: 'لاغوس', code: 'LOS' },
  { en: 'Johannesburg', ar: 'جوهانسبرغ', code: 'JNB' },
  { en: 'New York', ar: 'نيويورك', code: 'JFK' },
  { en: 'Toronto', ar: 'تورونتو', code: 'YYZ' },
  { en: 'São Paulo', ar: 'ساو باولو', code: 'GRU' },
];

const aircraft = ['A320neo', 'A321neo', 'A330-900', 'A350-900', 'B737-8', 'B787-9', 'B777-300ER', 'B787-10'];

// small deterministic PRNG so the same seed gives the same board
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pad = (n) => String(n).padStart(2, '0');

function gateFor(terminal, i) {
  const letter = { t1: 'A', t2: 'B', t3: 'C', t4: 'D', t5: 'E' }[terminal] || 'A';
  return `${letter}${(i % 26) + 1}`;
}

function statusFor(minutesFromNow, type, rand) {
  if (minutesFromNow < -75) return type === 'departure' ? 'departed' : 'arrived';
  if (type === 'departure') {
    if (minutesFromNow < -20) return 'departed';
    if (minutesFromNow < -5) return 'gate_closed';
    if (minutesFromNow < 25) return 'boarding';
    if (minutesFromNow < 45) return 'final_call';
    if (rand < 0.14) return 'delayed';
    return 'on_time';
  }
  if (minutesFromNow < -15) return 'arrived';
  if (minutesFromNow < 10) return 'baggage';
  if (minutesFromNow < 45) return 'landed';
  if (rand < 0.1) return 'delayed';
  return 'on_time';
}

export function buildFlights(now = new Date()) {
  const seed = Math.floor(now.getTime() / (1000 * 60 * 60 * 6)); // changes every 6h
  const rand = mulberry32(seed);
  const list = [];
  const base = now.getTime();

  const make = (type, count) => {
    for (let i = 0; i < count; i++) {
      const airline = airlines[Math.floor(rand() * airlines.length)];
      const city = cities[Math.floor(rand() * cities.length)];
      // spread from -90 min to +9h, in 5-minute steps
      const offset = -90 + i * (540 / count) + Math.floor(rand() * 7);
      const t = new Date(base + offset * 60000);
      t.setSeconds(0, 0);
      const delayed = rand() < 0.14;
      const delay = delayed ? 15 + Math.floor(rand() * 55) : 0;
      const realTime = new Date(t.getTime() + delay * 60000);
      const status = statusFor(offset, type, rand);
      const number = `${airline.code} ${100 + Math.floor(rand() * 899)}`;
      list.push({
        id: `${type}-${airline.code}-${number.replace(' ', '')}-${i}`,
        type,
        airline: airline.name,
        airlineCode: airline.code,
        number,
        city,
        terminal: airline.terminal,
        gate: gateFor(airline.terminal, i),
        belt: `${1 + (i % 32)}`,
        scheduled: t,
        expected: realTime,
        delay,
        status: status === 'on_time' && delayed ? 'delayed' : status,
        aircraft: aircraft[Math.floor(rand() * aircraft.length)],
        minutes: offset,
        checkIn: new Date(t.getTime() - 60 * 60000),
        gateOpens: new Date(t.getTime() - 40 * 60000),
        walk: `${4 + Math.floor(rand() * 9)} min`,
      });
    }
  };

  make('departure', 64);
  make('arrival', 56);

  return list.sort((a, b) => a.scheduled - b.scheduled);
}

export const airlineOptions = airlines
  .map((a) => ({ code: a.code, name: a.name }))
  .sort((a, b) => a.name.en.localeCompare(b.name.en));
