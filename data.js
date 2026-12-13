window.DATA = {
 "app": {
  "title": "دليل الكودات الهندسية",
  "subtitle": "مصري · أمريكي · خليجي — مقارنة عملية للمنشآت المدنية",
  "version": "v3.2 · 13 ديسمبر 2026",
  "owner": "الباشمهندس صابر",
  "disclaimer": "ده دليل تعليمي يشرح ويقارن، مش بديل عن الكود الأصلي. أي رقم مكتوب جنبه «قيمة استرشادية» لازم تتأكد منه من الإصدار المعتمد قبل ما تستخدمه في تصميم أو تنفيذ حقيقي."
 },
 "codes": [
  {
   "id": "ecp",
   "name": "المصري",
   "short": "ECP",
   "full": "الكود المصري (ECP)",
   "color": "#0f5c4d",
   "refs": [
    {
     "code": "ECP 203-2025",
     "title": "تصميم وتنفيذ المنشآت الخرسانية",
     "note": "الإصدار السادس، قرار وزاري 894 لسنة 2025، وبيحل محل 203-2020 (قرار 612/2020). لسه في مشاريع كتير شغالة على 2020 لأن العقد هو اللي بيحدد الإصدار."
    },
    {
     "code": "ECP 203-2020",
     "title": "الإصدار الخامس (سابق)",
     "note": "قرار 612 لسنة 2020 — لسه بيحكم أي مشروع العقد بتاعه بينص عليه. الفروق عن 2025 في الغطاء والرتب وحدود القص."
    },
    {
     "code": "ECP 201-2012",
     "title": "حساب الأحمال والقوى في الأعمال الإنشائية",
     "note": "قرار 431 لسنة 2011. فيه فصل الزلازل (فصل 8) وفصل الرياح."
    },
    {
     "code": "ECP 202-2001",
     "title": "ميكانيكا التربة وتصميم وتنفيذ الأساسات",
     "note": "ستة أجزاء: 202/1 دراسة الموقع، 202/2 الاختبارات المعملية، 202/3 الأساسات الضحلة، وبعدها العميقة والديناميكية. أرقام عوامل الأمان والهبوط في التطبيق مراجعة على الجزء الثالث (بنود 3/2/6)."
    },
    {
     "code": "ECP 205-2001 / 2007",
     "title": "أسس تصميم المنشآت والكباري المعدنية (ASD / LRFD)",
     "note": "خد بالك: رقم 306 في مصر هو كود ترشيد الطاقة، مش الحديد."
    }
   ]
  },
  {
   "id": "us",
   "name": "الأمريكي",
   "short": "US",
   "full": "الكود الأمريكي (ACI / AISC / ASCE)",
   "color": "#1f3a93",
   "refs": [
    {
     "code": "ACI CODE-318-25",
     "title": "Building Code for Structural Concrete",
     "note": "الإصدار الحالي (طُبع يوليو 2025). ACI 318-19 لسه متاح ومستخدم في مشاريع كتير."
    },
    {
     "code": "ASCE 7-22",
     "title": "Minimum Design Loads and Associated Criteria",
     "note": "الأحمال: ميتة، حية، رياح، زلازل."
    },
    {
     "code": "AISC 360-22",
     "title": "Specification for Structural Steel Buildings",
     "note": "بيغطي LRFD و ASD مع بعض."
    },
    {
     "code": "IBC 2024",
     "title": "International Building Code",
     "note": "الكود الأم اللي بيتبنى عليه اعتماد ACI و ASCE في المباني."
    }
   ]
  },
  {
   "id": "gulf",
   "name": "الخليجي",
   "short": "SBC / UAE",
   "full": "أكواد الخليج (السعودية والإمارات)",
   "color": "#8a4b08",
   "refs": [
    {
     "code": "SBC 304-18",
     "title": "الكود السعودي للمنشآت الخرسانية",
     "note": "الإصدار التاني 2018، مبني على ACI 318-14 مع تعديلات سعودية للمناخ والمواد."
    },
    {
     "code": "SBC 301",
     "title": "الأحمال والقوى والزلازل والرياح",
     "note": "مبني على ASCE 7. موقع المركز بيطلع نسخة 2024 — اتأكد من الإصدار المعتمد."
    },
    {
     "code": "SBC 303 / 302",
     "title": "التربة والأساسات / الفحص والاختبار",
     "note": "الخليج بيفصل الفحص في كود مستقل، مش جوه كود الخرسانة."
    },
    {
     "code": "Dubai Building Code",
     "title": "كود دبي",
     "note": "خرسانة على ACI 318-19، رياح وزلازل على ASCE 7-16، جيوتقني على BS EN 1997."
    },
    {
     "code": "ADIBC",
     "title": "كود أبوظبي الدولي",
     "note": "مبني على أكواد 2009 الدولية — دبي وأبوظبي مش نفس الأساس."
    }
   ]
  }
 ],
 "chapters": [
  {
   "id": "conc",
   "ar": "خرسانة مسلحة",
   "en": "Reinforced concrete",
   "ready": true,
   "icon": "▦"
  },
  {
   "id": "soil",
   "ar": "تربة وأساسات وأحمال",
   "en": "Soil, foundations, loads",
   "ready": true,
   "icon": "▤"
  },
  {
   "id": "steel",
   "ar": "أعمال معدنية",
   "en": "Structural steel",
   "ready": true,
   "icon": "▥"
  },
  {
   "id": "mep",
   "ar": "كهرباء وصحي وتكييف",
   "en": "Electrical, plumbing, HVAC",
   "ready": true,
   "icon": "⌁"
  },
  {
   "id": "fire",
   "ar": "حريق وطرق وإتاحة",
   "en": "Fire, roads, accessibility",
   "ready": true,
   "icon": "⚠"
  }
 ],
 "items": [
  {
   "id": "ecp-1",
   "code": "ecp",
   "ch": "conc",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of ECP 203",
   "en": "ECP 203-2025 is the sixth edition, issued by Ministerial Decree 894 of 2025. It sets the minimum requirements for materials, design, detailing, execution, inspection and testing of reinforced and prestressed concrete structures in Egypt. It replaces the 2020 edition (Decree 612 of 2020), which still governs any project whose contract names it.",
   "ar": "الكود المصري 203-2025 هو الإصدار السادس، وصدر بقرار وزاري رقم 894 لسنة 2025. بيحدد الحد الأدنى للمواد والتصميم والتفاصيل والتنفيذ والفحص والاختبار للمنشآت الخرسانية المسلحة وسابقة الإجهاد في مصر، وبيحل محل إصدار 2020 (قرار 612 لسنة 2020) اللي لسه بيحكم أي مشروع العقد بتاعه بينص عليه.",
   "svg": "scope",
   "tips": [
    "الإصدار اللي بيحكم شغلك هو اللي العقد بيسموه مش الأحدث. لو العقد بيسمح، استخدم 2025 واكتب رقم القرار في لوحة البيانات.",
    "الفرق بين 2020 و2025 مش في الميكانيكا، لكن في أرقام الغطاء والرتب وحدود القص. أي جدول بتنقل منه لازم تتأكد من إصداره."
   ],
   "src": "ECP 203-2025 — الإصدار السادس، قرار وزاري 894 لسنة 2025 (قرار الإصدار والمقدمة)",
   "conf": "v"
  },
  {
   "id": "ecp-2",
   "code": "ecp",
   "ch": "conc",
   "t": "طريقة التصميم: الحالات الحدية",
   "te": "Design method: limit states",
   "en": "Design follows the limit-states method. Ultimate limit state covers safety against collapse, checked with factored loads against reduced resistance. Stability covers overturning, sliding and uplift of the whole structure. Serviceability covers deflection and cracking under service loads, and the code sets the limits for both.",
   "ar": "التصميم بطريقة الحالات الحدية. الحالة الحدية القصوى بتضمن الأمان ضد الانهيار، وبتتقارن فيها الأحمال المضروبة في معاملات مع مقاومة مخفضة. بعدها التحقق من اتزان المنشأ ككل (انقلاب، انزلاق، طفو)، ثم حالة الصلاحية اللي بتحدد حدود الترخيم والتشرخ تحت الأحمال الخدمية.",
   "svg": "limit",
   "tips": [
    "في مبنى سكني عادي الترخيم والتشرخ بيتحكموا أكتر من الانهيار. الكمرة الطويلة عمقها بيتحدد من العرض مش من المقاومة.",
    "التحقق من الطفو مهم في الأساسات والقبو الأرضي، والكود بيعطيك تركيبة خاصة بيه بمعامل 0.90 على الوزن الذاتي."
   ],
   "src": "ECP 203-2025 — الباب الثالث، 3-1: 3-1-1 الحالة الحدية القصوى، 3-1-2 اتزان المنشأ، 3-1-3 حالة الصلاحية (ترخيم وتشرخ)",
   "conf": "v"
  },
  {
   "id": "ecp-3",
   "code": "ecp",
   "ch": "conc",
   "t": "معاملات الأحمال: التركيبات الرسمية",
   "te": "Load combinations",
   "en": "Gravity: U = 1.40 D + 1.60 L (Eq. 3-1). When the live load is 75% of the dead load or less, U = 1.50 (D + L) may be used (Eq. 3-2). With earth or water pressure: U = 1.40 D + 1.60 (E + L) (Eq. 3-3). With wind: U = 0.80 (1.40 D + 1.60 L + 1.60 W) (Eq. 3-4). With temperature, shrinkage or creep: U = 1.12 D + alpha L + S (Eq. 3-5). For stability and uplift: U = 0.90 D (Eq. 3-6). Alpha is 0.25 residential, 0.50 public and commercial, 1.00 storage and water tanks.",
   "ar": "أحمال رأسية: U = 1.40 D + 1.60 L (معادلة 3-1). ولو الحمل الحي 75% من الميت أو أقل ممكن U = 1.50 (D + L) (معادلة 3-2). مع ضغط التربة أو المياه: U = 1.40 D + 1.60 (E + L) (معادلة 3-3). مع الرياح: U = 0.80 (1.40 D + 1.60 L + 1.60 W) (معادلة 3-4). مع الحرارة والانكماش والزحف: U = 1.12 D + α L + S (معادلة 3-5). وللاتزان والطفو: U = 0.90 D (معادلة 3-6). وα = 0.25 للسكن، 0.50 للعام والتجاري، 1.00 للمخازن وخزانات المياه.",
   "svg": "factors",
   "tips": [
    "التركيبة 0.90 D هي اللي بتكشف مشاكل الطفو في الخزانات والأقبية، وكتير بينساها.",
    "لو بتصمم خزان أو سرداب تحت الأرض، ضغط المياه هو الحمل الحاكم مش الوزن الذاتي."
   ],
   "src": "ECP 203-2025 — الباب الثالث، 3-2-1-1-2 (معادلات 3-1 إلى 3-6 ومعامل α)",
   "conf": "v"
  },
  {
   "id": "ecp-4",
   "code": "ecp",
   "ch": "conc",
   "t": "رتبة الخرسانة والمقاومة المميزة",
   "te": "Concrete grade and characteristic strength",
   "en": "Characteristic strength fcu is measured on 150 mm cubes at 28 days. The minimum is 20 N/mm2 for reinforced concrete, 15 for plain concrete and 30 for prestressed concrete, and the code grades run from 20 up to 60. Table 2-14 gives the correction factors: 100 mm cube 0.97, 150 mm cube 1.00, 200 mm cube 1.05, 150x300 cylinder 1.20.",
   "ar": "المقاومة المميزة fcu بتتقاس على مكعب 150 مم بعد 28 يوم. الحد الأدنى 20 ن/مم² للخرسانة المسلحة، و15 للعادية، و30 لسابقة الإجهاد، والرتب من 20 لحد 60. وجدول 2-14 بيعطي معاملات التصحيح: مكعب 100 مم = 0.97، مكعب 150 = 1.00، مكعب 200 = 1.05، أسطوانة 150×300 = 1.20.",
   "svg": "cube",
   "tips": [
    "في الموقع بتتكلم في مكعبات، وفي التحليل بتتكلم في أسطوانة. التحويل بقى موثّق في جدول 2-14 مش اجتهاد.",
    "مكعب 100 مم نتيجته أعلى من 150 مم، فلو المقاول بياخد مكعبات صغيرة ويقارنها بالمقاومة المطلوبة لازم يضرب في المعامل."
   ],
   "src": "ECP 203-2025 — 2-3-2-1-2 (المقاومة المميزة والحد الأدنى للرتب) وجدول 2-13 وجدول 2-14 (معاملات تصحيح المقاومة حسب شكل العينة)",
   "conf": "v"
  },
  {
   "id": "ecp-5",
   "code": "ecp",
   "ch": "conc",
   "t": "درجات حديد التسليح",
   "te": "Reinforcement grades",
   "en": "The code designates steel by characteristic yield strength: B240, B400, B500, B600 and B700, with welded mesh designations such as B400CWR, and a ductility class C or D after the grade. B240 smooth bars are not allowed in elements resisting earthquakes. The steel specification is the Egyptian standard for reinforcing steel.",
   "ar": "الكود بيسمّي الحديد بالمقاومة المميزة للخضوع: B240 و B400 و B500 و B600 و B700، وشبكات ملحومة زي B400CWR، وبعدها درجة مطيلية C أو D. وحديد 240 الملساء ممنوع في العناصر المقاومة للزلازل. ومواصفة الحديد هي المواصفة المصرية لحديد التسليح.",
   "svg": "rebar",
   "tips": [
    "لو الجدول أو اللوحة مكتوب فيها 360 أو 400، اكتب الدرجة بالرمز الرسمي B400 عشان ما يحصلش لبس مع الأسماء القديمة.",
    "الملساء 240 بتستخدم في الكراسي والرباطات، مش في أسياخ الشد الأساسية."
   ],
   "src": "ECP 203-2025 — 2-2-5 (أنواع حديد التسليح ودرجات المطيلية) والمواصفة المصرية لحديد التسليح",
   "conf": "v"
  },
  {
   "id": "ecp-6",
   "code": "ecp",
   "ch": "conc",
   "t": "الغطاء الخرساني حسب بيئة التعرض",
   "te": "Concrete cover by exposure",
   "en": "Cover is set by exposure conditions, not by element type. Table 21-2: dry with humidity under 20% gives minimum grade 20 and 20 mm cover; dry 20-50% gives 325 kg/m3, 25 MPa and 25 mm; wet with water contact or moderate humidity gives 350 kg/m3, 30 MPa and 35 mm, or 45 mm where the bar diameter is large; wet and dry cycles give 375 kg/m3, 35 MPa and 40 mm, or 50 mm. Table 22-2 for chlorides: moderate humidity 350/30/45, wet-dry with salts 375/35/50, large elements near water 400/40/60, with the bracketed values applying to the larger bar sizes.",
   "ar": "الغطاء بيتحدد من ظروف التعرض مش من نوع العنصر. جدول 21-2: جاف ورطوبة أقل من 20% ← رتبة 20 وغطاء 20 مم؛ جاف 20-50% ← 325 كجم/م³ و25 ن/مم² و25 مم؛ مبلول ومحتك بالمياه أو رطوبة متوسطة ← 350 كجم/م³ و30 ن/مم² و35 مم (أو 45 مم للأقطار الكبيرة)؛ دورات جفاف وبلل ← 375 كجم/م³ و35 ن/مم² و40 مم (أو 50 مم). وجدول 22-2 للكلوريدات: رطوبة متوسطة 350/30/45، جاف ومبلول مع أملاح 375/35/50، عناصر كبيرة قرب المياه 400/40/60، والقيم بين الأقواس للأقطار الأكبر.",
   "svg": "cover",
   "tips": [
    "الغطاء في الكود بيتبني على البيئة والرتبة، فلو المقاول بيصب في بيئة بحرية لازم الرتبة تطلع مع الغطاء مش الغطاء لوحده.",
    "الغطاء 45 و50 و60 مش زيادة احتياط، ده مقابل عمر تشغيلي. تقليله بيقصّر عمر المنشأ في بيئة عدوانية."
   ],
   "src": "ECP 203-2025 — 2-4-3-7-2 (الغطاء الخرساني) مع جدول 21-2 (ظروف التعرض) وجدول 22-2 (بيئة الكلوريدات)",
   "conf": "v"
  },
  {
   "id": "ecp-7",
   "code": "ecp",
   "ch": "conc",
   "t": "أقل نسبة تسليح للانحناء",
   "te": "Minimum flexural reinforcement",
   "en": "Minimum tension steel is set by mu_min = 0.225 sqrt(fcu)/fy, and never less than 1.1/fy (Eq. 4-9). On top of that the code gives absolute minimums: with ordinary mild steel the steel area may not be less than 0.25% of the actual concrete area; with high-strength steel it may not be less than 0.15% of that area when fcu is 30 or less, and not less than 0.18% when fcu is 40 or more, interpolating between. The calculated steel may not be raised above the minimum by more than 30%.",
   "ar": "أقل نسبة تسليح للشد μmin = 0.225 √(fcu)/fy، وبحد أدنى 1.1/fy (معادلة 4-9). وفوق كده الكود بيعطي حد أدنى مطلق: مع الصلب الطري العادي مساحة التسليح ما تقلش عن 0.25% من مساحة القطاع الخرساني الفعلي؛ ومع الصلب عالي المقاومة ما تقلش عن 0.15% لما fcu ≤ 30، ولا تقل عن 0.18% لما fcu ≥ 40، وبت interpolation بينهم. والتسليح المحسوب ما يزيدش عن الحد الأدنى بأكثر من 30%.",
   "svg": "minreinf",
   "tips": [
    "الحد الأدنى مش رفاهية: كمرة مسلحة بأقل من اللازم بتتشرخ وتنهار في نفس اللحظة من غير إنذار.",
    "لو حساباتك طلعت تسليح أقل من الحد الأدنى، القطاع أكبر من اللازم أو الخرسانة رتبتها عالية — راجع العمق الأول."
   ],
   "src": "ECP 203-2025 — 4-2-1-2-ج (الحد الأدنى لصلب التسليح) معادلة 4-9 والنسب المئوية للصلب الطري وعالي المقاومة",
   "conf": "v"
  },
  {
   "id": "ecp-8",
   "code": "ecp",
   "ch": "conc",
   "t": "تصميم القص في الكمرات",
   "te": "Shear design in beams",
   "en": "Shear stress is q_u = Q_u / (b d), with the critical section at distance d/2 from the support face. The concrete alone carries q_cu, and the maximum allowed q_umax = 0.70 sqrt(fcu/gamma_c) but not more than 4.4 N/mm2. Table 4-4 gives it by grade: fcu 20 gives 2.56, 25 gives 2.86, 30 gives 3.13, 35 gives 3.38, 40 gives 3.60, 50 gives 4.04 and 60 gives 4.40 N/mm2. Above that limit the section must be enlarged, not reinforced more.",
   "ar": "إجهاد القص q_u = Q_u / (b·d)، والقطاع الحرج على مسافة d/2 من وش السند. الخرسانة لوحدها بتشيل q_cu، وأقصى إجهاد مسموح q_umax = 0.70 √(fcu/γc) وبحد أقصى 4.4 ن/مم². وجدول 4-4 بيحدده بالرتبة: fcu 20 ← 2.56، 25 ← 2.86، 30 ← 3.13، 35 ← 3.38، 40 ← 3.60، 50 ← 4.04، 60 ← 4.40 ن/مم². وفوق الحد ده القطاع بيتكبّر، مش التسليح بيزيد.",
   "svg": "shear",
   "tips": [
    "أول ما q_u تعدّي q_umax، مفيش كانة في الدنيا بتنقذك — كبّر المقطع أو ارفع الرتبة.",
    "قوة القص عند وش السند بتتحسب على مسافة d/2، وكتير بيحسبها عند الوش نفسه فتطلع أكبر من اللازم."
   ],
   "src": "ECP 203-2025 — 4-2-3-2-4 (إجهادات القص) ومعادلة 4-24 و 4-27 وجدول 4-4 (أقصى إجهاد قص مسموح حسب fcu)",
   "conf": "v"
  },
  {
   "id": "ecp-9",
   "code": "ecp",
   "ch": "conc",
   "t": "القص الثاقب في البلاطات والقواعد",
   "te": "Punching shear",
   "en": "Punching stress is q_up = Q_up / (b_o d), with the critical perimeter b_o taken at d/2 around the loaded area. Where punching reinforcement is used, the slab thickness may not be less than 250 mm, and the reinforcement is designed for the force beyond what the concrete carries.",
   "ar": "إجهاد القص الثاقب q_up = Q_up / (b_o·d)، ومحيط القص الحرج b_o بيتاخد على مسافة d/2 حوالين مساحة الحمل. ولو هتستخدم تسليح ثاقب، سمك البلاطة ما يقلش عن 250 مم، والتسليح بيتصمم للفرق اللي الخرسانة مش شايلاه.",
   "svg": "footing",
   "tips": [
    "الثاقب هو سبب انهيار قواعد الخزانات والبلاطات المسطحة. عمود على بلاطة من غير تسليح ثاقب أو كورة = خطر حقيقي.",
    "سمك 250 مم حد أدنى لو فيه تسليح ثاقب، فلو سماكتك أقل يبقى الحل زيادة السماكة أو تكبير مساحة الحمل."
   ],
   "src": "ECP 203-2025 — 4-2-4-3 (القص الثاقب) ومعادلة 4-44، مع 4-2-4-3-1 (بدون تسليح) و 4-2-4-3-2 (بتسليح ثاقب)",
   "conf": "v"
  },
  {
   "id": "ecp-10",
   "code": "ecp",
   "ch": "conc",
   "t": "طول التثبيت والتراكب",
   "te": "Development length and lap splices",
   "en": "Development length is Ld = alpha beta eta (fy/gamma_s) phi / (4 f_bu), with f_bu = 0.30 sqrt(fcu/gamma_c), and a minimum of 40 phi or 300 mm for deformed bars and 35 phi or 400 mm for plain bars. A lap splice is at least Ld, staggered laps are 1.3 Ld, no more than 50% of the bars are spliced at one section, and the clear spacing between lapped bars is limited to 150 mm or 20% of the lap.",
   "ar": "طول التثبيت Ld = α·β·η·(fy/γs)·φ / (4·f_bu)، و f_bu = 0.30 √(fcu/γc)، وبحد أدنى 40φ أو 300 مم للأسياخ المشّرشة، و35φ أو 400 مم للملساء. والوصلة بالتراكب = Ld على الأقل، والوصلات المتبادلة 1.3Ld، وما يزيدش عن 50% من الأسياخ متوصلة في قطاع واحد، والمسافة الصافية بين الأسياخ المتوصلة 150 مم أو 20% من طول الوصلة أيهما أقل.",
   "svg": "lap",
   "tips": [
    "لو المهندس قال «وصلة متر» على سيخ 16، ده Ld مش 1.3Ld. الوصلة المتبادلة بتحتاج أطول.",
    "تجميع كل الأسياخ في نفس القطاع غلط تنفيذي شائع: الشرط 50% كحد أقصى في القطاع."
   ],
   "src": "ECP 203-2025 — 4-2-5-1-4 (طول التثبيت، معادلة 4-66 و 4-67) و 4-2-5-4-1 (الوصلات بالتراكب والتبادل)",
   "conf": "v"
  },
  {
   "id": "ecp-11",
   "code": "ecp",
   "ch": "conc",
   "t": "الزلازل في الكود المصري",
   "te": "Seismic requirements",
   "en": "Seismic loading comes from ECP 201, and ECP 203 adds the detailing: closed hoops with 135 degree hooks in the confinement zones, closer spacing near beam ends and column ends, and limits on lap splice locations in seismic elements. The two codes are read together: one gives the force, the other gives the detailing.",
   "ar": "أحمال الزلازل من الكود المصري 201، والكود 203 بيضيف التفاصيل: كانات مغلقة بزاوية 135 درجة في مناطق التحزيز، وتباعد أقل عند أطراف الكمرات والأعمدة، وقيود على أماكن الوصلات في العناصر المقاومة للزلازل. الكودان بيتقروا مع بعض: واحد بيعطي القوة والتاني بيعطي التفاصيل.",
   "svg": "seismic",
   "tips": [
    "كانة بزاوية 90 في منطقة زلزالية = غلط تنفيذي متكرر. الزاوية 135 هي اللي بتمسك الغطاء.",
    "لو المشروع في مصر ومرتفعات أو مناطق نشاط زلزالي، راجع ECP 201 قبل ما تحدد معامل الزلزال."
   ],
   "src": "ECP 201-2012 — الفصل الثامن (أحمال الزلازل) مع تفاصيل الزلازل في ECP 203-2025 (الباب السادس)",
   "conf": "v"
  },
  {
   "id": "ecp-12",
   "code": "ecp",
   "ch": "conc",
   "t": "الاستلام والفحص: الهبوط والعينات",
   "te": "Acceptance: slump and sampling",
   "en": "Workability is checked by slump. Table 11-1: mass concrete 25-50 mm, footings and lightly reinforced sections 50-75 mm, normally reinforced sections 75-125 mm, heavily reinforced sections 125-175 mm, and deep foundations 125-200 mm. Self-compacting concrete is controlled by flow limits in Table 12-1. Samples are taken from the truck, not from the pump, and the acceptance decision is made on the 28-day cube results.",
   "ar": "قابلية التشغيل بتتقاس بالهبوط. جدول 11-1: خرسانة كتلية 25-50 مم، قواعد وقطاعات قليلة التسليح 50-75 مم، قطاعات عادية 75-125 مم، قطاعات كثيفة التسليح 125-175 مم، أساسات عميقة 125-200 مم. والخرسانة ذاتية الدمك بيتحكم فيها بحدود الانتشار في جدول 12-1. والعينات بتتاخد من العربة مش من المضخة، وقرار القبول على نتيجة المكعب بعد 28 يوم.",
   "svg": "qc",
   "tips": [
    "هبوط 180 مم في قاعدة مسلحة عادية معناه مياه زيادة، ومياه زيادة = مقاومة أقل وتشرخ.",
    "العينة من عند المضخة مش من العربة بتخليك مش عارف الخرسانة الأصلية كانت إيه."
   ],
   "src": "ECP 203-2025 — جدول 11-1 (قيم الهبوط حسب نوع العنصر) وجدول 12-1 (الخرسانة ذاتية الدمك)، مع أبواب ضبط الجودة والتنفيذ",
   "conf": "v"
  },
  {
   "id": "ecp-13",
   "code": "ecp",
   "ch": "conc",
   "t": "العيوب الشائعة في الموقع",
   "te": "Common site defects",
   "en": "The recurring defects are: cover blocks crushed or missing so the steel sits on the formwork, water added on site to make pumping easier, vibration that is too long (segregation) or too short (honeycomb), laps bunched at one section, and formwork struck before the concrete reaches the strength the code requires for that element.",
   "ar": "العيوب المتكررة: كراسي الغطاء متكسرة أو ناقصة فيقعد الحديد على الشدة، ومياه بتتزود في الموقع عشان الضخ يسهل، وهزاز زيادة (انفصال) أو قليل (تعشيش)، ووصلات متكدسة في قطاع واحد، وفك شدة قبل ما الخرسانة توصل للمقاومة اللي الكود بيطلبها للعنصر ده.",
   "svg": "defects",
   "tips": [
    "أي مياه بتتزود في الموقع بتغيّر نسبة المياه للأسمنت اللي حسبت عليها — سجّلها في يومية الصب.",
    "فك الشدة قبل الميعاد بيسبب ترخيم دائم مش بيظهر إلا في التشطيب، وساعتها التكلفة بتبقى كبيرة."
   ],
   "src": "ECP 203-2025 — باب التنفيذ (شروط الصب والفك والمعالجة) وباب ضبط الجودة",
   "conf": "p"
  },
  {
   "id": "ecp-14",
   "code": "ecp",
   "ch": "conc",
   "t": "أقصى نسبة تسليح وإعادة توزيع العزوم",
   "te": "Maximum steel ratio and moment redistribution",
   "en": "For a singly reinforced section the code caps the steel so the section stays ductile: Rmax and mu_max depend on the steel grade. Without redistribution, Table 4-1 gives Rmax 0.214 and mu_max 8.56e-4 fcu for B240, 0.189 and 4.36e-4 for B400, and 0.176 and 3.19e-4 for B500. With 10% redistribution, Table 4-2 gives 0.180 and 6.85e-4, 0.150 and 3.29e-4, and 0.137 and 2.38e-4. The lever arm may not exceed 0.95 d, and a/d may not be less than 0.1. Redistribution is allowed only when the sum of the negative moments at a support is at least half the moment My.",
   "ar": "في القطاع المسلح تسليح شد فقط، الكود بيحدد سقف للتسليح عشان القطاع يفضل مطيل: Rmax وμmax بيتوقفوا على رتبة الصلب. من غير إعادة توزيع، جدول 4-1 بيعطي B240 → 0.214 و8.56×10⁻⁴ fcu، وB400 → 0.189 و4.36×10⁻⁴، وB500 → 0.176 و3.19×10⁻⁴. ومع إعادة توزيع 10%، جدول 4-2 بيعطي 0.180 و6.85×10⁻⁴، و0.150 و3.29×10⁻⁴، و0.137 و2.38×10⁻⁴. وذراع العزم ما يزيدش عن 0.95d، والنسبة a/d ما تقلش عن 0.1. وإعادة التوزيع مسموحة بشرط إن مجموع العزوم السالبة عند الركيزة لا يقل عن نصف العزم My.",
   "svg": "minreinf",
   "tips": [
    "لو حساباتك طلبت تسليح أكتر من μmax، الحل مش زيادة حديد: كبّر العمق أو ارفع الرتبة أو استخدم تسليح ضغط.",
    "إعادة توزيع العزوم مش رفاهية حسابية — الكود بيربطها بشرط الاتزان والتشكل والتشرخ، ولو الشرط مش متحقق ترجع للجدول 4-1."
   ],
   "src": "ECP 203-2025 — 4-2-1-2-4 (أقصى نسبة صلب) وجدول 4-1 وجدول 4-2، مع شروط إعادة توزيع العزوم في نفس البند",
   "conf": "v"
  },
  {
   "id": "ecp-15",
   "code": "ecp",
   "ch": "conc",
   "t": "الأعمدة: نسب التسليح والكانات",
   "te": "Columns: steel ratios and ties",
   "en": "Longitudinal steel in a column may not be less than 1% and not more than 6% of the net concrete area. The yield strength used for longitudinal bars may not exceed 420 N/mm2. Ties are at least 8 mm diameter, with spacing between 80 and 300 mm, and the confinement ratio mu_sp may not be less than 0.36 (fcu/fyp)(Ac/Ak - 1). A section under small eccentricity may be designed for Pu not more than 0.04 fcu Ac, with a minimum eccentricity of 0.05 t or 20 mm, whichever is larger.",
   "ar": "التسليح الطولي في العمود ما يقلش عن 1% ولا يزيد على 6% من مساحة القطاع الخرساني الصافي. وإجهاد خضوع التسليح الطولي المستخدم ما يزيدش عن 420 ن/مم². والكانات قطرها 8 مم على الأقل، والمسافة بينها من 80 إلى 300 مم، ونسبة التحزيز μsp ما تقلش عن 0.36 (fcu/fyp)(Ac/Ak − 1). والقطاع اللي عليه لامركزية صغيرة بيتصمم لحمل Pu لا يزيد على 0.04 fcu·Ac، وبلامركزية لا تقل عن 0.05t أو 20 مم أيهما أكبر.",
   "svg": "rebar",
   "tips": [
    "نسبة 1% حد أدنى حتى لو الحساب طلب أقل — العمود بيتحمل عزوم مش محسوبة (رياح، زلزال، لامركزية تنفيذ).",
    "6% حد أقصى عملياً مش theoretical: فوقها الزحمة في القطاع بتمنع الصب السليم وتخلي الكانات مش قادرة تمسك الحديد."
   ],
   "src": "ECP 203-2025 — 4-2-1-6-1 (نسب التسليح الطولي والكانات في الأعمدة) معادلات 4-12، و4-2-1-3-1 (اللامركزية الصغرى)",
   "conf": "v"
  },
  {
   "id": "ecp-f1",
   "code": "ecp",
   "ch": "fire",
   "t": "كود الحريق المصري",
   "te": "The Egyptian fire code",
   "en": "Egypt has a separate code for the design of fire-resistant structures: it classifies buildings by use and height, sets the fire resistance period for each element, and sets the means of escape.",
   "ar": "مصر عندها كود مستقل لشروط ومواصفات تصميم المنشآت المقاومة للحريق. الكود بيصنّف المباني حسب الاستخدام والارتفاع، وبيحدد فترة مقاومة الحريق المطلوبة لكل عنصر (حوائط، بلاطات، أعمدة)، وبيحدد متطلبات مسارات الهروب. رقم الإصدار المعتمد محتاج تأكيد من الهيئة.",
   "svg": "firerating",
   "tips": [
    "مقاومة الحريق بتتحدد بالعنصر مش بالمبنى كله. مبنى R90 معناها إن كل عنصر فيه محقق 90 دقيقة، مش إن المبنى كله مقاوم."
   ],
   "src": "الكود المصري لشروط ومواصفات تصميم المنشآت المقاومة للحريق (الإصدار يحتاج تأكيد)",
   "conf": "c"
  },
  {
   "id": "ecp-f2",
   "code": "ecp",
   "ch": "fire",
   "t": "مسارات الهروب",
   "te": "Means of escape",
   "en": "Every floor needs enough exits and a short enough travel distance to reach them, and stairs must stay usable during a fire: protected, wide enough and never blocked.",
   "ar": "كل دور محتاج عدد مخارج كافي ومسافة سير قصيرة للوصول لهم، والسلم لازم يفضل صالح للاستخدام وقت الحريق: محمي، وعرضه كافي، ومش مسدود. الأرقام بتتحدد حسب استخدام المبنى وارتفاعه، والقيم النهائية من جدول الكود.",
   "svg": "egress",
   "tips": [
    "باب مخزن على السلم بيتقفل بالمفتاح = مسار هروب مسدود. دي أشهر ملاحظة في لجنة الحريق."
   ],
   "src": "الكود المصري للحريق — متطلبات مسارات الهروب (الإصدار يحتاج تأكيد)",
   "conf": "v"
  },
  {
   "id": "ecp-f3",
   "code": "ecp",
   "ch": "fire",
   "t": "الإطفاء والرشاشات",
   "te": "Fire suppression",
   "en": "Buildings above a certain size or height need a fire water network, hydrants and often sprinklers, fed by a tank and a pump sized for the required flow and duration.",
   "ar": "المباني فوق حجم أو ارتفاع معين محتاجة شبكة مياه حريق ومساحات إطفاء، وغالبًا رشاشات، ومغذية من خزان وطلمبة بمقاس يغطي التصرف والمدة المطلوبة. الخزان مش للاستخدام اليومي، وممنوع يتوصل بشبكة الشرب بدون نظام معتمد.",
   "svg": "sprinkler",
   "tips": [
    "طلمبة حريق بدون اختبار تشغيل سنوي بتفشل وقت الحاجة. الاختبار جزء من اشتراطات التشغيل."
   ],
   "src": "الكود المصري للحريق — أنظمة الإطفاء المائية (الإصدار يحتاج تأكيد)",
   "conf": "v"
  },
  {
   "id": "ecp-f4",
   "code": "ecp",
   "ch": "fire",
   "t": "الطرق: القطاع والتخطيط",
   "te": "Roads",
   "en": "Road design in Egypt follows the Egyptian road code for the cross section, the horizontal alignment and the pavement structure, with the urban code applied inside cities.",
   "ar": "تصميم الطرق في مصر بيمشي على الكود المصري للطرق في القطاع العرضي والتخطيط الأفقي وتصميم الرصف، وفيه كود منفصل للطرق الحضرية. العناصر الأساسية: عرض الحارة، الميول، الرؤية، ومناسيب الصرف. الأرقام من الكود المعتمد والجهة المالكة.",
   "svg": "road",
   "tips": [
    "طريق داخل مدينة بيمشي على كود مختلف عن طريق خارجي. نفس الرسمة مش صالحة للاتنين."
   ],
   "src": "الكود المصري لأعمال الطرق (الحضرية والخلوية) — الإصدار يحتاج تأكيد",
   "conf": "c"
  },
  {
   "id": "ecp-f5",
   "code": "ecp",
   "ch": "fire",
   "t": "الإتاحة",
   "te": "Accessibility",
   "en": "Accessibility requirements cover ramps, door widths, toilets and the route from the street to the building, and they apply to public buildings first.",
   "ar": "اشتراطات الإتاحة بتغطي المنحدرات وعرض الأبواب ودورات المياه ومسار الوصول من الشارع للمبنى. المنحدر المعتاد 1 إلى 12، والعرض الصافي بيسمح بمرور كرسي متحرك. الأولوية للمباني العامة والخدمية، لكن المباني السكنية الجماعية بتدخل تدريجيًا.",
   "svg": "ramp",
   "tips": [
    "منحدر 1:8 عشان «المسافة قصيرة» بيبقى خطر انزلاق للي بيدفع كرسي. الحد الأقصى 1:12 مش توصية."
   ],
   "src": "كود الإتاحة المصري (الإصدار يحتاج تأكيد) + ECP 201 للأبعاد",
   "conf": "c"
  },
  {
   "id": "us-f1",
   "code": "us",
   "ch": "fire",
   "t": "IBC وNFPA",
   "te": "IBC and NFPA",
   "en": "The IBC sets the fire-resistance ratings and the means of egress, while NFPA 101 gives the life safety requirements and NFPA 13 covers sprinkler design.",
   "ar": "IBC هو اللي بيحدد فترات مقاومة الحريق ومتطلبات مسارات الهروب في الفصلين 7 و10، وNFPA 101 هو كود سلامة الأرواح، وNFPA 13 هو كود تصميم الرشاشات. تلات وثائق بتشتغل مع بعض، وكل واحدة ليها نطاق.",
   "svg": "firerating",
   "tips": [
    "NFPA 13 مش بيقولك رشاش فين بس، بيحدد كثافة الرش (design density) ومساحة التشغيل، والاتنين بيحددوا تصرف الطلمبة."
   ],
   "src": "IBC Chapters 7 و 9 و 10 + NFPA 101 + NFPA 13",
   "conf": "p"
  },
  {
   "id": "us-f2",
   "code": "us",
   "ch": "fire",
   "t": "مسارات الهروب",
   "te": "Means of egress",
   "en": "Chapter 10 sets two means of egress for most occupied spaces, limits the travel distance to an exit, and sets a minimum stair width of 44 inches for most occupancies.",
   "ar": "الفصل 10 بيلزم بمخرجين لمعظم الفراغات المشغولة، وبيحدد أقصى مسافة سير للمخرج، وأقل عرض للسلم 44 بوصة (حوالي 1120 مم) لمعظم الاستخدامات. المسافة المسموحة بتزيد لو المبنى مرشّش بالكامل — لأن الرشاشات بتشتري وقت.",
   "svg": "egress",
   "tips": [
    "الرشاشات بتزود المسافة المسموحة، لكن مش بتلغي المخرج التاني. كتير بيخلطوا بين الاتنين."
   ],
   "src": "IBC Chapter 10 (Means of egress)",
   "conf": "v"
  },
  {
   "id": "us-f3",
   "code": "us",
   "ch": "fire",
   "t": "الرشاشات",
   "te": "Sprinkler design",
   "en": "A sprinkler system is designed for a density over an assumed operating area, and the water supply must deliver that flow for the required duration.",
   "ar": "نظام الرشاشات بيتصمم بكثافة رش (لتر/دقيقة لكل متر مربع) على مساحة تشغيل مفترضة، ومصدر المياه لازم يوفر التصرف ده للمدة المطلوبة. الرقم بيتحسب حسب خطورة الاستخدام، مش بيتاخد من كتالوج الرشاش.",
   "svg": "sprinkler",
   "tips": [
    "خزان حريق أقل من الحجم المحسوب بيمنع الاعتماد. الحساب بيطلع من كثافة الرش × المساحة × المدة."
   ],
   "src": "NFPA 13 (Installation of sprinkler systems)",
   "conf": "v"
  },
  {
   "id": "us-f4",
   "code": "us",
   "ch": "fire",
   "t": "الطرق",
   "te": "Roads",
   "en": "Road geometry in the US follows the AASHTO Green Book for the design speed, sight distance and cross slope, and the MUTCD for signs and markings.",
   "ar": "هندسة الطرق في أمريكا بتمشي على AASHTO Green Book للسرعة التصميمية ومسافة الرؤية والميل العرضي، وMUTCD للعلامات والخطوط الأرضية. السرعة التصميمية هي اللي بتحدد كل حاجة بعدها: نصف قطر المنحنى، الميل، والرؤية.",
   "svg": "road",
   "tips": [
    "تغيير السرعة التصميمية بيغير نصف قطر المنحنى والميل مع بعض. تعديل سرعة في وسط مشروع قائم بيلغي حسابات التصريف."
   ],
   "src": "AASHTO A Policy on Geometric Design (Green Book) + MUTCD",
   "conf": "p"
  },
  {
   "id": "us-f5",
   "code": "us",
   "ch": "fire",
   "t": "الإتاحة",
   "te": "Accessibility",
   "en": "The ADA Standards require an accessible route, a maximum ramp slope of 1 in 12, a clear width of 36 inches and level landings at the top and bottom of each run.",
   "ar": "معايير ADA بتطلب مسار وصول متاح، وأقصى ميل للمنحدر 1 إلى 12، وعرض صافي 36 بوصة (حوالي 915 مم)، وبسطة أفقية عند أول وآخر كل قلبة. المنحدر الطويل بيتقسم بسطات، وممنوع منحدر واحد طويل بدون تقسيم.",
   "svg": "ramp",
   "tips": [
    "الميل 1:12 بيقيس على المنحدر نفسه مش على الأرضية. منحدر قصير شديد الميل مرفوض زي الطويل."
   ],
   "src": "ADA Standards for Accessible Design (2010) + ICC A117.1",
   "conf": "v"
  },
  {
   "id": "us-f6",
   "code": "us",
   "ch": "fire",
   "t": "الحريق في التفاصيل",
   "te": "Fire-rated details",
   "en": "A rated wall or floor only works if its penetrations are protected: fire dampers in ducts, firestopping around pipes, and rated doors with self-closing hardware.",
   "ar": "الحائط أو البلاطة المقاومة للحريق بتفضل مقاومة بس لو اختراقاتها محمية: دامبر حريق في الدكتات، ومادة سد الاختراق حوالين المواسير، وأبواب معتمدة بقفل ذاتي. أي اختراق غير محمي بيلغي تصنيف العنصر كله.",
   "svg": "firedamper",
   "tips": [
    "مواسير الكهرباء البلاستيك بتخترق حائط مقاوم للحريق من غير سد = الحريق بيمر من الفتحة. ده بند فحص ثابت."
   ],
   "src": "IBC Chapter 7 (fire-resistance) + ASTM E814 / UL 1479 (firestop)",
   "conf": "p"
  },
  {
   "id": "gulf-f1",
   "code": "gulf",
   "ch": "fire",
   "t": "SBC 801 وكود الإمارات",
   "te": "SBC 801 and the UAE fire code",
   "en": "Saudi fire requirements sit in SBC 801, and the UAE applies the UAE Fire and Life Safety Code of Practice, enforced by Civil Defence.",
   "ar": "اشتراطات الحريق في السعودية في SBC 801، وفي الإمارات فيه كود الإمارات لسلامة الأرواح والحماية من الحريق اللي بيطبقه الدفاع المدني. الكود الإماراتي اتشدد في الواجهات والكلادينج بعد حرائق الأبراج المعروفة.",
   "svg": "firerating",
   "tips": [
    "اعتماد الدفاع المدني مش إجراء شكلي: المشروع بيتوقف لو الواجهات مش مطابقة للكود."
   ],
   "src": "SBC 801 (Fire Protection) + UAE Fire and Life Safety Code of Practice",
   "conf": "p"
  },
  {
   "id": "gulf-f2",
   "code": "gulf",
   "ch": "fire",
   "t": "مسارات الهروب",
   "te": "Means of escape",
   "en": "SBC 801 follows the IBC and NFPA 101 model for exits, travel distance and stair protection, and adds requirements for high-rise towers.",
   "ar": "SBC 801 بيمشي على منهج IBC وNFPA 101 في المخارج ومسافات السير وحماية السلالم، وبيضيف اشتراطات للأبراج العالية: سلم حريق محمي، ومناطق انتظار مؤقتة، وضغط هواء موجب في السلم لمنع دخان الحريق.",
   "svg": "egress",
   "tips": [
    "ضغط الهواء الموجب في السلم (stair pressurisation) بند أساسي في الأبراج. نظام مركب بدون اختبار ضغط = حماية على الورق."
   ],
   "src": "SBC 801 + NFPA 101",
   "conf": "v"
  },
  {
   "id": "gulf-f3",
   "code": "gulf",
   "ch": "fire",
   "t": "الواجهات والكلادينج",
   "te": "Facades and cladding",
   "en": "After major tower fires, Gulf codes restrict combustible cladding and require tested assemblies for the facade, with cavity barriers between floors.",
   "ar": "بعد حرائق الأبراج الكبيرة، أكواد الخليج قيّدت الكلادينج القابل للاشتعال وطلبت أنظمة واجهات مختبرة، وحواجز داخل التجويف بين الأدوار (cavity barriers) لمنع انتشار الحريق رأسيًا في الفراغ بين الكلادينج والحائط.",
   "svg": "firedamper",
   "tips": [
    "الفراغ بين الكلادينج والحائط بيعمل مدخنة. حاجز التجويف عند كل دور هو اللي بيمنع الحريق يوصل للسطح في دقايق."
   ],
   "src": "UAE Fire and Life Safety Code + SBC 801 (facade requirements)",
   "conf": "v"
  },
  {
   "id": "gulf-f4",
   "code": "gulf",
   "ch": "fire",
   "t": "الطرق",
   "te": "Roads",
   "en": "Road design in the Gulf follows national highway manuals and municipal standards, with design criteria set for extreme heat, sand drift and heavy truck traffic.",
   "ar": "تصميم الطرق في الخليج بيمشي على أدلة الطرق الوطنية واشتراطات البلديات، بمعايير مصممة للحرارة العالية وزحف الرمال وحركة الشاحنات الثقيلة. الرصف بيتحسب على درجات حرارة سطح أعلى بكتير من أوروبا، وده بيغير تصميم الأسفلت.",
   "svg": "road",
   "tips": [
    "الأسفلت في الخليج بيتصمم على درجة حرارة سطح عالية جدًا. نفس الخلطة المستخدمة في أوروبا بتترخم في الصيف."
   ],
   "src": "أدلة تصميم الطرق الوطنية + اشتراطات البلديات (الإصدار يحتاج تأكيد)",
   "conf": "v"
  },
  {
   "id": "gulf-f5",
   "code": "gulf",
   "ch": "fire",
   "t": "الإتاحة",
   "te": "Accessibility",
   "en": "Dubai and Abu Dhabi enforce accessibility requirements on public buildings and new developments, covering ramps, lifts, toilets and parking.",
   "ar": "دبي وأبوظبي بيطبقوا اشتراطات إتاحة على المباني العامة والمشاريع الجديدة: منحدرات، ومصاعد بأحجام مناسبة، ودورات مياه متاحة، وأماكن انتظار مخصصة. التفاصيل من كود الإمارة أو الجهة، وبتختلف بين دبي وأبوظبي.",
   "svg": "ramp",
   "tips": [
    "في الإمارات، اعتماد الإتاحة بيتم مع ترخيص البناء. مش بند يتظبط بعد التسليم."
   ],
   "src": "اشتراطات بلدية دبي وأبوظبي للإتاحة (الإصدار يحتاج تأكيد)",
   "conf": "c"
  },
  {
   "id": "gulf-f6",
   "code": "gulf",
   "ch": "fire",
   "t": "الدفاع المدني والاعتماد",
   "te": "Civil Defence approval",
   "en": "Fire drawings are submitted to Civil Defence before construction and again before occupancy, and the approval covers the water supply, the sprinkler design and the escape routes together.",
   "ar": "لوحات الحريق بتتقدم للدفاع المدني قبل التنفيذ وبعد كده قبل الإشغال. الاعتماد بيغطي مصدر المياه وتصميم الرشاشات ومسارات الهروب مع بعض، وأي تعديل في التقسيم الداخلي بيحتاج إعادة تقديم. ده الفرق العملي بين مشروع بيفتح في الميعاد ومشروع بيقعد شهور.",
   "svg": "sprinkler",
   "tips": [
    "تغيير التقسيم الداخلي بعد الاعتماد بيلغي الاعتماد. كتير من المشاريع بتتأخر بسبب التعديل ده مش بسبب التصميم."
   ],
   "src": "إجراءات الدفاع المدني (السعودية والإمارات)",
   "conf": "p"
  },
  {
   "id": "gulf-1",
   "code": "gulf",
   "ch": "conc",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of SBC 304",
   "en": "SBC 304 is the concrete part of the Saudi Building Code. It is built on ACI 318-14 with Saudi modifications for climate, materials and local regulation.",
   "ar": "SBC 304 هو الجزء الخرساني من الكود السعودي. مبني على ACI 318-14 مع تعديلات سعودية للمناخ والمواد والاشتراطات المحلية. الاتفاق بين المركز السعودي وACI بسمح باستخدام النص وتعديله، وACI نفسها مش مسؤولة عن التعديلات.",
   "svg": "scope",
   "tips": [
    "لما تلاقي بند سعودي مختلف عن ACI، ده تعديل محلي مش خطأ. الكود السعودي هو المرجع في السعودية."
   ],
   "src": "SBC 304-CR-18 — Preface و 1.2 (Scope)",
   "conf": "p"
  },
  {
   "id": "gulf-2",
   "code": "gulf",
   "ch": "conc",
   "t": "طريقة التصميم",
   "te": "Design method",
   "en": "SBC 304 follows the same strength design philosophy as ACI: factored load effects compared with a design strength reduced by phi.",
   "ar": "SBC 304 بيمشي على نفس فلسفة ACI: أثر الأحمال المضروبة في معاملات يقارن بمقاومة تصميمية = المقاومة الاسمية × φ. الفرق مش في الفلسفة، الفرق في القيم والاشتراطات الإضافية للتعرض الحراري والملوحة.",
   "svg": "limit",
   "tips": [
    "لو انت متعلم على ACI، انتقالك للسعودي سهل. اللي بيتغير هو جداول التعرض والمواد والفحص."
   ],
   "src": "SBC 304-CR-18 — Chapters 5 و 21",
   "conf": "p"
  },
  {
   "id": "gulf-3",
   "code": "gulf",
   "ch": "conc",
   "t": "معاملات الأمان",
   "te": "Load and resistance factors",
   "en": "Load combinations and strength reduction factors follow ACI closely, with local adjustments; the governing combinations are set by SBC 301 for loads.",
   "ar": "توليفات الأحمال ومعاملات تقليل المقاومة قريبة جدًا من ACI مع تعديلات محلية، وتوليفات الأحمال نفسها بتيجي من SBC 301 مش من كود الخرسانة. يعني عندك كودين لازم تقرأهم مع بعض.",
   "svg": "factors",
   "tips": [
    "في السعودية: SBC 301 للأحمال + SBC 304 للخرسانة + SBC 302 للفحص. تلات كودات مش واحد."
   ],
   "src": "SBC 301 (Loads) + SBC 304-CR-18 Chapter 5",
   "conf": "v"
  },
  {
   "id": "gulf-4",
   "code": "gulf",
   "ch": "conc",
   "t": "مقاومة الخرسانة",
   "te": "Concrete strength",
   "en": "Strength is specified on cylinders as in ACI, and the Saudi code adds requirements for cement type and chloride and sulphate limits suited to Gulf ground and water.",
   "ar": "المقاومة بتتحدد على أسطوانات زي ACI، والكود السعودي بيضيف اشتراطات على نوع الأسمنت وحدود الكلوريدات والكبريتات مناسبة لتربة ومياه الخليج. في المناطق الساحلية الأسمنت المقاوم للكبريتات بيتطلب بشكل صريح.",
   "svg": "cube",
   "tips": [
    "استخدام أسمنت عادي في تربة كبريتية بيقصر عمر الأساس بشكل كبير. دي أكتر نقطة بتتجاهل في المشاريع الصغيرة."
   ],
   "src": "SBC 304-CR-18 — Chapter 19 (Durability and exposure classes)",
   "conf": "v"
  },
  {
   "id": "gulf-5",
   "code": "gulf",
   "ch": "conc",
   "t": "درجات حديد التسليح",
   "te": "Reinforcement grades",
   "en": "SBC refers to ASTM bar specifications, so Grade 60 (420 MPa) is the common grade, with Grade 40 for stirrups in some designs.",
   "ar": "الكود السعودي بيحيل لمواصفات ASTM للحديد، فالدرجة الشائعة هي Grade 60 يعني 420 ميجا باسكال، وبيستخدم Grade 40 في الكانات في بعض التصميمات. الحديد المستورد لازم يكون معاه شهادة مطابقة للمواصفة.",
   "svg": "rebar",
   "tips": [
    "في الخليج بتلاقي حديد تركي وصيني وهندي في نفس الموقع. الشهادة والعلامة المطبوعة على السيخ هي الفيصل."
   ],
   "src": "SBC 304-CR-18 — Chapter 20 (Reinforcement material)",
   "conf": "v"
  },
  {
   "id": "gulf-6",
   "code": "gulf",
   "ch": "conc",
   "t": "الغطاء الخرساني",
   "te": "Cover in the Gulf",
   "en": "Cover follows the ACI table but is increased for the severe exposure of Gulf coasts: chloride attack pushes the required cover above the interior ACI values.",
   "ar": "الغطاء بيمشي على جدول ACI، لكن بيزيد في بيئات التعرض الشديدة على سواحل الخليج. هجوم الكلوريدات بيدفع الغطاء المطلوب فوق قيم ACI الداخلية، وبيوصل في بعض مشاريع السواحل لحد 50 مم و60 مم.",
   "svg": "cover",
   "tips": [
    "مشروع على البحر = غطاء أكبر + خرسانة أقل نفاذية + معالجة أطول. تقليل الغطاء عشان «الرسمة مش ماشية» قرار خطر."
   ],
   "src": "SBC 304-CR-18 — Table 20.5.1.3 مع تعديلات التعرض المحلي",
   "conf": "v"
  },
  {
   "id": "gulf-7",
   "code": "gulf",
   "ch": "conc",
   "t": "أقل نسبة تسليح",
   "te": "Minimum reinforcement",
   "en": "The minimum flexural steel follows the ACI-14 formulation, which the Saudi code inherited.",
   "ar": "أقل نسبة تسليح للانحناء بتتبع صيغة ACI-14 اللي الكود السعودي ورثها. القاعدة المنطقية واحدة: القطاع بعد الشرخ لازم يقاوم قد اللي كان بيقاومه قبل الشرخ على الأقل.",
   "svg": "minreinf",
   "tips": [
    "البلاطات في الخليج بتتشرخ أكتر من مصر بسبب فرق الحرارة بين النهار والليل. حديد التقوية والانكماش مش رفاهية."
   ],
   "src": "SBC 304-CR-18 — 9.6 (Beams)",
   "conf": "v"
  },
  {
   "id": "gulf-8",
   "code": "gulf",
   "ch": "conc",
   "t": "تصميم القص",
   "te": "Shear design",
   "en": "Shear strength follows the ACI approach: concrete contribution plus stirrups, with a maximum limit on the shear stress carried.",
   "ar": "مقاومة القص بتتبع منهج ACI: مساهمة الخرسانة + الكانات، مع حد أقصى لإجهاد القص. الكود السعودي مبني على إصدار 2014، يعني معامل تأثير المقاس اللي اتضاف في 2019 مش موجود فيه بنفس الصيغة.",
   "svg": "shear",
   "tips": [
    "لو بتقارن تصميم سعودي بتصميم أمريكي حديث، فرق معامل المقاس ممكن يفسر فرق 10–15% في الكانات."
   ],
   "src": "SBC 304-CR-18 — Chapter 22 (Sectional strength)",
   "conf": "v"
  },
  {
   "id": "gulf-9",
   "code": "gulf",
   "ch": "conc",
   "t": "طول التثبيت والتراكب",
   "te": "Development and lap length",
   "en": "Development length uses the ACI formulation; in Gulf practice longer laps are common where cover and spacing are unfavourable.",
   "ar": "طول التثبيت بيستخدم صيغة ACI. في الممارسة الخليجية الوصلات بتبقى أطول في الحالات اللي الغطاء فيها كبير والتباعد ضيق، وده بيعوّض نقص التقييد الجانبي.",
   "svg": "lap",
   "tips": [
    "الحديد المستورد بأطوال مختلفة عن المصري (6 و12 متر شائعة). ده بيغير أماكن الوصلات في الرسمة."
   ],
   "src": "SBC 304-CR-18 — Chapter 25 (Reinforcement details)",
   "conf": "v"
  },
  {
   "id": "gulf-10",
   "code": "gulf",
   "ch": "conc",
   "t": "الزلازل",
   "te": "Seismic provisions",
   "en": "Saudi Arabia has low to moderate seismicity but the code is mandatory: SBC 301 sets the seismic hazard and SBC 304 adds the detailing for the higher categories.",
   "ar": "السعودية نشاطها الزلزالي منخفض إلى متوسط، لكن الكود ملزم. SBC 301 بيحدد خطر الزلازل والخرايط، وSBC 304 بيضيف التفاصيل المطيلية للفئات الأعلى. المشاريع الحكومية والمنشآت المهمة بتتعامل بجدية أكتر مع البند.",
   "svg": "seismic",
   "tips": [
    "الإمارات: دبي بتحسب الزلازل على ASCE 7-16 وأبوظبي على أكواد 2009. نفس المبنى بيتصمم مرتين لو اتنقل بين الإمارتين."
   ],
   "src": "SBC 301 (Seismic) + SBC 304-CR-18 Chapter 18",
   "conf": "p"
  },
  {
   "id": "gulf-11",
   "code": "gulf",
   "ch": "conc",
   "t": "الفحص في كود منفصل",
   "te": "Separate inspection code",
   "en": "Inspection and testing are not inside the concrete code: SBC 302 covers structural testing and inspection as its own document.",
   "ar": "الفحص والاختبار مش جوه كود الخرسانة. SBC 302 هو كود مستقل للفحص والاختبار الإنشائي. ده فرق تنظيمي مهم: في مصر وأمريكا الفحص جزء من كود الخرسانة نفسه.",
   "svg": "qc",
   "tips": [
    "مهندس استلام في السعودية محتاج يعرف تلات كودات مش واحد. ده بيأثر على وقت التسليم والمراجعة."
   ],
   "src": "SBC 302 (Structural testing and inspection)",
   "conf": "p"
  },
  {
   "id": "gulf-12",
   "code": "gulf",
   "ch": "conc",
   "t": "الصب في جو حار",
   "te": "Hot weather concreting",
   "en": "Gulf practice is dominated by hot weather: high evaporation, rapid slump loss and a real risk of plastic shrinkage cracking within the first hours.",
   "ar": "الممارسة الخليجية بيحكمها الجو الحار: تبخر عالي، فقد سريع للهبوط، وخطر حقيقي لشروخ الانكماش اللدن في أول ساعات. الكود بيشترط ضبط درجة حرارة الخلطة وتبريد المياه أو الركام، ومعالجة فورية بعد الصب.",
   "svg": "defects",
   "tips": [
    "الصب بالليل وتغطية السطح فورًا مش رفاهية في يوليو وأغسطس. شركات كبيرة بتعمل كده إلزامي."
   ],
   "src": "SBC 304-CR-18 — متطلبات التنفيذ والمعالجة؛ ACI 305 (Hot weather)",
   "conf": "p"
  },
  {
   "id": "ecp-m1",
   "code": "ecp",
   "ch": "mep",
   "t": "الأكواد اللي بتحكم الكهروميكانيك",
   "te": "The MEP code family",
   "en": "Egyptian electrical, plumbing and HVAC work is governed by separate Egyptian codes, not by the concrete code: electrical installations, sanitary installations and the air-conditioning code ECP 304.",
   "ar": "الكهروميكانيك في مصر مش في كود واحد. فيه كود للتمديدات الكهربائية في المباني، وكود للأعمال الصحية، وكود للتكييف والتبريد (ECP 304). كل واحد ليه لجنة وإصدار مختلف، وده معناه إنك لازم تراجع التلاتة في المشروع الواحد.",
   "svg": "demandload",
   "tips": [
    "مهندس مدني مش مسؤول عن التصميم الكهربائي، لكنه مسؤول عن الفتحات والمسارات. التنسيق هو اللي بيفرق."
   ],
   "src": "أكواد التمديدات الكهربائية والأعمال الصحية المصرية (أرقام الإصدارات تحتاج تأكيد) + ECP 304 للتكييف",
   "conf": "c"
  },
  {
   "id": "ecp-m2",
   "code": "ecp",
   "ch": "mep",
   "t": "الأحمال الكهربائية ومعامل الطلب",
   "te": "Electrical load and demand factor",
   "en": "The connected load is not the design load: demand factors reduce the load that the supply and the panel must carry, because not every circuit works at full power at the same time.",
   "ar": "الحمل الموصّل مش هو الحمل التصميمي. معامل الطلب (demand factor) بيقلل الحمل اللي المغذي واللوحة لازم يشيلوه، لأن مش كل الدواير شغالة بأقصى قدرة في نفس اللحظة. لو حسبت كل حاجة 100% هتطلع بمغذي أكبر من اللازم وتكلفة زيادة.",
   "svg": "demandload",
   "tips": [
    "مقاول بيطلب مغذي أكبر «احتياطي» بيكلف العميل في العداد والمحول. الرقم الصح من حساب معاملات الطلب مش من التقدير."
   ],
   "src": "الكود المصري للتمديدات الكهربائية — حساب الأحمال ومعاملات الطلب (الإصدار يحتاج تأكيد)",
   "conf": "v"
  },
  {
   "id": "ecp-m3",
   "code": "ecp",
   "ch": "mep",
   "t": "التأريض والحماية",
   "te": "Earthing and protection",
   "en": "Every installation needs an earthing system and residual current protection so that a fault trips the circuit instead of energising the metalwork a person touches.",
   "ar": "كل تمديد محتاج نظام تأريض وقاطع تيار تسرب أرضي (RCD)، بحيث أي عيب في العزل يفصل الدايره بدل ما يكهرب جسم معدني حد بيلمسه. مقاومة التأريض بتتقاس في الموقع وبتتسجل، ومش بتفترض.",
   "svg": "grounding",
   "tips": [
    "قضيب تأريض مدفون بدون قياس مقاومة = ورقة على الورق بس. اطلب قياس بمقياس تأريض معتمد."
   ],
   "src": "الكود المصري للتمديدات الكهربائية — التأريض والحماية (الإصدار يحتاج تأكيد)",
   "conf": "v"
  },
  {
   "id": "ecp-m4",
   "code": "ecp",
   "ch": "mep",
   "t": "الأعمال الصحية: الميول والتهوية",
   "te": "Drainage slope and venting",
   "en": "Drainage pipes need a minimum slope to carry solids, and every trap needs venting so that the water seal is not pulled out by the pressure in the stack.",
   "ar": "مواسير الصرف محتاجة ميل أدنى عشان تنقل المخلفات مع المياه، وكل سيفون محتاج تهوية عشان الضغط في العامود مايسحبش الماء المانع للروائح. سيفون من غير تهوية = ريحة في الحمام وشفط للمية بعد كل طرد.",
   "svg": "drainage",
   "tips": [
    "تغيير مسار ماسورة الصرف لتجنب كمرة بيقلل الميل. الحل الصح تنسيق قبل الصب مش تكسير بعد البياض."
   ],
   "src": "الكود المصري للأعمال الصحية — الميول والتهوية (الإصدار يحتاج تأكيد)",
   "conf": "v"
  },
  {
   "id": "ecp-m5",
   "code": "ecp",
   "ch": "mep",
   "t": "التنسيق مع الإنشائي",
   "te": "Coordination with structure",
   "en": "No pipe or duct may cut a beam or a column without the structural designer's approval: openings change the shear path and can remove the only reinforcement resisting it.",
   "ar": "مفيش ماسورة أو دكت يقطع كمرة أو عمود من غير موافقة المصمم الإنشائي. الفتحة بتغير مسار القص، وممكن تشيل الحديد الوحيد اللي بيقاومه. الفتحات المخصصة بتتعمل قبل الصب وبتتعزز، مش بتتخرم بعد الصب.",
   "svg": "penetration",
   "tips": [
    "«فتحة صغيرة مش هتفرق» هي الجملة اللي بتعمل أشهر مشكلة تنسيق في المشاريع. الفتحة في منطقة القص عند الركيزة أخطر مكان ممكن."
   ],
   "src": "ECP 203-2020 (فتحات واختراقات) + أكواد الكهروميكانيك",
   "conf": "p"
  },
  {
   "id": "us-m1",
   "code": "us",
   "ch": "mep",
   "t": "أكواد الكهروميكانيك",
   "te": "NEC, IPC and IMC",
   "en": "In the US system each trade has its own code: NEC (NFPA 70) for electrical, IPC for plumbing, IMC for mechanical, with IBC tying them into the building code.",
   "ar": "في النظام الأمريكي كل تخصص ليه كود: NEC (NFPA 70) للكهرباء، وIPC للصحي، وIMC للتكييف والتهوية. الكود الدولي IBC هو اللي بيربطهم بالمبنى وبيحدد اشتراطات الحماية. الفصل بينهم واضح جدًا وبيخلي المسؤولية مفهومة.",
   "svg": "demandload",
   "tips": [
    "NEC بيتحدث كل 3 سنين. المدينة أو الولاية بتحدد الإصدار المعتمد، مش أحدث إصدار بالضرورة."
   ],
   "src": "NFPA 70 (NEC) + IPC + IMC + IBC",
   "conf": "p"
  },
  {
   "id": "us-m2",
   "code": "us",
   "ch": "mep",
   "t": "حساب الأحمال الكهربائية",
   "te": "Load calculation",
   "en": "NEC Article 220 sets the method: general lighting load per unit area, small appliance and laundry circuits, then demand factors applied by the code tables.",
   "ar": "المادة 220 في NEC هي طريقة الحساب: حمل إضاءة عام لكل وحدة مساحة، ودواير أجهزة صغيرة وغسيل، وبعدين معاملات طلب من جداول الكود. الحساب بيطلع منه حجم الخدمة والمغذي، وبيتسجل في مستندات المشروع.",
   "svg": "demandload",
   "tips": [
    "حمل الإضاءة في NEC بوحدة VA لكل قدم مربع. التحويل للمتر المربع غلط شائع بيقلل الحمل بحوالي 10%."
   ],
   "src": "NEC Article 220 (Branch-circuit, feeder and service calculations)",
   "conf": "v"
  },
  {
   "id": "us-m3",
   "code": "us",
   "ch": "mep",
   "t": "التأريض والحماية",
   "te": "Grounding and GFCI",
   "en": "NEC Article 250 covers grounding and bonding, and GFCI protection is required in wet locations such as bathrooms, kitchens and outdoors.",
   "ar": "المادة 250 في NEC للتوثيق والتأريض (grounding and bonding)، ومطلوب حماية GFCI في الأماكن الرطبة: الحمامات والمطابخ والخارج. الفرق بين grounding وbonding مهم: الأول مسار للأرض، والتاني ربط الأجزاء المعدنية ببعضها عشان ماتبقاش فرق جهد.",
   "svg": "grounding",
   "tips": [
    "GFCI بيقيس فرق التيار بين الفاز والنيوترال ويفصل عند 5 مللي أمبير تقريبًا. جهاز غلط في مكان رطب بيساوي خطر صعق."
   ],
   "src": "NEC Articles 250 و 210.8 (GFCI)",
   "conf": "v"
  },
  {
   "id": "us-m4",
   "code": "us",
   "ch": "mep",
   "t": "الصحي: وحدات التركيب والميول",
   "te": "Fixture units and slope",
   "en": "The plumbing code sizes drains by fixture units rather than by pipe count, and sets a minimum slope of about 1 in 48 for small diameter horizontal drains.",
   "ar": "كود الصحي بيحسب أقطار الصرف بوحدات التركيب (fixture units) مش بعدد المواسير. والميل الأدنى للمواسير الأفقية الصغيرة حوالي 1 إلى 48 (يعني ربع بوصة لكل قدم لثلاث بوصة وأقل). الميل بيقلل مع زيادة القطر.",
   "svg": "drainage",
   "tips": [
    "ميل زيادة مش أحسن: الميل الكبير بيخلي المية تسبق المخلفات وتسد الماسورة. الميل محسوب مش تقديري."
   ],
   "src": "IPC — fixture units, slopes and venting",
   "conf": "v"
  },
  {
   "id": "us-m5",
   "code": "us",
   "ch": "mep",
   "t": "التهوية وحساب التكييف",
   "te": "Ventilation and cooling load",
   "en": "ASHRAE 62.1 sets the outdoor air required per person and per area, and the cooling load is calculated by an hour-by-hour method rather than by a rule of thumb.",
   "ar": "ASHRAE 62.1 بيحدد كمية الهواء الخارجي المطلوبة لكل شخص ولكل مساحة. وحساب حمل التبريد بيتعمل بطريقة ساعية (hourly) على مدار السنة مش بقاعدة تقريبية زي «طن لكل 15 متر». ASHRAE 90.1 بيمثل جانب كفاءة الطاقة.",
   "svg": "hvac",
   "tips": [
    "«طن تبريد لكل 15 متر مربع» قاعدة سوق مش حساب. بتطلع أجهزة أكبر من اللازم، وبتشتغل متقطع، وبترفع الرطوبة في الجو الرطب."
   ],
   "src": "ASHRAE 62.1 (ventilation) + ASHRAE 90.1 (energy) + IMC",
   "conf": "v"
  },
  {
   "id": "us-m6",
   "code": "us",
   "ch": "mep",
   "t": "التنسيق مع الإنشائي",
   "te": "Coordination with structure",
   "en": "Cutting reinforcing steel is prohibited unless the structural engineer approves it, so sleeves and openings must be shown on the structural drawings before the pour.",
   "ar": "قطع حديد التسليح ممنوع إلا بموافقة المهندس الإنشائي. عشان كده الفتحات والمواسير المارة لازم تكون مرسومة على لوحات الإنشائي قبل الصب، ومعاها تعزيز الفتحة. الاختراق العشوائي بعد الصب بيلغي حسابات القص.",
   "svg": "penetration",
   "tips": [
    "في المشاريع الأمريكية المفتش بيسأل عن لوحة اختراقات معتمدة (penetration drawing). من غيرها الاختراق مرفوض حتى لو صغير."
   ],
   "src": "ACI CODE-318-25 (openings and reinforcement) + IBC",
   "conf": "p"
  },
  {
   "id": "gulf-m1",
   "code": "gulf",
   "ch": "mep",
   "t": "أكواد الكهروميكانيك",
   "te": "SBC 401, 501 and 701",
   "en": "The Saudi building code splits the trades the same way: SBC 401 electrical, SBC 501 mechanical and SBC 701 sanitary, each separate from the structural codes.",
   "ar": "الكود السعودي مقسّم بنفس الطريقة: SBC 401 للكهرباء، وSBC 501 للتكييف والميكانيكا، وSBC 701 للأعمال الصحية. كل واحد كود مستقل، وبيتعتمد من الدفاع المدني والجهة المحلية في مراحل مختلفة.",
   "svg": "demandload",
   "tips": [
    "لو المشروع في السعودية، لازم تعرف مين الجهة اللي بتعتمد كل كود — البلدية للصحي، والدفاع المدني للحريق، وشركة الكهرباء للأحمال."
   ],
   "src": "SBC 401 (Electrical) + SBC 501 (Mechanical) + SBC 701 (Sanitary)",
   "conf": "p"
  },
  {
   "id": "gulf-m2",
   "code": "gulf",
   "ch": "mep",
   "t": "الأحمال ومعاملات الطلب",
   "te": "Loads and demand factors",
   "en": "SBC 401 follows the NEC approach to load calculation and demand factors, with Saudi amendments for local supply conditions.",
   "ar": "SBC 401 بيمشي على منهج NEC في حساب الأحمال ومعاملات الطلب، مع تعديلات سعودية على ظروف التغذية المحلية. في المشاريع الكبيرة الحمل التبريدي هو اللي بيحكم حجم الخدمة الكهربائية، مش الإضاءة.",
   "svg": "demandload",
   "tips": [
    "في الخليج التكييف بياخد النسبة الأكبر من الحمل الكهربائي. تحسين غلاف المبنى بيقلل الحمل الكهربائي مش التبريد بس."
   ],
   "src": "SBC 401 — Load calculation",
   "conf": "v"
  },
  {
   "id": "gulf-m3",
   "code": "gulf",
   "ch": "mep",
   "t": "التأريض",
   "te": "Earthing",
   "en": "Gulf electrical codes require a proven earthing system with measured resistance, and sandy dry soil makes that harder than in wet climates.",
   "ar": "أكواد الكهرباء الخليجية بتطلب نظام تأريض مثبت بمقاومة مقاسة. التربة الرملية الجافة في الخليج بتخلي مقاومة التأريض أعلى، فبيتطلب أقطاب أعمق أو مواد محسنة للتربة أو شبكة تأريض للمبنى كله. القياس هو الدليل.",
   "svg": "grounding",
   "tips": [
    "قياس التأريض في الصيف بيطلع رقم مختلف عن الشتاء. بعض الجهات بتطلب القياس في أسوأ حالة."
   ],
   "src": "SBC 401 — Earthing and bonding",
   "conf": "v"
  },
  {
   "id": "gulf-m4",
   "code": "gulf",
   "ch": "mep",
   "t": "الأعمال الصحية",
   "te": "Sanitary works",
   "en": "SBC 701 covers sanitary drainage and venting on the IPC model, and Gulf practice adds grease traps, lift stations and treated-water reuse.",
   "ar": "SBC 701 بيغطي الصرف والتهوية على منهج IPC. الممارسة الخليجية بتضيف حاجات مش موجودة في مصر بنفس الانتشار: مصائد الدهون في المطابخ، ومحطات رفع للمياه الجوفية العالية، وشبكات إعادة استخدام المياه المعالجة (TSE) للري.",
   "svg": "drainage",
   "tips": [
    "شبكة TSE لونها بنفسجي ومواسيرها منفصلة تمامًا عن مياه الشرب. خلط الخطين في الموقع حادثة خطيرة ومكلفة."
   ],
   "src": "SBC 701 (Sanitary) + ممارسة TSE الخليجية",
   "conf": "p"
  },
  {
   "id": "gulf-m5",
   "code": "gulf",
   "ch": "mep",
   "t": "التكييف والتبريد المركزي",
   "te": "HVAC and district cooling",
   "en": "Cooling loads in the Gulf are extreme and continuous, and district cooling serves many developments, which moves the design question from the unit to the plant and the pipe network.",
   "ar": "أحمال التبريد في الخليج قاسية ومستمرة طول السنة تقريبًا. التبريد المركزي (district cooling) بيخدم مجمعات كاملة، فالسؤال الهندسي بيتحول من «جهاز كام طن» لـ «محطة كام ومقاس شبكة المياه المبردة وإزاي تتحمل التمدد». SBC 501 بيغطي اشتراطات التكييف.",
   "svg": "hvac",
   "tips": [
    "مواسير المياه المبردة تحتاج معالجة تمدد ومحابس عند كل مبنى. تصميمها بيدخل في تنسيق الأسقف المعلقة والأعمدة."
   ],
   "src": "SBC 501 (Mechanical) + ASHRAE 90.1",
   "conf": "p"
  },
  {
   "id": "gulf-m6",
   "code": "gulf",
   "ch": "mep",
   "t": "التنسيق مع الإنشائي",
   "te": "Coordination with structure",
   "en": "Core drilling through a slab or beam after the pour is a change to the structure, and Gulf authorities require prior approval and a strengthening check for larger openings.",
   "ar": "الخرم الكور في بلاطة أو كمرة بعد الصب تغيير في المنشأ. الجهات الخليجية بتطلب موافقة مسبقة وفحص تعزيز للفتحات الكبيرة، وبتفرق بين فتحة في منطقة الضغط وفتحة في منطقة الشد. الخرم في كمرة عند الركيزة أخطر بكتير.",
   "svg": "penetration",
   "tips": [
    "في مشاريع التسليم بالتسليم، الخرم بعد الصب بيتحسب بند تكلفة إضافي (variation). التنسيق قبل الصب بيوفر فلوس ووقت."
   ],
   "src": "SBC 304-18 (openings) + اشتراطات الجهات المحلية",
   "conf": "v"
  },
  {
   "id": "ecp-s1",
   "code": "ecp",
   "ch": "soil",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of ECP 202",
   "en": "ECP 202 covers soil mechanics and the design and execution of foundations, published in parts from site investigation and lab testing to shallow and deep foundations and foundations under dynamic loads.",
   "ar": "الكود المصري 202 بيغطي ميكانيكا التربة وتصميم وتنفيذ الأساسات، ونازل أجزاء: الجزء الأول دراسة الموقع، والتاني الاختبارات المعملية، وبعده الأساسات السطحية والعميقة، وجزء مخصوص للأساسات المعرضة للاهتزازات والأحمال الديناميكية.",
   "svg": "borehole",
   "tips": [
    "الأحمال نفسها مش هنا — دي في الكود 201. يعني أساسك بيتصمم من كودين مع بعض."
   ],
   "src": "ECP 202-2001 — الأجزاء 202/1 إلى 202/6",
   "conf": "p"
  },
  {
   "id": "ecp-s2",
   "code": "ecp",
   "ch": "soil",
   "t": "جسة التربة قبل أي تصميم",
   "te": "Site investigation",
   "en": "The code requires a site investigation before design: boreholes, sampling, in-situ tests and a geotechnical report that gives the bearing capacity and the expected settlement.",
   "ar": "قبل أي تصميم لازم دراسة موقع: جسات، وعينات، واختبارات في الموقع، وتقرير جيوتقني بيطلع منه قدرة التحمل المتاحة والهبوط المتوقع ومنسوب المياه الجوفية. من غير التقرير ده المصمم بيبقى بيخمن.",
   "svg": "borehole",
   "tips": [
    "مقاول بيبدأ حفر قبل تقرير التربة = مخاطرة بحساب صفر. في مصر كتير من مشاريع الأفراد بتشتغل بالتقدير، وده سبب شروخ الجيران."
   ],
   "src": "ECP 202-2001 — الجزء 202/1 (دراسة الموقع)",
   "conf": "v"
  },
  {
   "id": "ecp-s3",
   "code": "ecp",
   "ch": "soil",
   "t": "الأساسات السطحية وعمق التأسيس",
   "te": "Shallow foundations and founding depth",
   "en": "Shallow foundations are isolated, combined, strip or raft. Design has two parts: the soil must be safe against bearing failure and settlement, and the foundation itself must resist bending, one-way shear and punching. The code sets a minimum founding depth of 0.8 m below the final ground level, less only in sound rock or for small temporary structures such as fences and guard rooms, and the depth is increased where volume change of the soil is expected.",
   "ar": "الأساسات السطحية هي المنفصلة والمشتركة والشريطية واللبشة. والتصميم فيها جزئين: التربة لازم تكون آمنة ضد فشل التحمل والهبوط، والقاعدة نفسها تقاوم الانحناء والقص في اتجاه واحد والقص الثاقب. والكود بيحدد عمق تأسيس لا يقل عن 0.8 متر تحت منسوب الأرض النهائي، ويقل عن كده فقط في الصخر السليم أو للمباني الصغيرة المؤقتة زي الأسوار وغرف العراسة، ويزيد العمق لو متوقع تغير حجمي في التربة.",
   "svg": "footing",
   "tips": [
    "أشهر خطأ في الموقع: قاعدة بدون خرسانة عادية نظافة، فيختلط الطمي بالخرسانة ويقل الغطاء."
   ],
   "src": "ECP 202-2001 — الجزء 3 (الأساسات الضحلة): 3/2/1 تعريفات و 3/2/6/1 العمق الأدنى للتأسيس (0.8 م)",
   "conf": "v"
  },
  {
   "id": "ecp-s4",
   "code": "ecp",
   "ch": "soil",
   "t": "الأساسات العميقة",
   "te": "Deep foundations",
   "en": "Pile capacity is the sum of skin friction along the shaft and end bearing at the base, and it must be confirmed by a load test on a working pile or a test pile.",
   "ar": "قدرة تحمل الخازوق = احتكاك الجلد على طول الساق + مقاومة القاعدة. الرقم النظري من التقرير الجيوتقني، والتأكيد من اختبار تحميل على خازوق اختباري أو خازوق شغال. الكود بيلزم باختبار قبل ما تعتمد الرقم.",
   "svg": "pile",
   "tips": [
    "في مصر الخوازيق الدرافيل شائعة في الكباري والمباني العالية. لو المقاول بيقول «التربة حلوة» من غير اختبار، اطلب الاختبار."
   ],
   "src": "ECP 202-2001 — الأساسات العميقة واختبارات التحميل",
   "conf": "v"
  },
  {
   "id": "ecp-s5",
   "code": "ecp",
   "ch": "soil",
   "t": "الأحمال وتوليفاتها",
   "te": "Loads and combinations",
   "en": "ECP 201 defines dead, live, wind and seismic loads and the combinations used in design, with separate chapters for wind and earthquake forces on buildings.",
   "ar": "الكود 201 هو اللي بيحدد الأحمال الميتة والحية والرياح والزلازل وتوليفاتها. فيه فصل للرياح (فصل 7) وفصل للزلازل (فصل 8) مبني على يوروكود 8. أي رقم حمل في تصميمك لازم يترجع للكود ده، مش للتقدير.",
   "svg": "loads",
   "tips": [
    "الحمل الحي للسلالم والبلكونات في الكود أعلى من الغرف. مقاول بيحسب كل حاجة 200 كجم/م² بيعمل خطر حقيقي في السلالم."
   ],
   "src": "ECP 201-2012 — الفصول 3 إلى 8",
   "conf": "v"
  },
  {
   "id": "ecp-s6",
   "code": "ecp",
   "ch": "soil",
   "t": "الهبوط المسموح: الأرقام من الكود",
   "te": "Allowable settlement",
   "en": "Total settlement limits, Table 3-4: clayey soil 100-150 mm, sandy soil 70-100 mm, taking the larger value for larger or more rigid buildings. Differential settlement is limited by angular distortion, Table 3-5: 1/750 where machinery is sensitive, 1/600 for cracking of non-reinforced concrete frames, 1/500 for ordinary buildings that must show no wall cracks, 1/300 for framed buildings with visible cracks, 1/150 for large cracks in load-bearing masonry. For a preliminary estimate the differential settlement may be taken as 50% of the maximum total settlement.",
   "ar": "حدود الهبوط الكلي في جدول 3-4: تربة طينية 100-150 مم، وتربة رملية 70-100 مم، وتؤخذ القيمة الأكبر للمباني الأكبر أو الأجسأ. والهبوط المتفاوت بيتحدد بزاوية الدوران في جدول 3-5: 1/750 لو فيه ماكينات حساسة، 1/600 لشروخ في إطارات خرسانة غير مسلحة، 1/500 للمنشآت العادية اللي المفروض ما يبقاش فيها شروخ في الحوائط، 1/300 لشروخ في حوائط مبانٍ هيكلية، 1/150 لشروخ كبيرة في حوائط حاملة. وفي التقدير المبدئي ممكن ناخد الهبوط المتفاوت 50% من أقصى هبوط كلي.",
   "svg": "settlement",
   "tips": [
    "مبنى ملاصق لمبنى أقدم: هبوط الجار مش مسؤوليتك القانونية بس هو اللي بيوقعك في مشكلة. راجع التربة قبل الحفر."
   ],
   "src": "ECP 202-2001 — الجزء 3: 3/2/6/6 (أ) الهبوط الكلي وجدول 3-4، و(ب) الهبوط المتفاوت وجدول 3-5",
   "conf": "v"
  },
  {
   "id": "ecp-s7",
   "code": "ecp",
   "ch": "soil",
   "t": "عوامل الأمان: التحمل والانزلاق والطفو",
   "te": "Safety factors: bearing, sliding, uplift",
   "en": "The code gives the safety factors by loading case: 1 permanent, 2 non-permanent, 3 rare. Against bearing failure Fb = Rb/R is 2.5, 2.0 and 1.8 (Table 3-3). Against sliding Fs = (Hs + Ep)/(Ea + H) is 1.5, 1.3 and 1.15 (Table 3-2), with Hs = Q tan delta + A c_w and delta = 2/3 phi. Against uplift the factor is 1.3, 1.2 and 1.10 (Table 3-1), increased by 0.2 when side friction is counted. Overturning is checked by keeping the resultant inside the core of the base.",
   "ar": "الكود بيعطي عوامل الأمان حسب حالة التحميل: 1 دائم، 2 غير دائم، 3 نادر. ضد فشل التربة Fb = Rb/R: 2.5 و2.0 و1.8 (جدول 3-3). وضد الانزلاق Fs = (Hs + Ep)/(Ea + H): 1.5 و1.3 و1.15 (جدول 3-2)، مع Hs = Q tanδ + A·c_w و δ = 2/3 φ. وضد الطفو: 1.3 و1.2 و1.10 (جدول 3-1)، وتزيد 0.2 لو حسبت احتكاك الجوانب. والانقلاب بيتحقق منه ببقاء محصلة القوى داخل قلب مساحة القاعدة.",
   "svg": "footing",
   "tips": [
    "عامل الأمان مش رقم واحد: الكود بيفرّق بين حالة التحميل الدائمة والنادرة، والحالة النادرة (زلزال مثلاً) بتاخد عامل أقل.",
    "لو حسبت احتكاك جوانب القاعدة في مقاومة الطفو، الكود بيطلب زيادة 0.2 في عامل الأمان — كتير بيتنسى."
   ],
   "src": "ECP 202-2001 — الجزء 3: 3/2/6/2 الانقلاب، 3/2/6/3 الطفو وجدول 3-1، 3/2/6/4 الانزلاق وجدول 3-2، 3/2/6/5 فشل التربة وجدول 3-3",
   "conf": "v"
  },
  {
   "id": "us-s1",
   "code": "us",
   "ch": "soil",
   "t": "الأحمال: ASCE 7",
   "te": "Loads in ASCE 7",
   "en": "ASCE 7-22 sets dead, live, wind, seismic and snow loads and the load combinations; the concrete or steel material code then designs the member for those effects.",
   "ar": "ASCE 7-22 هو مصدر الأحمال في النظام الأمريكي: ميتة، حية، رياح، زلازل، ثلج، وتوليفاتها. بعد كده كود المادة (ACI للخرسانة أو AISC للحديد) بيصمم العضو على الأثر ده. الفصل بين الأحمال والمادة هو أهم فرق تنظيمي عن الكود المصري.",
   "svg": "loads",
   "tips": [
    "في المشاريع الدولية اللي بتمشي على IBC، ASCE 7 هو اللي بيحدد فئة المخاطر الزلزالية، مش ACI."
   ],
   "src": "ASCE 7-22 — Chapters 1–4 (loads and combinations)",
   "conf": "p"
  },
  {
   "id": "us-s2",
   "code": "us",
   "ch": "soil",
   "t": "تقرير جيوتقني إلزامي",
   "te": "Geotechnical report",
   "en": "The building code requires a geotechnical investigation for most structures, and the foundation design must follow its recommended bearing capacity and settlement limits.",
   "ar": "الكود بيلزم بتقرير جيوتقني لمعظم المنشآت، وتصميم الأساسات لازم يمشي على قدرة التحمل وحدود الهبوط اللي التقرير بيوصي بيها. المهندس الإنشائي مش بيحدد قدرة تحمل التربة بنفسه.",
   "svg": "borehole",
   "tips": [
    "SPT وCPT هما الاختبارين اللي هتشوفهم في أغلب التقارير الأمريكية. الرقم N مش قدرة تحمل، هو مؤشر بتتحول بعدين."
   ],
   "src": "IBC Chapter 18 + ASTM D1586 (SPT)",
   "conf": "p"
  },
  {
   "id": "us-s3",
   "code": "us",
   "ch": "soil",
   "t": "تصميم القواعد",
   "te": "Footing design",
   "en": "ACI 318 Chapter 13 covers footings: the footing depth is set by one-way and two-way shear, then flexural steel is designed for the bending moments from soil pressure.",
   "ar": "الفصل 13 في ACI 318 هو اللي بيحكم تصميم القواعد. العمق بيتحدد من القص في اتجاه واحد والقص الثاقب (punching)، وبعدين الحديد بيتصمم على عزوم ضغط التربة. القص الثاقب هو اللي بيحكم سمك القاعدة في أغلب الحالات.",
   "svg": "footing",
   "tips": [
    "قاعدة سمكها قليل بتفشل قص ثاقب قبل ما تنحني — وده فشل مفاجئ بدون أي تحذير."
   ],
   "src": "ACI CODE-318-25 — Chapter 13 (Foundations)",
   "conf": "p"
  },
  {
   "id": "us-s4",
   "code": "us",
   "ch": "soil",
   "t": "الخوازيق",
   "te": "Deep foundations",
   "en": "Pile design combines the structural capacity of the pile section with the geotechnical capacity from the soil report, and a static load test verifies the geotechnical number.",
   "ar": "تصميم الخازوق بيجمع حاجتين: مقاومة المقطع الإنشائي (خرسانة وحديد) ومقاومة التربة (جلد + قاعدة) من تقرير التربة. اختبار التحميل الساكن هو اللي بيأكد رقم التربة، والكود بيلزم بيه في المشاريع الكبيرة.",
   "svg": "pile",
   "tips": [
    "خازوق أطول مش دايمًا أقوى. في التربة الضعيفة العميقة، الجلد هو اللي بيشيل، وزيادة الطول بتزيد التكلفة بدون فايدة."
   ],
   "src": "IBC Chapter 18 + ACI 318 Chapter 13",
   "conf": "v"
  },
  {
   "id": "us-s5",
   "code": "us",
   "ch": "soil",
   "t": "توليفات الأحمال",
   "te": "Load combinations",
   "en": "A basic strength combination is 1.2 dead plus 1.6 live, with separate combinations for wind and earthquake where the wind or seismic load is multiplied by its factor and combined with dead load.",
   "ar": "أشهر توليفة مقاومة 1.2 ميت + 1.6 حي. الرياح والزلازل ليهم توليفات خاصة بيخش فيها الحمل الجانبي بمعامله مع الحمل الميت، ومعامل الحمل الميت بيقل لما يكون الحمل الجانبي هو اللي بيحكم (لأن وزن المبنى نفسه بيقاوم الانقلاب).",
   "svg": "loads",
   "tips": [
    "الطالب بينسى إن معامل الحمل الميت بيتغير في توليفات الرياح والزلازل. الفرق بيوصل 10% في التصميم."
   ],
   "src": "ASCE 7-22 — Chapter 2 (combinations)",
   "conf": "v"
  },
  {
   "id": "us-s6",
   "code": "us",
   "ch": "soil",
   "t": "الهبوط المسموح",
   "te": "Settlement limits",
   "en": "Settlement limits are set by the geotechnical engineer and the structural designer together: the structure's tolerance, not the soil alone, decides what settlement is acceptable.",
   "ar": "حدود الهبوط بيتفق عليها مهندس التربة والمهندس الإنشائي مع بعض. اللي بيحدد الهبوط المقبول هو تحمل المنشأ نفسه للهبوط المتفاوت، مش التربة لوحدها. مبني حساس للتشقق بيحتاج حدود أضيق من مستودع.",
   "svg": "settlement",
   "tips": [
    "في المشاريع الكبيرة بيتعمل تحليل هبوط متفاوت بين الأعمدة، مش رقم واحد للمبنى كله."
   ],
   "src": "ASCE 7-22 + تقرير جيوتقني حسب IBC Chapter 18",
   "conf": "v"
  },
  {
   "id": "gulf-s1",
   "code": "gulf",
   "ch": "soil",
   "t": "الكود ده بيغطي إيه",
   "te": "SBC 303 and SBC 301",
   "en": "In the Saudi code, soil and foundations sit in SBC 303 and loads in SBC 301, separate from the concrete code SBC 304.",
   "ar": "في الكود السعودي التربة والأساسات في كود مستقل اسمه SBC 303، والأحمال في SBC 301، والخرسانة في SBC 304. يعني عندك تلات كودات للموضوع الواحد، وده بيطول المراجعة لو انت متعود على كود واحد شامل.",
   "svg": "borehole",
   "tips": [
    "SBC 301 مبني على ASCE 7، فلو انت فاهم ASCE 7 هتلاقي نفسك في البند بسرعة."
   ],
   "src": "SBC 303 (Soil and Foundations) + SBC 301 (Loads)",
   "conf": "p"
  },
  {
   "id": "gulf-s2",
   "code": "gulf",
   "ch": "soil",
   "t": "التربة في الخليج",
   "te": "Gulf soil conditions",
   "en": "Gulf soils bring problems that rarely appear in Egypt: sabkha, gypsum and collapsing sands, high groundwater salinity, and settlement caused by groundwater extraction.",
   "ar": "تربة الخليج فيها مشاكل مش بتظهر في مصر: السبخة، والجبس، والرمال الانهيارية (collapsible)، وملوحة المياه الجوفية العالية، وهبوط بسبب سحب المياه الجوفية من المدينة كلها مش من المبنى. التقرير الجيوتقني لازم يتعامل مع الحاجات دي بالاسم.",
   "svg": "collapsible",
   "tips": [
    "مبنى على سبخة بدون إحلال أو خوازيق بيهبط سنين. في الإمارات دي أشهر مشكلة في المباني القديمة على الساحل."
   ],
   "src": "SBC 303 + تقارير جيوتقنية خليجية (سبخة، جبس)",
   "conf": "p"
  },
  {
   "id": "gulf-s3",
   "code": "gulf",
   "ch": "soil",
   "t": "الأساسات والخوازيق",
   "te": "Foundations and piles",
   "en": "Deep foundations are common in Gulf cities because the upper sand layers are weak; pile design follows SBC 304 and the geotechnical report, with load tests required on major projects.",
   "ar": "الخوازيق شائعة جدًا في مدن الخليج لأن طبقات الرمل العليا ضعيفة أو انهيارية. تصميم الخازوق بيمشي على SBC 304 وتقرير التربة، والمشاريع الكبيرة بتعمل اختبار تحميل. الأساسات السطحية بتستخدم بس لما التربة تسمح فعلاً.",
   "svg": "pile",
   "tips": [
    "في دبي وأبوظبي الخازوق المحفور (bored pile) هو السائد، والدرافيل أقل بسبب الاهتزاز والمباني الملاصقة."
   ],
   "src": "SBC 304-18 Chapter 13 + SBC 303",
   "conf": "v"
  },
  {
   "id": "gulf-s4",
   "code": "gulf",
   "ch": "soil",
   "t": "الرياح أهم من الزلازل",
   "te": "Wind governs",
   "en": "In most Gulf locations wind governs the lateral design over earthquake, and the Saudi code follows the ASCE 7 wind provisions with local hazard maps.",
   "ar": "في أغلب مدن الخليج الرياح هي اللي بتحكم التصميم الجانبي، مش الزلازل. الكود السعودي ماشي على منهج ASCE 7 في الرياح بخرايط محلية. عشان كده في الخليج بتلاقي اهتمام أكبر بالواجهات والزجاج وتثبيت الكلادينج.",
   "svg": "loads",
   "tips": [
    "ضغط الرياح على الواجهات بيحدد تصميم الكلادينج والمثبتات، ومش بيظهر في تصميم الهيكل بس. مهندس الواجهات بيشتغل من نفس الكود."
   ],
   "src": "SBC 301 (Wind) + ASCE 7-22 Chapter 26–30",
   "conf": "v"
  },
  {
   "id": "gulf-s5",
   "code": "gulf",
   "ch": "soil",
   "t": "المياه الجوفية والصب تحت الأرض",
   "te": "Groundwater and basements",
   "en": "High groundwater in Gulf coastal cities makes basement construction a watertightness problem as much as a structural one, and the design must resist uplift.",
   "ar": "المياه الجوفية العالية في مدن الخليج الساحلية بتخلي القبو مشكلة عزل بقدر ما هي مشكلة إنشائية. لازم تصمم لمقاومة قوة الرفع (uplift) وتتحقق من الوزن الذاتي في مرحلة التنفيذ قبل ما المبنى يكتمل — وقتها الوزن أقل والرفع أخطر.",
   "svg": "settlement",
   "tips": [
    "قبو اتشطف بعد الصب في مرحلة الهيكل مش عيب تنفيذ بس — معناه إن حساب الرفع كان ناقص."
   ],
   "src": "SBC 303 (Groundwater) + SBC 304-18",
   "conf": "v"
  },
  {
   "id": "ecp-st1",
   "code": "ecp",
   "ch": "steel",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of ECP 205",
   "en": "Steel design in Egypt follows ECP 205, issued in two editions: allowable stress design (2001) and load and resistance factor design (2007).",
   "ar": "الحديد في مصر على الكود 205، ونزل بنسختين: نسخة إجهادات مسموحة ASD سنة 2001، ونسخة تصميم بالمقاومة LRFD سنة 2007. المشروع بيحدد أي نسخة، وفي مصر الاتنين لسه مستخدمين. خد بالك: رقم 306 في مصر كود ترشيد الطاقة مش الحديد.",
   "svg": "steelsection",
   "tips": [
    "لو الرسمة مكتوب عليها ASD وانت متعلم LRFD، النتيجة هتختلف. اتأكد من نسخة الكود في العقد قبل ما تحسب."
   ],
   "src": "ECP 205 — ASD (2001، قرار 279/2001) و LRFD (2007، قرار 359/2007)",
   "conf": "p"
  },
  {
   "id": "ecp-st2",
   "code": "ecp",
   "ch": "steel",
   "t": "درجات الصلب والمقاطع",
   "te": "Steel grades and sections",
   "en": "Egyptian practice uses mild steel and high-strength steel corresponding to European grades S235 and S355, with rolled I-sections, angles, channels and hollow sections.",
   "ar": "الممارسة المصرية بتستخدم صلب عادي (St37) وصلب عالي المقاومة (St52)، واللي بيقابل في النظام الأوروبي S235 وS355، يعني حد خضوع حوالي 235 و355 ميجا باسكال. المقاطع: I-beam، زوايا، مجاري، ومقاطع مفرغة. القيم النهائية من جدول الكود وشهادة المصنع.",
   "svg": "steelsection",
   "tips": [
    "في مصر كتير من المقاطع بتيجي مستوردة أو معاد تدويرها. شهادة المصنع (mill certificate) هي اللي تحدد fy فعلاً، مش اللون ولا الوزن."
   ],
   "src": "ECP 205 — درجات الصلب والمواصفات",
   "conf": "v"
  },
  {
   "id": "ecp-st3",
   "code": "ecp",
   "ch": "steel",
   "t": "تصميم الأعضاء",
   "te": "Member design",
   "en": "In LRFD the design strength is the nominal resistance multiplied by a resistance factor and must exceed the factored load effect; in ASD the allowable stress must exceed the service stress.",
   "ar": "في LRFD: مقاومة التصميم = المقاومة الاسمية × معامل مقاومة، ولازم تزيد عن أثر الحمل المضروب في معامله. في ASD: الإجهاد المسموح لازم يزيد عن الإجهاد الناتج من الأحمال الخدمية. الاتنين بيعملوا نفس الشغل، الفرق في مكان معامل الأمان.",
   "svg": "buckling",
   "tips": [
    "في الحديد، الفشل بييجي من الاستقرار (buckling) قبل ما يجي من الإجهاد. مقطع قوي ومش مربوط كفاية بيفشل عند حمل أقل بكتير."
   ],
   "src": "ECP 205 LRFD — تصميم أعضاء الانحناء والضغط",
   "conf": "p"
  },
  {
   "id": "ecp-st4",
   "code": "ecp",
   "ch": "steel",
   "t": "الوصلات: مسامير ولحام",
   "te": "Bolted and welded connections",
   "en": "Connections use high-strength bolts of grades 8.8 or 10.9, or welds; ordinary black bolts are not allowed to carry shear in a structural connection.",
   "ar": "الوصلات بتتعمل بمسامير عالية المقاومة (فئة 8.8 أو 10.9) أو بلحام. الترباس العادي (black bolt) مش مسموح يشيل قص في وصلة إنشائية، لأنه بيسمح بانزلاق وبيتأكل. اللحام فيليه هو الأشهر في الوصلات الميدانية.",
   "svg": "bolt",
   "tips": [
    "عزم ربط المسامير العالية المقاومة جزء من التصميم. مفتاح ربط عادي مش كفاية — لازم مفتاح عزم معتمد."
   ],
   "src": "ECP 205 — الوصلات بالمسامير واللحام",
   "conf": "v"
  },
  {
   "id": "ecp-st5",
   "code": "ecp",
   "ch": "steel",
   "t": "الاستقرار الجانبي",
   "te": "Lateral stability",
   "en": "A beam can twist sideways before it reaches its full bending strength; the unbraced length between lateral restraints decides how much of that strength is available.",
   "ar": "الكمرة ممكن تلوي وتتحرك جانبيًا قبل ما توصل لمقاومتها الكاملة في الانحناء. المسافة الحرة بين نقاط التقييد الجانبي هي اللي بتحدد قد إيه من المقاومة متاح. تقصير المسافة أرخص من تكبير المقطع في أغلب الحالات.",
   "svg": "buckling",
   "tips": [
    "البلاطة اللي فوق الكمرة بتقيّد الجناح العلوي. لكن في الكمرات المقلوبة أو الكوابيل، الجناح السفلي بيبقى حر والمسألة بتتغير."
   ],
   "src": "ECP 205 — مقاومة الانحناء والالتواء الجانبي",
   "conf": "p"
  },
  {
   "id": "ecp-st6",
   "code": "ecp",
   "ch": "steel",
   "t": "الحماية من الحريق والصدأ",
   "te": "Fire and corrosion protection",
   "en": "Steel loses strength quickly when heated, so the code requires a fire resistance period for the element, delivered by a protective coating, encasement or sprinklers.",
   "ar": "الحديد بيفقد مقاومته بسرعة مع الحرارة، عشان كده الكود بيطلب فترة مقاومة حريق للعنصر: دهان مقاوم للحريق (intumescent)، أو تغليف بالخرسانة أو ألواح، أو رشاشات. الصدأ موضوع تاني بيتحل بالجلفنة أو الدهان، والاتنين بيتحسبوا في التصميم.",
   "svg": "fireproof",
   "tips": [
    "دهان مقاوم الحريق ليه سماكة جافة محددة (DFT) ورقم تقرير اختبار. مقاول بيرش صبغة عادية ويقول «حريق» — ده مش حماية."
   ],
   "src": "الكود المصري لشروط تصميم المنشآت المقاومة للحريق (الإصدار يحتاج تأكيد) + ECP 205",
   "conf": "c"
  },
  {
   "id": "us-st1",
   "code": "us",
   "ch": "steel",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of AISC 360",
   "en": "AISC 360-22 gives the design requirements for structural steel buildings and includes both LRFD and ASD methods in one document.",
   "ar": "AISC 360-22 هو كود تصميم المنشآت المعدنية في النظام الأمريكي، وبيغطي LRFD و ASD في نفس الوثيقة. ومعاه AISC 341 للزلازل، وAISC 303 للتركيب والتفاوتات المسموحة في الموقع.",
   "svg": "steelsection",
   "tips": [
    "AISC 303 (Code of Standard Practice) هو اللي بيحدد تفاوتات التركيب. خلافات المقاول والمصنع بتحل بيه مش بـ 360."
   ],
   "src": "ANSI/AISC 360-22 (2022) + AISC 341-22 + AISC 303-22",
   "conf": "p"
  },
  {
   "id": "us-st2",
   "code": "us",
   "ch": "steel",
   "t": "الدرجات والمسامير",
   "te": "Grades and fasteners",
   "en": "The standard beam grade is ASTM A992 with a yield of 345 MPa; A36 at 250 MPa is still used, and high-strength bolts follow ASTM F3125 grades A325 and A490.",
   "ar": "الدرجة الأساسية للكمرات ASTM A992 بحد خضوع 345 ميجا باسكال. A36 بحد 250 ميجا لسه مستخدم في أعمال كتير. المسامير العالية المقاومة بقت تحت مواصفة ASTM F3125 بفئتي A325 وA490، واللحام على AWS D1.1.",
   "svg": "bolt",
   "tips": [
    "A325 وA490 أسماء قديمة؛ المواصفة الحالية F3125. لو حد لسه بيكتب A325 على الرسمة، ده مش غلط بس الأفضل تكتب F3125 Gr A325."
   ],
   "src": "AISC 360-22 Chapter A (materials) + ASTM F3125 + AWS D1.1",
   "conf": "v"
  },
  {
   "id": "us-st3",
   "code": "us",
   "ch": "steel",
   "t": "تصميم الأعضاء",
   "te": "Member design chapters",
   "en": "AISC 360 organises member checks by action: Chapter F for flexure, Chapter E for compression, Chapter G for shear and Chapter H for combined forces.",
   "ar": "AISC 360 مرتب الفصول حسب نوع القوة: الفصل F للانحناء، وE للضغط، وG للقص، وH للقوى المركبة. الفصل E هو اللي بيحكم الأعمدة، وفيه منحنى الانبعاج اللي بيقلل المقاومة كل ما نسبة النحافة KL/r تزيد.",
   "svg": "buckling",
   "tips": [
    "نسبة النحافة KL/r هي أهم رقم في تصميم عمود حديد. تقليلها بميل أو تقييد وسطي بيوفر وزن أكتر من تكبير المقطع."
   ],
   "src": "AISC 360-22 — Chapters E, F, G, H",
   "conf": "p"
  },
  {
   "id": "us-st4",
   "code": "us",
   "ch": "steel",
   "t": "الوصلات",
   "te": "Connections",
   "en": "Chapter J covers connections: bolts may be bearing type or slip-critical, and the hole size, edge distance and block shear all limit the design.",
   "ar": "الفصل J للوصلات. المسامير نوعين: bearing (بتحمل قص مع انزلاق مسموح) أو slip-critical (ممنوع تنزلق، بتستخدم في الوصلات الحساسة والزلازل). حجم الخرم، والمسافة من الحافة، وقص الكتلة (block shear) كلهم بيحكموا التصميم.",
   "svg": "bolt",
   "tips": [
    "خرم أكبر من اللازم بيقلل المقاومة. الخرم القياسي أكبر من قطر المسمار بحوالي 1.5 مم، والواسع أكثر — والفرق ده بيدخل في الحساب."
   ],
   "src": "AISC 360-22 — Chapter J (Design of connections)",
   "conf": "v"
  },
  {
   "id": "us-st5",
   "code": "us",
   "ch": "steel",
   "t": "الالتواء الجانبي LTB",
   "te": "Lateral torsional buckling",
   "en": "Flexural strength depends on the unbraced length Lb compared with Lp and Lr: below Lp the full plastic moment is available, above Lr the beam behaves elastically.",
   "ar": "مقاومة الانحناء بتتحدد بمقارنة المسافة الحرة بين نقاط التقييد Lb بقيمتين في الكود: Lp وLr. لو Lb أقل من Lp، العزم اللدن الكامل متاح. لو أكبر من Lr، الكمرة بتشتغل مرن ومقاومتها بتقل بشكل واضح. بينهم منحنى انتقال.",
   "svg": "buckling",
   "tips": [
    "تقييد الجناح المضغوط كل 1.5 متر بدل 3 متر بيخليك تستخدم مقطع أصغر. القرار الهندسي الحقيقي هو عدد نقاط التقييد مش سمك الحديد."
   ],
   "src": "AISC 360-22 — Chapter F (F2, lateral-torsional buckling)",
   "conf": "v"
  },
  {
   "id": "us-st6",
   "code": "us",
   "ch": "steel",
   "t": "الحماية من الحريق",
   "te": "Fire protection",
   "en": "The building code sets the required fire-resistance rating in hours, and the steel element is protected by sprayed fire-resistive material, intumescent coating, concrete encasement or a rated ceiling.",
   "ar": "كود المباني (IBC) هو اللي بيحدد فترة مقاومة الحريق بالساعات حسب نوع المبنى وارتفاعه. الحماية بتتعمل برش مادة عازلة (SFRM)، أو دهان انتفاخي، أو تغليف بالخرسانة، أو سقف معلق معتمد. AISC 360 فيه ملحق لحساب مقاومة الحديد عند الحرارة.",
   "svg": "fireproof",
   "tips": [
    "سمك الـ SFRM بيتقاس في الموقع بمسطرة قياس، والاختبار بيتسجل. رش أقل من المطلوب بيلغي الحماية كلها."
   ],
   "src": "IBC Chapter 7 + AISC 360 Appendix (structural fire design)",
   "conf": "v"
  },
  {
   "id": "gulf-st1",
   "code": "gulf",
   "ch": "steel",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of SBC 306",
   "en": "SBC 306 is the Saudi steel code: design requirements, material specifications and seismic provisions for steel buildings and structures.",
   "ar": "SBC 306 هو الكود السعودي للمنشآت الفولاذية: متطلبات التصميم والمواد والتنفيذ، وفيه فصل للتصميم الزلزالي. مبني على منهج AISC، فلو انت متعلم على AISC هتلاقي نفسك فيه بسرعة.",
   "svg": "steelsection",
   "tips": [
    "SBC 306 بيغطي التصميم والتنفيذ مع بعض، عكس AISC اللي بيفصل 360 عن 303. ده بيخلي المراجعة أسهل في مشروع سعودي."
   ],
   "src": "SBC 306 (Saudi Code for Steel Structures)",
   "conf": "p"
  },
  {
   "id": "gulf-st2",
   "code": "gulf",
   "ch": "steel",
   "t": "المواد والشهادات",
   "te": "Materials and certificates",
   "en": "Gulf projects import most steel, so the mill certificate and the matching to the specified ASTM grade become the first check on site.",
   "ar": "أغلب الحديد في الخليج مستورد، فشهادة المصنع ومطابقتها للدرجة المطلوبة في المواصفة بتبقى أول فحص في الموقع. مقاطع من مناشئ مختلفة في نفس المبنى مش غلط، بس لازم كل واحدة بشهادتها.",
   "svg": "steelsection",
   "tips": [
    "علامة المصنع على المقطع نفسه + رقم الصهرة (heat number) في الشهادة هما اللي يربطوا المقطع بالورقة. من غير الربط ده الشهادة مجرد ورق."
   ],
   "src": "SBC 306 — Materials and material testing",
   "conf": "v"
  },
  {
   "id": "gulf-st3",
   "code": "gulf",
   "ch": "steel",
   "t": "تصميم الأعضاء",
   "te": "Member design",
   "en": "Member checks follow the AISC approach: flexural strength with lateral-torsional buckling limits, compressive strength from the buckling curve, and shear strength of the web.",
   "ar": "تصميم الأعضاء بيمشي على منهج AISC: مقاومة الانحناء بحدود الالتواء الجانبي، ومقاومة الضغط من منحنى الانبعاج، ومقاومة قص الشبكة. الأسماء والأرقام قريبة جدًا من AISC، والفرق الأساسي في متطلبات المواد والفحص.",
   "svg": "buckling",
   "tips": [
    "لو بتشتغل بين السعودية وأمريكا في نفس الوقت، الفرق في الأرقام هيوصلك في المعاملات والتقريب مش في الفلسفة."
   ],
   "src": "SBC 306 — Design of members",
   "conf": "p"
  },
  {
   "id": "gulf-st4",
   "code": "gulf",
   "ch": "steel",
   "t": "اللحام في الموقع",
   "te": "Site welding",
   "en": "Site welding is common in Gulf steel work, and the code requires qualified procedures, qualified welders and non-destructive testing on a defined percentage of welds.",
   "ar": "اللحام في الموقع شائع جدًا في الخليج. الكود بيلزم بإجراء لحام معتمد (WPS)، ولحّام مؤهل، وفحص غير إتلافي (NDT) بنسبة محددة من اللحامات. الفحص بيتم بالموجات فوق الصوتية أو الصبغة، ونتيجته هي اللي بتقبل الوصلة.",
   "svg": "weld",
   "tips": [
    "لحام بدون WPS وبدون سجل لحّام = وصلة مرفوضة مهما كان شكلها حلو. في الخليج الفحص بيتم عن طريق طرف تالت معتمد."
   ],
   "src": "SBC 306 — Welding, qualification and inspection + AWS D1.1",
   "conf": "v"
  },
  {
   "id": "gulf-st5",
   "code": "gulf",
   "ch": "steel",
   "t": "الزلازل في الحديد",
   "te": "Seismic steel design",
   "en": "The Saudi steel code includes seismic provisions for steel buildings, with ductile detailing requirements in the higher seismic categories.",
   "ar": "SBC 306 فيه فصل زلزالي للمباني الفولاذية، وتفاصيل مطيلية في الفئات الأعلى — على أساس منهج AISC 341. الفكرة إن الوصلة تكون أقوى من العضو عشان الفشل يحصل في الحديد (مطيل) مش في اللحام (هش).",
   "svg": "weld",
   "tips": [
    "قاعدة «الوصلة أقوى من العضو» معناها إنك مش بتصمم الوصلة على القوة المسلطة بس، بتصممها على مقاومة العضو الكاملة."
   ],
   "src": "SBC 306 — Seismic provisions + AISC 341",
   "conf": "p"
  },
  {
   "id": "gulf-st6",
   "code": "gulf",
   "ch": "steel",
   "t": "الصدأ في الجو الساحلي",
   "te": "Corrosion in coastal air",
   "en": "Coastal Gulf air carries chlorides that attack steel quickly, so protection follows a corrosivity category such as ISO 12944 C5 and is specified with a service life.",
   "ar": "جو الخليج الساحلي فيه كلوريدات بتهاجم الحديد بسرعة. الحماية بتتحدد بفئة التآكل زي ISO 12944 C5-M، وبتتكتب مع عمر خدمة مطلوب (مثلاً 15 أو 25 سنة). جلفنة + نظام دهانات متعدد الطبقات هو الحل المعتاد.",
   "svg": "corrosion",
   "tips": [
    "الحديد اللي بيتشون في الساحة على الأرض قبل التركيب بيبدأ الصدأ من تحت. الرفع على عوارض والدهان المبدئي أرخص من إعادة المعالجة."
   ],
   "src": "SBC 306 (durability) + ISO 12944 (corrosivity categories)",
   "conf": "p"
  },
  {
   "id": "us-1",
   "code": "us",
   "ch": "conc",
   "t": "الكود ده بيغطي إيه",
   "te": "Scope of ACI 318",
   "en": "ACI 318 gives minimum requirements for materials, design, construction and strength evaluation of structural concrete, for buildings and nonbuilding structures. The IBC adopts it as the concrete chapter.",
   "ar": "ACI 318 بيحدد الحد الأدنى للمواد والتصميم والتنفيذ وتقييم المقاومة للخرسانة الإنشائية، للمباني وللمنشآت غير المبانية. الكود الدولي IBC بيتبناه كفصل الخرسانة، وعشان كده أغلب دول الخليج بتوصل له من نفس الطريق.",
   "svg": "scope",
   "tips": [
    "ACI 318 كود «متطلبات» مش كود «تصميم»: مش بيقولك إزاي تحلل، بيقولك النتيجة لازم تحقق إيه. التحليل بتيجي من ASCE 7 وطرق التحليل."
   ],
   "src": "ACI CODE-318-25 — Chapter 1 (General)",
   "conf": "p"
  },
  {
   "id": "us-2",
   "code": "us",
   "ch": "conc",
   "t": "طريقة التصميم: Strength Design",
   "te": "Strength design (LRFD)",
   "en": "Factored load effects must not exceed the design strength, which is the nominal strength multiplied by a strength reduction factor phi.",
   "ar": "الأثر التصميمي للأحمال المضروبة في معاملات مايزيدش عن مقاومة التصميم، والمقاومة دي = المقاومة الاسمية × معامل تقليل المقاومة φ. يعني الطريقة نفس فكرة الحالات الحدية المصرية، لكن بمعامل واحد للمقاومة بدل معاملات المادة.",
   "svg": "limit",
   "tips": [
    "معامل φ مش ثابت: بيقل لما السلوك يبقى هش. عشان كده φ للقص والعمود أقل من φ للانحناء."
   ],
   "src": "ACI CODE-318-25 — Chapter 21 (Strength reduction factors)",
   "conf": "p"
  },
  {
   "id": "us-3",
   "code": "us",
   "ch": "conc",
   "t": "معاملات الأحمال و φ",
   "te": "Load factors and phi",
   "en": "A basic combination is 1.2 dead plus 1.6 live. Typical strength reduction factors are 0.90 for tension-controlled flexure, 0.75 for shear and torsion, and 0.65 for compression-controlled tied columns.",
   "ar": "أشهر توليفة أحمال 1.2 ميت + 1.6 حي. ومعاملات تقليل المقاومة المعتادة: 0.90 للانحناء اللي بيتحكم فيه الشد، و0.75 للقص والفتل، و0.65 للأعمدة المضروبة اللي بيتحكم فيها الضغط.",
   "svg": "factors",
   "tips": [
    "الأرقام دي بتتغير بين إصدارات ACI. راجع جدول الإصدار اللي المشروع شغال بيه قبل ما تحسب."
   ],
   "src": "ACI CODE-318-25 — Table 21.2.1 و 21.2.2 (القيم من إصدار 2019 وما بعده)",
   "conf": "v"
  },
  {
   "id": "us-4",
   "code": "us",
   "ch": "conc",
   "t": "مقاومة الخرسانة f'c",
   "te": "Specified compressive strength",
   "en": "Concrete strength f'c is measured on a 150 by 300 mm cylinder at 28 days, and the code sets a floor of 17 MPa (2500 psi) for structural concrete.",
   "ar": "المقاومة المحددة f'c بتتقاس على أسطوانة 15×30 سم بعد 28 يوم. الكود بيمنع أي خرسانة إنشائية أقل من 17 ميجا باسكال (2500 psi)، وبيرفع الحد الأدنى في حالات التعرض الشديد والزلازل.",
   "svg": "cube",
   "tips": [
    "فرق مهم: المصري بيقيس على مكعب والأمريكي على أسطوانة. الأسطوانة عادة أقل بحوالي 20% من المكعب — مقارنة fcu و f'c مباشرة غلط."
   ],
   "src": "ACI CODE-318-25 — 19.2.1 (f'c) و 26.12 (اختبار القبول)",
   "conf": "v"
  },
  {
   "id": "us-5",
   "code": "us",
   "ch": "conc",
   "t": "درجات حديد التسليح",
   "te": "Reinforcement grades",
   "en": "Grade 60 steel (420 MPa) is the standard in US practice; Grades 40, 60, 75, 80 and 100 are covered by ASTM A615, and A706 covers low-alloy steel for seismic use.",
   "ar": "الدرجة الشائعة في أمريكا هي Grade 60 يعني 420 ميجا باسكال. الكود بيغطي الدرجات 40 و60 و75 و80 و100 حسب مواصفة ASTM A615، وA706 للحديد منخفض السبائك المخصص للاستخدام الزلزالي والمطيلية العالية.",
   "svg": "rebar",
   "tips": [
    "لما تلاقي جدول أقطار أمريكي (#4، #5، #8) دي أقطار بالبوصة، مش أرقام مم. #5 = 16 مم تقريبًا."
   ],
   "src": "ACI CODE-318-25 — Chapter 20 (Steel reinforcement materials)",
   "conf": "v"
  },
  {
   "id": "us-6",
   "code": "us",
   "ch": "conc",
   "t": "الغطاء الخرساني",
   "te": "Specified cover",
   "en": "For cast-in-place nonprestressed members: 20 mm for slabs and beams not exposed to weather, 40 mm where exposed to weather or in contact with ground, and 75 mm cast against earth.",
   "ar": "للخرسانة المصبوبة في الموقع وغير سابقة الإجهاد: 20 مم للبلاطات والكمرات غير المعرضة للجو، و40 مم لو معرضة للجو أو ملامسة للتربة، و75 مم لو مصبوبة على الأرض مباشرة. الغطاء بيزيد لو فيه تعرض للكلوريدات أو للمياه المالحة.",
   "svg": "cover",
   "tips": [
    "الأرقام دي بالمللي ومقربة من البوصة (3/4 و1.5 و3 بوصة). في مشاريع الخليج الغطاء بيزيد عن كده بسبب الملوحة."
   ],
   "src": "ACI CODE-318-25 — Table 20.5.1.3 (specified cover)",
   "conf": "v"
  },
  {
   "id": "us-7",
   "code": "us",
   "ch": "conc",
   "t": "أقل نسبة تسليح",
   "te": "Minimum flexural reinforcement",
   "en": "The minimum steel area for a beam is the larger of 3 times the square root of f'c divided by fy, and 200 divided by fy, all times bw times d.",
   "ar": "أقل مساحة حديد لكمرة = أكبر قيمة من: (3 × جذر f'c ÷ fy) و(200 ÷ fy)، مضروبة في عرض الكمرة × العمق الفعال. الهدف إن مقاومة القطاع بعد الشرخ ماتقلش عن مقاومة الخرسانة قبل الشرخ.",
   "svg": "minreinf",
   "tips": [
    "في الوحدات المترية الصيغة بتتكتب بمعاملات مختلفة (0.25 بدل 3 في بعض المراجع). متخلطش صيغة SI بصيغة بوصة."
   ],
   "src": "ACI CODE-318-25 — 9.6.1.2 (minimum flexural reinforcement in beams)",
   "conf": "v"
  },
  {
   "id": "us-8",
   "code": "us",
   "ch": "conc",
   "t": "تصميم القص",
   "te": "Shear design",
   "en": "For nonprestressed members without axial force, the concrete shear strength is about 0.17 times the square root of f'c times bw times d, reduced by a size effect factor in the current edition.",
   "ar": "للأعضاء غير سابقة الإجهاد وبدون قوة محورية: مقاومة القص للخرسانة حوالي 0.17 × جذر f'c × عرض المقطع × العمق الفعال (بوحدات ميجا ومللي). الإصدارات الأخيرة زودت معامل تأثير مقاس بيقلل المقاومة في القطاعات العميقة.",
   "svg": "shear",
   "tips": [
    "معامل تأثير المقاس (size effect) بيفرق في الكمرات العميقة والأساسات. كتير من الجداول القديمة مش حاسباه."
   ],
   "src": "ACI CODE-318-25 — 22.5 (shear strength) و 22.5.5.1",
   "conf": "v"
  },
  {
   "id": "us-9",
   "code": "us",
   "ch": "conc",
   "t": "طول التثبيت والتراكب",
   "te": "Development and lap length",
   "en": "Tension development length is calculated from a formula that combines bar size, fy, f'c, cover and spacing; a Class A lap is 1.0 times the development length and a Class B lap is 1.3 times.",
   "ar": "طول التثبيت في الشد بيتحسب من معادلة بتجمع قطر السيخ وfy وf'c والغطاء والتباعد. وصلة Class A بتساوي طول التثبيت نفسه، وClass B بتساوي 1.3 منه. الكود بيمنع الوصلات في نفس القطاع فوق نسبة محددة.",
   "svg": "lap",
   "tips": [
    "Class B هو الافتراضي في أغلب الحالات. اختيار Class A عشان توفر حديد لازم يتحقق منه بالظروف المسموحة."
   ],
   "src": "ACI CODE-318-25 — Chapter 25 (25.4 development، 25.5 splices)",
   "conf": "v"
  },
  {
   "id": "us-10",
   "code": "us",
   "ch": "conc",
   "t": "الزلازل",
   "te": "Seismic provisions",
   "en": "Chapter 18 adds ductile detailing for structures assigned to higher seismic design categories: confined joints, closely spaced hoops and the strong-column weak-beam rule.",
   "ar": "الفصل 18 بيضيف تفاصيل مطيلية للمنشآت في فئات التصميم الزلزالي العالية: تقييد المفاصل بالكانات، تباعد قليل للكانات في مناطق المفاصل، وقاعدة العمود الأقوى من الكمرة. تحديد فئة الزلازل نفسها بتيجي من ASCE 7.",
   "svg": "seismic",
   "tips": [
    "الفصل 18 مش بيتطبق على كل مبنى: لازم تعرف فئة التصميم الزلزالي من ASCE 7 الأول."
   ],
   "src": "ACI CODE-318-25 — Chapter 18؛ ASCE 7-22 Chapter 11–12",
   "conf": "p"
  },
  {
   "id": "us-11",
   "code": "us",
   "ch": "conc",
   "t": "الاستلام والفحص",
   "te": "Acceptance testing",
   "en": "Cylinders are sampled and tested per the code's acceptance rules: the average of any three consecutive tests must equal or exceed f'c, and no single test may fall more than 3.5 MPa below f'c.",
   "ar": "الأسطوانات بتتاخد وتتختبر حسب قواعد القبول: متوسط أي تلات نتايج متتالية لازم يساوي أو يزيد عن f'c، ومفيش نتيجة فردية تنزل أكثر من 3.5 ميجا (500 psi) تحت f'c. لو النتيجة نزلت أكتر، الكود بيلزم باختبارات إضافية أو تقييم إنشائي.",
   "svg": "qc",
   "tips": [
    "ACI 301 هو كود المواصفات التنفيذية اللي بيكمل 318 في الموقع. 318 لوحده مش بيقولك إزاي تصب."
   ],
   "src": "ACI CODE-318-25 — 26.12.4 (acceptance criteria)",
   "conf": "v"
  },
  {
   "id": "us-12",
   "code": "us",
   "ch": "conc",
   "t": "العيوب الشائعة",
   "te": "Common defects",
   "en": "Typical defects are honeycombing from poor consolidation, cold joints from delayed pours, plastic shrinkage cracks and dimensional errors beyond the code tolerances.",
   "ar": "العيوب المعتادة: تعشيش من دمك ناقص، فواصل صب باردة بسبب تأخير العربية، شروخ انكماش لدن، وأخطاء في الأبعاد تخرج عن التفاوتات المسموحة. الكود الأمريكي بيحدد التفاوتات في مواصفة التنفيذ (ACI 301) مش في كود التصميم.",
   "svg": "defects",
   "tips": [
    "في المشاريع الدولية، مقاول بيفكر «مصري» في التفاوتات بياخد رفض في الاستلام. التفاوتات جزء من العقد."
   ],
   "src": "ACI 301-20 (Specifications for Structural Concrete)",
   "conf": "p"
  }
 ],
 "compare": [
  {
   "topic": "الإصدار المعتمد",
   "ecp": "ECP 203-2025 (قرار 894/2025) هو الأحدث، و203-2020 (قرار 612/2020) لسه بيحكم المشاريع اللي عقودها بتنص عليه.",
   "us": "ACI CODE-318-25 هو الحالي، و318-19 لسه مستخدم في مشاريع كتير.",
   "gulf": "SBC 304-18 مبني على ACI 318-14. كود دبي بياخد ACI 318-19 مباشرة.",
   "note": "الإصدار مش ترف. لو العقد بيسمح بـ2025، أرقام الغطاء والرتب وحدود القص هتختلف عن الجداول القديمة اللي في المكتب."
  },
  {
   "topic": "مقاس العينة",
   "ecp": "مكعب 15 سم ← المقاومة المميزة fcu. وجدول 2-14 في 2025 بيعطي معامل التصحيح: مكعب 10 سم = 0.97، 15 سم = 1.00، 20 سم = 1.05، أسطوانة 150×300 = 1.20.",
   "us": "أسطوانة 15×30 سم → مقاومة محددة f'c.",
   "gulf": "أسطوانة زي الأمريكي.",
   "note": "معامل التحويل بقى موثّق في الكود نفسه، فمقارنة fcu بـ f'c مباشرة غلط. المعامل 1.20 للأسطوانة معناه إن المكعب أعلى بنسبة كبيرة مش 20% بس."
  },
  {
   "topic": "طريقة التصميم",
   "ecp": "حالات حدية بمعاملات جزئية للأحمال والمادة.",
   "us": "Strength design: معاملات أحمال + معامل مقاومة φ.",
   "gulf": "نفس منهج ACI.",
   "note": "التلاتة في الحقيقة تصميم بالمقاومة. الاختلاف في شكل المعاملات مش في المنطق."
  },
  {
   "topic": "الغطاء الخرساني",
   "ecp": "جدول حسب بيئة التعرض. الشائع 25 مم للبلاطات والكمرات و50 مم للأساسات.",
   "us": "20 / 40 / 75 مم حسب التعرض والصب على الأرض (ACI Table 20.5.1.3).",
   "gulf": "جدول ACI مع زيادة في التعرض الساحلي.",
   "note": "الغطاء أكبر في الخليج بسبب الكلوريدات، وأكبر في الأساسات في التلاتة."
  },
  {
   "topic": "مصدر الأحمال",
   "ecp": "ECP 201-2012، وفيه فصل الزلازل (مبني على يوروكود 8).",
   "us": "ASCE 7-22.",
   "gulf": "SBC 301 (مبني على ASCE 7). كود دبي: ASCE 7-16.",
   "note": "مصر أخدت الفلسفة الأوروبية في الزلازل، والخليج أخد الأمريكية. ده أهم فرق فلسفي بين التلاتة."
  },
  {
   "topic": "تسمية الحديد",
   "ecp": "fy مميز: 240/350 و360/450 ميجا.",
   "us": "Grade 60 = 420 ميجا، ومعه 40/75/80/100.",
   "gulf": "ASTM Grade 60 (420 ميجا) الشائع.",
   "note": "الأسماء مختلفة والقيم متقاربة. اللي بيفرق فعليًا هو المطيلية ودرجة اللحام."
  },
  {
   "topic": "الزلازل والتفاصيل",
   "ecp": "أحمال في 201 + تفاصيل مطيلية في 203.",
   "us": "فئة الخطر من ASCE 7 + الفصل 18 من ACI.",
   "gulf": "SBC 301 + الفصل 18 من SBC 304.",
   "note": "التفاصيل المطيلية (كانة مقفولة 135°، تباعد قليل عند المفاصل) موجودة في التلاتة. اللي بيتجاهلها هو الموقع."
  },
  {
   "topic": "الفحص والاستلام",
   "ecp": "جوه كود الخرسانة 203.",
   "us": "جوه 318 (فصل 26) + مواصفة ACI 301.",
   "gulf": "SBC 302 كود مستقل للفحص والاختبار.",
   "note": "فرق تنظيمي: في الخليج لازم تفتح كود تالت للاستلام."
  },
  {
   "topic": "الوحدات",
   "ecp": "SI: ميجا باسكال ومللي.",
   "us": "بوصة-رطل أو SI (ACI بيطلع النسختين).",
   "gulf": "SI و بوصة-رطل.",
   "note": "خطر الخلط بين الأنظمة هو أشهر سبب خطأ حسابي في المشاريع المشتركة. حدد النظام من أول صفحة."
  },
  {
   "topic": "مين بيلزمك قانونًا",
   "ecp": "قرار وزير الإسكان — ملزم في مصر.",
   "us": "بيتبنى عبر IBC والجهة المحلية (AHJ).",
   "gulf": "SBC ملزم في السعودية عبر المركز السعودي. دبي وأبوظبي سلطات مختلفة.",
   "note": "في الإمارات تحديد الإمارة والجهة قبل أي حاجة. دبي ≠ أبوظبي، والفرق مش شكلي."
  },
  {
   "topic": "الغطاء الخرساني بيتحدد إزاي",
   "ecp": "بظروف التعرض: جدول 21-2 يعطي الغطاء والرتبة مع بعض (جاف 20 مم، رطوبة متوسطة 25 مم، ملامسة مياه 35/45 مم، دورات بلل وجفاف 40/50 مم)، وجدول 22-2 للكلوريدات (45/50/60 مم).",
   "us": "ACI 318 جدول 20.5.1.3: الغطاء بيتحدد بنوع العنصر (بلاطة، كمرة، عمود) مع ظروف التعرض، وبيبدأ من 20 مم للعناصر غير المعرضة.",
   "gulf": "SBC 304 بياخد جدول ACI كما هو، وكود دبي بيطبّق ACI 318-19 مباشرة.",
   "note": "الفرق العملي: الكود المصري بيربط الغطاء بالرتبة في جدول واحد، فمش مسموح تقلل الرتبة وتحافظ على الغطاء. أمريكا بتفصل الغطاء عن المقاومة وتسيبه للتصميم."
  },
  {
   "topic": "تركيبات الأحمال",
   "ecp": "الباب الثالث بيعطيها صريحة: 1.40D+1.60L، و1.50(D+L) لو L ≤ 75% من D، و0.90D للطفو والاتزان.",
   "us": "ASCE 7 بيعطي 1.2D+1.6L كأساس، و0.9D للاتزان، مع تركيبات الزلازل والرياح في فصول منفصلة.",
   "gulf": "SBC 301 بيمشي على نفس منطق ASCE 7 بأرقامه، وكود دبي بياخد ASCE 7-16.",
   "note": "فرق 1.40 مقابل 1.20 على الحمل الميت مش بسيط في مبنى خرساني، لأن الوزن الذاتي هو أكبر حمل. نفس القطاع بيتصمم بأرقام مختلفة حسب الكود."
  },
  {
   "topic": "حد القص الأعلى",
   "ecp": "q_umax = 0.70 √(fcu/γc) وبحد أقصى 4.4 ن/مم²، وجدول 4-4 بيعطي القيمة لكل رتبة.",
   "us": "ACI 318 بيعطي Vc بدلالة √f'c مع حد أعلى مرتبط بالمقطع، والتحقق من الانفجار في الشبكة (crushing) في 22.5.",
   "gulf": "نفس منطق ACI في SBC 304، ومعه حدود تسليح القص في SBC 304-18.",
   "note": "الاتنين بيربطوا الحد الأعلى بجذر المقاومة، والفرق في المعامل وفي وحدات المكعب مقابل الأسطوانة. متقارنش 0.70√fcu مع معامل ACI من غير تحويل العينة."
  },
  {
   "topic": "أسماء درجات الحديد",
   "ecp": "B240 و B400 و B500 و B600 و B700، مع درجة مطيلية C أو D، والملساء 240 ممنوعة في العناصر المقاومة للزلازل.",
   "us": "Grade 40 و60 و75 و80 (ksi)، أو 280 و420 و520 و550 بالميجا باسكال في ASTM A615.",
   "gulf": "SBC 304 بيستخدم تسميات ACI/ASTM، والسوق الخليجي بيسخدم Grade 60 و75 و80 على نطاق واسع.",
   "note": "B400 المصري قريب من Grade 60 الأمريكي (420 ميجا باسكال). لو بتنقل جدول تسليح بين كودين، راجع الدرجة بالمقاومة مش بالاسم."
  },
  {
   "topic": "كود التربة والأساسات",
   "ecp": "ECP 202 بأجزائه الستة: دراسة موقع، اختبارات، أساسات سطحية وعميقة.",
   "us": "IBC الفصل 18 + ACI 318 الفصل 13، مع تقرير جيوتقني إلزامي.",
   "gulf": "SBC 303 للتربة والأساسات + SBC 304 الفصل 13 للتصميم.",
   "note": "مصر عندها كود تربة مستقل ومفصل. أمريكا بتوزع الموضوع بين كود المباني وكود الخرسانة والتقرير الجيوتقني."
  },
  {
   "topic": "مصدر الأحمال",
   "ecp": "ECP 201-2012.",
   "us": "ASCE 7-22.",
   "gulf": "SBC 301 (مبني على ASCE 7).",
   "note": "الفصل بين كود الأحمال وكود المادة هو القاعدة في التلاتة، والفرق إن مصر بتستعير الفلسفة الأوروبية في الزلازل."
  },
  {
   "topic": "الزلازل",
   "ecp": "فصل 8 من ECP 201، مبني على يوروكود 8.",
   "us": "ASCE 7-22 للخطر الزلزالي + ACI 318 فصل 18 وAISC 341 للتفاصيل.",
   "gulf": "SBC 301 (ASCE 7) + فصول الزلازل في SBC 304 و306.",
   "note": "مصر أوروبي، والخليج أمريكي. الفرق بيظهر في شكل طيف الاستجابة وطريقة تحديد معامل السلوك."
  },
  {
   "topic": "اختبار تحميل الخوازيق",
   "ecp": "مطلوب في الكود المصري للأساسات العميقة قبل اعتماد القدرة.",
   "us": "IBC وACI مع ASTM D1143 لاختبار التحميل الساكن.",
   "gulf": "SBC 303 + ممارسة خليجية شبه ثابتة باختبار تحميل في المشاريع الكبيرة.",
   "note": "رقم قدرة التحمل النظري في التلاتة محتاج تأكيد باختبار. اللي بيتغير هو نسبة الاختبارات المطلوبة."
  },
  {
   "topic": "أخطر مشكلة تربة",
   "ecp": "تربة طينية ومياه جوفية عالية في الدلتا، وهبوط الجار في المدن المزدحمة.",
   "us": "تقلبات في نوع التربة وهبوط متفاوت بين الأجزاء.",
   "gulf": "سبخة وجبس ورمال انهيارية وملوحة، وهبوط بسبب سحب المياه الجوفية.",
   "note": "نفس العلم ومشاكل مختلفة. اللي بيشتغل في مصر وينتقل للخليج بيكتشف إن خبرته في التربة مش كلها بتنفع."
  },
  {
   "topic": "كود الحديد",
   "ecp": "ECP 205 بنسختين: ASD 2001 وLRFD 2007.",
   "us": "AISC 360-22 (LRFD و ASD) + AISC 341 للزلازل + AISC 303 للتركيب.",
   "gulf": "SBC 306 مبني على منهج AISC.",
   "note": "أهم فرق: AISC بيفصل التركيب في كود لوحده، ومصر لسه فيها نسختين ساريتين بيتوقف اختيارهم على العقد."
  },
  {
   "topic": "درجات الصلب",
   "ecp": "St37 وSt52، يعني حد خضوع حوالي 235 و355 ميجا.",
   "us": "A992 بحد 345 ميجا، وA36 بحد 250 ميجا.",
   "gulf": "مستورد على مواصفات ASTM غالبًا.",
   "note": "الأسماء مختلفة والقيم متقاربة. الشهادة هي اللي بتحكم، مش الاسم المكتوب على الرسمة."
  },
  {
   "topic": "الوصلات",
   "ecp": "مسامير عالية المقاومة 8.8 أو 10.9، أو لحام فيليه.",
   "us": "ASTM F3125 (A325/A490)، bearing أو slip-critical، ولحام AWS D1.1.",
   "gulf": "نفس المواصفات مع فحص غير إتلافي بطرف تالت معتمد.",
   "note": "الخليج بيشد على الفحص أكتر. في مصر الفحص موجود في الكود بس تطبيقه بيتفاوت."
  },
  {
   "topic": "حماية الحديد من الحريق",
   "ecp": "الكود المصري للحريق + دهان أو تغليف.",
   "us": "IBC الفصل 7 + AISC 360 ملحق الحريق + SFRM.",
   "gulf": "SBC 801 + نفس أنظمة الحماية.",
   "note": "الفترة المطلوبة بالساعات هي اللي بتحدد سماكة الحماية، وسمك الدهان جزء من القبول."
  },
  {
   "topic": "أكواد الكهروميكانيك",
   "ecp": "أكواد كهرباء وصحي مستقلة + ECP 304 للتكييف.",
   "us": "NEC (NFPA 70) + IPC + IMC، مربوطين بـ IBC.",
   "gulf": "SBC 401 و501 و701.",
   "note": "التقسيم متشابه. اللي بيختلف هو جهة الاعتماد وإجراءاتها."
  },
  {
   "topic": "حساب الأحمال الكهربائية",
   "ecp": "حمل موصّل + معاملات طلب.",
   "us": "NEC المادة 220 بوحدات VA لكل قدم مربع.",
   "gulf": "SBC 401 على منهج NEC.",
   "note": "الطريقة واحدة تقريبًا. غلط الوحدات (قدم مربع مقابل متر مربع) هو أشهر خطأ في النقل بين النظامين."
  },
  {
   "topic": "التأريض",
   "ecp": "تأريض + RCD مع قياس مقاومة.",
   "us": "NEC المادة 250 + GFCI في الأماكن الرطبة.",
   "gulf": "SBC 401 + اشتراطات قياس في تربة رملية جافة.",
   "note": "التربة الجافة بترفع مقاومة التأريض، فبيحتاج أقطاب أعمق أو معالجة. القياس هو الدليل في التلاتة."
  },
  {
   "topic": "الصحي",
   "ecp": "أقطار وميول وتهوية لكل سيفون.",
   "us": "IPC بوحدات التركيب والميول القياسية.",
   "gulf": "SBC 701 + مصائد دهون ومحطات رفع ومياه معالجة.",
   "note": "وحدات التركيب طريقة أدق من الحساب بعدد المواسير. الخليج بيضيف متطلبات مياه معالجة مش موجودة بنفس الانتشار في مصر."
  },
  {
   "topic": "التكييف",
   "ecp": "ECP 304 للتكييف والتبريد.",
   "us": "ASHRAE 62.1 للتهوية و90.1 للطاقة + IMC.",
   "gulf": "SBC 501 + تبريد مركزي في المجمعات الكبيرة.",
   "note": "حساب الحمل الحراري هو الفرق الحقيقي: طريقة ساعية مقابل قواعد تقريبية سوقية."
  },
  {
   "topic": "كود الحريق",
   "ecp": "كود مصري مستقل للمنشآت المقاومة للحريق.",
   "us": "IBC الفصول 7 و9 و10 + NFPA 101 + NFPA 13.",
   "gulf": "SBC 801 + كود الإمارات لسلامة الأرواح اللي بيطبقه الدفاع المدني.",
   "note": "الخليج والأمريكا بيربطوا الحريق بكود المباني. مصر عندها كود مستقل، وده بيسهّل المرجع وبيصعّب الربط بالتقسيم."
  },
  {
   "topic": "مسارات الهروب",
   "ecp": "عدد المخارج والمسافة حسب الاستخدام والارتفاع.",
   "us": "IBC الفصل 10: مخرجين، مسافة محدودة، عرض سلم 44 بوصة.",
   "gulf": "SBC 801 على منهج IBC + ضغط هواء موجب في سلالم الأبراج.",
   "note": "الأبراج في الخليج بتحتاج حماية دخان للسلم، وده بند مش موجود بنفس الصيغة في الكود المصري."
  },
  {
   "topic": "الرشاشات ومصدر المياه",
   "ecp": "شبكة حريق وخزان وطلمبة بمقاس محسوب.",
   "us": "NFPA 13: كثافة رش على مساحة تشغيل لمدة محددة.",
   "gulf": "NFPA 13 + اعتماد مسبق من الدفاع المدني.",
   "note": "الخزان بيتحدد من نفس الحساب في التلاتة. الفرق في إجراء الاعتماد مش في المعادلة."
  },
  {
   "topic": "الطرق",
   "ecp": "الكود المصري للطرق الحضرية والخلوية.",
   "us": "AASHTO Green Book + MUTCD.",
   "gulf": "أدلة وطنية وبلديات، بمعايير حرارة وزحف رمال.",
   "note": "السرعة التصميمية هي اللي بتحكم الهندسة في التلاتة. الخليج بيضيف مناخ في تصميم الرصف."
  },
  {
   "topic": "الإتاحة",
   "ecp": "كود إتاحة مصري، أولوية للمباني العامة.",
   "us": "ADA Standards 2010 + ICC A117.1.",
   "gulf": "اشتراطات الإمارة (دبي وأبوظبي مختلفة).",
   "note": "الميل الأقصى 1:12 هو الرقم المشترك في التلاتة. الباقي بيتفاوت."
  },
  {
   "topic": "الاعتماد الحكومي",
   "ecp": "الحي/المحافظة للترخيص، والحماية المدنية للحريق.",
   "us": "الجهة المحلية (AHJ) بتعتمد المشروع والفحص.",
   "gulf": "الدفاع المدني + البلدية + شركة الكهرباء، كل جهة بمرحلة.",
   "note": "في الخليج عدد الجهات أكبر، وده بيمدد الجدول الزمني للمشروع. التخطيط للاعتمادات جزء من البرنامج الزمني."
  }
 ],
 "similar": [
  {
   "t": "نفس الفيزياء",
   "body": "التلاتة بيحلوا نفس معادلات الاتزان والتوافق ومقاومة المقطع. مفيش كود بيخترع ميكانيكا جديدة.",
   "codes": "الكل"
  },
  {
   "t": "تصميم بالمقاومة",
   "body": "التلاتة بيضربوا الأحمال في معاملات ويقارنوها بمقاومة مخفضة. الفرق في الأسماء والأرقام بس.",
   "codes": "الكل"
  },
  {
   "t": "جذر أمريكي واحد",
   "body": "ACI هو الأصل للأمريكي، والسعودي مبني عليه نصًا، والمصري مستعير منه تفاصيل كتير. لو فهمت ACI هتفهم 70% من التلاتة.",
   "codes": "الكل"
  },
  {
   "t": "حد أدنى للحديد",
   "body": "كلهم بيفرضوا أقل نسبة تسليح في الانحناء. المنطق واحد: منع الفشل المفاجئ بعد الشرخ.",
   "codes": "الكل"
  },
  {
   "t": "الغطاء بيحمي",
   "body": "الغطاء في التلاتة وظيفته تلاتة: صدأ، حريق، تماسك. الزيادة حسب التعرض مش حسب المزاج.",
   "codes": "الكل"
  },
  {
   "t": "حالتين للتصميم",
   "body": "حالة قوة (أمان) وحالة استخدام (شروخ وترخيم). أي تصميم بيتقفل بالاتنين، حتى لو الكود بيشرح واحدة بالتفصيل.",
   "codes": "الكل"
  },
  {
   "t": "الوصلات بتتقسم",
   "body": "ممنوع تتوصل كل الحديد في نفس القطاع في التلاتة. السبب إن القطاع كله بيبقى نقطة ضعف واحدة.",
   "codes": "الكل"
  },
  {
   "t": "الفحص بيحكم",
   "body": "القبول على نتائج اختبار، مش على كلام. مكعبات أو أسطوانات للخرسانة، وشد وانحناء للحديد.",
   "codes": "الكل"
  },
  {
   "t": "الأساس بيتصمم مرتين",
   "body": "تصميم للتربة (قدرة تحمل وهبوط) وتصميم للخرسانة (انحناء وقص). الكودات التلاتة بتفصل الاتنين ولو فصلتهم انت بتعمل نصف شغل.",
   "codes": "الكل"
  },
  {
   "t": "الهبوط المتفاوت هو القاتل",
   "body": "مبنى قوي على أساس بيهبط بشكل مختلف بين عمود وعمود بيتشقق. الرقم اللي بيحكم هو الفرق مش الهبوط الكلي.",
   "codes": "الكل"
  },
  {
   "t": "الفشل من الاستقرار",
   "body": "في الحديد، العضو بيخسر مقاومته قبل ما يوصل لإجهاد الفشل، بسبب الانبعاج. المسافة بين نقاط التقييد بتحدد المقاومة زي المقطع بالظبط.",
   "codes": "الكل"
  },
  {
   "t": "الوصلة أضعف من العضو",
   "body": "كل الوصلات في التلاتة بتتصمم بحيث الفشل يحصل في العضو المطيل مش في اللحام أو المسمار الهش.",
   "codes": "الكل"
  },
  {
   "t": "التنسيق قبل الصب",
   "body": "الفتحات والاختراقات لازم تتحدد قبل الصب في التلاتة. اللي بعد الصب بيبقى تغيير في المنشأ ومحتاج موافقة وتعزيز.",
   "codes": "الكل"
  },
  {
   "t": "الأحمال في كود منفصل",
   "body": "مفيش كود مادة بيحدد الأحمال. لازم تفتح كود الأحمال الأول وبعدين كود المادة — في مصر وأمريكا والخليج.",
   "codes": "الكل"
  },
  {
   "t": "الهروب أهم من الإطفاء",
   "body": "في التلاتة الأولوية لخروج الناس بأمان. الإطفاء بينقذ المبنى، والهروب بينقذ الأرواح — وده اللي بتقيسه اللجان.",
   "codes": "الكل"
  },
  {
   "t": "الفتحة غير المحمية تلغي التصنيف",
   "body": "حائط مقاوم للحريق بفتحة مواسير غير مسدودة مش حائط مقاوم. البند واحد في التلاتة والتنفيذ هو اللي بيفرق.",
   "codes": "الكل"
  },
  {
   "t": "الحساب مش التقدير",
   "body": "حمل التبريد، وحمل الكهرباء، ومقاومة التأريض — التلاتة بيتحسبوا أو بيتقاسوا. القواعد السوقية بتطلع أرقام أكبر وأحيانًا أخطر.",
   "codes": "الكل"
  },
  {
   "t": "الإتاحة بقت شرط ترخيص",
   "body": "المنحدر 1:12 والعرض الصافي ودورات المياه المتاحة بقت شرط في التلاتة، وبتتراجع قبل الترخيص مش بعده.",
   "codes": "الكل"
  }
 ],
 "svg": {
  "scope": "<svg viewBox='0 0 320 200' role='img' aria-label='مبنى وكود'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='24' y='44' width='120' height='120'/><path d='M24 84h120M24 124h120M64 44v120M104 44v120'/><path d='M24 164l-8 14h136l-8-14' stroke-linecap='round'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.8'><rect x='188' y='58' width='88' height='104' rx='3'/><path d='M188 78h88M188 98h88M188 118h88M188 138h88'/><path d='M200 58v104'/></g><text x='232' y='50' font-family='system-ui' font-size='13' fill='#0f5c4d' text-anchor='middle'>CODE</text><text x='84' y='188' font-family='system-ui' font-size='12' fill='#585254' text-anchor='middle'>structure</text></svg>",
  "limit": "<svg viewBox='0 0 320 200' role='img' aria-label='حالة الاستخدام وحالة الفشل'><g stroke='#251f21' stroke-width='1.6' fill='none'><path d='M20 60h130M20 60v10M150 60v10'/><path d='M26 22v28M56 22v28M86 22v28M116 22v28' stroke-linecap='round'/><path d='M26 22l6 8M56 22l6 8M86 22l6 8M116 22l6 8'/></g><text x='85' y='86' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>serviceable</text><g stroke='#251f21' stroke-width='1.6' fill='none'><path d='M20 160q65 18 130 0' stroke='#0f5c4d' stroke-width='2.2'/><path d='M20 130h130' stroke-dasharray='4 4'/><path d='M26 96v28M56 96v28M86 96v28M116 96v28' stroke-linecap='round'/><path d='M26 96l6 8M56 96l6 8M86 96l6 8M116 96l6 8'/></g><text x='85' y='188' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>deflected</text><g stroke='#d9601a' stroke-width='2' fill='none'><path d='M182 40h110M182 40v-8M292 40v-8'/><path d='M196 60v96M222 60v96M248 60v96M274 60v96' stroke-width='1.4'/><path d='M182 168h110'/></g><text x='237' y='190' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>U.L.S.</text><path d='M237 60v108' stroke='#d9601a' stroke-width='1.2' stroke-dasharray='3 3'/></svg>",
  "factors": "<svg viewBox='0 0 320 200' role='img' aria-label='معاملات الأحمال والمقاومة'><g fill='none' stroke='#251f21' stroke-width='1.4'><path d='M40 168h250M40 168V24'/></g><g fill='#0f5c4d'><rect x='66' y='104' width='34' height='64'/><rect x='120' y='80' width='34' height='88'/></g><g fill='#c9c3bf'><rect x='174' y='64' width='34' height='104'/></g><g fill='none' stroke='#d9601a' stroke-width='2'><path d='M232 40v128' stroke-dasharray='5 4'/></g><text x='83' y='96' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>1.2 D</text><text x='137' y='72' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>1.6 L</text><text x='191' y='56' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>capacity</text><text x='249' y='34' font-family='system-ui' font-size='11' fill='#d9601a'>design</text><text x='249' y='48' font-family='system-ui' font-size='11' fill='#d9601a'>strength</text><text x='40' y='192' font-family='system-ui' font-size='11' fill='#585254'>factored effects must stay below the line</text></svg>",
  "cube": "<svg viewBox='0 0 320 200' role='img' aria-label='مكعب وأسطوانة خرسانة'><g fill='none' stroke='#251f21' stroke-width='1.6'><path d='M44 66l64-18 64 18v72l-64 18-64-18z'/><path d='M44 66l64 18 64-18M108 84v72'/></g><g stroke='#d9601a' stroke-width='1.3' fill='none'><path d='M44 156h128M44 150v12M172 150v12'/></g><text x='108' y='176' font-family='system-ui' font-size='12' fill='#d9601a' text-anchor='middle'>150 mm cube</text><g fill='none' stroke='#0f5c4d' stroke-width='1.8'><ellipse cx='250' cy='62' rx='32' ry='12'/><path d='M218 62v86a32 12 0 0 0 64 0V62'/></g><text x='250' y='172' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>150 x 300 cylinder</text></svg>",
  "rebar": "<svg viewBox='0 0 320 200' role='img' aria-label='أسياخ تسليح'><g stroke='#251f21' stroke-width='1.4' fill='none'><path d='M30 60h260M30 100h260M30 140h260'/></g><g stroke='#251f21' stroke-width='1'><path d='M44 48l-8 24M76 48l-8 24M108 48l-8 24M140 48l-8 24M172 48l-8 24M204 48l-8 24M236 48l-8 24M268 48l-8 24'/><path d='M44 88l-8 24M76 88l-8 24M108 88l-8 24M140 88l-8 24M172 88l-8 24M204 88l-8 24M236 88l-8 24M268 88l-8 24'/><path d='M44 128l-8 24M76 128l-8 24M108 128l-8 24M140 128l-8 24M172 128l-8 24M204 128l-8 24M236 128l-8 24M268 128l-8 24'/></g><text x='160' y='180' font-family='system-ui' font-size='12' fill='#585254' text-anchor='middle'>fy = 240/350 · 360/450 · 420 MPa</text><text x='160' y='32' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>mill certificate required</text></svg>",
  "cover": "<svg viewBox='0 0 320 200' role='img' aria-label='الغطاء الخرساني في مقطع كمرة'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='40' y='48' width='240' height='112' rx='2'/><rect x='40' y='30' width='240' height='18' fill='#eae9ea'/></g><g fill='#0f5c4d'><circle cx='70' cy='140' r='7'/><circle cx='110' cy='140' r='7'/><circle cx='150' cy='140' r='7'/><circle cx='190' cy='140' r='7'/><circle cx='230' cy='140' r='7'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.8'><rect x='52' y='72' width='216' height='78' rx='4'/></g><g stroke='#d9601a' stroke-width='1.3' fill='none'><path d='M54 160h16M54 154v12M70 154v12'/><path d='M46 160v-12'/></g><text x='94' y='176' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>cover</text><text x='160' y='24' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>slab / beam section</text><text x='272' y='70' font-family='system-ui' font-size='11' fill='#0f5c4d'>stirrup</text></svg>",
  "minreinf": "<svg viewBox='0 0 320 200' role='img' aria-label='أقل نسبة تسليح'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='48' y='56' width='150' height='96'/><path d='M48 96h150' stroke-dasharray='4 4'/></g><g fill='#0f5c4d'><circle cx='74' cy='132' r='6'/><circle cx='104' cy='132' r='6'/><circle cx='134' cy='132' r='6'/><circle cx='164' cy='132' r='6'/></g><text x='123' y='90' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>cracked zone</text><g stroke='#d9601a' stroke-width='1.4' fill='none'><path d='M212 120h84'/><path d='M212 114v12M296 114v12'/></g><text x='254' y='112' font-family='system-ui' font-size='12' fill='#d9601a' text-anchor='middle'>As,min</text><text x='160' y='180' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>after cracking the section must still hold</text></svg>",
  "shear": "<svg viewBox='0 0 320 200' role='img' aria-label='شرخ مائل وكانات'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='30' y='40' width='260' height='120'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><path d='M70 44v112M120 44v112M170 44v112M220 44v112M270 44v112'/></g><g fill='none' stroke='#d9601a' stroke-width='2.4'><path d='M92 150l44-46 40 30'/></g><g stroke='#251f21' stroke-width='1.4' fill='none'><path d='M44 28v-12M66 28v-12' stroke-linecap='round'/><path d='M44 16l6 8M66 16l6 8'/></g><text x='55' y='182' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>diagonal crack</text><text x='236' y='182' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>stirrups</text><text x='160' y='24' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>Vc + Vs</text></svg>",
  "lap": "<svg viewBox='0 0 320 200' role='img' aria-label='طول التراكب'><g stroke='#251f21' stroke-width='7' stroke-linecap='round' fill='none'><path d='M30 78h130'/><path d='M160 118h130'/></g><g stroke='#0f5c4d' stroke-width='7' stroke-linecap='round' fill='none'><path d='M160 78h60'/><path d='M100 118h60'/></g><g stroke='#d9601a' stroke-width='1.4' fill='none'><path d='M100 54h60'/><path d='M100 48v12M160 48v12'/></g><text x='130' y='42' font-family='system-ui' font-size='12' fill='#d9601a' text-anchor='middle'>lap length</text><text x='160' y='164' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>staggered splices, not all at one section</text></svg>",
  "seismic": "<svg viewBox='0 0 320 200' role='img' aria-label='كانات عمود ومفصل'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='70' y='24' width='90' height='152'/><path d='M70 140h90' stroke-dasharray='5 4'/></g><g fill='#0f5c4d'><rect x='78' y='32' width='10' height='10'/><rect x='142' y='32' width='10' height='10'/><rect x='78' y='132' width='10' height='10'/><rect x='142' y='132' width='10' height='10'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><path d='M74 44h82M74 60h82M74 76h82M74 92h82M74 108h82M74 124h82M74 140h82M74 156h82'/></g><g fill='none' stroke='#d9601a' stroke-width='2.2'><path d='M196 40h48v22'/><path d='M196 40v10'/><path d='M244 62l-8 8'/></g><text x='220' y='92' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>135 deg hook</text><text x='115' y='196' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>column confinement</text></svg>",
  "qc": "<svg viewBox='0 0 320 200' role='img' aria-label='اختبار تكسير مكعب'><g fill='none' stroke='#251f21' stroke-width='1.8'><path d='M60 40h200M60 40v20M260 40v20'/><path d='M60 168h200M60 148v20M260 148v20'/></g><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='126' y='86' width='68' height='62'/></g><g stroke='#d9601a' stroke-width='2' fill='none'><path d='M160 62v22'/><path d='M154 78l6 8 6-8'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.8'><rect x='216' y='92' width='44' height='34' rx='3'/><path d='M216 112h20'/></g><text x='238' y='86' font-family='system-ui' font-size='10' fill='#0f5c4d' text-anchor='middle'>MPa</text><text x='160' y='190' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>28 days · acceptance on results</text></svg>",
  "defects": "<svg viewBox='0 0 320 200' role='img' aria-label='عيوب الخرسانة'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='30' y='48' width='260' height='100'/></g><g fill='#eae9ea' stroke='#585254' stroke-width='1'><circle cx='80' cy='86' r='11'/><circle cx='104' cy='104' r='7'/><circle cx='96' cy='70' r='5'/></g><text x='92' y='136' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>honeycomb</text><g stroke='#d9601a' stroke-width='2' fill='none'><path d='M170 60l14 26-10 18 16 24'/></g><text x='196' y='140' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>crack</text><g fill='#0f5c4d'><circle cx='246' cy='80' r='6'/><circle cx='264' cy='80' r='6'/></g><text x='255' y='60' font-family='system-ui' font-size='10' fill='#0f5c4d' text-anchor='middle'>rebar</text></svg>",
  "firerating": "<svg viewBox='0 0 320 200' role='img' aria-label='مقاومة الحريق'><g fill='none' stroke='#251f21' stroke-width='1.8'><rect x='40' y='50' width='240' height='100'/><path d='M120 50v100M200 50v100'/></g><g fill='#0f5c4d' opacity='.14'><rect x='40' y='50' width='80' height='100'/><rect x='200' y='50' width='80' height='100'/></g><g fill='none' stroke='#d9601a' stroke-width='2'><path d='M160 150c-12-16-16-28-16-38a16 16 0 0 1 32 0c0 10-4 22-16 38z'/></g><text x='160' y='172' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>fire</text><text x='80' y='110' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>R 60</text><text x='240' y='110' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>R 120</text><text x='160' y='36' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>rating is per element, not per building</text></svg>",
  "egress": "<svg viewBox='0 0 320 200' role='img' aria-label='مسار هروب'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='40' y='30' width='240' height='140'/><path d='M140 30v60h60v80'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><path d='M80 170v-40h40'/><path d='M70 160l10 10 10-10' transform='rotate(-90 80 170)'/></g><g fill='#d9601a'><circle cx='78' cy='152' r='5'/></g><g stroke='#d9601a' stroke-width='1.6' fill='none'><path d='M84 148h56'/><path d='M140 142v12'/></g><text x='112' y='136' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>travel distance</text><text x='222' y='110' font-family='system-ui' font-size='11' fill='#585254'>exit</text><text x='160' y='190' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>two ways out, short way to them</text></svg>",
  "sprinkler": "<svg viewBox='0 0 320 200' role='img' aria-label='رشاشات'><g fill='none' stroke='#251f21' stroke-width='1.8'><path d='M30 40h260'/></g><g stroke='#0f5c4d' stroke-width='2'><path d='M70 40v16M140 40v16M210 40v16M280 40v16'/></g><g fill='#0f5c4d'><circle cx='70' cy='58' r='4'/><circle cx='140' cy='58' r='4'/><circle cx='210' cy='58' r='4'/><circle cx='280' cy='58' r='4'/></g><g stroke='#d9601a' stroke-width='1.2' stroke-dasharray='3 3' fill='none'><path d='M50 66q20 26 40 0M120 66q20 26 40 0M190 66q20 26 40 0'/></g><text x='160' y='120' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>spray pattern</text><text x='160' y='150' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>density x area x duration = water supply</text><text x='160' y='180' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>the tank is sized from the calculation</text></svg>",
  "road": "<svg viewBox='0 0 320 200' role='img' aria-label='قطاع طريق'><g fill='none' stroke='#251f21' stroke-width='1.8'><path d='M30 150h260'/><path d='M30 150l40-40h180l40 40'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.6'><path d='M70 110h180'/><path d='M160 110v40' stroke-dasharray='8 6'/></g><g stroke='#d9601a' stroke-width='1.4' fill='none'><path d='M70 96h180'/><path d='M70 90v12M250 90v12'/></g><text x='160' y='86' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>carriageway width</text><text x='160' y='176' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>cross slope drains the surface</text><text x='160' y='194' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>design speed sets the curve and the slope</text></svg>",
  "ramp": "<svg viewBox='0 0 320 200' role='img' aria-label='منحدر إتاحة'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M40 150h240'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2.4'><path d='M60 150l80-60h120'/></g><g fill='none' stroke='#d9601a' stroke-width='1.4'><path d='M60 150h80M140 150v-60'/><path d='M60 144v12M140 144v12'/></g><text x='100' y='168' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>1 in 12 max</text><g fill='none' stroke='#0f5c4d' stroke-width='2'><circle cx='96' cy='120' r='9'/><path d='M96 129v14M88 136h16M96 143l-6 10M96 143l6 10'/></g><text x='196' y='74' font-family='system-ui' font-size='11' fill='#0f5c4d'>landing</text><text x='160' y='192' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>steep short ramps are still not compliant</text></svg>",
  "firedamper": "<svg viewBox='0 0 320 200' role='img' aria-label='دامبر حريق'><g fill='none' stroke='#251f21' stroke-width='1.8'><path d='M120 30v140M200 30v140'/><path d='M120 30h80M120 170h80'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><path d='M40 90h240'/></g><g fill='#d9601a'><rect x='150' y='84' width='20' height='12' rx='2'/></g><g stroke='#585254' stroke-width='1' stroke-dasharray='3 3'><path d='M120 30v140M200 30v140'/></g><text x='160' y='24' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>rated wall</text><text x='196' y='76' font-family='system-ui' font-size='10' fill='#d9601a'>damper</text><text x='160' y='192' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>an unprotected penetration cancels the rating</text></svg>",
  "demandload": "<svg viewBox='0 0 320 200' role='img' aria-label='حمل كهربائي ومعامل طلب'><g fill='none' stroke='#251f21' stroke-width='1.6'><path d='M40 168h250M40 168V30'/><rect x='64' y='96' width='30' height='72'/><rect x='110' y='96' width='30' height='72'/><rect x='156' y='96' width='30' height='72'/><rect x='202' y='96' width='30' height='72'/></g><g fill='#0f5c4d'><rect x='64' y='60' width='30' height='108' opacity='.25'/><rect x='110' y='60' width='30' height='108' opacity='.25'/><rect x='156' y='60' width='30' height='108' opacity='.25'/><rect x='202' y='60' width='30' height='108' opacity='.25'/></g><g stroke='#d9601a' stroke-width='2'><path d='M56 60h190'/></g><text x='262' y='64' font-family='system-ui' font-size='10' fill='#d9601a'>design</text><text x='160' y='190' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>connected load is not the design load</text></svg>",
  "grounding": "<svg viewBox='0 0 320 200' role='img' aria-label='تأريض'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M60 30v90h40'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2.4'><path d='M100 120v34'/></g><g stroke='#0f5c4d' stroke-width='2.4'><path d='M76 154h48M86 164h28M96 174h8'/></g><g fill='none' stroke='#585254' stroke-width='1' stroke-dasharray='3 3'><path d='M20 150h280'/></g><g stroke='#d9601a' stroke-width='1.6' fill='none'><path d='M180 90h60'/><path d='M180 84v12M240 84v12'/></g><text x='210' y='80' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>measured resistance</text><text x='210' y='112' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>RCD / GFCI trips on leakage</text><text x='160' y='192' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>a buried rod without a reading proves nothing</text></svg>",
  "drainage": "<svg viewBox='0 0 320 200' role='img' aria-label='ميل الصرف والتهوية'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M40 60h60v40h120v50h60'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><path d='M120 50v-26h40'/></g><g fill='#d9601a'><rect x='100' y='96' width='10' height='10'/><rect x='150' y='96' width='10' height='10'/><rect x='200' y='96' width='10' height='10'/></g><g stroke='#d9601a' stroke-width='1.4' fill='none'><path d='M60 140h180'/><path d='M60 134v12M240 134v12'/></g><text x='150' y='156' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>fall</text><text x='176' y='44' font-family='system-ui' font-size='11' fill='#0f5c4d'>vent</text><text x='160' y='186' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>slope carries solids, vent protects the trap</text></svg>",
  "duct": "<svg viewBox='0 0 320 200' role='img' aria-label='دكت تكييف'><g fill='none' stroke='#251f21' stroke-width='1.8'><rect x='40' y='70' width='240' height='40'/><path d='M80 110v30M140 110v30M200 110v30M260 110v30'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.6'><rect x='70' y='140' width='20' height='10'/><rect x='130' y='140' width='20' height='10'/><rect x='190' y='140' width='20' height='10'/><rect x='250' y='140' width='20' height='10'/></g><g stroke='#d9601a' stroke-width='2'><path d='M40 130h240'/></g><text x='160' y='60' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>supply duct</text><text x='160' y='168' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>diffusers</text><text x='160' y='188' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>duct depth competes with beam depth</text></svg>",
  "penetration": "<svg viewBox='0 0 320 200' role='img' aria-label='فتحة في كمرة'><g fill='none' stroke='#251f21' stroke-width='1.8'><rect x='40' y='60' width='240' height='80'/><path d='M40 120h240'/></g><g fill='#0f5c4d'><circle cx='90' cy='130' r='5'/><circle cx='130' cy='130' r='5'/><circle cx='170' cy='130' r='5'/><circle cx='210' cy='130' r='5'/><circle cx='250' cy='130' r='5'/></g><g fill='none' stroke='#d9601a' stroke-width='2'><circle cx='150' cy='90' r='16'/></g><g stroke='#d9601a' stroke-width='1.2' stroke-dasharray='3 3'><path d='M150 60v14M150 106v14'/></g><text x='196' y='92' font-family='system-ui' font-size='11' fill='#d9601a'>opening</text><text x='160' y='166' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>show it before the pour, not after</text><text x='160' y='184' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>near a support it cuts the shear path</text></svg>",
  "hvac": "<svg viewBox='0 0 320 200' role='img' aria-label='حمل تبريد'><g fill='none' stroke='#251f21' stroke-width='1.8'><rect x='60' y='70' width='200' height='80' rx='4'/><path d='M60 110h200'/></g><g stroke='#0f5c4d' stroke-width='2'><path d='M100 70v-30M140 70v-30M180 70v-30M220 70v-30'/></g><g stroke='#d9601a' stroke-width='2'><path d='M100 40h120'/><path d='M100 34v12M220 34v12'/></g><text x='160' y='28' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>hour-by-hour load</text><text x='160' y='170' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>sun, glass, people, fresh air</text><text x='160' y='188' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>not tons per square metre</text></svg>",
  "borehole": "<svg viewBox='0 0 320 200' role='img' aria-label='جسة تربة'><g stroke='#251f21' stroke-width='1.6' fill='none'><path d='M20 60h280M20 108h280M20 156h280'/></g><g stroke='#585254' stroke-width='1'><path d='M20 60h280' stroke-dasharray='3 4'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><path d='M120 44v128M150 44v128'/><path d='M120 44h30'/></g><g fill='#d9601a'><rect x='122' y='80' width='26' height='10'/><rect x='122' y='120' width='26' height='10'/></g><text x='196' y='52' font-family='system-ui' font-size='11' fill='#0f5c4d'>borehole</text><text x='196' y='86' font-family='system-ui' font-size='10' fill='#585254'>sample</text><text x='20' y='190' font-family='system-ui' font-size='11' fill='#585254'>layers change with depth</text></svg>",
  "footing": "<svg viewBox='0 0 320 200' role='img' aria-label='قاعدة سطحية'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='100' y='30' width='60' height='70'/><rect x='60' y='100' width='140' height='46'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2'><rect x='72' y='108' width='116' height='30' rx='2'/></g><g fill='#d9601a'><circle cx='82' cy='130' r='4'/><circle cx='104' cy='130' r='4'/><circle cx='126' cy='130' r='4'/><circle cx='148' cy='130' r='4'/><circle cx='170' cy='130' r='4'/></g><g stroke='#585254' stroke-width='1.4' fill='none'><path d='M40 146h180'/><path d='M60 146l-10 12M100 146l-10 12M140 146l-10 12M180 146l-10 12M220 146l-10 12'/></g><text x='248' y='70' font-family='system-ui' font-size='11' fill='#585254'>column</text><text x='240' y='112' font-family='system-ui' font-size='11' fill='#0f5c4d'>footing</text><text x='240' y='152' font-family='system-ui' font-size='11' fill='#585254'>soil</text><text x='160' y='186' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>pressure must stay below allowable</text></svg>",
  "pile": "<svg viewBox='0 0 320 200' role='img' aria-label='خازوق'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='130' y='20' width='60' height='24'/><rect x='146' y='44' width='28' height='110'/></g><g stroke='#585254' stroke-width='1'><path d='M20 76h280' stroke-dasharray='3 4'/><path d='M20 130h280' stroke-dasharray='3 4'/></g><g stroke='#0f5c4d' stroke-width='1.6' fill='none'><path d='M146 96l-8-6M146 112l-8-6M146 128l-8-6M174 96l8-6M174 112l8-6M174 128l8-6'/></g><g fill='none' stroke='#d9601a' stroke-width='2'><path d='M132 154h56'/><path d='M140 168l20 12 20-12'/></g><text x='212' y='100' font-family='system-ui' font-size='11' fill='#0f5c4d'>skin friction</text><text x='212' y='166' font-family='system-ui' font-size='11' fill='#d9601a'>end bearing</text><text x='20' y='196' font-family='system-ui' font-size='11' fill='#585254'>capacity = friction + base</text></svg>",
  "loads": "<svg viewBox='0 0 320 200' role='img' aria-label='أحمال على مبنى'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='70' y='60' width='180' height='110'/><path d='M70 96h180M70 132h180M130 60v110M190 60v110'/></g><g stroke='#d9601a' stroke-width='2'><path d='M96 20v32M96 20l-6 8M96 20l6 8'/><path d='M160 20v32M160 20l-6 8M160 20l6 8'/><path d='M224 20v32M224 20l-6 8M224 20l6 8'/></g><g stroke='#0f5c4d' stroke-width='2'><path d='M262 60h30M262 60l8-6M262 60l8 6'/></g><text x='160' y='14' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>dead + live</text><text x='286' y='52' font-family='system-ui' font-size='10' fill='#0f5c4d'>wind</text><text x='160' y='190' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>loads code gives the numbers, material code gives the section</text></svg>",
  "settlement": "<svg viewBox='0 0 320 200' role='img' aria-label='هبوط متفاوت'><g fill='none' stroke='#251f21' stroke-width='1.6'><path d='M30 60h260'/><path d='M60 60v40h40V60M160 60v56h40V60M260 60v40h40V60'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.6'><path d='M30 150h260' stroke-dasharray='4 4'/><path d='M30 158q65 22 130 22t130-22'/></g><g stroke='#d9601a' stroke-width='1.6' fill='none'><path d='M160 100v50'/><path d='M154 144l6 8 6-8'/></g><text x='204' y='120' font-family='system-ui' font-size='11' fill='#d9601a'>differential</text><text x='160' y='192' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>strong soil does not mean uniform soil</text></svg>",
  "collapsible": "<svg viewBox='0 0 320 200' role='img' aria-label='تربة انهيارية وسبخة'><g fill='none' stroke='#251f21' stroke-width='1.6'><path d='M20 70h280'/><rect x='110' y='24' width='100' height='46'/></g><g fill='#eae9ea' stroke='#585254' stroke-width='1'><circle cx='90' cy='108' r='6'/><circle cx='150' cy='122' r='8'/><circle cx='215' cy='104' r='5'/><circle cx='250' cy='128' r='7'/></g><g stroke='#585254' stroke-width='1'><path d='M20 118h280' stroke-dasharray='3 4'/></g><g stroke='#d9601a' stroke-width='2' fill='none'><path d='M160 74v34'/><path d='M154 102l6 8 6-8'/></g><text x='160' y='168' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>sabkha / gypsum / collapsing sand</text><text x='160' y='186' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>voids close when water reaches them</text></svg>",
  "steelsection": "<svg viewBox='0 0 320 200' role='img' aria-label='مقطع حديد'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M60 40h110v18H78v84h92v18H60z'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.4' stroke-dasharray='4 3'><path d='M60 30h110M60 30v-8M170 30v-8'/><path d='M190 40v120M190 40h8M190 160h8'/></g><text x='115' y='22' font-family='system-ui' font-size='10' fill='#0f5c4d' text-anchor='middle'>b</text><text x='206' y='104' font-family='system-ui' font-size='10' fill='#0f5c4d'>d</text><text x='240' y='80' font-family='system-ui' font-size='11' fill='#585254'>I-section</text><text x='240' y='100' font-family='system-ui' font-size='11' fill='#585254'>fy 235 / 355</text><text x='240' y='120' font-family='system-ui' font-size='11' fill='#585254'>or 345 MPa</text><text x='60' y='186' font-family='system-ui' font-size='11' fill='#585254'>grade from the mill certificate</text></svg>",
  "bolt": "<svg viewBox='0 0 320 200' role='img' aria-label='وصلة مسامير'><g fill='none' stroke='#251f21' stroke-width='1.8'><rect x='50' y='60' width='110' height='18'/><rect x='50' y='122' width='110' height='18'/><rect x='160' y='40' width='18' height='120'/></g><g fill='#d9601a'><rect x='92' y='52' width='8' height='96'/><rect x='130' y='52' width='8' height='96'/></g><g fill='none' stroke='#0f5c4d' stroke-width='1.6'><path d='M210 60h40v20h-40zM210 120h40v20h-40z'/></g><text x='230' y='100' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>8.8 / 10.9</text><text x='230' y='116' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>A325 / A490</text><text x='160' y='186' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>hole size and edge distance limit the design</text></svg>",
  "weld": "<svg viewBox='0 0 320 200' role='img' aria-label='لحام فيليه'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M70 40h120v110'/><path d='M70 40v110h120'/></g><g fill='#0f5c4d'><path d='M190 150l-24 0 0-24z'/><path d='M190 150l24 0 0 24z'/></g><g stroke='#d9601a' stroke-width='1.6' fill='none'><path d='M170 168h48'/><path d='M170 162v12M218 162v12'/></g><text x='194' y='186' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>throat</text><text x='100' y='90' font-family='system-ui' font-size='11' fill='#585254'>WPS + qualified welder</text><text x='100' y='110' font-family='system-ui' font-size='11' fill='#585254'>+ NDT record</text></svg>",
  "buckling": "<svg viewBox='0 0 320 200' role='img' aria-label='انبعاج عمود'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M70 30v140M250 30v140'/></g><g fill='none' stroke='#0f5c4d' stroke-width='2.4'><path d='M110 170c0-60 20-90 50-110'/></g><g fill='none' stroke='#585254' stroke-width='1.6' stroke-dasharray='5 4'><path d='M110 170v-140'/></g><g stroke='#d9601a' stroke-width='1.6' fill='none'><path d='M112 60h44'/><path d='M112 54v12M156 54v12'/></g><text x='134' y='48' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>deflection</text><text x='210' y='120' font-family='system-ui' font-size='11' fill='#585254'>KL/r governs</text><text x='160' y='192' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>capacity drops as slenderness rises</text></svg>",
  "fireproof": "<svg viewBox='0 0 320 200' role='img' aria-label='حماية حريق'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M70 60h110v18H88v64h92v18H70z'/></g><g fill='none' stroke='#d9601a' stroke-width='3'><path d='M62 52h126v18H80v64h108v18H62z'/></g><g stroke='#0f5c4d' stroke-width='2' fill='none'><path d='M226 140c-10-14-14-24-14-34a14 14 0 0 1 28 0c0 10-4 20-14 34z'/></g><text x='226' y='166' font-family='system-ui' font-size='10' fill='#0f5c4d' text-anchor='middle'>R 60 / 90 / 120</text><text x='122' y='36' font-family='system-ui' font-size='11' fill='#d9601a' text-anchor='middle'>protection thickness = rating</text><text x='122' y='186' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>SFRM / intumescent / encasement</text></svg>",
  "corrosion": "<svg viewBox='0 0 320 200' role='img' aria-label='تآكل ساحلي'><g fill='none' stroke='#251f21' stroke-width='2'><path d='M40 70h240v60H40z'/><path d='M40 100h240' stroke-dasharray='6 4'/></g><g fill='#0f5c4d'><rect x='40' y='70' width='240' height='10'/><rect x='40' y='120' width='240' height='10'/></g><g stroke='#d9601a' stroke-width='1.6' fill='none'><path d='M70 100l14 8 14-12 14 10 14-8 14 12'/><path d='M180 100l14-10 14 8 14-10'/></g><g stroke='#585254' stroke-width='1.4'><path d='M280 40c-12 8-18 18-18 30M300 44c-10 8-14 16-14 26'/></g><text x='160' y='160' font-family='system-ui' font-size='11' fill='#585254' text-anchor='middle'>C5 coastal air + chlorides</text><text x='160' y='180' font-family='system-ui' font-size='11' fill='#0f5c4d' text-anchor='middle'>galvanising + coating system with a stated life</text></svg>"
 }
};
