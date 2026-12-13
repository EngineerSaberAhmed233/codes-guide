window.DATA = {
 "app": {
  "title": "دليل الكودات الهندسية",
  "subtitle": "مصري · أمريكي · خليجي — مقارنة عملية للمنشآت المدنية",
  "version": "v1 · 13 ديسمبر 2026",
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
     "code": "ECP 203-2020",
     "title": "تصميم وتنفيذ المنشآت الخرسانية",
     "note": "ساري بقرار وزير الإسكان 612 لسنة 2020؛ النسخة الإنجليزية معتمدة بقرار 550 لسنة 2024. فيه إصدار سادس ECP 203-2025 نزل — اتأكد أي إصدار معتمد في مشروعك."
    },
    {
     "code": "ECP 201-2012",
     "title": "حساب الأحمال والقوى في الأعمال الإنشائية",
     "note": "قرار 431 لسنة 2011. فيه فصل الزلازل (فصل 8) وفصل الرياح."
    },
    {
     "code": "ECP 202-2001",
     "title": "ميكانيكا التربة وتصميم وتنفيذ الأساسات",
     "note": "أجزاء من 202/1 لحد 202/6."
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
   "ready": false,
   "icon": "▤"
  },
  {
   "id": "steel",
   "ar": "أعمال معدنية",
   "en": "Structural steel",
   "ready": false,
   "icon": "▥"
  },
  {
   "id": "mep",
   "ar": "كهرباء وصحي وتكييف",
   "en": "Electrical, plumbing, HVAC",
   "ready": false,
   "icon": "⌁"
  },
  {
   "id": "fire",
   "ar": "حريق وطرق وإتاحة",
   "en": "Fire, roads, accessibility",
   "ready": false,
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
   "en": "ECP 203 sets the minimum requirements for the materials, design, detailing, execution, inspection and testing of reinforced and prestressed concrete structures in Egypt.",
   "ar": "الكود المصري 203 بيحدد الحد الأدنى للمواد والتصميم والتفاصيل والتنفيذ والفحص والاختبار للمنشآت الخرسانية المسلحة وسابقة الإجهاد في مصر. أي بند مش موجود فيه بيرجع للكود الأمريكي أو الأوروبي بشرط موافقة الجهة.",
   "svg": "scope",
   "tips": [
    "الكود ملزم بقرار وزاري، والعقد هو اللي بيحدد الإصدار. مشروع قديم شغال على 2007 مش معناه إنه غلط."
   ],
   "src": "ECP 203-2020 — الباب الأول (أحكام عامة ومجال التطبيق)",
   "conf": "p"
  },
  {
   "id": "ecp-2",
   "code": "ecp",
   "ch": "conc",
   "t": "طريقة التصميم: الحالات الحدية",
   "te": "Limit state design",
   "en": "Members are designed so they do not fail under factored loads (ultimate limit state) and do not crack or deflect beyond service limits (serviceability limit state).",
   "ar": "بنتصمم بحيث العنصر مايفشلش تحت الأحمال المضروبة في معاملات (حالة الحد الأقصى)، وفي نفس الوقت مايتشرخش ولا يترخم بشكل يضر الاستخدام (حالة حد الاستخدام). الحالة الأولى بتحكم الأمان، والتانية بتحكم عمر المنشأ وشكله.",
   "svg": "limit",
   "tips": [
    "الطالب بيركز على حالة القوة وينسى الترخيم، وفي الموقع الترخيم هو اللي بيشتكي منه الناس."
   ],
   "src": "ECP 203-2020 — متطلبات التصميم (الحالات الحدية)",
   "conf": "p"
  },
  {
   "id": "ecp-3",
   "code": "ecp",
   "ch": "conc",
   "t": "معاملات الأمان",
   "te": "Partial safety factors",
   "en": "Loads are multiplied by partial factors and the calculated resistance is divided by a material factor, so the design strength stays below the actual capacity by a known margin.",
   "ar": "الأحمال بتتضرب في معاملات جزئية (الميتة والحية والرياح)، والمقاومة المحسوبة بتتقسم على معامل للمادة، فالمقاومة التصميمية تفضل أقل من المقاومة الحقيقية بمسافة محسوبة. المعامل بيزيد لما يكون عدم اليقين أكبر — زي القص أو الأعمدة.",
   "svg": "factors",
   "tips": [
    "في المراجعة على الموقع، المعاملات دي هي سبب إنك مش بتقدر تقلل قطاع بحجة «الحساب طالع كويس»."
   ],
   "src": "ECP 203-2020 — جداول معاملات الأحمال والمقاومة",
   "conf": "v"
  },
  {
   "id": "ecp-4",
   "code": "ecp",
   "ch": "conc",
   "t": "رتبة الخرسانة",
   "te": "Concrete grade (fcu)",
   "en": "Concrete is specified by its characteristic cube strength fcu, measured on 150 mm cubes at 28 days.",
   "ar": "الخرسانة بتتسمى بمقاومتها المميزة fcu، ومقاسة على مكعبات 15 سم بعد 28 يوم. الرتب الشائعة في مصر 25 و30 و35 و40 ميجا باسكال، والكود بيمنع استخدام رتبة أقل من 25 ميجا في الخرسانة المسلحة الإنشائية.",
   "svg": "cube",
   "tips": [
    "المكعب بيتكسر عند 28 يوم، لكن الشدة بتتفك قبل كده — عشان كده فيه جداول مقاومة بديلة بالأيام."
   ],
   "src": "ECP 203-2020 — باب المواد (رتب الخرسانة)",
   "conf": "v"
  },
  {
   "id": "ecp-5",
   "code": "ecp",
   "ch": "conc",
   "t": "درجات حديد التسليح",
   "te": "Reinforcement grades",
   "en": "Reinforcement is classified by its characteristic yield strength fy and by ductility, and only steel with a mill certificate that matches the code grade may be used.",
   "ar": "الحديد بيتصنف بحد الخضوع المميز fy وبدرجة المطيلية. السوق المصري شغال أساسًا بفئتين: 240/350 و360/450 ميجا باسكال، ومعاها أنواع عالية المقاومة ظهرت في التحديثات الأخيرة. الشرط الحقيقي إن الشهادة بتاعة المصنع تطابق الفئة المسموح بها.",
   "svg": "rebar",
   "tips": [
    "حديد من غير شهادة أو عليه علامة مصنع مضروبة = خطر. اطلب شهادة الاختبار لكل إرسالية."
   ],
   "src": "ECP 203-2020 — باب المواد (درجات حديد التسليح)",
   "conf": "v"
  },
  {
   "id": "ecp-6",
   "code": "ecp",
   "ch": "conc",
   "t": "الغطاء الخرساني",
   "te": "Nominal cover",
   "en": "Nominal cover is set by the exposure class and the design life, and it protects the steel from corrosion, fire and bond loss at the same time.",
   "ar": "الغطاء الاسمي بيتحدد حسب بيئة التعرض وعمر التصميم، ووظيفته تلاتة مع بعض: حماية الحديد من الصدأ، ومقاومة الحريق، والتماسك بين الحديد والخرسانة. الممارسة المصرية الشائعة: حوالي 25 مم للبلاطات والكمرات في جو عادي، و50 مم للأساسات الملامسة للتربة — والقيم النهائية من جدول الكود.",
   "svg": "cover",
   "tips": [
    "البسكوت البلاستيك بيتحرك أثناء الصب. الغطاء القليل هو أشهر سبب لصدأ الحديد في المباني المصرية بعد 10 سنين."
   ],
   "src": "ECP 203-2020 — جدول الغطاء الاسمي حسب بيئة التعرض",
   "conf": "v"
  },
  {
   "id": "ecp-7",
   "code": "ecp",
   "ch": "conc",
   "t": "أقل نسبة تسليح",
   "te": "Minimum reinforcement",
   "en": "Every flexural section must carry a minimum amount of steel so that it cracks gradually and does not fail suddenly when the concrete cracks.",
   "ar": "كل قطاع معرض للانحناء لازم فيه حد أدنى من الحديد. الهدف مش إن الحديد يشيل العزم، الهدف إن القطاع لما يتشرخ مايفشلش فجأة: الحديد يمسك الشروخ ويحول الفشل من هش لمطيل.",
   "svg": "minreinf",
   "tips": [
    "بلاطة السطح اللي بتتشرخ عند الأركان غالبًا ناقصة حديد تقوية في الاتجاه التاني، مش ناقصة سمك."
   ],
   "src": "ECP 203-2020 — متطلبات أقل نسبة تسليح للانحناء",
   "conf": "p"
  },
  {
   "id": "ecp-8",
   "code": "ecp",
   "ch": "conc",
   "t": "تصميم القص",
   "te": "Shear design",
   "en": "Shear resistance is the sum of the concrete contribution and the contribution of the stirrups, and a maximum shear stress limit applies even with heavy stirrups.",
   "ar": "مقاومة القص = مساهمة الخرسانة + مساهمة الكانة. الكانة بتشتغل لما يظهر شرخ مائل، عشان كده تباعدها بيقل في المناطق اللي فيها قص عالي. وفيه حد أقصى لإجهاد القص حتى لو حطيت كانات كتير، لأن الخرسانة نفسها ممكن تتطحن في شبكة الشروخ.",
   "svg": "shear",
   "tips": [
    "أشهر عيب تنفيذي: كانات قليلة أو مفتوحة في الكمرات القصيرة اللي شايلة حيطة. الكمرة بتفشل قص قبل ما تنحني."
   ],
   "src": "ECP 203-2020 — تصميم القص في الكمرات",
   "conf": "p"
  },
  {
   "id": "ecp-9",
   "code": "ecp",
   "ch": "conc",
   "t": "طول التثبيت والتراكب",
   "te": "Development and lap length",
   "en": "A bar needs a development length to transfer its force into the concrete, and splices must be staggered so that not all bars are spliced at the same section.",
   "ar": "الحديد مش بيوصل قوته للخرسانة غير بعد طول معين اسمه طول التثبيت، بيتوقف على fy وfcu وقطر السيخ والغطاء والتباعد. الوصلة (التراكب) بتاخد من 1 لـ 1.4 ضعف طول التثبيت حسب الظروف، والكود بيمنع إن كل الحديد يتوصل في نفس القطاع.",
   "svg": "lap",
   "tips": [
    "«وصلات كلها في نفس المكان» عادة سيئة جدًا في الأعمدة والكمرات. الموقع بيعملها عشان توفر حديد."
   ],
   "src": "ECP 203-2020 — التماسك والتثبيت والتراكب",
   "conf": "v"
  },
  {
   "id": "ecp-10",
   "code": "ecp",
   "ch": "conc",
   "t": "الزلازل في الكود المصري",
   "te": "Seismic provisions",
   "en": "Egypt has no separate seismic code: earthquake loads sit in ECP 201 (modelled on Eurocode 8), and the ductile detailing requirements sit in ECP 203.",
   "ar": "مصر مفيهاش كود زلازل منفصل. أحمال الزلازل موجودة في الكود 201 (الفصل التامن) ومبنية على يوروكود 8، لكن التفاصيل المطيلية — تقفيل الكانات بزاوية 135 درجة، تباعد أقل في مناطق المفاصل — موجودة في الكود 203.",
   "svg": "seismic",
   "tips": [
    "الكانة المفتوحة بزاوية 90 في الأعمدة بتفقد المطيلية المطلوبة. ده أرخص تصحيح وأكتر واحد بيتجاهل."
   ],
   "src": "ECP 201-2012 الفصل 8 + ECP 203-2020 تفاصيل الزلازل",
   "conf": "p"
  },
  {
   "id": "ecp-11",
   "code": "ecp",
   "ch": "conc",
   "t": "الاستلام والفحص",
   "te": "Inspection and testing",
   "en": "Concrete and steel are accepted on test results: cube crushing for concrete, tensile and bend tests for reinforcement, and a slump test for workability.",
   "ar": "القبول بيتم على نتائج الاختبار: تكسير مكعبات للخرسانة، وشد وانحناء لحديد التسليح، واختبار هبوط القمع (slump) لسهولة التشغيل. عدد المكعبات ومعدل أخذ العينات محدد في الكود والمواصفة، والشائع مجموعة مكعبات لكل يوم صب ولكل كمية خرسانة.",
   "svg": "qc",
   "tips": [
    "عينات الحديد بتتاخد من الإرسالية نفسها مش من مخزن المقاول. صور الإرسالية والعلامة على السيخ."
   ],
   "src": "ECP 203-2020 — باب الفحص والاختبار والاستلام",
   "conf": "p"
  },
  {
   "id": "ecp-12",
   "code": "ecp",
   "ch": "conc",
   "t": "العيوب الشائعة في الموقع",
   "te": "Common site defects",
   "en": "The most common defects are honeycombing, segregation, shrinkage cracks and corrosion of steel caused by insufficient cover.",
   "ar": "أشهر العيوب: التعشيش (فراغات بين الحديد والركام)، الانفصال الحبيبي، شروخ الانكماش، وصدأ الحديد بسبب غطاء قليل. السبب الأول في مصر مش التصميم — هو زيادة مياه الصب عشان سهولة الضخ، ودمك ناقص.",
   "svg": "defects",
   "tips": [
    "زيادة مياه الخلطة في الموقع بتقلل المقاومة بشكل ملموس. الكود بيمنع إضافة مياه بعد الخلط إلا بموافقة المصمم."
   ],
   "src": "ECP 203-2020 — شروط التنفيذ والمعالجة",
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
  }
 ],
 "compare": [
  {
   "topic": "الإصدار المعتمد",
   "ecp": "ECP 203-2020 (قرار 612/2020، النسخة الإنجليزية 2024). فيه إصدار سادس ECP 203-2025 نزل — تحقق.",
   "us": "ACI CODE-318-25 هو الحالي، و318-19 لسه مستخدم في مشاريع كتير.",
   "gulf": "SBC 304-18 مبني على ACI 318-14. كود دبي بياخد ACI 318-19 مباشرة.",
   "note": "الفارق بين الخليج وأمريكا يقرب من 5–7 سنين في القاعدة الأمريكية. ده مش عيب، لكنه بيفرق في بنود اتحدثت زي القص ومعامل المقاس."
  },
  {
   "topic": "مقاس العينة",
   "ecp": "مكعب 15 سم → مقاومة مميزة fcu.",
   "us": "أسطوانة 15×30 سم → مقاومة محددة f'c.",
   "gulf": "أسطوانة زي الأمريكي.",
   "note": "الأسطوانة أقل من المكعب بحوالي 20% تقريبًا. مقارنة fcu بـ f'c مباشرة غلط، لازم معامل تحويل."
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
  "defects": "<svg viewBox='0 0 320 200' role='img' aria-label='عيوب الخرسانة'><g fill='none' stroke='#251f21' stroke-width='1.6'><rect x='30' y='48' width='260' height='100'/></g><g fill='#eae9ea' stroke='#585254' stroke-width='1'><circle cx='80' cy='86' r='11'/><circle cx='104' cy='104' r='7'/><circle cx='96' cy='70' r='5'/></g><text x='92' y='136' font-family='system-ui' font-size='10' fill='#585254' text-anchor='middle'>honeycomb</text><g stroke='#d9601a' stroke-width='2' fill='none'><path d='M170 60l14 26-10 18 16 24'/></g><text x='196' y='140' font-family='system-ui' font-size='10' fill='#d9601a' text-anchor='middle'>crack</text><g fill='#0f5c4d'><circle cx='246' cy='80' r='6'/><circle cx='264' cy='80' r='6'/></g><text x='255' y='60' font-family='system-ui' font-size='10' fill='#0f5c4d' text-anchor='middle'>rebar</text></svg>"
 }
};
