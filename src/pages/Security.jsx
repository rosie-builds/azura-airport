import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { Accordion, Crumbs, Icon, PageHero, Reveal, Section, SectionHead } from '../components/ui.jsx';

export default function Security() {
  const { t, tx, isAr } = useI18n();

  const steps = [
    { title: { en: 'Boarding pass and ID', ar: 'بطاقة الصعود والهوية' }, desc: { en: 'Have your boarding pass ready, on paper or on your phone. Passports are checked at the lane entrance.', ar: 'جهّز بطاقة الصعود، ورقية أو على هاتفك. وتُفحص جوازات السفر عند مدخل الممر.' } },
    { title: { en: 'Liquids out', ar: 'أخرج السوائل' }, desc: { en: 'Containers of 100 ml or less, in one clear resealable bag of about one litre. Bags are provided free at the lane.', ar: 'عبوات ١٠٠ مل أو أقل، في كيس شفاف واحد قابل للإغلاق بسعة لتر تقريبًا. الأكياس متوفرة مجانًا في الممر.' } },
    { title: { en: 'Electronics out', ar: 'أخرج الأجهزة' }, desc: { en: 'Laptops and tablets come out of their bags and go in a separate tray. Phones can stay in your pocket in most lanes.', ar: 'تُخرج الحواسيب والأجهزة اللوحية من حقائبها وتوضع في صينية منفصلة. ويمكن إبقاء الهاتف في الجيب في معظم الممرات.' } },
    { title: { en: 'Walk through', ar: 'المرور' }, desc: { en: 'Body scanners are used at all lanes. If you prefer a pat-down, ask, and it will be done privately by an officer of your gender.', ar: 'تُستخدم ماسحات الجسم في كل الممرات. وإذا فضلت التفتيش اليدوي، اطلبه وسيُجرى بشكل خاص بواسطة ضابط من جنسك.' } },
    { title: { en: 'Collect and repack', ar: 'الاستلام وإعادة التعبئة' }, desc: { en: 'Repack away from the belt, at the benches just past screening, so the queue keeps moving.', ar: 'أعد التعبئة بعيدًا عن الحزام، عند الطاولات بعد التفتيش، حتى يستمر الطابور في الحركة.' } },
  ];

  const prohibited = [
    {
      q: { en: 'Weapons and sharp objects', ar: 'الأسلحة والأدوات الحادة' },
      a: {
        en: 'Knives of any blade length, scissors with blades over 6 cm, razor blades not in a cartridge, tools over 20 cm, and anything designed to cause injury. These go in checked baggage or stay at home.',
        ar: 'السكاكين بأي طول، والمقصات التي تتجاوز شفراتها ٦ سم، والشفرات غير المغلقة، والأدوات التي تتجاوز ٢٠ سم، وكل ما صُمم لإحداث إصابة. تُوضع في الأمتعة المسجلة أو تبقى في المنزل.',
      },
    },
    {
      q: { en: 'Explosives and flammables', ar: 'المتفجرات والمواد القابلة للاشتعال' },
      a: {
        en: 'Fireworks, flares, lighter fluid, paint, gas canisters and e-cigarette refills over the cabin limit. Lithium batteries must stay in the cabin, not in checked bags.',
        ar: 'الألعاب النارية والمشاعل وسوائل الولاعات والدهانات وأسطوانات الغاز وعبوات السجائر الإلكترونية التي تتجاوز حد المقصورة. وبطاريات الليثيوم تبقى في المقصورة لا في الأمتعة المسجلة.',
      },
    },
    {
      q: { en: 'Powders and oversized liquids', ar: 'المساحيق والسوائل كبيرة الحجم' },
      a: {
        en: 'Powders over 350 ml may be screened separately or refused. Duty-free liquids bought after security are allowed if sealed in a tamper-evident bag with the receipt visible.',
        ar: 'قد تُفتش المساحيق التي تتجاوز ٣٥٠ مل بشكل منفصل أو تُرفض. ويُسمح بسوائل التجارة الحرة المشتراة بعد الأمن إذا كانت مختومة في كيس واضح مع إظهار الفاتورة.',
      },
    },
    {
      q: { en: 'Medication and medical equipment', ar: 'الأدوية والأجهزة الطبية' },
      a: {
        en: 'Medication is allowed in hand luggage in its original packaging. Insulin, inhalers, syringes and CPAP machines are exempt from liquid limits but are screened separately. Tell the officer before you reach the tray.',
        ar: 'يُسمح بالأدوية في الحقيبة اليدوية بعبوتها الأصلية. والإنسولين والبخاخات والحقن وأجهزة CPAP مستثناة من حدود السوائل لكنها تُفتش بشكل منفصل. أخبر الضابط قبل الوصول إلى الصينية.',
      },
    },
    {
      q: { en: 'Food and liquids in hand luggage', ar: 'الطعام والسوائل في الحقيبة اليدوية' },
      a: {
        en: 'Solid food is fine. Liquids, gels, pastes, creams, aerosols and jams count as liquids, including hummus, yoghurt and toothpaste, and must fit the 100 ml rule.',
        ar: 'الطعام الصلب مسموح. أما السوائل والمواد الهلامية والمعاجين والكريمات والبخاخات والمربى فتُعد سوائل، بما فيها الحمص والزبادي ومعجون الأسنان، وتخضع لقاعدة ١٠٠ مل.',
      },
    },
  ];

  const allowances = [
    { item: { en: 'Tobacco', ar: 'التبغ' }, value: { en: '200 cigarettes or 50 cigars', ar: '٢٠٠ سيجارة أو ٥٠ سيجارًا' } },
    { item: { en: 'Alcohol', ar: 'الكحول' }, value: { en: '1 litre of spirits or 2 litres of wine', ar: 'لتر من المشروبات الروحية أو لتران من النبيذ' } },
    { item: { en: 'Perfume', ar: 'العطور' }, value: { en: '60 ml', ar: '٦٠ مل' } },
    { item: { en: 'Cash', ar: 'النقد' }, value: { en: 'Declare above $10,000 or equivalent', ar: 'يجب الإفصاح فوق ١٠٠٠٠ دولار أو ما يعادلها' } },
    { item: { en: 'Goods', ar: 'السلع' }, value: { en: 'Up to $300 of personal goods', ar: 'حتى ٣٠٠ دولار من السلع الشخصية' } },
  ];

  return (
    <>
      <PageHero
        image="/img/security.webp"
        eyebrow={t('nav.security')}
        title={t('security.title')}
        lead={t('security.lead')}
        crumbs={<Crumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('security.title') }]} />}
      />

      <Section>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('security.before')} title={tx({ en: 'Pack once, correctly', ar: 'احزم مرة واحدة بشكل صحيح' })} />
            <ul className="list-check">
              {[
                { en: 'Check the airline’s cabin bag size before you leave home', ar: 'تحقق من مقاس حقيبة المقصورة لدى الشركة قبل مغادرة المنزل' },
                { en: 'Put liquids in one clear bag at the top of your cabin bag', ar: 'ضع السوائل في كيس شفاف واحد في أعلى الحقيبة' },
                { en: 'Charge your devices: dead electronics may be refused', ar: 'اشحن أجهزتك: قد تُرفض الأجهزة الفارغة من الطاقة' },
                { en: 'Keep medication and documents in one pouch you can reach', ar: 'احفظ الدواء والوثائق في حافظة واحدة في متناول يدك' },
                { en: 'Print or download your boarding pass before security', ar: 'اطبع بطاقة الصعود أو حمّلها قبل الأمن' },
              ].map((li) => (
                <li key={li.en}>
                  <span className="tick">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{tx(li)}</span>
                </li>
              ))}
            </ul>

            <div className="notice-bar" style={{ marginTop: 24 }}>
              <Icon name="info" size={16} className="nb-icon" />
              <span>{t('security.note')}</span>
            </div>
          </div>

          <div>
            <SectionHead eyebrow={t('security.screening')} title={tx({ en: 'Five minutes at the lane', ar: 'خمس دقائق في الممر' })} />
            <div className="panel">
              {steps.map((s, i) => (
                <div key={s.title.en} style={{ display: 'flex', gap: 14, paddingBottom: 18, marginBottom: 18, borderBottom: i < steps.length - 1 ? '1px dashed var(--line)' : 'none' }}>
                  <span
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      background: 'var(--surface-2)',
                      display: 'grid',
                      placeItems: 'center',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <strong style={{ fontSize: '0.96rem' }}>{tx(s.title)}</strong>
                    <p className="small muted" style={{ marginTop: 4 }}>
                      {tx(s.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tight>
        <SectionHead eyebrow={t('security.prohibited')} title={tx({ en: 'What cannot go through', ar: 'ما لا يمكن أن يمر' })} />
        <Accordion
          items={prohibited.map((p) => ({ q: tx(p.q), a: <p>{tx(p.a)}</p> }))}
          defaultOpen={0}
        />
      </Section>

      <Section tight>
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow={t('security.customs')} title={tx({ en: 'Green and red channels', ar: 'الممران الأخضر والأحمر' })} />
            <div className="panel">
              <div className="info-row">
                <span style={{ color: 'var(--ok)', fontWeight: 600 }}>{isAr ? 'الممر الأخضر' : 'Green channel'}</span>
                <strong>{isAr ? 'لا شيء للإفصاح عنه' : 'Nothing to declare'}</strong>
              </div>
              <div className="info-row">
                <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{isAr ? 'الممر الأحمر' : 'Red channel'}</span>
                <strong>{isAr ? 'بضائع أو نقد أو طعام' : 'Goods, cash or food to declare'}</strong>
              </div>
              <p className="small muted" style={{ marginTop: 14 }}>
                {isAr
                  ? 'استخدم الممر الأحمر إن كنت غير متأكد. الإفصاح لا يعني غرامة، والإخفاء قد يعنيها.'
                  : 'Use the red channel if you are unsure. Declaring does not mean a fine; concealing something might.'}
              </p>
            </div>
            <SectionHead eyebrow={t('security.allowances')} title={tx({ en: 'Typical allowances', ar: 'الإعفاءات المعتادة' })} />
            <div className="panel">
              {allowances.map((a) => (
                <div className="info-row" key={a.item.en}>
                  <span>{tx(a.item)}</span>
                  <strong style={{ maxWidth: '60%', textAlign: 'end' }}>{tx(a.value)}</strong>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHead eyebrow={t('security.liquids')} title={tx({ en: 'Liquids and electronics', ar: 'السوائل والأجهزة' })} />
            <div className="panel-soft" style={{ marginBottom: 22 }}>
              <div className="badge badge-teal">100 ml</div>
              <p style={{ marginTop: 12 }}>
                {isAr
                  ? 'كل عبوة سائل يجب أن تكون ١٠٠ مل أو أقل، وكلها في كيس شفاف واحد بسعة لتر. الأكياس متوفرة مجانًا في الممرات.'
                  : 'Every liquid container must be 100 ml or less, all in one clear one-litre bag. Bags are free at the lanes.'}
              </p>
            </div>
            <div className="panel-soft">
              <div className="badge badge-teal">{isAr ? 'الأجهزة' : 'Electronics'}</div>
              <p style={{ marginTop: 12 }}>
                {isAr
                  ? 'أخرج الحواسيب والأجهزة اللوحية. البطاريات المتنقلة تبقى في المقصورة، والبطاريات التالفة قد تُرفض.'
                  : 'Take laptops and tablets out of their bags. Power banks stay in the cabin, and damaged batteries may be refused.'}
              </p>
            </div>

            <SectionHead eyebrow={t('security.connecting')} title={tx({ en: 'If you are connecting', ar: 'إذا كنت في رحلة متصلة' })} />
            <div className="panel-soft">
              <p className="small muted">
                {isAr
                  ? 'المسافرون العابرون يبقون في الجانب الآمن ولا يمرون بالجمارك. إذا كانت رحلتك التالية من صالة أخرى، استخدم القطار الآلي إلى الصالة ٤ أو القطار إلى الصالة ٣؛ لا تحتاج إلى الخروج والدخول من جديد.'
                  : 'Connecting passengers stay airside and do not pass through customs. If your next flight leaves from another terminal, use the people mover to T4 or the rail link to T3; you do not need to exit and re-clear.'}
              </p>
              <Link to="/transport" className="link-arrow" style={{ marginTop: 14 }}>
                {t('nav.transport')}
                <Icon name="arrow" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
