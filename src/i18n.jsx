import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const dict = {
  'brand.name': { en: 'AZURA', ar: 'أزورا' },
  'brand.full': { en: 'AZURA International Airport', ar: 'مطار أزورا الدولي' },
  'brand.tagline': { en: 'International Airport', ar: 'المطار الدولي' },
  'nav.flights': { en: 'Flights', ar: 'الرحلات' },
  'nav.terminals': { en: 'Terminals', ar: 'الصالات' },
  'nav.parking': { en: 'Parking', ar: 'المواقف' },
  'nav.shops': { en: 'Shops & Dining', ar: 'المتاجر والمطاعم' },
  'nav.lounges': { en: 'Lounges', ar: 'الصالات الخاصة' },
  'nav.transport': { en: 'Transport', ar: 'المواصلات' },
  'nav.map': { en: 'Map', ar: 'الخريطة' },
  'nav.more': { en: 'More', ar: 'المزيد' },
  'nav.accessibility': { en: 'Accessibility', ar: 'ذوو الاحتياجات' },
  'nav.security': { en: 'Security & Customs', ar: 'الأمن والجمارك' },
  'nav.newsroom': { en: 'Newsroom', ar: 'الأخبار' },
  'nav.careers': { en: 'Careers', ar: 'الوظائف' },
  'nav.help': { en: 'Help & FAQ', ar: 'المساعدة' },
  'nav.plan': { en: 'Plan your journey', ar: 'خطط لرحلتك' },
  'nav.planShort': { en: 'Plan trip', ar: 'خطط لرحلتك' },
  'nav.flightStatus': { en: 'Flight status', ar: 'حالة الرحلات' },
  'nav.menu': { en: 'Menu', ar: 'القائمة' },
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.language': { en: 'العربية', ar: 'English' },
  'nav.languageLabel': { en: 'Switch language', ar: 'تغيير اللغة' },
  'nav.theme': { en: 'Switch theme', ar: 'تغيير المظهر' },
  'nav.skip': { en: 'Skip to content', ar: 'تجاوز إلى المحتوى' },

  'common.terminal': { en: 'Terminal', ar: 'الصالة' },
  'common.terminals': { en: 'Terminals', ar: 'الصالات' },
  'common.gate': { en: 'Gate', ar: 'البوابة' },
  'common.belt': { en: 'Belt', ar: 'الحزام' },
  'common.time': { en: 'Time', ar: 'الوقت' },
  'common.status': { en: 'Status', ar: 'الحالة' },
  'common.airline': { en: 'Airline', ar: 'شركة الطيران' },
  'common.flight': { en: 'Flight', ar: 'الرحلة' },
  'common.fromCity': { en: 'From', ar: 'من' },
  'common.to': { en: 'To', ar: 'إلى' },
  'common.arrivals': { en: 'Arrivals', ar: 'الوصول' },
  'common.departures': { en: 'Departures', ar: 'المغادرة' },
  'common.search': { en: 'Search', ar: 'بحث' },
  'common.searchPlaceholder': { en: 'Search flights, shops, pages', ar: 'ابحث عن رحلة أو متجر أو صفحة' },
  'common.readMore': { en: 'Read more', ar: 'اقرأ المزيد' },
  'common.viewAll': { en: 'View all', ar: 'عرض الكل' },
  'common.bookNow': { en: 'Book now', ar: 'احجز الآن' },
  'common.reserve': { en: 'Reserve', ar: 'احجز' },
  'common.back': { en: 'Back', ar: 'رجوع' },
  'common.apply': { en: 'Apply', ar: 'تقدم' },
  'common.submit': { en: 'Submit', ar: 'إرسال' },
  'common.all': { en: 'All', ar: 'الكل' },
  'common.allAirlines': { en: 'All airlines', ar: 'كل الشركات' },
  'common.allTerminals': { en: 'All terminals', ar: 'كل الصالات' },
  'common.noResults': { en: 'Nothing matches your search yet.', ar: 'لا توجد نتائج مطابقة لبحثك.' },
  'common.clear': { en: 'Clear', ar: 'مسح' },
  'common.hours': { en: 'Opening hours', ar: 'ساعات العمل' },
  'common.open': { en: 'Open', ar: 'مفتوح' },
  'common.closed': { en: 'Closed', ar: 'مغلق' },
  'common.floor': { en: 'Level', ar: 'الطابق' },
  'common.zone': { en: 'Zone', ar: 'المنطقة' },
  'common.category': { en: 'Category', ar: 'الفئة' },
  'common.price': { en: 'Price', ar: 'السعر' },
  'common.free': { en: 'Free', ar: 'مجانًا' },
  'common.from': { en: 'From', ar: 'يبدأ من' },
  'common.perDay': { en: 'per day', ar: 'لليوم' },
  'common.perHour': { en: 'per hour', ar: 'للساعة' },
  'common.total': { en: 'Total', ar: 'الإجمالي' },
  'common.confirm': { en: 'Confirm', ar: 'تأكيد' },
  'common.reference': { en: 'Reference', ar: 'الرقم المرجعي' },
  'common.cancel': { en: 'Cancel', ar: 'إلغاء' },
  'common.close': { en: 'Close', ar: 'إغلاق' },
  'common.optional': { en: 'optional', ar: 'اختياري' },
  'common.required': { en: 'required', ar: 'مطلوب' },
  'common.name': { en: 'Full name', ar: 'الاسم الكامل' },
  'common.email': { en: 'Email', ar: 'البريد الإلكتروني' },
  'common.phone': { en: 'Phone', ar: 'الهاتف' },
  'common.date': { en: 'Date', ar: 'التاريخ' },
  'common.notes': { en: 'Notes', ar: 'ملاحظات' },
  'common.loading': { en: 'Loading', ar: 'جار التحميل' },
  'common.live': { en: 'Live', ar: 'مباشر' },
  'common.updated': { en: 'Updated', ar: 'آخر تحديث' },
  'common.min': { en: 'min', ar: 'دقيقة' },
  'common.hr': { en: 'hr', ar: 'ساعة' },
  'common.and': { en: 'and', ar: 'و' },
  'common.explore': { en: 'Explore', ar: 'استكشف' },
  'common.details': { en: 'Details', ar: 'التفاصيل' },
  'common.amenities': { en: 'Amenities', ar: 'المرافق' },
  'common.location': { en: 'Location', ar: 'الموقع' },
  'common.contact': { en: 'Contact', ar: 'التواصل' },
  'common.overview': { en: 'Overview', ar: 'نظرة عامة' },
  'common.filters': { en: 'Filters', ar: 'عوامل التصفية' },
  'common.results': { en: 'results', ar: 'نتيجة' },
  'common.result': { en: 'result', ar: 'نتيجة' },
  'common.today': { en: 'Today', ar: 'اليوم' },
  'common.tomorrow': { en: 'Tomorrow', ar: 'غدًا' },
  'common.now': { en: 'Now', ar: 'الآن' },
  'common.new': { en: 'New', ar: 'جديد' },
  'common.scheduled': { en: 'Scheduled', ar: 'المجدول' },
  'common.guests': { en: 'Guests', ar: 'الضيوف' },

  'status.on_time': { en: 'On time', ar: 'في الموعد' },
  'status.boarding': { en: 'Boarding', ar: 'الصعود' },
  'status.final_call': { en: 'Final call', ar: 'النداء الأخير' },
  'status.departed': { en: 'Departed', ar: 'غادرت' },
  'status.landed': { en: 'Landed', ar: 'هبطت' },
  'status.arrived': { en: 'Arrived', ar: 'وصلت' },
  'status.delayed': { en: 'Delayed', ar: 'متأخرة' },
  'status.cancelled': { en: 'Cancelled', ar: 'ملغاة' },
  'status.gate_closed': { en: 'Gate closed', ar: 'أُغلقت البوابة' },
  'status.in_flight': { en: 'In flight', ar: 'في الجو' },
  'status.baggage': { en: 'Baggage on belt', ar: 'الأمتعة على الحزام' },

  'home.hero.eyebrow': { en: 'AZR · OAZR · International hub', ar: 'AZR · OAZR · مركز دولي' },
  'home.hero.title1': { en: 'A calmer way', ar: 'طريق أهدأ' },
  'home.hero.title2': { en: 'through the sky.', ar: 'إلى السماء.' },
  'home.hero.lead': {
    en: 'Five terminals, one connected journey. Live flight information, parking in seconds, and everything you need before you fly.',
    ar: 'خمس صالات ورحلة واحدة متصلة. معلومات الرحلات مباشرة، وحجز المواقف في ثوانٍ، وكل ما تحتاجه قبل السفر.',
  },
  'home.hero.cta1': { en: 'Check flight status', ar: 'تحقق من حالة رحلتك' },
  'home.hero.cta2': { en: 'Reserve parking', ar: 'احجز موقفًا' },
  'home.hero.boardTitle': { en: 'Departures', ar: 'المغادرة' },
  'home.hero.boardSub': { en: 'Next departures today', ar: 'المغادرات القادمة اليوم' },
  'home.quick.flights': { en: 'Flight status', ar: 'حالة الرحلات' },
  'home.quick.flightsSub': { en: 'Live arrivals & departures', ar: 'الوصول والمغادرة مباشرة' },
  'home.quick.parking': { en: 'Parking', ar: 'المواقف' },
  'home.quick.parkingSub': { en: 'Reserve a space from $8/day', ar: 'احجز من ٨ دولارات يوميًا' },
  'home.quick.transport': { en: 'Getting here', ar: 'الوصول إلى المطار' },
  'home.quick.transportSub': { en: 'Rail, taxi and rideshare', ar: 'القطار والتاكسي والتطبيقات' },
  'home.quick.shops': { en: 'Shops & dining', ar: 'المتاجر والمطاعم' },
  'home.quick.shopsSub': { en: '80+ stores across five terminals', ar: 'أكثر من ٨٠ متجرًا في خمس صالات' },
  'home.terminals.title': { en: 'Five terminals, one rhythm', ar: 'خمس صالات، وإيقاع واحد' },
  'home.terminals.lead': { en: 'Each terminal has its own character, its own shops and its own way in.', ar: 'لكل صالة طابعها ومتاجرها ومدخلها الخاص.' },
  'home.board.title': { en: 'Live flight board', ar: 'لوحة الرحلات المباشرة' },
  'home.board.lead': { en: 'Departures and arrivals, updated every minute.', ar: 'المغادرة والوصول، محدّثة كل دقيقة.' },
  'home.shops.title': { en: 'Before you board', ar: 'قبل أن تصعد' },
  'home.shops.lead': { en: 'Duty free, regional food, quiet corners and last-minute gifts.', ar: 'التجارة الحرة، وأطعمة محلية، وزوايا هادئة، وهدايا اللحظة الأخيرة.' },
  'home.lounges.title': { en: 'Arrive early, stay longer', ar: 'تعال مبكرًا وابقَ أطول' },
  'home.lounges.lead': { en: 'Five lounges, from a quiet desk to a full spa.', ar: 'خمس صالات، من مكتب هادئ إلى سبا كامل.' },
  'home.news.title': { en: 'From the newsroom', ar: 'من غرفة الأخبار' },
  'home.news.lead': { en: 'What is changing at AZURA this season.', ar: 'ما يتغير في أزورا هذا الموسم.' },
  'home.map.title': { en: 'Find your way before you arrive', ar: 'اعرف طريقك قبل أن تصل' },
  'home.map.lead': { en: 'An interactive map of terminals, parking, rail and services.', ar: 'خريطة تفاعلية للصالات والمواقف والقطار والخدمات.' },
  'home.map.cta': { en: 'Open the map', ar: 'افتح الخريطة' },
  'home.access.title': { en: 'Travel that works for everyone', ar: 'سفر يناسب الجميع' },
  'home.access.lead': { en: 'Free assistance from kerbside to seat, booked up to 48 hours ahead or on the day.', ar: 'مساعدة مجانية من الرصيف حتى المقعد، تُحجز قبل ٤٨ ساعة أو في اليوم نفسه.' },
  'home.access.cta': { en: 'Request assistance', ar: 'اطلب المساعدة' },
  'home.stats.terminals': { en: 'Terminals', ar: 'صالات' },
  'home.stats.gates': { en: 'Gates', ar: 'بوابة' },
  'home.stats.airlines': { en: 'Airline partners', ar: 'شركة طيران' },
  'home.stats.stores': { en: 'Shops & restaurants', ar: 'متجر ومطعم' },

  'flights.title': { en: 'Flight status', ar: 'حالة الرحلات' },
  'flights.lead': { en: 'Live arrivals and departures for all five terminals.', ar: 'الوصول والمغادرة مباشرة في الصالات الخمس.' },
  'flights.search': { en: 'Flight number or city', ar: 'رقم الرحلة أو المدينة' },
  'flights.filterAirline': { en: 'Airline', ar: 'شركة الطيران' },
  'flights.filterTerminal': { en: 'Terminal', ar: 'الصالة' },
  'flights.showing': { en: 'Showing', ar: 'يتم عرض' },
  'flights.of': { en: 'of', ar: 'من' },
  'flights.flights': { en: 'flights', ar: 'رحلة' },
  'flights.noFlights': { en: 'No flights match these filters. Try clearing the search.', ar: 'لا توجد رحلات مطابقة. جرّب مسح البحث.' },
  'flights.reset': { en: 'Reset filters', ar: 'إعادة التصفية' },
  'flights.detail': { en: 'Flight details', ar: 'تفاصيل الرحلة' },
  'flights.aircraft': { en: 'Aircraft', ar: 'الطائرة' },
  'flights.walk': { en: 'Walk to gate', ar: 'المسافة إلى البوابة' },
  'flights.checkin': { en: 'Check-in closes', ar: 'إغلاق تسجيل الوصول' },
  'flights.gateOpens': { en: 'Gate opens', ar: 'تفتح البوابة' },
  'flights.boardNote': { en: 'Demo board. Statuses are simulated for this fictional airport.', ar: 'لوحة تجريبية. الحالات محاكاة لهذا المطار الخيالي.' },
  'flights.tabNote': { en: 'Tap a row for gate, belt and timings.', ar: 'اضغط على أي صف لعرض البوابة والحزام والمواعيد.' },

  'terminals.title': { en: 'Terminals', ar: 'الصالات' },
  'terminals.lead': { en: 'Five terminals, each with its own airlines, shops and transport links.', ar: 'خمس صالات، لكل منها شركاتها ومتاجرها ووسائل نقلها.' },
  'terminals.gates': { en: 'Gates', ar: 'بوابة' },
  'terminals.airlines': { en: 'Airlines', ar: 'شركات الطيران' },
  'terminals.facilities': { en: 'Facilities', ar: 'المرافق' },
  'terminals.gettingThere': { en: 'Getting there', ar: 'الوصول إليها' },
  'terminals.level': { en: 'Departures level', ar: 'طابق المغادرة' },
  'terminals.arrivalsLevel': { en: 'Arrivals level', ar: 'طابق الوصول' },
  'terminals.walkTimes': { en: 'Walking times', ar: 'أوقات المشي' },
  'terminals.planTrip': { en: 'Plan a trip from this terminal', ar: 'خطط رحلة من هذه الصالة' },
  'terminals.all': { en: 'All terminals', ar: 'كل الصالات' },
  'terminals.exploreShops': { en: 'Shops in this terminal', ar: 'متاجر هذه الصالة' },
  'terminals.exploreLounges': { en: 'Lounges here', ar: 'صالات هنا' },
  'terminals.flightsHere': { en: 'Flights from here', ar: 'رحلات من هنا' },

  'parking.title': { en: 'Parking', ar: 'المواقف' },
  'parking.lead': { en: 'Reserve a space before you drive. Free cancellation up to 24 hours before arrival.', ar: 'احجز موقفك قبل الانطلاق. إلغاء مجاني حتى ٢٤ ساعة قبل الوصول.' },
  'parking.step1': { en: 'Where and when', ar: 'المكان والوقت' },
  'parking.step2': { en: 'Choose a space', ar: 'اختر الموقف' },
  'parking.step3': { en: 'Confirm', ar: 'التأكيد' },
  'parking.entry': { en: 'Arrival', ar: 'الوصول' },
  'parking.exit': { en: 'Departure', ar: 'المغادرة' },
  'parking.product': { en: 'Parking option', ar: 'نوع الموقف' },
  'parking.quote': { en: 'Your quote', ar: 'عرض السعر' },
  'parking.duration': { en: 'Duration', ar: 'المدة' },
  'parking.days': { en: 'days', ar: 'أيام' },
  'parking.hours': { en: 'hours', ar: 'ساعات' },
  'parking.book': { en: 'Reserve this space', ar: 'احجز هذا الموقف' },
  'parking.myBookings': { en: 'My reservations', ar: 'حجوزاتي' },
  'parking.noBookings': { en: 'No reservations yet. Your bookings will appear here on this device.', ar: 'لا توجد حجوزات بعد. ستظهر حجوزاتك هنا على هذا الجهاز.' },
  'parking.booked': { en: 'Space reserved', ar: 'تم حجز الموقف' },
  'parking.bookedNote': { en: 'Show this reference at the barrier. Demo booking, no payment taken.', ar: 'اعرض هذا الرقم عند البوابة. حجز تجريبي دون أي دفع.' },
  'parking.cancelled': { en: 'Reservation cancelled', ar: 'تم إلغاء الحجز' },
  'parking.products': { en: 'Options', ar: 'الخيارات' },
  'parking.term': { en: 'Terminal', ar: 'الصالة' },
  'parking.invalid': { en: 'Departure must be after arrival.', ar: 'يجب أن تكون المغادرة بعد الوصول.' },
  'parking.chooseTerminal': { en: 'Closest terminal', ar: 'أقرب صالة' },
  'parking.help': { en: 'Need help with parking?', ar: 'تحتاج مساعدة في المواقف؟' },

  'shops.title': { en: 'Shops & dining', ar: 'المتاجر والمطاعم' },
  'shops.lead': { en: 'Every terminal, every craving, every last-minute gift.', ar: 'كل صالة، وكل رغبة، وكل هدية أخيرة.' },
  'shops.searchPlaceholder': { en: 'Search shops, food, brands', ar: 'ابحث عن متجر أو طعام أو علامة' },
  'shops.categories': { en: 'Categories', ar: 'الفئات' },
  'shops.terminal': { en: 'Terminal', ar: 'الصالة' },
  'shops.priceBand': { en: 'Price', ar: 'السعر' },
  'shops.about': { en: 'About this store', ar: 'عن هذا المتجر' },
  'shops.howToFind': { en: 'How to find it', ar: 'كيف تجده' },
  'shops.nearby': { en: 'Nearby', ar: 'بالقرب' },
  'shops.openNow': { en: 'Open now', ar: 'مفتوح الآن' },
  'shops.reserveTable': { en: 'Reserve a table', ar: 'احجز طاولة' },
  'shops.walkIn': { en: 'Walk-in', ar: 'دخول مباشر' },
  'shops.tags': { en: 'Good to know', ar: 'معلومات مفيدة' },

  'lounges.title': { en: 'Lounges', ar: 'الصالات الخاصة' },
  'lounges.lead': { en: 'Five places to work, rest or eat before your flight.', ar: 'خمسة أماكن للعمل أو الراحة أو الطعام قبل رحلتك.' },
  'lounges.access': { en: 'Access', ar: 'الدخول' },
  'lounges.pass': { en: 'Day pass', ar: 'تصريح يومي' },
  'lounges.bookPass': { en: 'Reserve a pass', ar: 'احجز تصريحًا' },
  'lounges.booked': { en: 'Pass reserved', ar: 'تم حجز التصريح' },
  'lounges.hours': { en: 'Daily hours', ar: 'الساعات اليومية' },
  'lounges.maxStay': { en: 'Maximum stay', ar: 'أقصى مدة إقامة' },
  'lounges.children': { en: 'Children', ar: 'الأطفال' },
  'lounges.dress': { en: 'Dress code', ar: 'الزي المطلوب' },
  'lounges.amenities': { en: 'What is inside', ar: 'ما يوجد بالداخل' },
  'lounges.other': { en: 'Other lounges', ar: 'صالات أخرى' },

  'transport.title': { en: 'Getting to and from AZURA', ar: 'الوصول إلى أزورا والعودة' },
  'transport.lead': { en: 'Rail, taxi, bus, car hire and shuttles, with live-style timings.', ar: 'القطار والتاكسي والحافلة وتأجير السيارات، بمواعيد محدثة.' },
  'transport.rail': { en: 'Airport rail', ar: 'قطار المطار' },
  'transport.taxi': { en: 'Taxi', ar: 'التاكسي' },
  'transport.rideshare': { en: 'Ride-hail', ar: 'تطبيقات النقل' },
  'transport.bus': { en: 'Bus', ar: 'الحافلات' },
  'transport.rental': { en: 'Car hire', ar: 'تأجير السيارات' },
  'transport.hotel': { en: 'Hotel shuttles', ar: 'حافلات الفنادق' },
  'transport.estimate': { en: 'Fare estimate', ar: 'تقدير الأجرة' },
  'transport.destination': { en: 'Destination', ar: 'الوجهة' },
  'transport.pickup': { en: 'Pick-up point', ar: 'نقطة الالتقاء' },
  'transport.nextTrains': { en: 'Next trains', ar: 'القطارات القادمة' },
  'transport.journey': { en: 'Journey time', ar: 'زمن الرحلة' },
  'transport.price': { en: 'Fare', ar: 'الأجرة' },
  'transport.calculate': { en: 'Estimate my fare', ar: 'احسب أجرتي' },
  'transport.estimated': { en: 'Estimated fare', ar: 'الأجرة التقديرية' },

  'access.title': { en: 'Accessibility & special assistance', ar: 'إمكانية الوصول والمساعدة الخاصة' },
  'access.lead': { en: 'Free, pre-booked or on-the-day assistance from the kerb to your seat.', ar: 'مساعدة مجانية، محجوزة مسبقًا أو في اليوم نفسه، من الرصيف إلى مقعدك.' },
  'access.request': { en: 'Request assistance', ar: 'طلب مساعدة' },
  'access.type': { en: 'What do you need?', ar: 'ما الذي تحتاجه؟' },
  'access.when': { en: 'Flight date', ar: 'تاريخ الرحلة' },
  'access.flight': { en: 'Flight number', ar: 'رقم الرحلة' },
  'access.sent': { en: 'Request received', ar: 'تم استلام الطلب' },
  'access.sentNote': { en: 'A demo confirmation only. In a real airport this request would reach the assistance team.', ar: 'تأكيد تجريبي فقط. في مطار حقيقي يصل الطلب إلى فريق المساعدة.' },
  'access.facilities': { en: 'Accessible facilities', ar: 'المرافق المتاحة' },
  'access.steps': { en: 'Your journey, step by step', ar: 'رحلتك خطوة بخطوة' },
  'access.contact': { en: 'Assistance desks', ar: 'مكاتب المساعدة' },

  'security.title': { en: 'Security & customs', ar: 'الأمن والجمارك' },
  'security.lead': { en: 'What to expect at screening, what you can carry, and what happens at customs.', ar: 'ما يحدث في التفتيش، وما يمكنك حمله، وما يجري في الجمارك.' },
  'security.before': { en: 'Before you fly', ar: 'قبل السفر' },
  'security.screening': { en: 'At screening', ar: 'عند التفتيش' },
  'security.prohibited': { en: 'Prohibited items', ar: 'المواد الممنوعة' },
  'security.liquids': { en: 'Liquids & electronics', ar: 'السوائل والأجهزة' },
  'security.customs': { en: 'Customs', ar: 'الجمارك' },
  'security.allowances': { en: 'Typical allowances', ar: 'الإعفاءات المعتادة' },
  'security.connecting': { en: 'Connecting passengers', ar: 'المسافرون العابرون' },
  'security.note': { en: 'General guidance for this fictional airport. Always check your airline and destination authority before you travel.', ar: 'إرشادات عامة لهذا المطار الخيالي. تحقق دائمًا من شركة الطيران وسلطات بلد الوصول قبل السفر.' },

  'map.title': { en: 'Airport map', ar: 'خريطة المطار' },
  'map.lead': { en: 'Select a place to see what is inside and how long it takes to walk.', ar: 'اختر مكانًا لعرض ما بداخله ووقت المشي إليه.' },
  'map.legend': { en: 'Legend', ar: 'الدليل' },
  'map.you': { en: 'Selected', ar: 'المحدد' },
  'map.walk': { en: 'Walk', ar: 'مشي' },
  'map.rail': { en: 'Rail line', ar: 'خط القطار' },
  'map.services': { en: 'Services', ar: 'الخدمات' },

  'news.title': { en: 'Newsroom', ar: 'غرفة الأخبار' },
  'news.lead': { en: 'Announcements, route news and projects across the airport.', ar: 'إعلانات وأخبار الخطوط والمشاريع في المطار.' },
  'news.latest': { en: 'Latest', ar: 'الأحدث' },
  'news.related': { en: 'Related stories', ar: 'أخبار ذات صلة' },
  'news.all': { en: 'All news', ar: 'كل الأخبار' },
  'news.published': { en: 'Published', ar: 'نُشر' },
  'news.minRead': { en: 'min read', ar: 'دقيقة قراءة' },
  'news.pressContact': { en: 'Media enquiries', ar: 'استفسارات الصحافة' },

  'careers.title': { en: 'Careers at AZURA', ar: 'الوظائف في أزورا' },
  'careers.lead': { en: 'Around 4,000 people keep five terminals moving. Some of their jobs are below.', ar: 'نحو ٤٠٠٠ شخص يشغّلون خمس صالات. بعض وظائفهم أدناه.' },
  'careers.departments': { en: 'Department', ar: 'الإدارة' },
  'careers.type': { en: 'Contract', ar: 'نوع العقد' },
  'careers.openRoles': { en: 'Open roles', ar: 'وظائف متاحة' },
  'careers.why': { en: 'Why AZURA', ar: 'لماذا أزورا' },
  'careers.apply': { en: 'Apply for this role', ar: 'تقدم لهذه الوظيفة' },
  'careers.applied': { en: 'Application received', ar: 'تم استلام الطلب' },
  'careers.appliedNote': { en: 'Demo application. Nothing was sent to a real employer.', ar: 'طلب تجريبي. لم يُرسل شيء إلى جهة توظيف حقيقية.' },
  'careers.role': { en: 'Role', ar: 'الوظيفة' },
  'careers.experience': { en: 'Experience', ar: 'الخبرة' },

  'plan.title': { en: 'Plan your journey', ar: 'خطط لرحلتك' },
  'plan.lead': { en: 'A short checklist from your door to your gate.', ar: 'قائمة قصيرة من بابك إلى بوابتك.' },
  'plan.findTerminal': { en: 'Find your terminal', ar: 'اعرف صالتك' },
  'plan.findTerminalLead': { en: 'Type your airline and we will point you to the right terminal.', ar: 'اكتب اسم شركة الطيران ونرشدك إلى الصالة الصحيحة.' },
  'plan.airlinePlaceholder': { en: 'Airline name', ar: 'اسم شركة الطيران' },
  'plan.yourTerminal': { en: 'Your terminal', ar: 'صالتك' },
  'plan.notFound': { en: 'No match. Check the airline name, or use the terminal list.', ar: 'لا يوجد تطابق. تحقق من اسم الشركة أو استخدم قائمة الصالات.' },
  'plan.before': { en: 'Before you leave home', ar: 'قبل مغادرة المنزل' },
  'plan.atAirport': { en: 'At the airport', ar: 'في المطار' },
  'plan.afterLanding': { en: 'After you land', ar: 'بعد الهبوط' },

  'help.title': { en: 'Help & FAQ', ar: 'المساعدة والأسئلة الشائعة' },
  'help.lead': { en: 'Answers to the questions we hear most.', ar: 'إجابات عن أكثر ما يُسأل عنه.' },
  'help.still': { en: 'Still stuck?', ar: 'ما زلت بحاجة للمساعدة؟' },
  'help.stillLead': { en: 'Guest services are on the arrivals level of every terminal, 24 hours a day.', ar: 'خدمات الضيوف في طابق الوصول بكل صالة، على مدار الساعة.' },

  'footer.about': { en: 'AZURA is a fictional international airport built as a design and engineering concept. Nothing here is a real airport, airline schedule or price.', ar: 'أزورا مطار دولي خيالي صُمم كمفهوم تصميمي وهندسي. لا شيء هنا مطار حقيقي أو جدول رحلات أو سعر فعلي.' },
  'footer.visit': { en: 'At the airport', ar: 'في المطار' },
  'footer.services': { en: 'Services', ar: 'الخدمات' },
  'footer.company': { en: 'Airport', ar: 'المطار' },
  'footer.contactTitle': { en: 'Guest contact', ar: 'التواصل مع الضيوف' },
  'footer.contactNote': { en: 'Guest services, 24 hours', ar: 'خدمات الضيوف، ٢٤ ساعة' },
  'footer.phone': { en: '+00 800 000 000', ar: '‎+00 800 000 000' },
  'footer.email': { en: 'hello@azura.example', ar: 'hello@azura.example' },
  'footer.rights': { en: 'AZURA International Airport · a fictional concept', ar: 'مطار أزورا الدولي · مفهوم خيالي' },
  'footer.built': { en: 'Demo site · no real bookings or payments', ar: 'موقع تجريبي · لا حجوزات أو مدفوعات حقيقية' },
  'footer.flights': { en: 'Flight status', ar: 'حالة الرحلات' },
  'footer.terminals': { en: 'Terminals', ar: 'الصالات' },
  'footer.parking': { en: 'Parking', ar: 'المواقف' },
  'footer.shops': { en: 'Shops & dining', ar: 'المتاجر والمطاعم' },
  'footer.lounges': { en: 'Lounges', ar: 'الصالات الخاصة' },
  'footer.transport': { en: 'Transport', ar: 'المواصلات' },
  'footer.access': { en: 'Accessibility', ar: 'إمكانية الوصول' },
  'footer.security': { en: 'Security & customs', ar: 'الأمن والجمارك' },
  'footer.map': { en: 'Airport map', ar: 'خريطة المطار' },
  'footer.news': { en: 'Newsroom', ar: 'غرفة الأخبار' },
  'footer.careers': { en: 'Careers', ar: 'الوظائف' },
  'footer.help': { en: 'Help & FAQ', ar: 'المساعدة' },
  'footer.plan': { en: 'Plan your journey', ar: 'خطط لرحلتك' },

  'notfound.title': { en: 'This gate does not exist', ar: 'هذه البوابة غير موجودة' },
  'notfound.lead': { en: 'The page you asked for is not here. Try the flight board or the map.', ar: 'الصفحة التي طلبتها غير موجودة. جرّب لوحة الرحلات أو الخريطة.' },
  'notfound.home': { en: 'Back to the homepage', ar: 'العودة إلى الرئيسية' },
};

const I18nCtx = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('azura.lang') || 'en';
    } catch (e) {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('ar', lang === 'ar');
    try {
      localStorage.setItem('azura.lang', lang);
    } catch (e) {}
  }, [lang]);

  const t = useCallback(
    (key) => {
      const entry = dict[key];
      if (!entry) return key;
      return entry[lang] || entry.en;
    },
    [lang]
  );

  const tx = useCallback(
    (obj) => {
      if (obj == null) return '';
      if (typeof obj === 'string') return obj;
      return obj[lang] || obj.en || '';
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
      t,
      tx,
      isAr: lang === 'ar',
      locale: lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB',
    }),
    [lang, t, tx]
  );

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

export function formatDate(date, locale, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  try {
    return new Intl.DateTimeFormat(locale, opts).format(date);
  } catch (e) {
    return String(date);
  }
}

export function formatTime(date, locale) {
  try {
    return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
  } catch (e) {
    return '';
  }
}
