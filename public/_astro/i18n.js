/* ==========================================================================
   AL-WILDAN ISLAMIC SCHOOL — Full-Page Multi-Language Engine (9 Languages)
   Supports: ID, EN, AR (RTL), ZH, KO, JA, RU, FR, ES
   Translates navbar, drawer, Hero + 5 slides, Quick Check, Experience (TIC,
   4 majors, Naik Tingkat, Cambridge, British Council, 8 Pilar), Commitment,
   Journey (films + Sehari), SPMB, FAQ headers/categories, Kaldik (12 months),
   Admissions, Career, Social, Footer, and WhatsApp bubble without 404s.
   ========================================================================== */
(function () {
  "use strict";

  var FLAGS = {
    id: { cls: "wflag-id", src: "/flags/id.svg", code: "ID", name: "Bahasa Indonesia", dir: "ltr" },
    en: { cls: "wflag-gb", src: "/flags/gb.svg", code: "EN", name: "English", dir: "ltr" },
    ar: { cls: "wflag-sa", src: "/flags/sa.svg", code: "AR", name: "العربية", dir: "rtl" },
    zh: { cls: "wflag-cn", src: "/flags/cn.svg", code: "ZH", name: "中文", dir: "ltr" },
    ko: { cls: "wflag-kr", src: "/flags/kr.svg", code: "KO", name: "한국어", dir: "ltr" },
    ja: { cls: "wflag-jp", src: "/flags/jp.svg", code: "JA", name: "日本語", dir: "ltr" },
    ru: { cls: "wflag-ru", src: "/flags/ru.svg", code: "RU", name: "Русский", dir: "ltr" },
    fr: { cls: "wflag-fr", src: "/flags/fr.svg", code: "FR", name: "Français", dir: "ltr" },
    es: { cls: "wflag-es", src: "/flags/es.svg", code: "ES", name: "Español", dir: "ltr" }
  };

  var LANGS = ["en", "ar", "zh", "ko", "ja", "ru", "fr", "es"];

  var DICT = {
    id: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Pendidikan Islam dengan Standar Lebih Tinggi",
      nav: { home: "Beranda", exp: "Pengalaman", commit: "Komitmen", journey: "Perjalanan", faq: "FAQ", kaldik: "Kalender", career: "Karier", register: "Daftar SPMB" },
      heroEyebrow: "Sekolah Islam Internasional Bermanhaj Salaf · Cambridge ID438",
      heroCopy: "Cerdaskan anak dengan Al-Qur'an, muliakan anak dengan ilmu. Menumbuhkan iman, menginspirasi pikiran, dan membentuk generasi masa depan di 28 kampus Fullday & Boarding.",
      heroCta: "Daftar SPMB 2027/2028",
      slides: [
        { title: "PG & TK AL-WILDAN", desc: "Fondasi iman, adab Islami, tahfizh bertahap, serta phonics & numerasi dalam kelas kecil penuh perhatian.", tag: "PG · TK A · TK B" },
        { title: "SD Fullday · Kurikulum TIC", desc: "Memadukan kurikulum nasional, internasional, dan pesantren dengan pembiasaan Al-Qur'an serta bahasa asing.", tag: "SD · Kelas 1–6" },
        { title: "SMP Fullday & Boarding", desc: "Pembinaan karakter, penguasaan hafalan Al-Qur'an, bahasa Arab & Inggris aktif, serta kesiapan akademik global.", tag: "SMP · Fullday & Boarding" },
        { title: "SMA · 5 Jurusan TIC", desc: "Jalur terarah Markaz Al-Qur'an, America–Europe, Middle East, Diknas International, dan International Programme.", tag: "SMA · 5 Jalur Masa Depan" },
        { title: "Cambridge ID438 & British Council", desc: "Terdaftar resmi di Cambridge University Press & Assessment dan bermitra dengan British Council Partner School.", tag: "Akreditasi Internasional" }
      ],
      qcGo: "Lihat biaya",
      sections: {
        ex: "Pendidikan yang <em>Luar</em> Biasa",
        cm: "Berakar pada <em>Iman</em>, dibangun untuk masa depan",
        jn: "Momen yang <em>Membentuk</em> Masa Depan",
        sj: "Jalan ananda, <em>selangkah demi selangkah.</em>",
        fq: "Pertanyaan yang <em>sering</em> diajukan orang tua",
        kd: "Satu tahun, <em>dua belas</em> babak.",
        ad: "Masa Depan Mereka <em>Dimulai di Sini.</em>",
        cr: "Mari mendidik generasi <em>Qur'ani</em> bersama kami",
        sc: "Keseharian AL-WILDAN, <em>langsung</em> di beranda Anda."
      },
      rich: {
        tic3: "Tiga kurikulum, <em>satu jalan terpadu</em>",
        ticPlan: "Pilih jalur <em>masa depan</em> ananda",
        cambridge: "Terdaftar di <em>Cambridge</em>, bermitra dengan British Council",
        pillars: "Lingkungan belajar yang <em>terarah dan menenangkan</em>"
      },
      faqPlaceholder: "Cari pertanyaan",
      kaldikToday: "Ke hari ini",
      sehariHint: "Gulir untuk menjalankan waktu ↓",
      langHead: "Pilih bahasa",
      waTitle: "Layanan Informasi & Pendaftaran"
    },
    en: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Islamic Education at a Higher Standard",
      nav: { home: "Home", exp: "Experience", commit: "Commitment", journey: "Journey", faq: "FAQ", kaldik: "Calendar", career: "Careers", register: "Apply Now" },
      heroEyebrow: "International Islamic School · Cambridge Assessment ID438",
      heroCopy: "Enlighten children with the Qur'an, elevate them with knowledge. Nurturing faith, inspiring minds, and shaping future generations across 28 Fullday & Boarding campuses.",
      heroCta: "Apply for 2027/2028",
      slides: [
        { title: "AL-WILDAN Preschool & Kindergarten", desc: "Foundations of faith, Islamic character, gradual Qur'an memorization, plus phonics & numeracy in caring small classes.", tag: "PG · KG A · KG B" },
        { title: "Fullday Primary · TIC Curriculum", desc: "Integrating national, international, and pesantren curricula with daily Qur'an habits and active foreign languages.", tag: "Primary · Grades 1–6" },
        { title: "Fullday & Boarding Junior High", desc: "Character mentoring, strong Qur'an memorization, active Arabic & English fluency, and global academic readiness.", tag: "Junior High · Fullday & Boarding" },
        { title: "Senior High · 5 TIC Pathways", desc: "Dedicated tracks: Markaz Al-Qur'an, America–Europe, Middle East, National International, and International Programme.", tag: "Senior High · 5 Future Tracks" },
        { title: "Cambridge ID438 & British Council", desc: "Officially registered with Cambridge University Press & Assessment and partnered with British Council Partner School.", tag: "International Accreditation" }
      ],
      qcGo: "Check fees",
      sections: {
        ex: "<em>Extraordinary</em> Education",
        cm: "Rooted in <em>Faith</em>, built for the future",
        jn: "Moments that <em>Shape</em> the Future",
        sj: "Your child's path, <em>step by step.</em>",
        fq: "Questions parents <em>frequently</em> ask",
        kd: "One year, <em>twelve</em> chapters.",
        ad: "Their Future <em>Starts Here.</em>",
        cr: "Let's raise a <em>Qur'anic</em> generation together",
        sc: "Daily life at AL-WILDAN, <em>live</em> in your feed."
      },
      rich: {
        tic3: "Three curricula, <em>one unified path</em>",
        ticPlan: "Choose your child's <em>future</em> track",
        cambridge: "Registered with <em>Cambridge</em>, partnered with British Council",
        pillars: "A learning environment that is <em>focused and serene</em>"
      },
      faqPlaceholder: "Search questions",
      kaldikToday: "Jump to today",
      sehariHint: "Scroll to move through the day ↓",
      langHead: "Choose language",
      waTitle: "Information & Admissions"
    },
    ar: {
      title: "مدرسة الولدان الإسلامية الدولية — تعليم إسلامي بمعايير أعلى",
      nav: { home: "الرئيسية", exp: "التجربة", commit: "التزامنا", journey: "الرحلة", faq: "الأسئلة", kaldik: "التقويم", career: "الوظائف", register: "سجّل الآن" },
      heroEyebrow: "مدرسة إسلامية دولية على منهج السلف · كامبريدج ID438",
      heroCopy: "نورّوا الأبناء بالقرآن وارتقوا بهم بالعلم. نغرس الإيمان ونلهم العقول ونبني جيل المستقبل عبر 28 فرعاً بنظام الدوام الكامل والداخلي.",
      heroCta: "التسجيل للعام 2027/2028",
      slides: [
        { title: "الروضة والتمهيدي · الولدان", desc: "تأسيس الإيمان والآداب الإسلامية وحفظ القرآن المتدرج مع الصوتيات والحساب في فصول صغيرة.", tag: "الروضة · التمهيدي" },
        { title: "الابتدائية · منهج TIC", desc: "دمج المنهج الوطني والدولي والمعهدي مع تعويد القرآن واللغتين العربية والإنجليزية.", tag: "الابتدائية · الصفوف 1–6" },
        { title: "المتوسطة · نهاري وداخلي", desc: "بناء الشخصية وإتقان حفظ القرآن والتحدث بالعربية والإنجليزية والاستعداد الأكاديمي العالمي.", tag: "المتوسطة · نهاري وداخلي" },
        { title: "الثانوية · 5 مسارات TIC", desc: "مسارات متخصصة: مركز القرآن، أمريكا وأوروبا، الشرق الأوسط، الوطني الدولي، والبرنامج الدولي.", tag: "الثانوية · 5 مسارات مستقبلية" },
        { title: "كامبريدج ID438 والمجلس البريطاني", desc: "مسجلة رسمياً في جامعة كامبريدج وشريك معتمد لمدارس المجلس الثقافي البريطاني.", tag: "اعتماد دولي" }
      ],
      qcGo: "عرض الرسوم",
      sections: {
        ex: "تعليم <em>استثنائي</em> ومتميز",
        cm: "راسخ على <em>الإيمان</em>، ومبنيّ للمستقبل",
        jn: "لحظات <em>تصنع</em> المستقبل",
        sj: "مسار ابنكم، <em>خطوة بخطوة.</em>",
        fq: "الأسئلة <em>الأكثر</em> شيوعاً لدى أولياء الأمور",
        kd: "عام واحد، <em>اثنا عشر</em> فصلاً.",
        ad: "مستقبلهم <em>يبدأ من هنا.</em>",
        cr: "لنربّي معاً جيلاً <em>قرآنياً</em> واعداً",
        sc: "يوميات الولدان، <em>مباشرة</em> على صفحتكم."
      },
      rich: {
        tic3: "ثلاثة مناهج، <em>مسار واحد متكامل</em>",
        ticPlan: "اختر مسار <em>مستقبل</em> ابنكم",
        cambridge: "مسجلة في <em>كامبريدج</em>، بشراكة المجلس البريطاني",
        pillars: "بيئة تعليمية <em>هادفة ومطمئنة</em>"
      },
      faqPlaceholder: "ابحث في الأسئلة",
      kaldikToday: "إلى اليوم",
      sehariHint: "مرّر لاستعراض اليوم ↓",
      langHead: "اختر اللغة",
      waTitle: "خدمة المعلومات والتسجيل"
    },
    zh: {
      title: "AL-WILDAN 国际伊斯兰学校 — 更高标准的伊斯兰教育",
      nav: { home: "首页", exp: "校园体验", commit: "核心承诺", journey: "成长旅程", faq: "常见问题", kaldik: "校历", career: "招聘", register: "立即报名" },
      heroEyebrow: "国际伊斯兰学校 · 剑桥国际认证 ID438",
      heroCopy: "以经典启迪智慧，以学识成就品格。在28个全日制与寄宿制校区中，培育信仰、激发思维，塑造面向未来的新一代。",
      heroCta: "2027/2028 招生报名",
      slides: [
        { title: "AL-WILDAN 幼儿园", desc: "小班化细心培育信仰基础、礼仪品格、循序诵读以及自然拼读与数理启蒙。", tag: "托班 · 幼儿园" },
        { title: "全日制小学 · TIC 课程", desc: "融合国家、国际与传统课程，养成每日诵读与双语交流习惯。", tag: "小学 · 1–6年级" },
        { title: "全日制与寄宿初中", desc: "品格培养、经典背诵、阿拉伯语与英语流利表达以及国际学术衔接。", tag: "初中 · 全日制与寄宿" },
        { title: "高中 · 5大 TIC 升学方向", desc: "涵盖经典中心、欧美方向、中东方向、国家国际班及国际课程方向。", tag: "高中 · 5条未来通道" },
        { title: "剑桥 ID438 与英国文化教育协会", desc: "剑桥大学考评部官方注册学校，英国文化教育协会合作学校。", tag: "国际认证" }
      ],
      qcGo: "查看学费",
      sections: {
        ex: "<em>卓越</em>的教育体验",
        cm: "扎根<em>信仰</em>，面向未来",
        jn: "<em>塑造</em>未来的每一刻",
        sj: "孩子的成长之路，<em>步步清晰。</em>",
        fq: "家长<em>最常</em>咨询的问题",
        kd: "一学年，<em>十二</em>个篇章。",
        ad: "孩子的未来，<em>从这里启航。</em>",
        cr: "与我们共同培育<em>卓越</em>新一代",
        sc: "AL-WILDAN 校园日常，<em>实时</em>呈现。"
      },
      rich: {
        tic3: "三大课程体系，<em>融汇一体</em>",
        ticPlan: "为孩子选择<em>未来</em>方向",
        cambridge: "<em>剑桥</em>官方注册，英国文化教育协会合作",
        pillars: "<em>专注而宁静</em>的学习环境"
      },
      faqPlaceholder: "搜索问题",
      kaldikToday: "跳转到今天",
      sehariHint: "向下滚动查看一天安排 ↓",
      langHead: "选择语言",
      waTitle: "招生与信息咨询"
    },
    ko: {
      title: "AL-WILDAN 국제 이슬람 학교 — 더 높은 기준의 교육",
      nav: { home: "홈", exp: "교육 경험", commit: "핵심 가치", journey: "여정", faq: "FAQ", kaldik: "학사일정", career: "채용", register: "입학 신청" },
      heroEyebrow: "국제 이슬람 학교 · 케임브리지 인증 ID438",
      heroCopy: "신앙으로 마음을 밝히고 지식으로 미래를 키웁니다. 28개 풀데이 및 기숙 캠퍼스에서 신앙과 학문, 인성을 함께 길러냅니다.",
      heroCta: "2027/2028 입학 신청",
      slides: [
        { title: "AL-WILDAN 유치부", desc: "소규모 맞춤 학급에서 신앙의 기초, 예절, 단계별 암송과 파닉스·수리 기초를 다집니다.", tag: "유아부 · 유치원" },
        { title: "초등부 · TIC 커리큘럼", desc: "국가·국제·전통 교육과정을 통합하여 매일의 암송과 외국어 역량을 키웁니다.", tag: "초등 · 1–6학년" },
        { title: "중등부 · 풀데이 & 기숙", desc: "인성 지도, 탄탄한 암송, 아랍어·영어 회화 및 글로벌 학업 역량을 준비합니다.", tag: "중등 · 풀데이 & 기숙" },
        { title: "고등부 · 5개 TIC 전공 트랙", desc: "꾸란 센터, 미주·유럽, 중동, 인도네시아 명문대, 국제 프로그램 트랙을 운영합니다.", tag: "고등 · 5개 진로 트랙" },
        { title: "케임브리지 ID438 & 영국문화원", desc: "케임브리지 대학 평가원 공식 등록 학교이자 영국문화원 파트너 스쿨입니다.", tag: "국제 인증" }
      ],
      qcGo: "학비 확인",
      sections: {
        ex: "<em>탁월한</em> 교육 경험",
        cm: "<em>신앙</em>에 뿌리를 두고 미래를 세우다",
        jn: "미래를 <em>만드는</em> 순간들",
        sj: "아이의 성장 여정, <em>한 걸음씩.</em>",
        fq: "학부모님이 <em>자주</em> 묻는 질문",
        kd: "한 학년, <em>열두</em> 개의 이야기.",
        ad: "아이의 미래가 <em>여기서 시작됩니다.</em>",
        cr: "함께 <em>차세대</em> 인재를 키워요",
        sc: "AL-WILDAN의 일상, <em>실시간</em>으로 만나보세요."
      },
      rich: {
        tic3: "세 가지 교육과정, <em>하나의 통합 여정</em>",
        ticPlan: "아이의 <em>미래</em> 트랙을 선택하세요",
        cambridge: "<em>케임브리지</em> 공식 등록 · 영국문화원 파트너",
        pillars: "<em>체계적이고 평온한</em> 학습 환경"
      },
      faqPlaceholder: "질문 검색",
      kaldikToday: "오늘로 이동",
      sehariHint: "스크롤하여 하루 일과 보기 ↓",
      langHead: "언어 선택",
      waTitle: "입학 안내 및 상담"
    },
    ja: {
      title: "AL-WILDAN インターナショナル・イスラーム学校 — より高い基準の教育",
      nav: { home: "ホーム", exp: "教育体験", commit: "理念", journey: "歩み", faq: "FAQ", kaldik: "年間予定", career: "採用", register: "出願する" },
      heroEyebrow: "国際イスラーム学校 · ケンブリッジ認定 ID438",
      heroCopy: "信仰と知識で未来を切り拓く。28のフルデイ・寄宿キャンパスで、心・知性・品格をバランスよく育みます。",
      heroCta: "2027/2028年度 出願案内",
      slides: [
        { title: "AL-WILDAN 幼稚部", desc: "少人数クラスで信仰の土台、礼儀作法、段階的な暗唱、フォニックスと算数の基礎を育みます。", tag: "プレ · 幼稚園" },
        { title: "小学部 · TIC カリキュラム", desc: "国内・国際・伝統の3課程を統合し、日々の習慣と英語・アラビア語力を養います。", tag: "小学 · 1–6年生" },
        { title: "中学部 · フルデイ＆寄宿", desc: "人格形成、暗唱力の深化、英語・アラビア語での発信力、国際的な学力を培います。", tag: "中学 · 通学＆寄宿" },
        { title: "高等部 · 5つの TIC 専攻", desc: "クルアーン専攻、欧米進学、中東進学、国内難関大、国際プログラムの5進路を用意。", tag: "高等部 · 5進路" },
        { title: "ケンブリッジ ID438 ＆ ブリティッシュ・カウンシル", desc: "ケンブリッジ大学評価機構公式登録校・ブリティッシュ・カウンシル認定パートナー校。", tag: "国際認定" }
      ],
      qcGo: "学費を見る",
      sections: {
        ex: "<em>卓越した</em>教育体験",
        cm: "<em>信仰</em>に根ざし、未来へ築く",
        jn: "未来を<em>かたちづくる</em>瞬間",
        sj: "お子さまの歩みを、<em>一歩ずつ。</em>",
        fq: "保護者から<em>よくいただく</em>ご質問",
        kd: "一年、<em>十二</em>の章。",
        ad: "お子さまの未来は、<em>ここから始まる。</em>",
        cr: "次世代を<em>ともに</em>育てませんか",
        sc: "AL-WILDANの日常を、<em>そのまま</em>お届け。"
      },
      rich: {
        tic3: "3つの課程、<em>ひとつの統合された道</em>",
        ticPlan: "お子さまの<em>未来</em>の進路を選ぶ",
        cambridge: "<em>ケンブリッジ</em>公式登録・ブリティッシュ・カウンシル連携",
        pillars: "<em>整えられた穏やかな</em>学びの環境"
      },
      faqPlaceholder: "質問を検索",
      kaldikToday: "今日へ移動",
      sehariHint: "スクロールして1日を見る ↓",
      langHead: "言語を選択",
      waTitle: "入学案内・お問い合わせ"
    },
    ru: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Исламское образование высшего стандарта",
      nav: { home: "Главная", exp: "Опыт", commit: "Ценности", journey: "Путь", faq: "FAQ", kaldik: "Календарь", career: "Карьера", register: "Поступить" },
      heroEyebrow: "Международная исламская школа · Cambridge ID438",
      heroCopy: "Воспитываем веру, развиваем интеллект и формируем поколение будущего в 28 кампусах дневного и пансионного обучения.",
      heroCta: "Поступление 2027/2028",
      slides: [
        { title: "Детский сад AL-WILDAN", desc: "Основы веры, исламский этикет, поэтапное заучивание Корана, а также чтение и счёт в небольших классах.", tag: "Ясли · Детский сад" },
        { title: "Начальная школа · Программа TIC", desc: "Сочетание национальной, международной и исламской программ с изучением иностранных языков.", tag: "Начальная · 1–6 классы" },
        { title: "Средняя школа · Дневная и Пансион", desc: "Воспитание характера, глубокое знание Корана, свободный арабский и английский языки.", tag: "Средняя · Дневная и Пансион" },
        { title: "Старшая школа · 5 направлений TIC", desc: "Профили: Марказ Аль-Коран, Америка–Европа, Ближний Восток, Национальный международный и International.", tag: "Старшая · 5 профилей" },
        { title: "Cambridge ID438 и British Council", desc: "Официально зарегистрированная школа Cambridge Assessment и партнёр British Council Partner School.", tag: "Международная аккредитация" }
      ],
      qcGo: "Узнать стоимость",
      sections: {
        ex: "<em>Выдающееся</em> образование",
        cm: "Укоренённые в <em>Вере</em>, созданные для будущего",
        jn: "Моменты, <em>формирующие</em> будущее",
        sj: "Путь вашего ребёнка, <em>шаг за шагом.</em>",
        fq: "Вопросы, которые родители задают <em>чаще всего</em>",
        kd: "Один год, <em>двенадцать</em> глав.",
        ad: "Их будущее <em>начинается здесь.</em>",
        cr: "Воспитаем поколение <em>Корана</em> вместе",
        sc: "Будни AL-WILDAN — <em>прямо</em> в вашей ленте."
      },
      rich: {
        tic3: "Три программы, <em>единый путь</em>",
        ticPlan: "Выберите путь <em>будущего</em> для ребёнка",
        cambridge: "Зарегистрирована в <em>Cambridge</em>, партнёр British Council",
        pillars: "Учебная среда — <em>спокойная и целенаправленная</em>"
      },
      faqPlaceholder: "Поиск вопросов",
      kaldikToday: "К сегодняшнему дню",
      sehariHint: "Прокрутите, чтобы увидеть день ↓",
      langHead: "Выберите язык",
      waTitle: "Приёмная комиссия и справки"
    },
    fr: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Une éducation islamique d'excellence",
      nav: { home: "Accueil", exp: "Expérience", commit: "Engagement", journey: "Parcours", faq: "FAQ", kaldik: "Calendrier", career: "Carrières", register: "S'inscrire" },
      heroEyebrow: "École Islamique Internationale · Cambridge ID438",
      heroCopy: "Éclairer les enfants par le Coran, les élever par le savoir. Cultiver la foi, inspirer les esprits et former la génération future dans 28 campus.",
      heroCta: "Inscriptions 2027/2028",
      slides: [
        { title: "Maternelle AL-WILDAN", desc: "Fondations de foi, éthique islamique, mémorisation progressive du Coran, lecture et calcul en petits groupes.", tag: "Crèche · Maternelle" },
        { title: "Primaire · Programme TIC", desc: "Alliance des programmes national, international et islamique avec pratique quotidienne des langues.", tag: "Primaire · Classes 1–6" },
        { title: "Collège · Externat & Internat", desc: "Formation du caractère, maîtrise du Coran, arabe et anglais actifs, préparation académique internationale.", tag: "Collège · Externat & Internat" },
        { title: "Lycée · 5 Filières TIC", desc: "Parcours spécialisés : Markaz Al-Qur'an, Amérique–Europe, Moyen-Orient, National International et International.", tag: "Lycée · 5 Filières" },
        { title: "Cambridge ID438 & British Council", desc: "École officiellement enregistrée auprès de Cambridge Assessment et partenaire British Council.", tag: "Accréditation Internationale" }
      ],
      qcGo: "Voir les frais",
      sections: {
        ex: "Une éducation <em>extraordinaire</em>",
        cm: "Ancrés dans la <em>Foi</em>, bâtis pour l'avenir",
        jn: "Des moments qui <em>façonnent</em> l'avenir",
        sj: "Le parcours de votre enfant, <em>étape par étape.</em>",
        fq: "Questions <em>fréquentes</em> des parents",
        kd: "Une année, <em>douze</em> chapitres.",
        ad: "Leur avenir <em>commence ici.</em>",
        cr: "Éduquons ensemble une génération <em>coranique</em>",
        sc: "Le quotidien d'AL-WILDAN, <em>en direct</em> chez vous."
      },
      rich: {
        tic3: "Trois programmes, <em>un parcours unifié</em>",
        ticPlan: "Choisissez la voie <em>d'avenir</em> de votre enfant",
        cambridge: "Enregistrée à <em>Cambridge</em>, partenaire British Council",
        pillars: "Un cadre d'apprentissage <em>structuré et apaisant</em>"
      },
      faqPlaceholder: "Rechercher une question",
      kaldikToday: "Aller à aujourd'hui",
      sehariHint: "Faites défiler pour suivre la journée ↓",
      langHead: "Choisir la langue",
      waTitle: "Informations & Admissions"
    },
    es: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Educación Islámica con Estándar Superior",
      nav: { home: "Inicio", exp: "Experiencia", commit: "Compromiso", journey: "Recorrido", faq: "FAQ", kaldik: "Calendario", career: "Carreras", register: "Inscribirse" },
      heroEyebrow: "Escuela Islámica Internacional · Cambridge ID438",
      heroCopy: "Iluminamos con el Corán y elevamos con el conocimiento. Cultivando la fe, inspirando mentes y formando generaciones futuras en 28 campus.",
      heroCta: "Admisiones 2027/2028",
      slides: [
        { title: "Preescolar y Jardín AL-WILDAN", desc: "Bases de fe, modales islámicos, memorización gradual del Corán, lectura y cálculo en grupos pequeños.", tag: "Preescolar · Jardín" },
        { title: "Primaria · Currículo TIC", desc: "Integra currículo nacional, internacional e islámico con práctica diaria de idiomas extranjeros.", tag: "Primaria · Grados 1–6" },
        { title: "Secundaria · Diurno e Internado", desc: "Formación de carácter, dominio del Corán, árabe e inglés activos y preparación académica global.", tag: "Secundaria · Diurno e Internado" },
        { title: "Bachillerato · 5 Rutas TIC", desc: "Especialidades: Markaz Al-Qur'an, América–Europa, Medio Oriente, Nacional Internacional e Internacional.", tag: "Bachillerato · 5 Rutas" },
        { title: "Cambridge ID438 y British Council", desc: "Registrada oficialmente en Cambridge Assessment y asociada con British Council Partner School.", tag: "Acreditación Internacional" }
      ],
      qcGo: "Ver costos",
      sections: {
        ex: "Educación <em>Extraordinaria</em>",
        cm: "Arraigados en la <em>Fe</em>, construidos para el futuro",
        jn: "Momentos que <em>Forman</em> el Futuro",
        sj: "El camino de su hijo, <em>paso a paso.</em>",
        fq: "Preguntas <em>frecuentes</em> de los padres",
        kd: "Un año, <em>doce</em> capítulos.",
        ad: "Su Futuro <em>Comienza Aquí.</em>",
        cr: "Formemos juntos una generación <em>coránica</em>",
        sc: "El día a día de AL-WILDAN, <em>en vivo</em> en tu inicio."
      },
      rich: {
        tic3: "Tres currículos, <em>un camino integrado</em>",
        ticPlan: "Elige el camino del <em>futuro</em> de tu hijo",
        cambridge: "Registrada en <em>Cambridge</em>, aliada de British Council",
        pillars: "Un entorno de aprendizaje <em>guiado y sereno</em>"
      },
      faqPlaceholder: "Buscar preguntas",
      kaldikToday: "Ir a hoy",
      sehariHint: "Desplaza para recorrer el día ↓",
      langHead: "Elegir idioma",
      waTitle: "Información y Admisiones"
    }
  };

  /* Comprehensive UI phrase dictionary: Indonesian key -> [en, ar, zh, ko, ja, ru, fr, es] */
  var PHRASES = {
    "Lewati ke konten": ["Skip to content", "انتقل إلى المحتوى", "跳至正文", "본문으로 건너뛰기", "本文へスキップ", "Перейти к содержанию", "Aller au contenu", "Saltar al contenido"],
    "Layanan Informasi & Pendaftaran": ["Information & Admissions", "خدمة المعلومات والتسجيل", "招生与信息咨询", "입학 안내 및 상담", "入学案内・お問い合わせ", "Приёмная комиссия и справки", "Informations & Admissions", "Información y Admisiones"],
    "Kami siap membantu": ["We're here to help", "نحن مستعدون لمساعدتكم", "我们随时为您服务", "언제든 도와드리겠습니다", "お気軽にお問い合わせください", "Мы готовы помочь", "Nous sommes là pour vous aider", "Estamos listos para ayudar"],
    "Kami siap membantu · 0821 1010 6400": ["We're here to help · 0821 1010 6400", "نحن مستعدون لمساعدتكم · 0821 1010 6400", "随时为您解答 · 0821 1010 6400", "언제든 문의하세요 · 0821 1010 6400", "お気軽にご相談ください · 0821 1010 6400", "Мы готовы помочь · 0821 1010 6400", "Nous sommes à votre écoute · 0821 1010 6400", "Estamos para ayudarte · 0821 1010 6400"],
    "Chat sekarang": ["Chat now", "تواصل الآن", "立即咨询", "지금 문의", "今すぐ相談", "Написать сейчас", "Discuter", "Chatear ahora"],
    "Komitmen": ["Commitment", "التزامنا", "核心承诺", "핵심 가치", "理念", "Ценности", "Engagement", "Compromiso"],
    "Kurikulum": ["Curriculum", "المنهج", "课程体系", "커리큘럼", "カリキュラム", "Программа", "Programme", "Currículo"],
    "Kehidupan": ["Campus Life", "الحياة المدرسية", "校园生活", "학교 생활", "学校生活", "Жизнь школы", "Vie scolaire", "Vida escolar"],
    "Kaldik": ["Calendar", "التقويم", "校历", "학사일정", "年間予定", "Календарь", "Calendrier", "Calendario"],
    "Beranda": ["Home", "الرئيسية", "首页", "홈", "ホーム", "Главная", "Accueil", "Inicio"],
    "Komitmen & Nilai": ["Commitment & Values", "الالتزام والقيم", "承诺与价值观", "핵심 가치", "理念と価値観", "Ценности и принципы", "Engagement & Valeurs", "Compromiso y Valores"],
    "Kurikulum TIC & Cambridge": ["TIC Curriculum & Cambridge", "منهج TIC وكامبريدج", "TIC课程与剑桥认证", "TIC 커리큘럼 및 케임브리지", "TIC課程・ケンブリッジ", "Программа TIC и Cambridge", "Programme TIC & Cambridge", "Currículo TIC y Cambridge"],
    "Kehidupan Siswa": ["Student Life", "حياة الطلاب", "学生生活", "학생 생활", "生徒の生活", "Жизнь учеников", "Vie étudiante", "Vida estudiantil"],
    "SPMB & Simulasi Biaya": ["Admissions & Fee Simulator", "التسجيل ومحاكاة الرسوم", "招生与学费模拟", "입학 및 학비 시뮬레이션", "出願と学費シミュレーション", "Поступление и расчёт стоимости", "Admissions & Simulateur de frais", "Admisiones y Simulador de costos"],
    "Kalender Akademik": ["Academic Calendar", "التقويم الأكاديمي", "学年校历", "학사 일정", "年間学事暦", "Учебный календарь", "Calendrier académique", "Calendario académico"],
    "FAQ (105 Pertanyaan)": ["FAQ (105 Questions)", "الأسئلة الشائعة (105 سؤالاً)", "常见问题（105问）", "자주 묻는 질문 (105개)", "よくある質問（105件）", "Вопросы и ответы (105)", "FAQ (105 questions)", "FAQ (105 preguntas)"],
    "Acara": ["Events", "الفعاليات", "校园活动", "행사", "イベント", "События", "Événements", "Eventos"],
    "Ujian Cambridge": ["Cambridge Exams", "امتحانات كامبريدج", "剑桥考试", "케임브리지 시험", "ケンブリッジ試験", "Экзамены Cambridge", "Examens Cambridge", "Exámenes Cambridge"],
    "Karier": ["Careers", "الوظائف", "诚聘英才", "채용", "採用情報", "Карьера", "Carrières", "Carreras"],
    "Daftar SPMB": ["Apply Now", "سجّل الآن", "立即报名", "입학 신청", "出願する", "Поступить", "S'inscrire", "Inscribirse"],
    "Daftar SPMB 2027/2028": ["Apply for 2027/2028", "التسجيل للعام 2027/2028", "2027/2028 招生报名", "2027/2028 입학 신청", "2027/2028年度 出願案内", "Поступление 2027/2028", "Inscriptions 2027/2028", "Admisiones 2027/2028"],
    "Akreditasi": ["Accreditation", "الاعتماد", "国际认证", "국제 인증", "国際認定", "Аккредитация", "Accréditation", "Acreditación"],
    "Cek cepat": ["Quick Check", "فحص سريع", "快速查询", "빠른 조회", "クイック確認", "Быстрый расчёт", "Vérification rapide", "Consulta rápida"],
    "SPMB 2027/2028": ["Admissions 2027/2028", "التسجيل 2027/2028", "2027/2028 招生", "2027/2028 입학", "2027/2028 出願", "Приём 2027/2028", "Admissions 2027/2028", "Admisiones 2027/2028"],
    "Pilih Kampus": ["Select Campus", "اختر الفرع", "选择校区", "캠퍼스 선택", "キャンパスを選択", "Выберите кампус", "Choisir un campus", "Elegir campus"],
    "Pilih kampus": ["Select campus", "اختر الفرع", "选择校区", "캠퍼스 선택", "キャンパスを選択", "Выберите кампус", "Choisir un campus", "Elegir campus"],
    "Jenjang": ["Level", "المرحلة", "学段", "학급", "学年", "Ступень", "Niveau", "Nivel"],
    "Cari kampus terdekat": ["Find nearest campus", "ابحث عن أقرب فرع", "查找最近校区", "가까운 캠퍼스 찾기", "最寄りのキャンパスを探す", "Найти ближайший кампус", "Trouver le campus le plus proche", "Buscar campus más cercano"],
    "Pengalaman Al-Wildan": ["AL-WILDAN Experience", "تجربة الولدان", "AL-WILDAN 校园体验", "AL-WILDAN 교육 경험", "AL-WILDANの教育体験", "Опыт AL-WILDAN", "Expérience AL-WILDAN", "Experiencia AL-WILDAN"],
    "Momen nyata di kampus": ["Real campus moments", "لحظات حقيقية في الفروع", "真实校园瞬间", "캠퍼스의 생생한 순간", "キャンパスのリアルな日常", "Живые моменты кампуса", "Moments réels sur le campus", "Momentos reales en el campus"],
    "Keunggulan sejati melampaui prestasi akademik. Kami menumbuhkan iman, membina karakter, dan menginspirasi semangat belajar sepanjang hayat.": [
      "True excellence goes beyond academic achievement. We nurture faith, build character, and inspire a lifelong love of learning.",
      "التميز الحقيقي يتجاوز التفوق الأكاديمي؛ فنحن نغرس الإيمان ونبني الشخصية ونلهم شغف التعلم مدى الحياة.",
      "真正的卓越超越学业成绩。我们培育信仰、塑造品格，并激发终身学习的热情。",
      "진정한 탁월함은 학업 성취를 넘어섭니다. 우리는 신앙을 기르고 인성을 세우며 평생 학습의 열정을 키웁니다.",
      "真の卓越性は学業成績を超えます。私たちは信仰を育み、人格を磨き、生涯学び続ける意欲を引き出します。",
      "Истинное превосходство выходит за рамки оценок. Мы укрепляем веру, формируем характер и вдохновляем учиться всю жизнь.",
      "La véritable excellence dépasse les résultats scolaires. Nous cultivons la foi, forgeons le caractère et inspirons l'amour d'apprendre.",
      "La verdadera excelencia va más allá de lo académico. Cultivamos la fe, formamos el carácter e inspiramos el aprendizaje de por vida."
    ],
    "Kurikulum TIC": ["TIC Curriculum", "منهج TIC", "TIC 课程体系", "TIC 커리큘럼", "TIC カリキュラム", "Программа TIC", "Programme TIC", "Currículo TIC"],
    "TIC memadukan kurikulum nasional, internasional, dan pesantren — lalu mengarahkan setiap siswa ke jurusan yang sesuai cita-citanya.": [
      "TIC integrates national, international, and pesantren curricula — guiding each student toward the pathway that fits their goals.",
      "يدمج منهج TIC بين المنهج الوطني والدولي والمعهدي، ويوجه كل طالب نحو المسار المناسب لطموحاته.",
      "TIC 融合国家、国际与传统课程，引导每位学生走向契合志向的专业方向。",
      "TIC는 국가·국제·전통 교육과정을 결합해 학생마다 꿈에 맞는 전공 트랙으로 안내합니다.",
      "TICは国内・国際・伝統の3課程を統合し、一人ひとりの夢に合った進路へ導きます。",
      "TIC объединяет национальную, международную и исламскую программы, направляя ученика к выбранному профилю.",
      "TIC unit les programmes national, international et islamique pour orienter chaque élève vers sa vocation.",
      "TIC integra el currículo nacional, internacional e islámico, guiando a cada estudiante hacia su meta."
    ],
    "Kurikulum Nasional": ["National Curriculum", "المنهج الوطني", "国家课程", "국가 교육과정", "国内カリキュラム", "Национальная программа", "Programme national", "Currículo Nacional"],
    "Standar kompetensi tinggi pada mata pelajaran ANBK, berfokus pada mata pelajaran yang diujikan dalam ANBK.": [
      "High competency standards across national assessment subjects (ANBK).",
      "معايير كفاءة عالية في المواد الوطنية الأساسية وتقييماتها.",
      "高标准国家核心课程，聚焦国家级学业评估重点科目。",
      "국가 학업 성취도 평가(ANBK) 핵심 교과에 맞춘 높은 역량 기준.",
      "国の学力評価（ANBK）対象科目における高い到達基準。",
      "Высокие стандарты подготовки по основным предметам национальной аттестации ANBK.",
      "Standards élevés dans les matières fondamentales de l'évaluation nationale (ANBK).",
      "Altos estándares de competencia en las materias clave de evaluación nacional (ANBK)."
    ],
    "Kurikulum Internasional": ["International Curriculum", "المنهج الدولي", "国际课程", "국제 교육과정", "国際カリキュラム", "Международная программа", "Programme international", "Currículo Internacional"],
    "Standar kompetensi tinggi dengan pengantar bahasa Inggris — berfokus pada Bahasa Inggris, Matematika, dan Sains.": [
      "High competency standards taught in English — focusing on English, Mathematics, and Science.",
      "معايير دولية عالية باللغة الإنجليزية مع التركيز على الإنجليزية والرياضيات والعلوم.",
      "全英文授课高标准课程，聚焦英语、数学与科学。",
      "영어 몰입 수업으로 영어·수학·과학의 국제 수준 역량을 기릅니다.",
      "英語で行われる高水準の授業。英語・数学・理科に注力します。",
      "Высокие международные стандарты на английском языке: английский, математика и естественные науки.",
      "Enseignement de haut niveau en anglais : anglais, mathématiques et sciences.",
      "Altos estándares en inglés enfocados en Inglés, Matemáticas y Ciencias."
    ],
    "Kurikulum Pesantren": ["Pesantren Curriculum", "منهج المعهد الإسلامي", "传统伊斯兰课程", "전통 이슬람 과정", "イスラーム伝統課程", "Исламская программа", "Programme islamique", "Currículo Islámico"],
    "Kajian Al-Qur'an bersanad, Bahasa Arab, dan Studi Islam, mengikuti manhaj Salaf / Ahlus Sunnah.": [
      "Certified Qur'an studies (sanad), Arabic language, and Islamic Studies following Ahlus Sunnah.",
      "دراسة القرآن الكريم بالسند واللغة العربية والعلوم الشرعية على منهج أهل السنة.",
      "正统师承古兰经诵读、阿拉伯语与伊斯兰研究课程。",
      "전통 사나드 꾸란 학습, 아랍어 및 정통 이슬람학 교육.",
      "正統な伝承（サナド）に基づくクルアーン学、アラビア語、イスラーム学。",
      "Изучение Корана с санадом, арабский язык и исламские науки.",
      "Études coraniques certifiées (sanad), langue arabe et sciences islamiques.",
      "Estudios coránicos con sanad, idioma árabe y estudios islámicos."
    ],
    "Jurusan TIC": ["TIC Pathways", "مسارات TIC", "TIC 专业方向", "TIC 전공 트랙", "TIC 専攻コース", "Направления TIC", "Filières TIC", "Especialidades TIC"],
    "Setiap jurusan menjadikan Al-Qur'an sebagai inti — lalu membuka pintu yang berbeda: dunia Islam, Barat, Timur Tengah, atau PTN terbaik Indonesia.": [
      "Every pathway keeps the Qur'an at its core — opening distinct doors to the Islamic world, Western universities, the Middle East, or Indonesia's top public universities.",
      "كل مسار يجعل القرآن محوره، ثم يفتح آفاقاً متنوعة نحو الجامعات الإسلامية أو الغربية أو الشرق الأوسط أو أفضل الجامعات الإندونيسية.",
      "每个方向均以经典为核心，通往伊斯兰学府、欧美名校、中东高校或印尼顶尖公立大学。",
      "모든 전공은 꾸란을 중심으로 이슬람권, 서구권, 중동 또는 인도네시아 명문대로 가는 길을 엽니다.",
      "すべての専攻でクルアーンを核とし、欧米・中東・インドネシア難関大学への道を開きます。",
      "Каждое направление ставит Коран в центр и открывает двери в вузы Запада, Ближнего Востока и лучшие университеты Индонезии.",
      "Chaque filière place le Coran au cœur et ouvre des portes vers l'Occident, le Moyen-Orient ou les meilleures universités d'Indonésie.",
      "Cada ruta mantiene el Corán en el centro y abre puertas a universidades de Occidente, Medio Oriente o las mejores de Indonesia."
    ],
    "Jenjang ananda": ["Student level", "مرحلة الابن", "选择学段", "학년 선택", "学年で絞り込む", "Уровень обучения", "Niveau de l'élève", "Nivel del estudiante"],
    "Semua": ["All", "الكل", "全部", "전체", "すべて", "Все", "Tous", "Todos"],
    "Fokus hafalan, bersanad": ["Memorization focus, certified sanad", "التركيز على الحفظ بالسند", "专注背诵与正统师承", "암송 집중·사나드 인증", "暗唱重視・サナド認定", "Фокус на заучивании с санадом", "Mémorisation certifiée (sanad)", "Enfoque en memorización con sanad"],
    "Bacaan Al-Qur'an standar BBLS, bersanad": ["BBLS-standard Qur'an recitation with sanad", "تلاوة القرآن بمعيار BBLS مع السند", "BBLS 标准古兰经诵读与师承", "BBLS 표준 꾸란 낭송 및 사나드", "BBLS基準の朗誦・サナド認定", "Чтение Корана по стандарту BBLS с санадом", "Récitation standard BBLS avec sanad", "Recitación estándar BBLS con sanad"],
    "Hafalan hingga 30 juz": ["Memorization up to 30 juz", "حفظ حتى 30 جزءاً", "最高可背诵30卷", "최대 30주즈 암송", "最大30ジュズ暗唱", "Заучивание до 30 джузов", "Mémorisation jusqu'à 30 juz", "Memorización hasta 30 juz"],
    "Pemahaman Islam bermanhaj Salaf": ["Authentic Islamic understanding", "فهم إسلامي على منهج السلف", "正统伊斯兰教义理解", "정통 이슬람 이해", "正統なイスラーム理解", "Глубокое понимание ислама", "Compréhension islamique authentique", "Comprensión islámica auténtica"],
    "Persiapan universitas Islam unggulan, terutama Timur Tengah": ["Preparation for leading Islamic universities, especially in the Middle East", "التأهيل لأبرز الجامعات الإسلامية وخاصة في الشرق الأوسط", "衔接顶尖伊斯兰及中东大学", "중동 등 유수 이슬람 대학 진학 준비", "中東を中心とした有力イスラーム大学進学準備", "Подготовка к ведущим исламским вузам Ближнего Востока", "Préparation aux grandes universités islamiques du Moyen-Orient", "Preparación para universidades islámicas líderes en Medio Oriente"],
    "Tersedia di": ["Available at", "متاح في", "适用学段", "운영 과정", "対象学年", "Доступно для", "Disponible en", "Disponible en"],
    "Cek kampus & biaya": ["Check campus & fees", "تحقق من الفروع والرسوم", "查看校区与学费", "캠퍼스 및 학비 확인", "キャンパス・学費を見る", "Кампусы и стоимость", "Voir campus & frais", "Ver campus y costos"],
    "Berbahasa Inggris, kampus dunia": ["English-taught, global universities", "باللغة الإنجليزية نحو جامعات العالم", "全英文授课，衔接世界名校", "영어 수업·글로벌 대학 진학", "英語指導・世界の名門大学へ", "На английском, мировые вузы", "En anglais, universités mondiales", "En inglés, universidades globales"],
    "Bacaan Al-Qur'an bersanad, hafalan sesuai target": ["Certified Qur'an recitation & target memorization", "تلاوة بالسند وحفظ وفق المستهدف", "师承诵读与目标背诵", "사나드 낭송 및 목표 암송", "サナド朗誦・目標暗唱", "Чтение Корана с санадом и заучивание по цели", "Récitation certifiée et mémorisation ciblée", "Recitación con sanad y memorización por metas"],
    "Pembelajaran penuh berbahasa Inggris": ["Full English instruction", "تعليم كامل باللغة الإنجليزية", "全英文教学", "전 과목 영어 수업", "完全英語による授業", "Обучение полностью на английском", "Enseignement intégral en anglais", "Enseñanza completa en inglés"],
    "Persiapan kuliah di Amerika & Eropa": ["Preparation for universities in America & Europe", "التأهيل للدراسة في أمريكا وأوروبا", "欧美高校升学准备", "미국·유럽 대학 진학 준비", "欧米大学進学準備", "Подготовка к вузам Америки и Европы", "Préparation aux universités d'Amérique & d'Europe", "Preparación universitaria para América y Europa"],
    "Juga ke universitas terbaik Indonesia": ["Also ready for Indonesia's top universities", "والجاهزية لأفضل الجامعات الإندونيسية أيضاً", "同时衔接印尼顶尖大学", "인도네시아 명문대 진학도 지원", "インドネシア国内トップ大学にも対応", "А также к лучшим вузам Индонезии", "Également vers les meilleures universités d'Indonésie", "También hacia las mejores universidades de Indonesia"],
    "Berbahasa Arab, Timur Tengah": ["Arabic-taught, Middle East", "باللغة العربية نحو الشرق الأوسط", "全阿拉伯语授课，中东方向", "아랍어 수업·중동 진학", "アラビア語指導・中東進学", "На арабском, Ближний Восток", "En arabe, Moyen-Orient", "En árabe, Medio Oriente"],
    "Pembelajaran penuh berbahasa Arab": ["Full Arabic instruction", "تعليم كامل باللغة العربية", "全阿拉伯语教学", "전 과목 아랍어 수업", "完全アラビア語による授業", "Обучение полностью на арабском", "Enseignement intégral en arabe", "Enseñanza completa en árabe"],
    "Persiapan universitas di Timur Tengah": ["Preparation for Middle East universities", "التأهيل لجامعات الشرق الأوسط", "中东高校升学准备", "중동 대학 진학 준비", "中東大学進学準備", "Подготовка к вузам Ближнего Востока", "Préparation aux universités du Moyen-Orient", "Preparación para universidades de Medio Oriente"],
    "Juga ke universitas Islam unggulan Indonesia": ["Also ready for top Indonesian Islamic universities", "وكذلك أبرز الجامعات الإسلامية في إندونيسيا", "同时衔接印尼顶尖伊斯兰大学", "인도네시아 유수 이슬람 대학도 지원", "インドネシア国内イスラーム名門大にも対応", "А также к ведущим исламским вузам Индонезии", "Aussi vers les universités islamiques d'Indonésie", "También hacia universidades islámicas de Indonesia"],
    "Menuju PTN unggulan Indonesia": ["Path to Indonesia's top public universities", "نحو أفضل الجامعات الحكومية الإندونيسية", "冲击印尼顶尖公立大学", "인도네시아 명문 국립대 진학", "インドネシア難関国立大学へ", "Путь в ведущие госвузы Индонезии", "Vers les grandes universités publiques", "Hacia las mejores universidades públicas"],
    "Program TIC khusus SMA": ["Dedicated Senior High TIC track", "مسار TIC مخصص للمرحلة الثانوية", "高中专属 TIC 课程", "고등부 전용 TIC 프로그램", "高等部専用 TIC コース", "Программа TIC для старшей школы", "Programme TIC dédié au lycée", "Programa TIC exclusivo de bachillerato"],
    "Pengantar Bahasa Indonesia": ["Indonesian language instruction", "التدريس باللغة الإندونيسية", "印尼语授课", "인도네시아어 수업", "インドネシア語による授業", "Преподавание на индонезийском", "Enseignement en indonésien", "Instrucción en indonesio"],
    "Fokus PTN unggulan: UI, ITB, IPB, UGM": ["Focus on top public universities: UI, ITB, IPB, UGM", "التركيز على جامعات UI وITB وIPB وUGM", "聚焦印尼名校：UI、ITB、IPB、UGM", "인도네시아 명문대 집중: UI, ITB, IPB, UGM", "難関国立大対策：UI・ITB・IPB・UGM", "Фокус на топ-вузы: UI, ITB, IPB, UGM", "Cap sur les universités d'élite : UI, ITB, IPB, UGM", "Enfoque en universidades élite: UI, ITB, IPB, UGM"],
    "Bacaan & hafalan Al-Qur'an sesuai target": ["Target Qur'an recitation & memorization", "تلاوة وحفظ القرآن وفق المستهدف", "达标古兰经诵读与背诵", "목표 기준 꾸란 낭송 및 암송", "目標に応じた朗誦・暗唱", "Чтение и заучивание Корана по программе", "Récitation et mémorisation ciblées", "Recitación y memorización según meta"],
    "Naik tingkat dari TK sampai SMA": ["Progression from Kindergarten to Senior High", "التدرج من الروضة حتى الثانوية", "从幼儿园到高中的进阶路径", "유치원부터 고등학교까지 단계별 진급", "幼稚園から高校までのステップアップ", "Путь от детского сада до старшей школы", "Progression de la maternelle au lycée", "Progresión de jardín a bachillerato"],
    "Setiap jenjang membuka lebih banyak jurusan. Ketuk jenjang untuk menyaring jurusan di atas.": [
      "Each level unlocks more pathways. Tap a level to filter the tracks above.",
      "كل مرحلة تفتح مسارات أكثر. اضغط على المرحلة لتصفية المسارات أعلاه.",
      "每个学段都会解锁更多专业方向。点击学段即可筛选上方方向。",
      "학년이 올라갈수록 더 많은 전공이 열립니다. 학년을 눌러 위 트랙을 필터링하세요.",
      "学年が上がるごとに選べる専攻が広がります。タップして上部のコースを絞り込めます。",
      "Каждая ступень открывает больше направлений. Нажмите на ступень для фильтрации.",
      "Chaque niveau ouvre plus de filières. Touchez un niveau pour filtrer ci-dessus.",
      "Cada nivel abre más rutas. Toca un nivel para filtrar arriba."
    ],
    "Pengakuan internasional": ["International recognition", "اعتماد دولي", "国际权威认证", "국제 공식 인증", "国際的な認定", "Международное признание", "Reconnaissance internationale", "Reconocimiento internacional"],
    "Terdaftar di Cambridge University Press & Assessment — Registered School ID438, terbit 2 Januari 2026.": [
      "Registered with Cambridge University Press & Assessment — Registered School ID438, issued January 2, 2026.",
      "مسجلة رسمياً في جامعة كامبريدج — المدرسة المسجلة ID438، بتاريخ 2 يناير 2026.",
      "剑桥大学考评部官方注册学校 ID438，签发日期 2026 年 1 月 2 日。",
      "케임브리지 대학 평가원 공식 등록 학교 ID438 (2026년 1월 2일 발급).",
      "ケンブリッジ大学評価機構 公式登録校 ID438（2026年1月2日発行）。",
      "Официально зарегистрирована в Cambridge University Press & Assessment — ID438 (2 января 2026).",
      "Enregistrée auprès de Cambridge University Press & Assessment — École ID438 (2 janvier 2026).",
      "Registrada en Cambridge University Press & Assessment — Escuela ID438 (2 de enero de 2026)."
    ],
    "Learning hub dengan empat pilar dukungan:": ["Learning hub with four pillars of support:", "مركز تعلم بأربع ركائز دعم:", "四大核心支持支柱：", "네 가지 지원 축을 갖춘 러닝 허브:", "4つの柱による学習ハブ支援：", "Учебный центр с четырьмя опорами поддержки:", "Pôle d'apprentissage aux quatre piliers :", "Centro de aprendizaje con cuatro pilares:"],
    "Dukungan kurikulum & silabus": ["Curriculum & syllabus support", "دعم المنهج والمقررات", "课程与教学大纲支持", "커리큘럼 및 교수요목 지원", "カリキュラム・シラバス支援", "Поддержка программ и планов", "Soutien pédagogique & programmes", "Soporte de currículo y sílabo"],
    "Sumber ajar": ["Teaching resources", "مصادر تعليمية", "优质教学资源", "교육 자료 지원", "教材リソース", "Учебные материалы", "Ressources pédagogiques", "Recursos docentes"],
    "Alat asesmen": ["Assessment tools", "أدوات التقييم", "专业评估工具", "평가 도구", "評価ツール", "Инструменты оценки", "Outils d'évaluation", "Herramientas de evaluación"],
    "Pengembangan profesional guru": ["Teacher professional development", "التطوير المهني للمعلمين", "教师专业发展", "교사 전문성 개발", "教員の専門研修", "Повышение квалификации учителей", "Formation continue des enseignants", "Desarrollo profesional docente"],
    "Lihat sertifikat": ["View certificate", "عرض الشهادة", "查看证书", "인증서 보기", "証明書を見る", "Посмотреть сертификат", "Voir le certificat", "Ver certificado"],
    "Cek di direktori Cambridge ↗": ["Check Cambridge directory ↗", "تحقق في دليل كامبريدج ↗", "在剑桥名录查询 ↗", "케임브리지 디렉토리 확인 ↗", "ケンブリッジ公式名簿で確認 ↗", "Проверить в реестре Cambridge ↗", "Vérifier sur Cambridge ↗", "Ver en directorio Cambridge ↗"],
    "Sertifikat internasional CEFR": ["International CEFR certificate", "شهادة CEFR الدولية", "国际 CEFR 认证证书", "국제 CEFR 인증서", "国際CEFR認定証", "Международный сертификат CEFR", "Certificat international CEFR", "Certificado internacional CEFR"],
    "Daftar Ujian Cambridge": ["Register for Cambridge Exam", "التسجيل لامتحان كامبريدج", "报名剑桥考试", "케임브리지 시험 신청", "ケンブリッジ試験に申し込む", "Записаться на экзамен Cambridge", "S'inscrire à l'examen Cambridge", "Inscribirse al examen Cambridge"],
    "8 Pilar Pengalaman Belajar": ["8 Pillars of Learning Experience", "8 ركائز لتجربة التعلم", "八大核心学习支柱", "8가지 학습 경험의 기둥", "学びを支える8つの柱", "8 основ учебного опыта", "8 piliers d'apprentissage", "8 Pilares del Aprendizaje"],
    "IMAN": ["FAITH", "الإيمان", "信仰", "신앙", "信仰", "ВЕРА", "FOI", "FE"],
    "Fondasi Islam": ["Islamic Foundation", "التأسيس الإسلامي", "伊斯兰信仰根基", "이슬람의 기초", "イスラームの土台", "Исламская основа", "Fondation islamique", "Fundamento Islámico"],
    "Membangun fondasi iman, nilai, dan karakter yang kokoh, berlandaskan Al-Qur'an dan Sunnah.": [
      "Building a strong foundation of faith, values, and character rooted in the Qur'an and Sunnah.",
      "بناء أساس راسخ للإيمان والقيم والأخلاق على هدي القرآن والسنة.",
      "以经典与圣行为基石，筑牢信仰、价值观与品格根基。",
      "꾸란과 순나에 기반한 탄탄한 신앙과 가치관, 인성을 세웁니다.",
      "クルアーンとスンナに基づき、揺るぎない信仰と人格の土台を築きます。",
      "Формируем прочный фундамент веры, ценностей и характера на основе Корана и Сунны.",
      "Bâtir une base solide de foi, de valeurs et de caractère ancrée dans le Coran et la Sunna.",
      "Construyendo una base sólida de fe, valores y carácter basada en el Corán y la Sunna."
    ],
    "AKADEMIK": ["ACADEMICS", "الأكاديمية", "学术", "학업", "学業", "АКАДЕМИЯ", "ACADÉMIQUE", "ACADÉMICO"],
    "Keunggulan Akademik": ["Academic Excellence", "التميز الأكاديمي", "卓越学术表现", "학업적 탁월함", "学業の卓越性", "Академическое превосходство", "Excellence académique", "Excelencia Académica"],
    "Menumbuhkan rasa ingin tahu, kemampuan berpikir kritis, dan kecintaan belajar sepanjang hayat.": [
      "Fostering curiosity, critical thinking, and a lifelong love of learning.",
      "تنمية الفضول العلمي والتفكير النقدي وحب التعلم مدى الحياة.",
      "培养好奇心、批判性思维与终身学习的热爱。",
      "호기심과 비판적 사고, 평생 학습에 대한 사랑을 키웁니다.",
      "知的好奇心、批判的思考力、生涯学び続ける心を育みます。",
      "Развиваем любознательность, критическое мышление и любовь к знаниям на всю жизнь.",
      "Développer la curiosité, l'esprit critique et le goût d'apprendre toute la vie.",
      "Fomentando la curiosidad, el pensamiento crítico y el amor por aprender."
    ],
    "AL-QUR'AN": ["QUR'AN", "القرآن", "古兰经", "꾸란", "クルアーン", "КОРАН", "CORAN", "CORÁN"],
    "Pendidikan Al-Qur'an": ["Qur'an Education", "تعليم القرآن", "古兰经教育", "꾸란 교육", "クルアーン教育", "Изучение Корана", "Éducation coranique", "Educación Coránica"],
    "Menjalin kedekatan yang bermakna dengan Al-Qur'an melalui pembelajaran, pemahaman, dan pengamalan sehari-hari.": [
      "Building a meaningful connection with the Qur'an through daily study, understanding, and practice.",
      "بناء علاقة عميقة مع القرآن الكريم تعلماً وفهماً وعملاً في الحياة اليومية.",
      "通过每日诵读、理解与践行，建立与经典的深厚联结。",
      "매일의 학습과 이해, 실천을 통해 꾸란과 깊은 유대를 형성합니다.",
      "日々の学び・理解・実践を通じてクルアーンとの深い結びつきを育みます。",
      "Создаём глубокую связь с Кораном через ежедневное изучение, понимание и практику.",
      "Tisser un lien vivant avec le Coran par l'étude, la compréhension et la pratique quotidienne.",
      "Construyendo una conexión significativa con el Corán mediante estudio y práctica diaria."
    ],
    "BAHASA": ["LANGUAGES", "اللغات", "语言", "언어", "語学", "ЯЗЫКИ", "LANGUES", "IDIOMAS"],
    "Wawasan Global": ["Global Outlook", "رؤية عالمية", "全球视野", "글로벌 역량", "グローバル視野", "Глобальный кругозор", "Ouverture mondiale", "Visión Global"],
    "Menyiapkan siswa untuk berkomunikasi dengan percaya diri dan berkembang di dunia yang saling terhubung.": [
      "Preparing students to communicate confidently and thrive in an interconnected world.",
      "إعداد الطلاب للتواصل بثقة والازدهار في عالم مترابط.",
      "培养学生在互联世界中自信沟通与全面发展的能力。",
      "서로 연결된 세계에서 자신감 있게 소통하고 성장하도록 준비시킵니다.",
      "世界と自信を持って対話し活躍できる力を育みます。",
      "Готовим учеников уверенно общаться и добиваться успеха в глобальном мире.",
      "Préparer les élèves à communiquer avec assurance dans un monde connecté.",
      "Preparando a los estudiantes para comunicarse con confianza en un mundo conectado."
    ],
    "TUMBUH UTUH": ["HOLISTIC", "نمو شامل", "全面成长", "전인 성장", "全人成長", "ГАРМОНИЯ", "ÉPANOUISSEMENT", "INTEGRAL"],
    "Perkembangan Holistik": ["Holistic Development", "التنمية الشاملة", "全面均衡发展", "전인적 발달", "全人的な成長", "Гармоничное развитие", "Développement holistique", "Desarrollo Integral"],
    "Mengembangkan potensi intelektual, spiritual, fisik, dan sosial secara seimbang.": [
      "Nurturing intellectual, spiritual, physical, and social potential in balance.",
      "تنمية القدرات الفكرية والروحية والجسدية والاجتماعية بتوازن.",
      "均衡发展学生的智力、精神、体魄与社交潜能。",
      "지적·영적·신체적·사회적 잠재력을 균형 있게 발전시킵니다.",
      "知性・精神・身体・社会性をバランスよく伸ばします。",
      "Сбалансированное развитие интеллектуального, духовного, физического и социального потенциала.",
      "Développer en harmonie les potentiels intellectuel, spirituel, physique et social.",
      "Desarrollando de forma equilibrada el potencial intelectual, espiritual, físico y social."
    ],
    "KARAKTER": ["CHARACTER", "الشخصية", "品格", "인성", "人格", "ХАРАКТЕР", "CARACTÈRE", "CARÁCTER"],
    "Karakter & Kepemimpinan": ["Character & Leadership", "الشخصية والقيادة", "品格与领导力", "인성 및 리더십", "人格とリーダーシップ", "Характер и лидерство", "Caractère & Leadership", "Carácter y Liderazgo"],
    "Menanamkan integritas, tanggung jawab, rasa percaya diri, dan jiwa kepemimpinan yang berakar pada nilai-nilai Islam.": [
      "Instilling integrity, responsibility, confidence, and leadership rooted in Islamic values.",
      "غرس النزاهة والمسؤولية والثقة بالنفس والقيادة المتجذرة في القيم الإسلامية.",
      "培养根植于伊斯兰价值观的诚信、责任感、自信与领导力。",
      "이슬람 가치에 뿌리를 둔 정직함, 책임감, 자신감, 리더십을 심어줍니다.",
      "誠実さ・責任感・自信・リーダーシップをイスラームの価値観から育みます。",
      "Воспитываем честность, ответственность, уверенность и лидерство на основе исламских ценностей.",
      "Inculquer intégrité, responsabilité, confiance et leadership ancrés dans les valeurs islamiques.",
      "Inculcando integridad, responsabilidad, confianza y liderazgo basados en valores islámicos."
    ],
    "KAMPUS": ["CAMPUS", "الحرم المدرسي", "校园", "캠퍼스", "キャンパス", "КАМПУС", "CAMPUS", "CAMPUS"],
    "Lingkungan Belajar": ["Learning Environment", "بيئة التعلم", "优质学习环境", "학습 환경", "学びの環境", "Учебная среда", "Cadre d'apprentissage", "Entorno de Aprendizaje"],
    "Menghadirkan lingkungan yang inspiratif dan suportif agar setiap siswa dapat berkembang.": [
      "Creating an inspiring and supportive environment where every student can flourish.",
      "توفير بيئة ملهمة وداعمة تتيح لكل طالب أن ينمو ويزدهر.",
      "营造富有启发与支持力的校园环境，让每位学生茁壮成长。",
      "모든 학생이 성장할 수 있는 영감 있고 든든한 환경을 제공합니다.",
      "すべての生徒が伸び伸びと成長できる温かく刺激的な環境を整えています。",
      "Создаём вдохновляющую и поддерживающую среду для раскрытия каждого ученика.",
      "Offrir un environnement inspirant et bienveillant où chaque élève s'épanouit.",
      "Creando un entorno inspirador y solidario donde cada estudiante prospera."
    ],
    "PENDAFTARAN": ["ADMISSIONS", "التسجيل", "招生报名", "입학 안내", "出願案内", "ПОСТУПЛЕНИЕ", "ADMISSIONS", "ADMISIONES"],
    "Daftar Sekarang": ["Apply Now", "سجّل الآن", "立即报名", "지금 신청하기", "今すぐ出願", "Подать заявку", "Postuler", "Inscribirse ahora"],
    "Pendaftaran Tahun Ajaran 2027/2028 telah dibuka di seluruh kampus kami.": [
      "2027/2028 admissions are now open across all our campuses.",
      "التسجيل للعام الدراسي 2027/2028 مفتوح الآن في جميع فروعنا.",
      "2027/2028 学年招生现已在所有校区全面开启。",
      "2027/2028학년도 입학 접수가 전 캠퍼스에서 시작되었습니다.",
      "2027/2028年度の出願受付を全キャンパスで開始しています。",
      "Набор на 2027/2028 учебный год открыт во всех наших кампусах.",
      "Les inscriptions 2027/2028 sont ouvertes dans tous nos campus.",
      "Las admisiones 2027/2028 ya están abiertas en todos nuestros campus."
    ],
    "Komitmen Kami": ["Our Commitment", "التزامنا", "我们的承诺", "우리의 약속", "私たちの約束", "Наши ценности", "Notre engagement", "Nuestro Compromiso"],
    "Iman · Nilai · Kemitraan": ["Faith · Values · Partnership", "الإيمان · القيم · الشراكة", "信仰 · 价值 · 合作", "신앙 · 가치 · 파트너십", "信仰 · 価値観 · 連携", "Вера · Ценности · Партнёрство", "Foi · Valeurs · Partenariat", "Fe · Valores · Alianza"],
    "Iman sebagai Inti": ["Faith at the Core", "الإيمان في الجوهر", "以信仰为核心", "신앙을 중심으로", "信仰を核に", "Вера в основе", "La foi au cœur", "La fe como centro"],
    "Nilai-nilai Islam menjadi jantung setiap pengalaman belajar.": [
      "Islamic values are at the heart of every learning experience.",
      "القيم الإسلامية هي القلب النابض لكل تجربة تعليمية.",
      "伊斯兰价值观是每一段学习体验的核心所在。",
      "이슬람의 가치는 모든 배움의 중심에 있습니다.",
      "イスラームの価値観がすべての学びの中心にあります。",
      "Исламские ценности лежат в основе каждого учебного дня.",
      "Les valeurs islamiques sont au cœur de chaque apprentissage.",
      "Los valores islámicos son el corazón de cada experiencia educativa."
    ],
    "Nilai untuk Kehidupan": ["Values for Life", "قيم للحياة", "受用终身的品格", "삶을 이끄는 가치", "生涯の指針となる価値", "Ценности на всю жизнь", "Des valeurs pour la vie", "Valores para la Vida"],
    "Menumbuhkan ilmu dan karakter yang membimbing siswa hingga di luar kelas.": [
      "Cultivating knowledge and character that guide students well beyond the classroom.",
      "تنمية العلم والأخلاق التي توجه الطلاب حتى خارج أسوار الفصل.",
      "培育能够伴随学生走出课堂、指引人生的知识与品格。",
      "교실 밖 삶까지 이끄는 지식과 인성을 함께 길러냅니다.",
      "教室の外でも人生を導く知性と品格を育みます。",
      "Развиваем знания и характер, которые ведут учеников и за пределами школы.",
      "Cultiver un savoir et un caractère qui guident l'élève au-delà de la classe.",
      "Cultivando conocimiento y carácter que guían al estudiante más allá del aula."
    ],
    "Kemitraan Tepercaya": ["Trusted Partnership", "شراكة موثوقة", "值得信赖的家校合作", "신뢰할 수 있는 파트너십", "信頼のパートナーシップ", "Надёжное партнёрство", "Partenariat de confiance", "Alianza de Confianza"],
    "Membangun kolaborasi yang bermakna antara sekolah, siswa, dan keluarga.": [
      "Building meaningful collaboration between school, students, and families.",
      "بناء تعاون مثمر ومستمر بين المدرسة والطلاب والأسر.",
      "在学校、学生与家庭之间建立真诚紧密的协作关系。",
      "학교, 학생, 가정이 함께하는 의미 있는 협력을 만들어 갑니다.",
      "学校・生徒・ご家庭の温かな連携を大切にしています。",
      "Строим крепкое сотрудничество между школой, учениками и семьями.",
      "Construire une collaboration sincère entre l'école, les élèves et les familles.",
      "Construyendo una colaboración significativa entre escuela, estudiantes y familias."
    ],
    "Perjalanan Al-Wildan": ["AL-WILDAN Journey", "رحلة الولدان", "AL-WILDAN 成长旅程", "AL-WILDAN 여정", "AL-WILDANの歩み", "Путь AL-WILDAN", "Parcours AL-WILDAN", "Recorrido AL-WILDAN"],
    "Dari kampus kami": ["From our campuses", "من فروعنا", "来自我们的校园", "캠퍼스 현장에서", "キャンパスから", "Из наших кампусов", "Depuis nos campus", "Desde nuestros campus"],
    "Kehidupan Akademik": ["Academic Life", "الحياة الأكاديمية", "学术生活", "학업 생활", "学びの日常", "Учебная жизнь", "Vie académique", "Vida Académica"],
    "Nyalakan suara": ["Unmute sound", "تشغيل الصوت", "开启声音", "소리 켜기", "音声をオン", "Включить звук", "Activer le son", "Activar sonido"],
    "Perjalanan Al-Qur'an": ["Qur'an Journey", "رحلة القرآن", "古兰经成长之路", "꾸란 여정", "クルアーンの歩み", "Путь Корана", "Parcours du Coran", "Camino del Corán"],
    "Kehidupan & Prestasi Siswa": ["Student Life & Achievements", "حياة الطلاب وإنجازاتهم", "学生生活与荣誉", "학생 생활 및 성취", "学校生活と実績", "Жизнь и достижения учеников", "Vie & réussites des élèves", "Vida y Logros Estudiantiles"],
    "Sehari di AL-WILDAN": ["A Day at AL-WILDAN", "يوم في الولدان", "AL-WILDAN 的一天", "AL-WILDAN의 하루", "AL-WILDANの一日", "Один день в AL-WILDAN", "Une journée à AL-WILDAN", "Un Día en AL-WILDAN"],
    "Jadwal lengkap →": ["Full schedule →", "الجدول الكامل ←", "完整日程 →", "전체 시간표 →", "全スケジュール →", "Полное расписание →", "Emploi du temps →", "Horario completo →"],
    "Pilih kampus, jenjang, dan program — lihat jurusan TIC, tahapan berikutnya, dan simulasi biaya dalam satu tampilan. Ketuk setiap tahap untuk detailnya.": [
      "Choose campus, level, and program — see TIC pathways, next steps, and fee simulation in one view. Tap each step for details.",
      "اختر الفرع والمرحلة والبرنامج لعرض مسارات TIC والخطوات التالية ومحاكاة الرسوم في شاشة واحدة. اضغط على كل مرحلة للتفاصيل.",
      "选择校区、学段与课程模式，在一屏内查看 TIC 方向、报名步骤与学费模拟。点击各步骤查看详情。",
      "캠퍼스·학급·프로그램을 선택해 TIC 트랙, 다음 절차, 학비 시뮬레이션을 한눈에 확인하세요. 각 단계를 누르면 상세 내용이 열립니다.",
      "キャンパス・学年・コースを選ぶだけで、TIC専攻・出願手順・学費目安を一画面で確認できます。各ステップをタップすると詳細が表示されます。",
      "Выберите кампус, ступень и программу — все направления TIC, этапы и расчёт стоимости на одном экране. Нажмите на этап для подробностей.",
      "Choisissez campus, niveau et programme : filières TIC, étapes et simulation des frais en un coup d'œil. Touchez chaque étape pour les détails.",
      "Elige campus, nivel y programa para ver rutas TIC, pasos y simulación de costos en una sola vista. Toca cada paso para ver detalles."
    ],
    "Temukan kampus ananda": ["Find your campus", "اكتشف فرع ابنك", "查找合适校区", "캠퍼스 찾기", "キャンパスを探す", "Найдите свой кампус", "Trouvez votre campus", "Encuentra tu campus"],
    "Pakai lokasi saya": ["Use my location", "استخدم موقعي", "使用我的位置", "내 위치 사용", "現在地を使う", "Моё местоположение", "Utiliser ma position", "Usar mi ubicación"],
    "Biaya kampus ini belum dipublikasikan — silakan hubungi tim admisi.": [
      "Fees for this campus are not yet published — please contact our admissions team.",
      "رسوم هذا الفرع لم تُنشر بعد — يرجى التواصل مع فريق القبول.",
      "该校区学费尚未公布，请联系招生团队咨询。",
      "이 캠퍼스의 학비는 아직 공개되지 않았습니다. 입학처에 문의해 주세요.",
      "このキャンパスの学費は未公開です。入学担当までお問い合わせください。",
      "Стоимость обучения в этом кампусе ещё не опубликована — свяжитесь с приёмной комиссией.",
      "Les frais de ce campus ne sont pas encore publiés — contactez l'équipe des admissions.",
      "Los costos de este campus aún no se publican — contacta al equipo de admisiones."
    ],
    "Tanya jawab orang tua · 105 pertanyaan": ["Parent Q&A · 105 questions", "أسئلة أولياء الأمور · 105 سؤالاً", "家长问答 · 105 个问题", "학부모 Q&A · 105개 질문", "保護者Q&A · 全105問", "Вопросы родителей · 105 ответов", "Questions parents · 105 réponses", "Preguntas de padres · 105 preguntas"],
    "Keseharian di TK, Program Boarding, dan Program Fullday — jadwal, aturan, pendaftaran, dan pelayanan — dijawab langsung dari panduan resmi orang tua.": [
      "Daily life in Kindergarten, Boarding, and Fullday programs — schedules, rules, admissions, and services — answered directly from our official parent guide.",
      "الحياة اليومية في الروضة والداخلي والنهاري — الجداول والأنظمة والتسجيل والخدمات — إجابات مباشرة من الدليل الرسمي لأولياء الأمور.",
      "涵盖幼儿园、寄宿与全日制的日常作息、规章、报名与服务，均源自官方家长指南。",
      "유치부·기숙·풀데이의 일과, 규정, 입학, 학생 지원에 대해 공식 학부모 안내서를 바탕으로 답변합니다.",
      "幼稚部・寄宿・フルデイの生活、規則、出願、サポートについて公式保護者ガイドから回答します。",
      "Будни детского сада, пансиона и дневной школы — расписание, правила, приём и сервис — ответы из официального руководства.",
      "Vie quotidienne en maternelle, internat et externat — horaires, règles, admissions et services — tirés du guide officiel des parents.",
      "Día a día en jardín, internado y jornada completa — horarios, normas, admisiones y servicios — según la guía oficial."
    ],
    "pertanyaan": ["questions", "سؤالاً", "个问题", "개 질문", "件の質問", "вопросов", "questions", "preguntas"],
    "Visi & Kurikulum": ["Vision & Curriculum", "الرؤية والمنهج", "愿景与课程", "비전 및 커리큘럼", "理念・カリキュラム", "Видение и программа", "Vision & Programme", "Visión y Currículo"],
    "Jadwal & Antar-Jemput": ["Schedule & Pick-up", "الجدول والتوصيل", "作息与接送", "시간표 및 등하원", "時間割・送迎", "Расписание и трансфер", "Horaires & Trajets", "Horarios y Transporte"],
    "Absensi & Kesehatan": ["Attendance & Health", "الحضور والصحة", "考勤与健康", "출결 및 건강", "出欠・健康管理", "Посещаемость и здоровье", "Présence & Santé", "Asistencia y Salud"],
    "Seragam": ["Uniform", "الزي المدرسي", "校服", "교복", "制服", "Школьная форма", "Uniforme", "Uniforme"],
    "Bekal & Makanan": ["Meals & Lunchbox", "الوجبات والطعام", "餐饮与便当", "급식 및 도시락", "食事・お弁当", "Питание", "Repas", "Alimentación"],
    "Perlengkapan": ["Supplies", "المستلزمات", "学习用品", "준비물", "持ち物", "Принадлежности", "Fournitures", "Útiles"],
    "Aturan Sekolah": ["School Rules", "أنظمة المدرسة", "校规制度", "학교 규정", "校則", "Правила школы", "Règlement", "Normas Escolares"],
    "Kelas & Guru": ["Classes & Teachers", "الفصول والمعلمون", "班级与师资", "학급 및 교사", "クラス・教員", "Классы и учителя", "Classes & Enseignants", "Clases y Docentes"],
    "Pendaftaran": ["Admissions", "التسجيل", "招生报名", "입학 등록", "出願・入学", "Поступление", "Inscriptions", "Inscripciones"],
    "Struktur Organisasi": ["Organization", "الهيكل التنظيمي", "组织架构", "조직 구성", "組織体制", "Структура", "Organisation", "Organización"],
    "Program Utama": ["Core Programs", "البرامج الرئيسية", "核心项目", "주요 프로그램", "主要プログラム", "Основные программы", "Programmes clés", "Programas Principales"],
    "Jadwal Harian": ["Daily Schedule", "الجدول اليومي", "每日作息", "하루 일과", "一日の流れ", "Распорядок дня", "Emploi du temps", "Horario Diario"],
    "Pelayanan Siswi": ["Student Care", "رعاية الطالبات", "学生关怀服务", "학생 지원", "生徒サポート", "Забота об учениках", "Accompagnement", "Atención Estudiantil"],
    "Tata Tertib": ["Code of Conduct", "قواعد السلوك", "纪律规范", "생활 규정", "生活規則", "Дисциплина", "Discipline", "Reglamento"],
    "Pembinaan": ["Mentoring", "التربية والتوجيه", "成长辅导", "인성 지도", "指導・育成", "Наставничество", "Encadrement", "Formación"],
    "Jadwal & Kegiatan Belajar": ["Schedule & Learning", "الجدول والأنشطة التعليمية", "课表与学习活动", "수업 및 학습 활동", "時間割と学習活動", "Расписание и учёба", "Horaires & Études", "Horarios y Aprendizaje"],
    "Fasilitas & Layanan": ["Facilities & Services", "المرافق والخدمات", "设施与服务", "시설 및 서비스", "施設・サービス", "Инфраструктура и сервис", "Installations & Services", "Instalaciones y Servicios"],
    "Program TIC & Kurikulum": ["TIC & Curriculum", "برنامج TIC والمنهج", "TIC 与课程", "TIC 및 교육과정", "TIC・カリキュラム", "TIC и учебный план", "TIC & Programme", "TIC y Currículo"],
    "Keamanan & Kedisiplinan": ["Safety & Discipline", "الأمن والانضباط", "安全与纪律", "안전 및 규율", "安全・規律", "Безопасность и дисциплина", "Sécurité & Discipline", "Seguridad y Disciplina"],
    "Akreditasi & Kelulusan": ["Accreditation & Graduation", "الاعتماد والتخرج", "认证与毕业", "인증 및 졸업", "認定・卒業", "Аккредитация и выпуск", "Accréditation & Diplôme", "Acreditación y Graduación"],
    "Al-Qur'an & Bahasa": ["Qur'an & Languages", "القرآن واللغات", "古兰经与语言", "꾸란 및 외국어", "クルアーン・語学", "Коран и языки", "Coran & Langues", "Corán e Idiomas"],
    "Pendampingan & Pembiasaan": ["Mentoring & Habits", "التوجيه والتعويد", "陪伴与习惯养成", "멘토링 및 습관 형성", "指導と習慣づくり", "Наставничество и привычки", "Suivi & Habitudes", "Acompañamiento y Hábitos"],
    "Pendaftaran (SPMB)": ["Admissions (SPMB)", "التسجيل (SPMB)", "招生报名 (SPMB)", "입학 안내 (SPMB)", "出願案内 (SPMB)", "Поступление (SPMB)", "Admissions (SPMB)", "Admisiones (SPMB)"],
    "Biaya & Potongan": ["Fees & Discounts", "الرسوم والخصومات", "费用与优惠", "학비 및 할인", "学費・割引", "Стоимость и скидки", "Frais & Réductions", "Costos y Descuentos"],
    "Pindah Cabang": ["Campus Transfer", "النقل بين الفروع", "转校区", "캠퍼스 이동", "キャンパス転籍", "Перевод между кампусами", "Transfert de campus", "Cambio de Campus"],
    "Masih ada pertanyaan?": ["Still have questions?", "هل لا تزال لديكم أسئلة؟", "还有其他问题吗？", "더 궁금한 점이 있으신가요?", "まだご質問がありますか？", "Остались вопросы?", "Encore des questions ?", "¿Aún tienes preguntas?"],
    "Tim penerimaan kami siap membantu.": ["Our admissions team is ready to help.", "فريق القبول لدينا مستعد لمساعدتكم.", "我们的招生团队随时为您提供协助。", "입학 상담팀이 친절히 도와드리겠습니다.", "入学担当チームがお手伝いいたします。", "Наша приёмная комиссия готова помочь.", "Notre équipe d'admission est à votre écoute.", "Nuestro equipo de admisiones está listo para ayudarte."],
    "Tanya tim kami": ["Ask our team", "اسأل فريقنا", "咨询招生团队", "팀에 문의하기", "チームに質問する", "Спросить команду", "Contacter l'équipe", "Consultar al equipo"],
    "Tahun ajaran 2026/2027": ["Academic Year 2026/2027", "العام الدراسي 2026/2027", "2026/2027 学年", "2026/2027 학년도", "2026/2027年度", "2026/2027 учебный год", "Année scolaire 2026/2027", "Año escolar 2026/2027"],
    "Kalender pendidikan siswa tahun ajaran 2026/2027. Gulir untuk menelusurinya: setiap bulan punya satu agenda utama, terhubung seperti sinaps dari hari pertama sekolah hingga panggung penutup.": [
      "Student academic calendar for 2026/2027. Scroll to explore: each month highlights one key milestone from the first day of school to graduation.",
      "التقويم الأكاديمي للعام الدراسي 2026/2027. مرّر للاستعراض: لكل شهر محطة رئيسية من أول يوم دراسي حتى حفل الختام.",
      "2026/2027 学年学生校历。横向滚动浏览：每个月都有一项核心日程，从开学第一天延续至毕业盛典。",
      "2026/2027학년도 학사 일정입니다. 스크롤해 살펴보세요. 매달 개학부터 졸업까지 핵심 일정을 한눈에 볼 수 있습니다.",
      "2026/2027年度の年間学事暦です。スクロールして、始業から卒業まで毎月の主要行事をご覧いただけます。",
      "Учебный календарь на 2026/2027 год. Прокручивайте по месяцам: от первого учебного дня до выпускного.",
      "Calendrier scolaire 2026/2027. Parcourez chaque mois, du premier jour de classe jusqu'à la remise des diplômes.",
      "Calendario académico 2026/2027. Desplázate mes a mes desde el primer día de clases hasta la graduación."
    ],
    "Lihat & daftar acara": ["View & register for events", "عرض الفعاليات والتسجيل", "查看并报名活动", "행사 보기 및 신청", "イベント一覧・申込", "Смотреть события", "Voir les événements", "Ver e inscribirse a eventos"],
    "Agenda utama": ["Key event", "الحدث الرئيسي", "本月重点", "주요 일정", "主な行事", "Главное событие", "Événement clé", "Evento principal"],
    "Kegiatan": ["Activities", "الأنشطة", "校园活动", "활동", "活動", "Мероприятия", "Activités", "Actividades"],
    "Asesmen": ["Assessment", "التقييم", "学业评估", "평가", "評価試験", "Аттестация", "Évaluation", "Evaluación"],
    "Juli": ["July", "يوليو", "七月", "7월", "7月", "Июль", "Juillet", "Julio"],
    "Agustus": ["August", "أغسطس", "八月", "8월", "8月", "Август", "Août", "Agosto"],
    "September": ["September", "سبتمبر", "九月", "9월", "9月", "Сентябрь", "Septembre", "Septiembre"],
    "Oktober": ["October", "أكتوبر", "十月", "10월", "10月", "Октябрь", "Octobre", "Octubre"],
    "November": ["November", "نوفمبر", "十一月", "11월", "11月", "Ноябрь", "Novembre", "Noviembre"],
    "Desember": ["December", "ديسمبر", "十二月", "12월", "12月", "Декабрь", "Décembre", "Diciembre"],
    "Januari": ["January", "يناير", "一月", "1월", "1月", "Январь", "Janvier", "Enero"],
    "Februari": ["February", "فبراير", "二月", "2월", "2月", "Февраль", "Février", "Febrero"],
    "Maret": ["March", "مارس", "三月", "3월", "3月", "Март", "Mars", "Marzo"],
    "April": ["April", "أبريل", "四月", "4월", "4月", "Апрель", "Avril", "Abril"],
    "Mei": ["May", "مايو", "五月", "5월", "5月", "Май", "Mai", "Mayo"],
    "Juni": ["June", "يونيو", "六月", "6월", "6月", "Июнь", "Juin", "Junio"],
    "Gulir untuk menelusuri satu tahun": ["Scroll to explore the year", "مرّر لاستعراض العام الدراسي", "滑动浏览全年日程", "스크롤해 1년 일정 보기", "スクロールして1年を見る", "Прокрутите весь учебный год", "Faites défiler toute l'année", "Desplaza para ver todo el año"],
    "Tanggal mengikuti kalender resmi AL-WILDAN dan dapat sedikit berbeda di tiap kampus.": [
      "Dates follow the official AL-WILDAN calendar and may vary slightly by campus.",
      "التواريخ وفق التقويم الرسمي للولدان وقد تختلف قليلاً حسب الفرع.",
      "日期以 AL-WILDAN 官方校历为准，各校区可能略有差异。",
      "일정은 AL-WILDAN 공식 학사력을 따르며 캠퍼스별로 다소 차이가 있을 수 있습니다.",
      "日程はAL-WILDAN公式カレンダーに準じ、キャンパスにより多少異なる場合があります。",
      "Даты соответствуют официальному календарю AL-WILDAN и могут незначительно отличаться по кампусам.",
      "Les dates suivent le calendrier officiel d'AL-WILDAN et peuvent varier légèrement selon le campus.",
      "Las fechas siguen el calendario oficial de AL-WILDAN y pueden variar ligeramente según el campus."
    ],
    "Tutup": ["Close", "إغلاق", "关闭", "닫기", "閉じる", "Закрыть", "Fermer", "Cerrar"],
    "PENDAFTARAN · TAHUN AJARAN 2027/2028": ["ADMISSIONS · ACADEMIC YEAR 2027/2028", "التسجيل · العام الدراسي 2027/2028", "2027/2028 学年招生报名", "입학 접수 · 2027/2028학년도", "出願受付 · 2027/2028年度", "ПОСТУПЛЕНИЕ · 2027/2028 УЧЕБНЫЙ ГОД", "ADMISSIONS · ANNÉE 2027/2028", "ADMISIONES · AÑO ESCOLAR 2027/2028"],
    "Temukan perjalanan belajar tempat iman, ilmu, dan karakter berpadu membentuk generasi penerus.": [
      "Discover a learning journey where faith, knowledge, and character unite to shape the next generation.",
      "اكتشف رحلة تعليمية يجتمع فيها الإيمان والعلم والأخلاق لصناعة جيل المستقبل.",
      "探索一段信仰、知识与品格融为一体的学习旅程，共同塑造下一代。",
      "신앙과 지식, 인성이 하나로 어우러져 다음 세대를 세우는 배움의 여정을 만나보세요.",
      "信仰・知識・人格が調和し、次世代を育む学びの旅をご覧ください。",
      "Откройте образовательный путь, где вера, знания и характер формируют будущее поколение.",
      "Découvrez un parcours où foi, savoir et caractère s'unissent pour former la génération future.",
      "Descubre un camino educativo donde fe, conocimiento y carácter forman a la próxima generación."
    ],
    "Jelajahi Kampus Kami": ["Explore Our Campuses", "استكشف فروعنا", "探索我们的校区", "캠퍼스 둘러보기", "キャンパスを見る", "Наши кампусы", "Découvrir nos campus", "Explorar Nuestros Campus"],
    "Bergabung bersama kami": ["Join our team", "انضم إلينا", "加入我们", "함께해요", "採用情報", "Присоединяйтесь к нам", "Rejoignez-nous", "Únete a nosotros"],
    "Kami membuka kesempatan bagi guru, pengajar tahfizh, pembina boarding, dan staf yang ingin berkhidmat di AL-WILDAN ISLAMIC SCHOOL.": [
      "We welcome teachers, tahfizh instructors, boarding mentors, and dedicated staff to serve at AL-WILDAN ISLAMIC SCHOOL.",
      "نرحب بالمعلمين ومحفظي القرآن ومشرفي السكن الداخلي والموظفين للانضمام إلى مدرسة الولدان الإسلامية.",
      "我们诚邀教师、经典导师、寄宿导师及行政伙伴加入 AL-WILDAN 国际伊斯兰学校。",
      "AL-WILDAN과 함께할 교사, 암송 지도교사, 기숙사 사감 및 스태프를 모집합니다.",
      "AL-WILDANで共に歩む教員・暗唱講師・寮指導員・スタッフを募集しています。",
      "Мы приглашаем учителей, преподавателей тахфиза, наставников пансиона и сотрудников в команду AL-WILDAN.",
      "Nous recrutons des enseignants, professeurs de tahfizh, éducateurs d'internat et personnels dédiés.",
      "Abrimos oportunidades para docentes, instructores de tahfizh, tutores de internado y personal."
    ],
    "Lowongan terbuka": ["Open positions", "وظائف متاحة", "热招岗位", "채용 중", "募集中", "Открытые вакансии", "Postes ouverts", "Vacantes abiertas"],
    "Bertumbuh bersama kami": ["Grow with us", "انمُ معنا", "与我们共同成长", "함께 성장해요", "共に成長しましょう", "Растите вместе с нами", "Grandissez avec nous", "Crece con nosotros"],
    "Lihat lowongan": ["View openings", "عرض الوظائف", "查看职位", "채용 공고 보기", "募集要項を見る", "Смотреть вакансии", "Voir les offres", "Ver vacantes"],
    "Arahkan untuk membuka": ["Hover to reveal", "مرّر للفتح", "悬停展开", "마우스를 올려 열기", "ホバーして開く", "Наведите, чтобы открыть", "Survoler pour ouvrir", "Pasa el cursor para abrir"],
    "Ketuk untuk membuka": ["Tap to open", "اضغط للفتح", "点击展开", "눌러서 열기", "タップして開く", "Нажмите, чтобы открыть", "Toucher pour ouvrir", "Toca para abrir"],
    "Klik untuk membuka": ["Click to open", "انقر للفتح", "点击打开", "클릭하여 열기", "クリックして開く", "Нажмите, чтобы открыть", "Cliquer pour ouvrir", "Haz clic para abrir"],
    "Ikuti kami": ["Follow us", "تابعنا", "关注我们", "팔로우하기", "フォローする", "Подписывайтесь", "Suivez-nous", "Síguenos"],
    "Halaqah, momen di kelas, prestasi, hingga kabar pendaftaran — ikuti akun resmi kami agar tidak ketinggalan cerita.": [
      "Halaqah, classroom moments, achievements, and admissions updates — follow our official accounts so you never miss a story.",
      "حلقات القرآن ولحظات الفصول والإنجازات وأخبار التسجيل — تابع حساباتنا الرسمية لتبقى على اطلاع دائم.",
      "诵读圈、课堂瞬间、学生荣誉与招生动态——关注我们的官方账号，不错过每一个精彩故事。",
      "할라카, 수업 현장, 수상 소식, 입학 정보까지 — 공식 계정을 팔로우해 생생한 소식을 받아보세요.",
      "ハルカ、授業風景、生徒の実績、出願情報まで、公式アカウントで最新情報をお届けします。",
      "Халакат, моменты на уроках, достижения и новости приёма — подпишитесь на наши официальные аккаунты.",
      "Halaqah, moments en classe, réussites et actualités d'admission — suivez nos comptes officiels.",
      "Halaqah, momentos en clase, logros y noticias de admisión — sigue nuestras cuentas oficiales."
    ],
    "Profil langsung": ["Live profile", "ملف مباشر", "实时主页", "실시간 프로필", "公式プロフィール", "Официальный профиль", "Profil en direct", "Perfil en vivo"],
    "Foto & reels": ["Photos & reels", "صور وريلز", "图文与短视频", "사진 및 릴스", "写真・リール", "Фото и reels", "Photos & reels", "Fotos y reels"],
    "pengikut": ["followers", "متابع", "位关注者", "팔로워", "フォロワー", "подписчиков", "abonnés", "seguidores"],
    "Video singkat": ["Short videos", "فيديوهات قصيرة", "短视频", "쇼츠 영상", "ショート動画", "Короткие видео", "Vidéos courtes", "Videos cortos"],
    "Komunitas pendidikan Islam yang berdedikasi menumbuhkan iman, memajukan ilmu, dan membentuk generasi unggul.": [
      "An Islamic education community dedicated to nurturing faith, advancing knowledge, and shaping an outstanding generation.",
      "مجتمع تعليمي إسلامي يكرّس جهوده لغرس الإيمان وتطوير العلم وبناء جيل متميز.",
      "致力于培育信仰、推进学术、塑造卓越新一代的伊斯兰教育共同体。",
      "신앙을 키우고 지식을 발전시키며 탁월한 세대를 세우는 이슬람 교육 공동체입니다.",
      "信仰を育み、知を進め、次世代を築くイスラーム教育コミュニティです。",
      "Исламское образовательное сообщество, посвящённое укреплению веры, развитию знаний и воспитанию выдающегося поколения.",
      "Une communauté éducative islamique dédiée à cultiver la foi, faire progresser le savoir et former une génération d'excellence.",
      "Una comunidad educativa islámica dedicada a cultivar la fe, impulsar el conocimiento y formar una generación sobresaliente."
    ],
    "Sekolah": ["School", "المدرسة", "学校", "학교", "学校案内", "Школа", "L'école", "Escuela"],
    "Tentang Kami": ["About Us", "من نحن", "关于我们", "학교 소개", "私たちについて", "О нас", "À propos", "Nosotros"],
    "Program Akademik": ["Academic Programs", "البرامج الأكاديمية", "学术课程", "학업 프로그램", "教育プログラム", "Учебные программы", "Programmes académiques", "Programas Académicos"],
    "Kampus Kami": ["Our Campuses", "فروعنا", "我们的校区", "캠퍼스 안내", "キャンパス一覧", "Наши кампусы", "Nos campus", "Nuestros Campus"],
    "Terhubung": ["Connect", "تواصل معنا", "联系我们", "연결", "つながる", "Связаться", "Contact", "Conectar"],
    "Berita & Acara": ["News & Events", "الأخبار والفعاليات", "新闻与活动", "소식 및 행사", "ニュース・イベント", "Новости и события", "Actualités & Événements", "Noticias y Eventos"],
    "Hubungi Kami": ["Contact Us", "اتصل بنا", "联系我们", "문의하기", "お問い合わせ", "Связаться с нами", "Nous contacter", "Contáctanos"],
    "· Hak cipta dilindungi.": ["· All rights reserved.", "· جميع الحقوق محفوظة.", "· 保留所有权利。", "· 모든 권리 보유.", "· All rights reserved.", "· Все права защищены.", "· Tous droits réservés.", "· Todos los derechos reservados."],
    "Berlandaskan Iman, Melangkah Menuju Keunggulan.": ["Grounded in Faith, Striding Toward Excellence.", "على أساس الإيمان، نخطو نحو التميز.", "立足信仰，迈向卓越。", "신앙을 바탕으로 탁월함을 향해.", "信仰に根ざし、卓越へ歩む。", "Опираясь на веру, шагаем к совершенству.", "Ancrés dans la foi, en marche vers l'excellence.", "Basados en la fe, avanzando hacia la excelencia."],
    "Kebijakan Privasi": ["Privacy Policy", "سياسة الخصوصية", "隐私政策", "개인정보처리방침", "プライバシーポリシー", "Политика конфиденциальности", "Politique de confidentialité", "Política de Privacidad"],
    "Ketentuan Layanan": ["Terms of Service", "شروط الخدمة", "服务条款", "이용약관", "利用規約", "Условия использования", "Conditions d'utilisation", "Términos de Servicio"],
    "PENGALAMAN": ["EXPERIENCE", "التجربة", "体验", "경험", "体験", "ОПЫТ", "EXPÉRIENCE", "EXPERIENCIA"],
    "KOMITMEN": ["COMMITMENT", "الالتزام", "承诺", "가치", "理念", "ЦЕННОСТИ", "ENGAGEMENT", "COMPROMISO"],
    "PERJALANAN": ["JOURNEY", "الرحلة", "旅程", "여정", "歩み", "ПУТЬ", "PARCOURS", "RECORRIDO"],
    "ALUR SPMB": ["ADMISSIONS", "مسار التسجيل", "招生流程", "입학 절차", "出願フロー", "ПРИЁМ", "ADMISSIONS", "ADMISIONES"],
    "KALDIK": ["CALENDAR", "التقويم", "校历", "학사일정", "年間予定", "КАЛЕНДАРЬ", "CALENDRIER", "CALENDARIO"],

    /* Quick Check & SPMB Dynamic UI */
    "Lihat alur & biaya": ["View flow & fees", "عرض المسار والرسوم", "查看流程与学费", "절차 및 학비 보기", "手順と学費を見る", "Этапы и стоимость", "Voir parcours & frais", "Ver proceso y costos"],
    "Ganti kampus": ["Change campus", "تغيير الفرع", "更换校区", "캠퍼스 변경", "キャンパスを変更", "Сменить кампус", "Changer de campus", "Cambiar campus"],
    "Lihat di peta": ["View on map", "عرض على الخريطة", "在地图上查看", "지도에서 보기", "地図で見る", "Показать на карте", "Voir sur la carte", "Ver en el mapa"],
    "Lihat di peta →": ["View on map →", "عرض على الخريطة ←", "在地图上查看 →", "지도에서 보기 →", "地図で見る →", "Показать на карте →", "Voir sur la carte →", "Ver en el mapa →"],
    "Jenjang Pendidikan": ["Education Level", "المرحلة التعليمية", "教育阶段", "교육 과정", "教育課程", "Ступень обучения", "Niveau scolaire", "Nivel Educativo"],
    "Program Sekolah": ["School Program", "البرنامج المدرسي", "课程模式", "학교 프로그램", "学校プログラム", "Программа школы", "Programme scolaire", "Programa Escolar"],
    "Kategori Siswa": ["Student Category", "فئة الطلاب", "学生类别", "학생 구분", "生徒区分", "Категория учеников", "Catégorie d'élèves", "Categoría de Alumnos"],
    "Ikhwan · putra": ["Boys · Ikhwan", "بنين · إخوان", "男生 · Ikhwan", "남학생 · 이크완", "男子 · イフワン", "Мальчики · Ихван", "Garçons · Ikhwan", "Niños · Ikhwan"],
    "Akhwat · putri": ["Girls · Akhwat", "بنات · أخوات", "女生 · Akhwat", "여학생 · 아크왓", "女子 · アフワット", "Девочки · Ахват", "Filles · Akhwat", "Niñas · Akhwat"],
    "Data Calon Siswa": ["Applicant Details", "بيانات الطالب", "申请人信息", "지원자 정보", "出願者情報", "Данные ученика", "Dossier de l'élève", "Datos del Aspirante"],
    "Tes Seleksi": ["Entrance Assessment", "اختبار القبول", "入学测评", "입학 평가", "入学選考", "Вступительный тест", "Test d'admission", "Prueba de Admisión"],
    "Daftar Ulang": ["Re-enrollment", "إعادة التسجيل", "注册入学", "최종 등록", "入学手続き", "Зачисление", "Inscription finale", "Matrícula Final"],
    "Diskon uang masuk untuk 100 pendaftar pertama (S&K berlaku)": [
      "Enrollment fee discount for the first 100 applicants (T&Cs apply)",
      "خصم رسوم التسجيل لأول 100 متقدم (تُطبق الشروط والأحكام)",
      "前100名报名者享入学费优惠（适用条款）",
      "선착순 100명 입학금 할인 (약관 적용)",
      "先着100名様 入学金割引（諸条件あり）",
      "Скидка на вступительный взнос для первых 100 заявителей",
      "Réduction sur les frais d'inscription pour les 100 premiers inscrits",
      "Descuento en matrícula para los primeros 100 inscritos (aplican T&C)"
    ],
    "Setiap kampus melayani jenjang dan program yang berbeda. Memilih kampus akan menyesuaikan semua tahap berikutnya.": [
      "Each campus serves different levels and programs. Choosing a campus adjusts all following steps.",
      "يخدم كل فرع مراحل وبرامج مختلفة. اختيار الفرع يضبط جميع المراحل التالية.",
      "各校区开设的学段与课程不同，选择校区将自动匹配后续步骤。",
      "캠퍼스마다 운영하는 학급과 프로그램이 다릅니다. 캠퍼스를 선택하면 다음 단계가 자동 조정됩니다.",
      "キャンパスごとに開講学年・コースが異なります。選択に応じて後続ステップが更新されます。",
      "Каждый кампус предлагает свои ступени и программы. Выбор кампуса обновит все дальнейшие шаги.",
      "Chaque campus propose des niveaux et programmes distincts. Votre choix adapte toutes les étapes suivantes.",
      "Cada campus ofrece distintos niveles y programas. Al elegir uno se ajustan los pasos siguientes."
    ],
    "Uang masuk PG sudah termasuk sampai TK A dan TK B (TK A dan TK B tidak ada uang masuk lagi).": [
      "Playgroup enrollment fee covers through KG A and KG B (no additional enrollment fee for KG A & KG B).",
      "رسوم دخول التمهيدي تشمل الروضة الأولى والثانية دون رسوم دخول إضافية.",
      "托班入学费已包含幼儿园小班与大班，无需重复缴纳。",
      "유아부(PG) 입학금은 유치원 K1·K2까지 포함됩니다.",
      "プレ入学金は幼稚園K1・K2まで含まれます（追加の入学金不要）。",
      "Вступительный взнос PG включает KG A и KG B без доплат.",
      "Les frais de crèche incluent la maternelle KG A et KG B sans frais supplémentaires.",
      "La matrícula de Playgroup cubre hasta TK A y TK B sin costo adicional."
    ],
    "Uang masuk TK A sudah termasuk sampai TK B (TK B tidak ada uang masuk lagi).": [
      "KG A enrollment fee covers through KG B (no additional enrollment fee for KG B).",
      "رسوم دخول الروضة الأولى تشمل الروضة الثانية دون رسوم إضافية.",
      "幼儿园小班入学费已包含大班，无需另缴。",
      "유치원 K1 입학금은 K2까지 포함됩니다.",
      "幼稚園K1入学金はK2まで含まれます。",
      "Вступительный взнос KG A включает KG B без доплат.",
      "Les frais de KG A couvrent aussi KG B sans frais supplémentaires.",
      "La matrícula de TK A incluye TK B sin pago adicional."
    ],
    "Uang masuk ini berlaku untuk pendaftar baru yang langsung masuk TK B.": [
      "This enrollment fee applies to new applicants entering KG B directly.",
      "تنطبق هذه الرسوم على المتقدمين الجدد الملتحقين مباشرة بالروضة الثانية.",
      "该入学费适用于直接入读幼儿园大班的新生。",
      "이 입학금은 유치원 K2로 바로 입학하는 신입생에게 적용됩니다.",
      "この入学金はK2へ直接入学する新入生に適用されます。",
      "Этот взнос действует для поступающих сразу в KG B.",
      "Ces frais s'appliquent aux nouveaux élèves entrant directement en KG B.",
      "Esta matrícula aplica a nuevos ingresos directos a TK B."
    ],
    "Siswa pindahan (kelas lain) memiliki uang masuk berbeda — tim admisi akan mengonfirmasinya.": [
      "Transfer students (other grades) have different enrollment fees — our admissions team will confirm.",
      "للطلاب المحولين رسوم دخول مختلفة وسيؤكدها فريق القبول.",
      "转学生（其他年级）入学费有所不同，由招生团队确认。",
      "전학생(타 학년)은 입학금이 다르며 입학처에서 안내해 드립니다.",
      "編入生（他学年）は入学金が異なります。入学担当よりご案内します。",
      "Для переходящих учеников действуют иные взносы — уточнит приёмная комиссия.",
      "Les élèves en transfert ont des frais distincts, confirmés par l'équipe d'admission.",
      "Los estudiantes de traslado tienen tarifas distintas, confirmadas por admisiones."
    ],
    "Belajar di kampus dari pagi hingga sore; siswa pulang setiap hari.": [
      "On-campus learning from morning to afternoon; students return home daily.",
      "الدراسة في المدرسة من الصباح حتى العصر مع العودة للمنزل يومياً.",
      "早出晚归全日制在校学习，学生每日回家。",
      "아침부터 오후까지 캠퍼스에서 수업하며 매일 귀가합니다.",
      "朝から夕方までキャンパスで学び、毎日帰宅します。",
      "Обучение в кампусе с утра до вечера, ученики возвращаются домой каждый день.",
      "Cours sur le campus du matin à l'après-midi ; retour à la maison chaque jour.",
      "Clases en el campus de la mañana a la tarde; regreso diario a casa."
    ],
    "Biaya sudah termasuk keasramaan: konsumsi, laundry, operasional asrama, dan bimbingan musyrif.": [
      "Fees include boarding facilities: meals, laundry, dormitory operations, and mentor supervision.",
      "تشمل الرسوم السكن الداخلي: الوجبات والغسيل وإدارة السكن وإشراف المشرفين.",
      "费用已含寄宿服务：餐饮、洗衣、宿舍管理及导师陪伴。",
      "기숙사비 포함: 식사, 세탁, 기숙사 운영 및 사감 지도.",
      "学費には寄宿費（食事・洗濯・寮運営・指導員サポート）が含まれます。",
      "В стоимость включён пансион: питание, стирка, проживание и наставничество.",
      "Les frais incluent l'internat : repas, blanchisserie, hébergement et encadrement.",
      "Los costos incluyen internado: alimentación, lavandería, residencia y tutoría."
    ],
    "Kuota dan kelas Ikhwan dan Akhwat diatur terpisah.": [
      "Quotas and classes for Boys (Ikhwan) and Girls (Akhwat) are managed separately.",
      "يتم تنظيم المقاعد والفصول للبنين والبنات بشكل منفصل.",
      "男生部与女生部的名额与班级独立设置。",
      "남학생(이크완)과 여학생(아크왓)의 정원과 학급은 별도로 운영됩니다.",
      "男子（イフワン）と女子（アフワット）の定員・クラスは別々に編成されます。",
      "Квоты и классы для мальчиков и девочек организованы раздельно.",
      "Les places et classes garçons et filles sont gérées séparément.",
      "Los cupos y aulas para niños y niñas se gestionan por separado."
    ],
    "Program untuk pilihan ini dikonfirmasi oleh tim admisi.": [
      "Programs for this selection are confirmed by the admissions team.",
      "يتم تأكيد البرامج لهذا الاختيار عبر فريق القبول.",
      "该选项对应的课程将由招生团队确认。",
      "선택하신 과정의 프로그램은 입학처에서 확인해 드립니다.",
      "この選択のコース詳細は入学担当よりご案内します。",
      "Программы для этого выбора подтверждает приёмная комиссия.",
      "Les programmes pour ce choix sont confirmés par l'équipe d'admission.",
      "Los programas para esta opción los confirma el equipo de admisiones."
    ],
    "Tes seleksi sesuai jenjang. Jadwal dan materinya diinformasikan tim admisi setelah pendaftaran.": [
      "Entrance assessment tailored by level. Schedule and topics are shared after registration.",
      "اختبار قبول حسب المرحلة، ويُبلغ فريق القبول بالموعد والمواد بعد التسجيل.",
      "按学段安排入学测评，报名后由招生团队通知时间与内容。",
      "학급별 입학 평가가 진행되며, 접수 후 일정과 범위를 안내합니다.",
      "学年別の入学選考を実施します。日程と内容は出願後にご案内します。",
      "Вступительный тест по уровню; расписание и темы сообщат после регистрации.",
      "Test d'admission adapté au niveau. Dates et contenu communiqués après inscription.",
      "Evaluación según nivel; admisiones informará fecha y temario tras el registro."
    ],
    "Daftar ulang: uang pangkal dibayarkan penuh atau bertahap sesuai nominal dan jadwal yang ditentukan, melalui virtual account yang dikonfirmasi Tim Finance. Biaya buku dan seragam insya Allah diumumkan Maret 2027.": [
      "Re-enrollment: enrollment fee is paid in full or installments via official virtual account confirmed by Finance. Book & uniform fees will be announced in March 2027.",
      "إعادة التسجيل: تُسدد رسوم الدخول كاملة أو على دفعات عبر الحساب الافتراضي المعتمد من المالية. تُعلن رسوم الكتب والزي في مارس 2027.",
      "最终注册：入学费可全额或分期通过财务确认的虚拟账户缴纳。教材与校服费用预计于2027年3月公布。",
      "최종 등록: 재무팀이 안내한 가상계좌로 입학금을 일시불 또는 분할 납부합니다. 교재·교복비는 2027년 3월 공지 예정입니다.",
      "入学手続き：経理確認済みの専用口座へ入学金を一括または分割で納入。教材・制服費は2027年3月発表予定です。",
      "Зачисление: взнос оплачивается полностью или частями на виртуальный счёт. Стоимость учебников и формы объявят в марте 2027.",
      "Inscription finale : paiement intégral ou échelonné par compte virtuel confirmé par la finance. Livres et uniformes annoncés en mars 2027.",
      "Matrícula final: pago total o en cuotas vía cuenta virtual confirmada por Finanzas. Libros y uniformes se anunciarán en marzo de 2027."
    ],
    "Simulasi biaya": ["Fee simulation", "محاكاة الرسوم", "学费模拟", "학비 시뮬레이션", "学費シミュレーション", "Расчёт стоимости", "Simulation des frais", "Simulación de costos"],
    "Formulir": ["Registration form", "استمارة التسجيل", "报名表费用", "원서비", "出願料", "Регистрационный взнос", "Frais de dossier", "Formulario"],
    "Uang pangkal": ["Enrollment fee", "رسوم التسجيل", "入学费", "입학금", "入学金", "Вступительный взнос", "Frais d'inscription", "Matrícula"],
    "Pembayaran awal": ["Initial payment", "الدفعة الأولى", "首期缴费", "초기 납부액", "初回納入金", "Первоначальный платёж", "Paiement initial", "Pago inicial"],
    "IWB / SPP bulanan": ["Monthly tuition (SPP)", "الرسوم الشهرية", "月度学费", "월 수업료", "月額授業料", "Ежемесячное обучение", "Scolarité mensuelle", "Mensualidad (SPP)"],
    "bulan": ["month", "شهر", "月", "월", "月", "мес.", "mois", "mes"],
    "Dana Kegiatan Siswa (DKS)": ["Student Activity Fund (DKS)", "رسوم الأنشطة الطلابية", "学生活动费", "학생 활동비", "生徒活動費", "Фонд мероприятий", "Frais d'activités", "Fondo de Actividades"],
    "tahun": ["year", "سنة", "年", "년", "年", "год", "an", "año"],
    "Iuran Wajib Tahunan (IWT)": ["Annual Fee (IWT)", "الرسوم السنوية", "年度固定费", "연간 의무 납부금", "年次納付金", "Ежегодный взнос", "Cotisation annuelle", "Cuota Anual"],
    "setiap kenaikan kelas": ["each grade promotion", "عند كل ترقية صفية", "每升一年级", "진급 시마다", "進級ごと", "при переходе в следующий класс", "à chaque passage de classe", "en cada cambio de grado"],
    "Estimasi tahun pertama": ["First-year estimate", "تقدير السنة الأولى", "第一学年预估", "1년차 예상 총액", "初年度概算合計", "Оценка за первый год", "Estimation 1re année", "Estimación primer año"],
    "formulir + uang pangkal + 12× SPP + DKS": ["form + enrollment + 12× tuition + activity fund", "الاستمارة + الدخول + 12× شهرية + الأنشطة", "报名费 + 入学费 + 12个月学费 + 活动费", "원서비 + 입학금 + 12개월 수업료 + 활동비", "出願料 + 入学金 + 12ヶ月授業料 + 活動費", "форма + взнос + 12× обучение + фонд", "dossier + inscription + 12× mois + activités", "formulario + matrícula + 12× mes + actividades"],
    "Khusus SD, SPP naik setiap 3 tahun; jenjang lain tidak ada kenaikan SPP.": [
      "For Primary only, tuition adjusts every 3 years; other levels have no tuition increase.",
      "للمرحلة الابتدائية فقط ترتفع الرسوم كل 3 سنوات؛ ولا زيادة لباقي المراحل.",
      "仅小学部每3年微调一次学费，其他学段学费不变。",
      "초등부만 3년마다 수업료가 조정되며, 다른 학급은 인상이 없습니다.",
      "小学部のみ3年ごとに授業料改定あり。他学年は据え置きです。",
      "Только в начальной школе оплата пересматривается раз в 3 года; на остальных ступенях без повышения.",
      "En primaire uniquement, la scolarité évolue tous les 3 ans ; tarif fixe pour les autres niveaux.",
      "Solo en primaria la mensualidad sube cada 3 años; sin aumentos en otros niveles."
    ],
    "Estimasi dari Price List SPMB resmi Tahun Pelajaran 2027/2028. Belum termasuk SPP bulan Juli, buku, dan seragam. Angka akhir dikonfirmasi tim admisi.": [
      "Estimated from the official 2027/2028 Admissions Price List. Excludes July tuition, books, and uniforms. Final figures are confirmed by admissions.",
      "تقدير وفق قائمة أسعار القبول الرسمية 2027/2028. لا يشمل رسوم يوليو والكتب والزي. تُؤكد الأرقام النهائية من فريق القبول.",
      "基于2027/2028官方学费表估算，不含7月学费、教材与校服。最终金额以招生处确认为准。",
      "2027/2028 공식 학비표 기준 예상치입니다. 7월 수업료·교재·교복 미포함이며 최종 금액은 입학처에서 확인합니다.",
      "2027/2028年度公式料金表に基づく概算です（7月分授業料・教材・制服除く）。最終金額は入学担当が確定します。",
      "Расчёт по официальному прайс-листу 2027/2028. Без учёта июля, учебников и формы. Итог подтверждает приёмная комиссия.",
      "Estimation basée sur la grille officielle 2027/2028. Hors juillet, livres et uniformes. Montants confirmés par les admissions.",
      "Estimación según lista oficial 2027/2028. No incluye julio, libros ni uniformes. Cifra final confirmada por admisiones."
    ],
    "Daftar sekarang": ["Apply now", "سجّل الآن", "立即报名", "지금 신청", "今すぐ出願", "Подать заявку", "S'inscrire maintenant", "Inscribirse ahora"],
    "Sesuai pilihan": ["Matches selection", "يطابق اختيارك", "符合筛选", "선택 조건 일치", "条件に一致", "Подходит под выбор", "Correspond au choix", "Coincide con tu selección"],
    "Program & biaya": ["Programs & fees", "البرامج والرسوم", "课程与学费", "프로그램 및 학비", "コース・学費", "Программы и стоимость", "Programmes & frais", "Programas y costos"],
    "SPP / bulan": ["Tuition / mo", "الرسوم / شهر", "月学费", "월 수업료", "月額授業料", "Оплата / мес.", "Scolarité / mois", "Mensualidad"],
    "Pilih kampus ini": ["Choose this campus", "اختر هذا الفرع", "选择此校区", "이 캠퍼스 선택", "このキャンパスを選ぶ", "Выбрать этот кампус", "Choisir ce campus", "Elegir este campus"],
    "Kampus terdekat": ["Nearest campuses", "أقرب الفروع", "最近校区", "가장 가까운 캠퍼스", "最寄りのキャンパス", "Ближайшие кампусы", "Campus les plus proches", "Campus más cercanos"],
    "Unduh price list (PDF)": ["Download price list (PDF)", "تحميل قائمة الأسعار (PDF)", "下载学费表 (PDF)", "학비표 다운로드 (PDF)", "料金表をダウンロード (PDF)", "Скачать прайс-лист (PDF)", "Télécharger les tarifs (PDF)", "Descargar lista de precios (PDF)"],
    "Rute": ["Directions", "الاتجاهات", "路线导航", "길찾기", "ルート案内", "Маршрут", "Itinéraire", "Cómo llegar"],
    "Biaya: hubungi admisi": ["Fees: contact admissions", "الرسوم: تواصل مع القبول", "学费请咨询招生处", "학비: 입학처 문의", "学費：入学担当へお問い合わせ", "Стоимость: уточняйте", "Frais : contacter les admissions", "Costos: contactar admisiones"],
    "Mencari lokasi…": ["Locating…", "جارٍ تحديد الموقع…", "正在定位…", "위치 확인 중…", "位置を取得中…", "Определение местоположения…", "Localisation…", "Buscando ubicación…"],
    "Lokasi tidak tersedia — jarak dihitung dari Jakarta.": [
      "Location unavailable — distances measured from Jakarta.",
      "الموقع غير متاح — تُحسب المسافة من جاكرتا.",
      "无法获取位置，距离以雅加达为基准。",
      "위치를 사용할 수 없어 자카르타 기준으로 거리를 계산합니다.",
      "位置情報が利用できないため、ジャカルタからの距離を表示しています。",
      "Геолокация недоступна — расстояния указаны от Джакарты.",
      "Position indisponible — distances calculées depuis Jakarta.",
      "Ubicación no disponible — distancias calculadas desde Yakarta."
    ],
    "Luar Jabodetabek": ["Outside Greater Jakarta", "خارج جابوديتابك", "大雅加达以外", "자카르타 수도권 외", "ジャカルタ圏外", "За пределами Джакарты", "Hors Grand Jakarta", "Fuera de Gran Yakarta"],
    "Geser untuk menjelajah": ["Drag to explore", "اسحب للاستكشاف", "拖动探索", "드래그하여 탐색", "ドラッグして探索", "Перетащите для обзора", "Glisser pour explorer", "Arrastra para explorar"],
    "Dipilih": ["Selected", "المختار", "已选", "선택됨", "選択中", "Выбрано", "Sélectionné", "Seleccionado"],
    "Redup = belum sesuai pilihan": ["Dimmed = does not match filter", "باهت = لا يطابق الاختيار", "变暗 = 不符合当前筛选", "흐림 = 선택 조건 불일치", "薄表示 = 条件に不一致", "Тусклый = не подходит", "Atténué = hors sélection", "Atenuado = no coincide"],

    /* Sehari di AL-WILDAN (#journey) */
    "Jadwal lengkap": ["Full schedule", "الجدول الكامل", "完整日程", "전체 시간표", "全スケジュール", "Полное расписание", "Emploi du temps", "Horario completo"],
    "Fullday School": ["Fullday School", "المدرسة النهارية", "全日制学校", "풀데이 스쿨", "フルデイ校", "Дневная школа", "École de jour", "Jornada Completa"],
    "Boarding School": ["Boarding School", "المدرسة الداخلية", "寄宿制学校", "기숙 학교", "寄宿制学校", "Школа-пансион", "Internat", "Internado"],
    "Senin": ["Monday", "الاثنين", "周一", "월요일", "月曜日", "Понедельник", "Lundi", "Lunes"],
    "Selasa": ["Tuesday", "الثلاثاء", "周二", "화요일", "火曜日", "Вторник", "Mardi", "Martes"],
    "Rabu": ["Wednesday", "الأربعاء", "周三", "수요일", "水曜日", "Среда", "Mercredi", "Miércoles"],
    "Kamis": ["Thursday", "الخميس", "周四", "목요일", "木曜日", "Четверг", "Jeudi", "Jueves"],
    "Jumat": ["Friday", "الجمعة", "周五", "금요일", "金曜日", "Пятница", "Vendredi", "Viernes"],
    "Sabtu": ["Saturday", "السبت", "周六", "토요일", "土曜日", "Суббота", "Samedi", "Sábado"],
    "Ahad": ["Sunday", "الأحد", "周日", "일요일", "日曜日", "Воскресенье", "Dimanche", "Domingo"],
    "Senin–Kamis": ["Mon–Thu", "الاثنين–الخميس", "周一至周四", "월–목", "月〜木", "Пн–Чт", "Lun–Jeu", "Lun–Jue"],
    "Ibadah & shalat": ["Worship & prayer", "العبادة والصلاة", "礼拜与祈祷", "예배 및 기도", "礼拝・祈り", "Молитва", "Prière", "Oración"],
    "Belajar": ["Learning", "التعلّم", "课堂学习", "수업", "学習", "Учёба", "Cours", "Estudio"],
    "Makan": ["Meals", "الوجبات", "用餐", "식사", "食事", "Питание", "Repas", "Comidas"],
    "Olahraga & bimbel": ["Sport & tutoring", "الرياضة والدروس", "体育与辅导", "운동 및 보충", "運動・補習", "Спорт и занятия", "Sport & soutien", "Deporte y tutoría"],
    "Pembinaan & kemandirian": ["Mentoring & independence", "التوجيه والاستقلالية", "品格与自立", "인성 및 자립", "指導・自立", "Наставничество", "Encadrement", "Formación"],
    "Keluarga": ["Family", "الأسرة", "家庭时光", "가족", "家族", "Семья", "Famille", "Familia"],
    "Istirahat & bersih diri": ["Rest & self-care", "الراحة والنظافة", "休息与整理", "휴식 및 정리", "休息・身支度", "Отдых", "Repos", "Descanso"],
    "Di rumah bersama keluarga": ["At home with the family", "في البيت مع الأسرة", "在家与家人共度", "가족과 함께 집에서", "自宅で家族と過ごす", "Дома с семьёй", "À la maison en famille", "En casa con la familia"],
    "Sekolah dimulai pukul 07.00. Anak berangkat dari rumah dan pulang di sore hari.": [
      "School starts at 07:00. Children leave home in the morning and return in the afternoon.",
      "يبدأ الدوام الساعة 07:00، ويعود الطفل إلى البيت عصراً.",
      "学校于07:00开始上课，孩子早出晚归。",
      "수업은 07:00에 시작하며 오후에 귀가합니다.",
      "登校は07:00から。夕方に帰宅します。",
      "Занятия начинаются в 07:00; ученики возвращаются домой вечером.",
      "L'école commence à 07h00 ; les élèves rentrent à la maison l'après-midi.",
      "Las clases inician a las 07:00; los alumnos regresan a casa por la tarde."
    ],
    "Upacara & sesi wali kelas": ["Flag ceremony & homeroom", "تحية العلم ولقاء مربي الفصل", "升旗仪式与班会", "조회 및 담임 시간", "朝礼・ホームルーム", "Линейка и классный час", "Cérémonie & classe", "Ceremonia y tutoría"],
    "Dzikir pagi & sesi wali kelas": ["Morning dhikr & homeroom", "أذكار الصباح ولقاء مربي الفصل", "晨诵与班会", "아침 묵상 및 담임 시간", "朝の祈り・ホームルーム", "Утренний зикр и классный час", "Dhikr du matin & classe", "Dhikr matutino y tutoría"],
    "Istirahat & shalat Dhuha": ["Break & Duha prayer", "استراحة وصلاة الضحى", "课间休息与杜哈礼拜", "휴식 및 두하 기도", "休憩・ドゥハー礼拝", "Перемена и молитва Духа", "Pause & prière Duha", "Descanso y oración Duha"],
    "Shalat Dzuhur berjamaah & istirahat siang": ["Congregational Dhuhr & lunch break", "صلاة الظهر جماعة واستراحة الغداء", "晌礼与午休", "점심 기도 및 휴식", "ズフル礼拝・昼休み", "Молитва Зухр и обед", "Prière Dhuhr & pause déjeuner", "Oración Dhuhr y almuerzo"],
    "Sesi wali kelas penutup": ["Closing homeroom", "لقاء الختام مع مربي الفصل", "放学前班会", "하교 전 담임 시간", "帰りのホームルーム", "Итоговый классный час", "Bilan de fin de journée", "Cierre con el tutor"],
    "Pulang, waktu bersama keluarga": ["Home time with the family", "العودة إلى البيت ووقت الأسرة", "放学回家与家人共度", "하교 및 가족 시간", "下校・家族との時間", "Дорога домой, время с семьёй", "Retour à la maison en famille", "Regreso a casa en familia"],
    "Anak kembali ke rumah. Waktu terbaik untuk menanyakan pelajaran hari ini.": [
      "Children head home. A great moment to ask about today's lessons.",
      "يعود الطفل إلى البيت، وهو أنسب وقت لسؤاله عن دروس اليوم.",
      "孩子放学回家，是交流今日所学的好时光。",
      "아이가 집으로 돌아오는 시간, 오늘 배운 내용을 나누기 좋습니다.",
      "帰宅の時間。今日の学びを親子で振り返る絶好のひとときです。",
      "Ученики возвращаются домой — лучшее время обсудить уроки дня.",
      "Les enfants rentrent : le moment idéal pour parler de la journée.",
      "Los niños vuelven a casa; momento ideal para hablar sobre las clases."
    ],

    /* Kaldik (#kaldik) Dynamic Labels & Key Events */
    "Hari ini": ["Today", "اليوم", "今天", "오늘", "今日", "Сегодня", "Aujourd'hui", "Hoy"],
    "Ke hari ini": ["Jump to today", "إلى اليوم", "跳转到今天", "오늘로 이동", "今日へ移動", "К сегодняшнему дню", "Aller à aujourd'hui", "Ir a hoy"],
    "Libur": ["Holiday", "عطلة", "假期", "휴일", "休日", "Каникулы", "Vacances", "Feriado"],
    "Juga bulan ini": ["Also this month", "أيضاً هذا الشهر", "本月其他日程", "이달의 기타 일정", "今月のその他の行事", "Также в этом месяце", "Aussi ce mois-ci", "También este mes"],
    "Rutin": ["Routine", "روتيني", "常规", "정기", "定期", "Регулярно", "Régulier", "Rutina"],
    "Tidak ada agenda siswa bulan ini.": ["No student events this month.", "لا توجد فعاليات هذا الشهر.", "本月无学生日程。", "이달의 학생 일정이 없습니다.", "今月の生徒行事はありません。", "В этом месяце событий нет.", "Aucun événement ce mois-ci.", "Sin eventos este mes."],
    "sedang berlangsung": ["in progress", "جارٍ الآن", "进行中", "진행 중", "開催中", "идёт сейчас", "en cours", "en curso"],
    "kemarin": ["yesterday", "أمس", "昨天", "어제", "昨日", "вчера", "hier", "ayer"],
    "besok": ["tomorrow", "غداً", "明天", "내일", "明日", "завтра", "demain", "mañana"],
    "Hari Pertama KBM 2026-2027": ["First Day of School 2026–2027", "أول يوم دراسي 2026-2027", "2026–2027学年开学日", "2026-2027 개학일", "2026-2027年度 始業日", "Первый учебный день 2026–2027", "Rentrée scolaire 2026-2027", "Primer día de clases 2026-2027"],
    "Libur Semester 2": ["Semester 2 Break", "عطلة الفصل الثاني", "第二学期假期", "2학기 방학", "2学期休み", "Каникулы 2-го семестра", "Vacances du 2e semestre", "Vacaciones Semestre 2"],
    "Libur Semester 1": ["Semester 1 Break", "عطلة الفصل الأول", "第一学期假期", "1학기 방학", "1学期休み", "Каникулы 1-го семестра", "Vacances du 1er semestre", "Vacaciones Semestre 1"],
    "Sosialisasi Program Sekolah & Goes to Campus": ["School Program Briefing & Goes to Campus", "التعريف ببرامج المدرسة وزيارة الجامعات", "学校课程说明会与名校行", "학교 프로그램 안내 및 캠퍼스 탐방", "学校説明会・大学訪問", "Презентация программ и визиты в вузы", "Présentation des programmes & visites", "Presentación de programas y visitas"],
    "Upacara Hari Kemerdekaan RI": ["Independence Day Ceremony", "احتفال يوم الاستقلال", "独立日升旗仪式", "독립기념일 행사", "独立記念日式典", "Церемония Дня независимости", "Cérémonie de l'Indépendance", "Ceremonia del Día de la Independencia"],
    "Agenda Lomba Hari Kemerdekaan RI": ["Independence Day Competitions", "مسابقات يوم الاستقلال", "独立日校园竞赛", "독립기념일 경연", "独立記念日イベント", "Конкурсы ко Дню независимости", "Concours de l'Indépendance", "Concursos de Independencia"],
    "Awal Pendalaman Materi Kelas 6, 9, 12": ["Exam Prep Kickoff (Grades 6, 9, 12)", "بداية المراجعة المكثفة للصفوف 6 و9 و12", "6/9/12年级升学强化启动", "6·9·12학년 심화 학습 시작", "6・9・12年生 受験対策開始", "Старт подготовки выпускных классов", "Début des révisions (classes 6, 9, 12)", "Inicio de preparación (Grados 6, 9, 12)"],
    "Asesmen Sumatif Tengah Semester (ASTS) 1": ["Mid-Semester 1 Assessment (ASTS 1)", "اختبارات منتصف الفصل الأول", "第一学期期中测评", "1학기 중간 평가", "1学期中間評価", "Промежуточная аттестация 1", "Évaluation mi-semestre 1", "Evaluación Parcial 1"],
    "Asesmen Sumatif Tengah Semester (ASTS)": ["Mid-Semester Assessment (ASTS)", "اختبارات منتصف الفصل", "期中综合测评", "중간 평가", "中間評価", "Промежуточная аттестация", "Évaluation mi-semestre", "Evaluación Parcial"],
    "Asesmen Sumatif Akhir Semester (ASAS)": ["End-of-Semester Assessment (ASAS)", "اختبارات نهاية الفصل الأول", "期末综合测评", "기말 평가", "期末評価", "Итоговая аттестация семестра", "Évaluation de fin de semestre", "Evaluación Final de Semestre"],
    "Remedial, Pengayaan, & Ujian Susulan": ["Remedial, Enrichment & Make-up Exams", "الدروس التقويمية والاختبارات التكميلية", "补考与拓展强化", "보충·심화 및 추가 시험", "補習・発展学習・追試験", "Пересдачи и дополнительные занятия", "Rattrapages & approfondissement", "Nivelación y exámenes de recuperación"],
    "Wisuda Akbar Tahfizh Al-Qur'an": ["Grand Qur'an Tahfizh Graduation", "حفل التخرج الكبير لحفظة القرآن", "古兰经背诵盛大毕业典礼", "꾸란 암송 합동 수료식", "クルアーン暗唱大卒業式", "Большой выпускной Тахфиз", "Grande remise des diplômes Tahfizh", "Gran Graduación Tahfizh"],
    "Wisuda Akbar": ["Grand Graduation", "حفل التخرج الكبير", "盛大毕业典礼", "합동 졸업식", "合同卒業式", "Большой выпускной", "Grande cérémonie de remise des diplômes", "Gran Graduación"],
    "Rumah Tahfizh 1": ["Tahfizh Camp 1", "مخيم التحفيظ 1", "经典诵读营 1", "타흐피즈 캠프 1", "暗唱キャンプ 1", "Лагерь Тахфиз 1", "Camp Tahfizh 1", "Campamento Tahfizh 1"],
    "Rumah Tahfizh 2": ["Tahfizh Camp 2", "مخيم التحفيظ 2", "经典诵读营 2", "타흐피즈 캠프 2", "暗唱キャンプ 2", "Лагерь Тахфиз 2", "Camp Tahfizh 2", "Campamento Tahfizh 2"],
    "Rumah Tahfizh 3 + Baksos": ["Tahfizh Camp 3 & Charity Drive", "مخيم التحفيظ 3 والعمل الخيري", "经典诵读营 3 与公益活动", "타흐피즈 캠프 3 및 봉사", "暗唱キャンプ 3・社会奉仕", "Лагерь Тахфиз 3 и благотворительность", "Camp Tahfizh 3 & solidarité", "Campamento Tahfizh 3 y obra social"],
    "Rumah Tahfizh 4": ["Tahfizh Camp 4", "مخيم التحفيظ 4", "经典诵读营 4", "타흐피즈 캠프 4", "暗唱キャンプ 4", "Лагерь Тахфиз 4", "Camp Tahfizh 4", "Campamento Tahfizh 4"],
    "Rumah Tahfizh 5 & Ramadhan Berbagi": ["Tahfizh Camp 5 & Ramadan Sharing", "مخيم التحفيظ 5 ورمضان العطاء", "经典诵读营 5 与斋月公益", "타흐피즈 캠프 5 및 라마단 나눔", "暗唱キャンプ 5・ラマダン分かち合い", "Лагерь Тахфиз 5 и благотворительность Рамадана", "Camp Tahfizh 5 & partage du Ramadan", "Campamento Tahfizh 5 y Ramadán Solidario"],
    "Rumah Tahfizh 6": ["Tahfizh Camp 6", "مخيم التحفيظ 6", "经典诵读营 6", "타흐피즈 캠프 6", "暗唱キャンプ 6", "Лагерь Тахфиз 6", "Camp Tahfizh 6", "Campamento Tahfizh 6"],
    "Hari Pertama KBM Semester II": ["First Day of Semester 2", "أول يوم في الفصل الثاني", "第二学期开学日", "2학기 개학일", "2学期始業日", "Первый день 2-го семестра", "Rentrée du 2e semestre", "Primer día del Semestre 2"],
    "Libur Awal Puasa Ramadhan": ["Start of Ramadan Holiday", "عطلة بداية شهر رمضان", "斋月伊始假期", "라마단 시작 휴일", "ラマダン開始休み", "Начало поста Рамадан", "Début du Ramadan", "Inicio del Ramadán"],
    "Libur Itikaf Akhir Ramadhan": ["Late Ramadan I'tikaf Holiday", "عطلة الاعتكاف أواخر رمضان", "斋月末旬静修假期", "라마단 말기 이티카프 휴일", "ラマダン終盤イティカーフ休み", "Каникулы Итикаф в конце Рамадана", "Vacances d'I'tikaf (fin du Ramadan)", "Vacaciones de I'tikaf"],
    "Libur Idul Fitri 1448 H": ["Eid al-Fitr 1448 H Holiday", "عطلة عيد الفطر 1448 هـ", "开斋节假期 (1448H)", "이드 알피트르 1448H 연휴", "イード・アル＝フィトル休暇", "Праздник Ид аль-Фитр 1448", "Vacances de l'Aïd el-Fitr 1448", "Feriado Eid al-Fitr 1448 H"],
    "Libur Pasca Idul Fitri 1448 H": ["Post-Eid Holiday 1448 H", "عطلة ما بعد عيد الفطر", "开斋节后假期", "이드 알피트르 이후 연휴", "イード明け休暇", "Каникулы после Ид аль-Фитр", "Vacances post-Aïd", "Vacaciones post-Eid"],
    "Hari Pertama KBM Pasca Libur Idul Fitri": ["First Day Back After Eid", "العودة للدراسة بعد عيد الفطر", "开斋节后返校日", "이드 연휴 후 첫 등교", "イード明け登校初日", "Первый день после Ид аль-Фитр", "Reprise après l'Aïd", "Regreso a clases tras Eid"],
    "Asesmen Sumatif Akhir Jenjang (ASAJ) SMA": ["Senior High Final Assessment (ASAJ)", "الاختبار النهائي للمرحلة الثانوية", "高中毕业综合测评", "고등부 최종 졸업 평가", "高等部 卒業最終評価", "Итоговая аттестация старшей школы", "Examen final du lycée", "Evaluación Final Bachillerato"],
    "Asesmen Sumatif Akhir Jenjang (ASAJ) SD & SMP": ["Primary & Junior High Final Assessment", "الاختبار النهائي للابتدائية والمتوسطة", "小学与初中毕业测评", "초·중등부 최종 평가", "小学・中学部 最終評価", "Итоговая аттестация начальной и средней школы", "Examen final primaire & collège", "Evaluación Final Primaria y Secundaria"],
    "Asesmen Sumatif Akhir Tahun (ASAT) SD, SMP, dan SMA": ["Year-End Assessment (Grades 1–12)", "اختبارات نهاية العام الدراسي", "学年期末综合测评", "학년말 종합 평가", "学年末最終評価", "Годовая итоговая аттестация", "Évaluation de fin d'année", "Evaluación Final del Año"],
    "Pembagian Rapor STS Semester 2": ["Semester 2 Mid-Term Report Cards", "تسليم تقارير منتصف الفصل الثاني", "第二学期期中成绩单发放", "2학기 중간 성적표 배부", "2学期中間通知表配布", "Выдача табелей (2-й семестр)", "Remise des bulletins (S2)", "Entrega de boletines Semestre 2"],
    "Pembagian Rapor STS Ganjil": ["Semester 1 Mid-Term Report Cards", "تسليم تقارير منتصف الفصل الأول", "第一学期期中成绩单发放", "1학기 중간 성적표 배부", "1学期中間通知表配布", "Выдача табелей (1-й семестр)", "Remise des bulletins (S1)", "Entrega de boletines Semestre 1"],
    "Pembagian Rapor ASAS": ["Semester 1 Report Cards", "تسليم شهادات الفصل الأول", "第一学期期末成绩单", "1학기 기말 성적표 배부", "1学期末通知表配布", "Выдача итоговых табелей", "Bulletins de fin de semestre", "Boletines finales Semestre 1"],
    "Pembagian Rapor ASAT & Kepulangan Siswa Boarding": ["Year-End Reports & Boarding Departure", "تسليم الشهادات السنوية وعودة طلاب الداخلي", "学年成绩单发放与寄宿生离校", "학년말 성적표 및 기숙사 귀가", "学年末通知表・寮生帰省", "Годовые табели и отъезд пансиона", "Bulletins finaux & départ internat", "Boletines finales y salida internado"],
    "Ujian Akhir TIC": ["TIC Final Examinations", "الاختبارات النهائية لمنهج TIC", "TIC 期末综合考试", "TIC 최종 시험", "TIC 最終試験", "Итоговый экзамен TIC", "Examens finaux TIC", "Exámenes Finales TIC"],
    "Graduation Trip kelas 9 (Opsional)": ["Grade 9 Graduation Trip (Optional)", "رحلة تخرج الصف التاسع (اختياري)", "九年级毕业旅行（自选）", "9학년 졸업 여행 (선택)", "9年生 卒業旅行（任意）", "Выпускная поездка 9-го класса", "Voyage de fin d'année (9e)", "Viaje de graduación 9.º grado (opcional)"],
    "Libur Nasional": ["National Holiday", "عطلة وطنية", "国家法定假日", "국경일", "祝日", "Национальный праздник", "Jour férié", "Feriado Nacional"],
    "Kepulangan Siswa Boarding": ["Boarding Students Home Leave", "عودة طلاب الداخلي للمنزل", "寄宿生返家日", "기숙사생 귀가일", "寮生帰省日", "Отъезд учеников пансиона домой", "Retour en famille (internat)", "Salida a casa (internado)"],
    "Kedatangan Siswa Boarding": ["Boarding Students Return", "عودة طلاب الداخلي للسكن", "寄宿生返校日", "기숙사생 복귀일", "寮生帰寮日", "Возвращение учеников пансиона", "Retour à l'internat", "Regreso al internado"],
    "Ujian Praktik": ["Practical Examinations", "الاختبارات العملية", "实践操作考试", "실기 시험", "実技試験", "Практические экзамены", "Examens pratiques", "Exámenes prácticos"],
    "Pembagian Weekly Progress Report": ["Weekly Progress Report", "تقرير التقدم الأسبوعي", "每周学习进度报告", "주간 학습 리포트", "週次学習レポート", "Еженедельный отчёт успеваемости", "Rapport hebdomadaire", "Reporte semanal de progreso"],
    "Idul Adha 1448 H": ["Eid al-Adha 1448 H", "عيد الأضحى 1448 هـ", "宰牲节 (1448H)", "이드 알아드하 1448H", "イード・アル＝アドハー", "Ид аль-Адха 1448", "Aïd el-Adha 1448", "Eid al-Adha 1448 H"],
    "Libur Hari Tasyrik": ["Tashriq Days Holiday", "عطلة أيام التشريق", "泰什里格假期", "타슈리크 휴일", "タシュリーク休暇", "Дни Ташрик (выходные)", "Jours de Tachriq", "Días de Tashriq"],

    /* FAQ Tab Notes */
    "TK AL-WILDAN ISLAMIC SCHOOL 1 GADING SERPONG dan AL-WILDAN ISLAMIC SCHOOL 20 MATARAM. Kampus lain dapat sedikit berbeda.": [
      "Kindergarten at AL-WILDAN 1 Gading Serpong & AL-WILDAN 20 Mataram. Other campuses may vary slightly.",
      "روضة الولدان 1 غادينغ سيربونغ و20 ماتارام. قد تختلف الفروع الأخرى قليلاً.",
      "适用于 AL-WILDAN 1 与 20 校区幼儿园，其他校区可能略有差异。",
      "AL-WILDAN 1·20 캠퍼스 유치부 기준이며 타 캠퍼스는 일부 다를 수 있습니다.",
      "AL-WILDAN 1・20キャンパス幼稚部基準（他キャンパスは一部異なる場合があります）。",
      "Детский сад AL-WILDAN 1 и 20; в других кампусах возможны небольшие отличия.",
      "Maternelle AL-WILDAN 1 & 20. D'autres campus peuvent légèrement différer.",
      "Jardín en AL-WILDAN 1 y 20. Otros campus pueden variar ligeramente."
    ],
    "Boarding Putri AL-WILDAN ISLAMIC SCHOOL 1 GADING SERPONG. Kampus boarding lain dapat sedikit berbeda.": [
      "Girls' Boarding at AL-WILDAN 1 Gading Serpong. Other boarding campuses may vary slightly.",
      "السكن الداخلي للبنات في الولدان 1 غادينغ سيربونغ. قد تختلف الفروع الأخرى قليلاً.",
      "适用于 AL-WILDAN 1 女子寄宿部，其他寄宿校区可能略有差异。",
      "AL-WILDAN 1 여학생 기숙사 기준이며 타 기숙 캠퍼스는 일부 다를 수 있습니다.",
      "AL-WILDAN 1 女子寮基準（他寄宿キャンパスは一部異なる場合があります）。",
      "Женский пансион AL-WILDAN 1; в других кампусах возможны небольшие отличия.",
      "Internat filles AL-WILDAN 1. D'autres campus peuvent légèrement différer.",
      "Internado femenino AL-WILDAN 1. Otros campus pueden variar ligeramente."
    ],
    "Program Fullday SD, SMP, dan SMA di seluruh cabang AL-WILDAN ISLAMIC SCHOOL. Beberapa ketentuan dapat berbeda per cabang — tanyakan kepada Tim Humas.": [
      "Fullday Primary, Junior High & Senior High across all AL-WILDAN campuses. Some policies may vary by branch — ask our Public Relations team.",
      "البرنامج النهاري للمراحل الابتدائية والمتوسطة والثانوية في جميع فروع الولدان. قد تختلف بعض التفاصيل حسب الفرع.",
      "适用于各校区全日制小学、初中与高中。部分规定因校区而异，详询招生公关团队。",
      "전 캠퍼스 초·중·고 풀데이 과정 기준입니다. 일부 규정은 캠퍼스별로 다를 수 있습니다.",
      "全キャンパスの小学・中学・高等部フルデイ基準。詳細は各キャンパス広報へご確認ください。",
      "Дневная программа (1–12 классы) во всех кампусах AL-WILDAN; детали уточняйте в филиале.",
      "Programme externat primaire, collège et lycée dans tous les campus AL-WILDAN.",
      "Programa jornada completa (primaria a bachillerato) en todos los campus AL-WILDAN."
    ]
  };

  var MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  var SHORT_MONTHS = {
    Jan: ["Jan", "يناير", "1月", "1월", "1月", "янв", "janv.", "ene"],
    Feb: ["Feb", "فبراير", "2月", "2월", "2月", "фев", "févr.", "feb"],
    Mar: ["Mar", "مارس", "3月", "3월", "3月", "мар", "mars", "mar"],
    Apr: ["Apr", "أبريل", "4月", "4월", "4月", "апр", "avr.", "abr"],
    Mei: ["May", "مايو", "5月", "5월", "5月", "мая", "mai", "may"],
    Jun: ["Jun", "يونيو", "6月", "6월", "6月", "июн", "juin", "jun"],
    Jul: ["Jul", "يوليو", "7月", "7월", "7月", "июл", "juil.", "jul"],
    Agu: ["Aug", "أغسطس", "8月", "8월", "8月", "авг", "août", "ago"],
    Sep: ["Sep", "سبتمبر", "9月", "9월", "9月", "сен", "sept.", "sep"],
    Okt: ["Oct", "أكتوبر", "10月", "10월", "10月", "окт", "oct.", "oct"],
    Nov: ["Nov", "نوفمبر", "11月", "11월", "11月", "ноя", "nov.", "nov"],
    Des: ["Dec", "ديسمبر", "12月", "12월", "12月", "дек", "déc.", "dic"]
  };

  var GRADE_WORD = ["Grade", "الصف", "年级", "학년", "年生", "Класс", "Classe", "Grado"];
  var PER_MO_WORD = ["/mo", "/شهر", "/月", "/월", "/月", "/мес.", "/mois", "/mes"];
  var TUITION_WORD = ["Tuition", "الرسوم", "学费", "수업료", "授業料", "Оплата", "Scolarité", "Mensualidad"];
  var FROM_DIST = ["Direction & distance from", "الاتجاه والمسافة من", "方向与距离自", "방향 및 거리 기준:", "方向と距離（起点：", "Направление и расстояние от", "Direction et distance depuis", "Dirección y distancia desde"];
  var YOUR_LOC = ["your location", "موقعك", "您的位置", "내 위치", "現在地", "вашего местоположения", "votre position", "tu ubicación"];
  var MORE_WORD = ["more", "أخرى", "项更多", "개 더", "件", "ещё", "autres", "más"];
  var NEW_ENTRY_PREFIX = ["New students enter at", "يدخل الطلاب الجدد في", "新生入学年级：", "신입생 입학 학년:", "新入生の入学学年：", "Новые ученики поступают в", "Les nouveaux élèves entrent en", "Los nuevos alumnos ingresan en"];
  var QC_LEVEL_LABELS = {
    id: { PG: "Playgroup · PG", TK: "TK · TK A", TKB: "TK · TK B", SD: "SD · Kelas 1", SMP: "SMP · Kelas 7", SMA: "SMA · Kelas 10" },
    en: { PG: "Playgroup · PG", TK: "Kindergarten · KG A", TKB: "Kindergarten · KG B", SD: "Primary · Grade 1", SMP: "Junior High · Grade 7", SMA: "Senior High · Grade 10" },
    ar: { PG: "تمهيدي · PG", TK: "روضة · KG A", TKB: "روضة · KG B", SD: "ابتدائي · الصف 1", SMP: "متوسط · الصف 7", SMA: "ثانوي · الصف 10" },
    zh: { PG: "托班 · PG", TK: "幼儿园 · 小班", TKB: "幼儿园 · 大班", SD: "小学 · 1年级", SMP: "初中 · 7年级", SMA: "高中 · 10年级" },
    ko: { PG: "유아부 · PG", TK: "유치원 · K1", TKB: "유치원 · K2", SD: "초등 · 1학년", SMP: "중등 · 7학년", SMA: "고등 · 10학년" },
    ja: { PG: "プレ · PG", TK: "幼稚園 · K1", TKB: "幼稚園 · K2", SD: "小学 · 1年生", SMP: "中学 · 7年生", SMA: "高校 · 10年生" },
    ru: { PG: "Ясли · PG", TK: "Детсад · KG A", TKB: "Детсад · KG B", SD: "Начальная · 1 класс", SMP: "Средняя · 7 класс", SMA: "Старшая · 10 класс" },
    fr: { PG: "Crèche · PG", TK: "Maternelle · KG A", TKB: "Maternelle · KG B", SD: "Primaire · 1re année", SMP: "Collège · 7e année", SMA: "Lycée · 10e année" },
    es: { PG: "Preescolar · PG", TK: "Jardín · KG A", TKB: "Jardín · KG B", SD: "Primaria · Grado 1", SMP: "Secundaria · Grado 7", SMA: "Bachillerato · Grado 10" }
  };

  function translatePattern(key, lang, langIdx) {
    var m;
    // "Uang pangkal Rp 21,5 jt"
    if ((m = key.match(/^Uang pangkal\s+(.+)$/))) {
      return PHRASES["Uang pangkal"][langIdx] + " " + m[1];
    }
    // "SPP Rp 2,1 jt/bulan"
    if ((m = key.match(/^SPP\s+(.+?)\/bulan$/))) {
      return TUITION_WORD[langIdx] + " " + m[1] + PER_MO_WORD[langIdx];
    }
    // "153 hari lalu" / "15 hari lagi"
    if ((m = key.match(/^(\d+)\s+hari\s+(lalu|lagi)$/))) {
      var days = parseInt(m[1], 10) * (m[2] === "lalu" ? -1 : 1);
      try {
        return new Intl.RelativeTimeFormat(lang, { numeric: "auto" }).format(days, "day");
      } catch {
        return m[2] === "lalu" ? m[1] + " days ago" : "in " + m[1] + " days";
      }
    }
    // "Juli 2026" .. "Juni 2027"
    if ((m = key.match(/^(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)\s+(\d{4})$/))) {
      var mon = PHRASES[m[1]];
      if (mon && mon[langIdx]) return mon[langIdx] + " " + m[2];
    }
    // "10–14 Mei" or "8 Mei" or "17 Agu"
    if ((m = key.match(/^(\d{1,2}(?:[–-]\d{1,2})?)\s+(Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)$/))) {
      var sm = SHORT_MONTHS[m[2]];
      if (sm && sm[langIdx]) return m[1] + " " + sm[langIdx];
    }
    // "Kelas 1", "Kelas 7", "Kelas 10"
    if ((m = key.match(/^Kelas\s+(\d+)$/))) {
      if (lang === "zh" || lang === "ko" || lang === "ja") return m[1] + GRADE_WORD[langIdx];
      return GRADE_WORD[langIdx] + " " + m[1];
    }
    // "Simulasi biaya · 2027/2028"
    if ((m = key.match(/^Simulasi biaya\s*·\s*(.+)$/))) {
      return PHRASES["Simulasi biaya"][langIdx] + " · " + m[1];
    }
    // "Arah dan jarak dari Jakarta" / "lokasi Anda"
    if ((m = key.match(/^Arah dan jarak dari\s+(.+)$/))) {
      var dest = m[1] === "lokasi Anda" ? YOUR_LOC[langIdx] : m[1];
      return FROM_DIST[langIdx] + " " + dest + (lang === "ja" ? "）" : "");
    }
    // "+3 lainnya"
    if ((m = key.match(/^\+(\d+)\s+lainnya$/))) {
      return "+" + m[1] + " " + MORE_WORD[langIdx];
    }
    // "Siswa baru masuk di Kelas 1."
    if ((m = key.match(/^Siswa baru masuk di\s+(.+?)\.?$/))) {
      var lvl = translatePattern(m[1], lang, langIdx) || m[1];
      return NEW_ENTRY_PREFIX[langIdx] + " " + lvl + ".";
    }
    // "Jam ke-1 · Matematika"
    if ((m = key.match(/^Jam ke-(\d+)\s*·\s*(.+)$/))) {
      return (lang === "ar" ? "الحصة " : lang === "zh" ? "第" : lang === "ja" ? "第" : "Period ") + m[1] + (lang === "zh" ? "节 · " : lang === "ja" ? "時限 · " : " · ") + m[2];
    }
    return null;
  }

  var origTextNodes = new WeakMap();
  var currentLang = "id";
  var isTranslating = false;
  var moRaf = 0;

  function norm(str) {
    return (str || "").replace(/\s+/g, " ").trim();
  }

  function translateTextNodes(lang, rootEl) {
    var langIdx = LANGS.indexOf(lang);
    var root = rootEl || document.body;
    if (!root) return;
    isTranslating = true;
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          var tag = p.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "SVG") return NodeFilter.FILTER_REJECT;
          if (p.closest("svg, .lang-menu, .aw-nubo-title")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      var node;
      while ((node = walker.nextNode())) {
        var raw = node.nodeValue;
        if (!raw || !raw.trim()) continue;
        if (!origTextNodes.has(node)) {
          origTextNodes.set(node, raw);
        }
        var orig = origTextNodes.get(node);
        var key = norm(orig);
        if (lang === "id") {
          if (node.nodeValue !== orig) node.nodeValue = orig;
          continue;
        }
        var entry = PHRASES[key];
        var translated = entry && entry[langIdx] ? entry[langIdx] : translatePattern(key, lang, langIdx);
        if (translated) {
          var lead = orig.match(/^\s*/)[0];
          var trail = orig.match(/\s*$/)[0];
          var nextVal = lead + translated + trail;
          if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
        }
      }
    } finally {
      isTranslating = false;
    }
  }

  function syncQuickCheck(lang, langIdx) {
    var qc = document.querySelector("[data-qc]");
    if (!qc) return;
    var labels = QC_LEVEL_LABELS[lang] || QC_LEVEL_LABELS.id;
    var levelSel = qc.querySelector("[data-qc-level]");
    if (levelSel) {
      levelSel.dataset.labels = JSON.stringify(labels);
      Array.prototype.forEach.call(levelSel.options, function (opt) {
        if (labels[opt.value]) opt.textContent = labels[opt.value];
      });
      var disp = levelSel.previousElementSibling;
      if (disp && levelSel.selectedOptions[0]) {
        disp.textContent = levelSel.selectedOptions[0].textContent;
      }
    }
    var campusSel = qc.querySelector("[data-qc-campus]");
    if (campusSel && campusSel.options[0]) {
      var ph = lang === "id" ? "Pilih kampus" : PHRASES["Pilih kampus"][langIdx];
      campusSel.options[0].textContent = ph;
      var cDisp = campusSel.previousElementSibling;
      if (cDisp && campusSel.selectedOptions[0]) {
        cDisp.textContent = campusSel.selectedOptions[0].textContent;
      }
    }
    var goBtn = qc.querySelector(".qc-go");
    if (goBtn) {
      var goText = lang === "id" ? "Lihat alur & biaya" : PHRASES["Lihat alur & biaya"][langIdx];
      var nearText = lang === "id" ? "Cari kampus terdekat" : PHRASES["Cari kampus terdekat"][langIdx];
      goBtn.dataset.go = goText;
      goBtn.dataset.near = nearText;
      var sp = goBtn.querySelector("span");
      if (sp) sp.textContent = campusSel && campusSel.value ? goText : nearText;
    }
  }

  function ensureObserver() {
    if (window.__awI18nMo || typeof MutationObserver === "undefined") return;
    var mo = new MutationObserver(function () {
      if (isTranslating || currentLang === "id") return;
      if (moRaf) return;
      moRaf = requestAnimationFrame(function () {
        moRaf = 0;
        if (currentLang !== "id") translateTextNodes(currentLang);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.__awI18nMo = mo;
  }

  function setNavText(href, text) {
    document.querySelectorAll('a[href="' + href + '"]').forEach(function (a) {
      if (a.closest(".sgm-nav, .site-nav, .aw-drawer-nav")) {
        if (a.children.length === 0) a.textContent = text;
      }
    });
  }

  function applyLang(lang, persist) {
    if (!DICT[lang]) lang = "id";
    currentLang = lang;
    var t = DICT[lang];
    var meta = FLAGS[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = t.title;

    if (persist) {
      try {
        localStorage.setItem("aw_lang", lang);
        localStorage.removeItem("lang");
      } catch {}
      try {
        var url = new URL(window.location.href);
        if (lang === "id") url.searchParams.delete("lang");
        else url.searchParams.set("lang", lang);
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      } catch {}
    }

    // Update language button flag & code
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-label", t.langHead + ": " + meta.name);
      var flag = btn.querySelector(".wflag");
      if (flag) {
        flag.className = "wflag " + meta.cls;
        flag.style.setProperty("--src", "url(" + meta.src + ")");
      }
      var codeSpans = btn.querySelectorAll(".lang-code span");
      if (codeSpans.length >= 2) {
        codeSpans[0].textContent = meta.code[0];
        codeSpans[0].setAttribute("data-l", meta.code[0]);
        codeSpans[1].textContent = meta.code[1];
        codeSpans[1].setAttribute("data-l", meta.code[1]);
      }
    });

    document.querySelectorAll(".lang-head").forEach(function (el) {
      el.textContent = t.langHead;
    });

    document.querySelectorAll('.lang-menu a[data-code]').forEach(function (a) {
      if (a.dataset.code === lang) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });

    // Close menu cleanly
    var menu = document.getElementById("lang-menu");
    if (menu) menu.hidden = true;
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
    });

    // 1. Run full-page phrase & pattern translator first
    translateTextNodes(lang);
    syncQuickCheck(lang, LANGS.indexOf(lang));
    ensureObserver();

    // 2. Apply rich HTML headings & structured elements
    setNavText("#top", t.nav.home);
    setNavText("#experience", t.nav.exp);
    setNavText("#commitment", t.nav.commit);
    setNavText("#journey", t.nav.journey);
    setNavText("#faq", t.nav.faq);
    setNavText("#kaldik", t.nav.kaldik);
    setNavText("#career", t.nav.career);

    document.querySelectorAll(".top-cta").forEach(function (el) {
      el.textContent = t.nav.register;
    });
    document.querySelectorAll(".sgm-cta .sgm-cta-label").forEach(function (el) {
      el.textContent = t.nav.register;
    });

    // Update section top bar labels while preserving Apple Emoji icons
    var barMap = [
      ["#experience .bar span:first-child", t.nav.exp],
      ["#commitment .bar span:first-child", t.nav.commit],
      ["#journey .bar span:first-child", t.nav.journey],
      ["#faq .bar span:first-child", t.nav.faq],
      ["#kaldik .bar span:first-child", t.nav.kaldik],
      ["#career .bar span:first-child", t.nav.career]
    ];
    barMap.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (!el) return;
      var em = el.querySelector("img.aw-emoji");
      el.textContent = "";
      if (em) el.appendChild(em);
      el.appendChild(document.createTextNode(pair[1]));
    });

    // Hero eyebrow, copy, CTA & 5 slides
    var eyebrow = document.querySelector(".aw-nubo-eyebrow");
    if (eyebrow) eyebrow.textContent = t.heroEyebrow;
    var heroCopy = document.querySelector(".aw-nubo-copy p");
    if (heroCopy) heroCopy.textContent = t.heroCopy;
    var heroCta = document.querySelector(".aw-nubo-cta");
    if (heroCta) heroCta.textContent = t.heroCta;

    window.dispatchEvent(new CustomEvent("aw:langchange", { detail: { lang: lang, dir: meta.dir, slides: t.slides } }));

    // Section Headings with <em>
    var mapH2 = [
      ["ex-title", t.sections.ex],
      ["cm-title", t.sections.cm],
      ["jn-title", t.sections.jn],
      ["sj-title", t.sections.sj],
      ["fq-title", t.sections.fq],
      ["kd-title", t.sections.kd],
      ["ad-title", t.sections.ad],
      ["cr-title", t.sections.cr],
      ["sc-title", t.sections.sc]
    ];
    mapH2.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.innerHTML = pair[1];
    });

    // Rich sub-headings inside #experience containing <em>
    var richMap = {
      "Tiga kurikulum, satu jalan terpadu": t.rich.tic3,
      "Pilih jalur masa depan ananda": t.rich.ticPlan,
      "Terdaftar di Cambridge, bermitra dengan British Council": t.rich.cambridge,
      "Lingkungan belajar yang terarah dan menenangkan": t.rich.pillars
    };
    document.querySelectorAll("#experience h3").forEach(function (h3) {
      if (!h3.dataset.i18nOrig) h3.dataset.i18nOrig = norm(h3.textContent);
      var key = h3.dataset.i18nOrig;
      if (richMap[key]) h3.innerHTML = richMap[key];
    });

    // FAQ Search placeholder, Kaldik Today, Sehari Hint, WA Bubble
    var fqInput = document.querySelector('#faq input[type="search"]');
    if (fqInput) fqInput.placeholder = t.faqPlaceholder;

    var kdToday = document.querySelector("[data-aw-kaldik-today]");
    if (kdToday) {
      var dot = kdToday.querySelector(".aw-today-dot");
      kdToday.textContent = "";
      if (dot) kdToday.appendChild(dot);
      kdToday.appendChild(document.createTextNode(" " + t.kaldikToday));
    }

    var sdHint = document.querySelector(".sd-hint");
    if (sdHint) sdHint.textContent = t.sehariHint;

    var waStrong = document.querySelector(".aw-wa-bubble strong");
    if (waStrong) {
      var em = waStrong.querySelector("img.aw-emoji");
      waStrong.textContent = "";
      if (em) waStrong.appendChild(em);
      waStrong.appendChild(document.createTextNode(t.waTitle));
    }
  }

  function initI18n() {
    try {
      localStorage.removeItem("lang");
    } catch {}

    document.querySelectorAll('.lang-menu a[data-code]').forEach(function (a) {
      a.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          applyLang(a.dataset.code, true);
        },
        { capture: true }
      );
    });

    var params = new URLSearchParams(window.location.search);
    var initial = params.get("lang");
    if (!initial) {
      try {
        initial = localStorage.getItem("aw_lang");
      } catch {}
    }
    if (initial && DICT[initial] && initial !== "id") {
      applyLang(initial, false);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n, { once: true });
  } else {
    initI18n();
  }
})();
