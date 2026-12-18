/* ==========================================================================
   AL-WILDAN ISLAMIC SCHOOL — Client-Side Multi-Language Engine (9 Languages)
   Supports: ID, EN, AR (RTL), ZH, KO, JA, RU, FR, ES
   Intercepts .lang-menu clicks (no 404 on static routes), persists selection,
   updates <html lang dir>, navbar, Hero + 5 slides, section headings, CTAs,
   Quick Check, FAQ search placeholder, Kaldik controls, Sehari HUD, WA bubble.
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
      heroCopy: "신앙을 기르고 지성을 깨우며 28개 전일제 및 기숙 캠퍼스에서 미래 세대를 키워갑니다.",
      heroCta: "2027/2028 입학 신청",
      slides: [
        { title: "AL-WILDAN 유치원", desc: "소규모 학급에서 신앙과 인성, 단계별 학습 및 기초 파닉스·수리 역량을 키웁니다.", tag: "유치부" },
        { title: "전일제 초등 · TIC 커리큘럼", desc: "국내·국제·전통 커리큘럼을 통합하고 외국어 습관을 기릅니다.", tag: "초등 · 1–6학년" },
        { title: "전일제 및 기숙 중등", desc: "인성 교육과 아랍어·영어 구사력, 글로벌 학업 역량을 함께 다집니다.", tag: "중등 · 전일제 & 기숙" },
        { title: "고등 · 5개 TIC 진로 트랙", desc: "마르카즈 알꾸란, 미주·유럽, 중동, 국내국제, 국제 프로그램 5개 맞춤 트랙.", tag: "고등 · 5개 미래 트랙" },
        { title: "케임브리지 ID438 & 영국문화원", desc: "케임브리지 국제인증 공식 등록교 및 영국문화원 파트너 스쿨입니다.", tag: "국제 인증" }
      ],
      qcGo: "학비 확인",
      sections: {
        ex: "<em>탁월한</em> 교육",
        cm: "<em>신앙</em>에 뿌리를 두고, 미래를 짓다",
        jn: "미래를 <em>빚는</em> 순간들",
        sj: "우리 아이의 여정, <em>한 걸음씩.</em>",
        fq: "학부모님이 <em>자주</em> 묻는 질문",
        kd: "한 해, <em>열두</em> 개의 장.",
        ad: "아이들의 미래가 <em>여기서 시작됩니다.</em>",
        cr: "함께 <em>미래 세대</em>를 교육합시다",
        sc: "AL-WILDAN의 일상, <em>실시간</em>으로 만나보세요."
      },
      faqPlaceholder: "질문 검색",
      kaldikToday: "오늘로 이동",
      sehariHint: "스크롤하여 하루 일정 보기 ↓",
      langHead: "언어 선택",
      waTitle: "입학 및 안내 상담"
    },
    ja: {
      title: "AL-WILDAN インターナショナル・イスラミック・スクール",
      nav: { home: "ホーム", exp: "教育体験", commit: "理念", journey: "歩み", faq: "FAQ", kaldik: "年間予定", career: "採用", register: "出願する" },
      heroEyebrow: "国際イスラミック・スクール · ケンブリッジ認定 ID438",
      heroCopy: "信仰と知性を育み、28の通学・寮制キャンパスから未来を担う次世代を育成します。",
      heroCta: "2027/2028 年度出願",
      slides: [
        { title: "AL-WILDAN 幼稚園", desc: "少人数クラスで信仰・礼節・フォニックスと基礎算数を丁寧に育みます。", tag: "幼児・幼稚園" },
        { title: "全日制小学校 · TIC カリキュラム", desc: "国内・国際・伝統カリキュラムを融合し、語学と日々の習慣を培います。", tag: "小学部 · 1–6年" },
        { title: "全日制・寮制中学校", desc: "人格形成、アラビア語・英語の実践運用力、国際基準の学力を育成。", tag: "中学部 · 通学・寮制" },
        { title: "高校 · 5つの TIC 進路コース", desc: "欧米・中東・国際プログラムなど、将来の進路に合わせた5つの専門コース。", tag: "高等部 · 5進路" },
        { title: "ケンブリッジ ID438 & ブリティッシュ・カウンシル", desc: "ケンブリッジ大学国際教育機構公式登録校・ブリティッシュ・カウンシル提携校。", tag: "国際認定" }
      ],
      qcGo: "学費を見る",
      sections: {
        ex: "<em>卓越した</em>教育",
        cm: "<em>信仰</em>に根ざし、未来へ築く",
        jn: "未来を<em>形づくる</em>瞬間",
        sj: "お子さまの歩みを、<em>一歩ずつ。</em>",
        fq: "保護者から<em>よくある</em>質問",
        kd: "一年、<em>十二</em>の物語。",
        ad: "子どもたちの未来は<em>ここから始まります。</em>",
        cr: "次世代の教育を<em>私たちと</em>共に",
        sc: "AL-WILDAN の日常を<em>そのまま</em>お届け。"
      },
      faqPlaceholder: "質問を検索",
      kaldikToday: "今日へ移動",
      sehariHint: "スクロールして1日の流れを見る ↓",
      langHead: "言語を選択",
      waTitle: "入学・お問い合わせ"
    },
    ru: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Исламское образование высокого стандарта",
      nav: { home: "Главная", exp: "Опыт", commit: "Ценности", journey: "Путь", faq: "FAQ", kaldik: "Календарь", career: "Карьера", register: "Подать заявку" },
      heroEyebrow: "Международная исламская школа · Cambridge ID438",
      heroCopy: "Воспитываем веру, вдохновляем разум и формируем поколение будущего в 28 кампусах дневного и пансионного обучения.",
      heroCta: "Поступление 2027/2028",
      slides: [
        { title: "Детский сад AL-WILDAN", desc: "Основы веры, исламский этикет, постепенное заучивание Корана, чтение и счет в малых группах.", tag: "Детский сад" },
        { title: "Начальная школа · Программа TIC", desc: "Сочетание национальной, международной и традиционной программ с активным изучением языков.", tag: "1–6 классы" },
        { title: "Средняя школа · Дневная и пансион", desc: "Развитие характера, арабский и английский языки, академическая готовность мирового уровня.", tag: "Средняя школа" },
        { title: "Старшая школа · 5 направлений TIC", desc: "Специализированные треки: Америка–Европа, Ближний Восток, Международная программа и др.", tag: "5 направлений" },
        { title: "Cambridge ID438 и British Council", desc: "Официальная регистрация Cambridge Assessment и партнерство с British Council.", tag: "Международная аккредитация" }
      ],
      qcGo: "Узнать стоимость",
      sections: {
        ex: "<em>Выдающееся</em> образование",
        cm: "Укоренено в <em>Вере</em>, создано для будущего",
        jn: "Моменты, <em>формирующие</em> будущее",
        sj: "Путь вашего ребенка, <em>шаг за шагом.</em>",
        fq: "<em>Частые</em> вопросы родителей",
        kd: "Один год, <em>двенадцать</em> глав.",
        ad: "Их будущее <em>начинается здесь.</em>",
        cr: "Воспитаем поколение будущего <em>вместе</em>",
        sc: "Будни AL-WILDAN <em>в вашей</em> ленте."
      },
      faqPlaceholder: "Поиск вопросов",
      kaldikToday: "К сегодня",
      sehariHint: "Прокрутите, чтобы увидеть день ↓",
      langHead: "Выберите язык",
      waTitle: "Приемная комиссия"
    },
    fr: {
      title: "AL-WILDAN ISLAMIC SCHOOL — L'éducation islamique d'excellence",
      nav: { home: "Accueil", exp: "Expérience", commit: "Engagement", journey: "Parcours", faq: "FAQ", kaldik: "Calendrier", career: "Carrières", register: "S'inscrire" },
      heroEyebrow: "École Islamique Internationale · Cambridge ID438",
      heroCopy: "Nourrir la foi, inspirer les esprits et former la génération future dans 28 campus en externat et internat.",
      heroCta: "Inscriptions 2027/2028",
      slides: [
        { title: "Maternelle AL-WILDAN", desc: "Fondations de foi, éthique islamique, mémorisation progressive, phonétique et calcul en petits groupes.", tag: "Maternelle" },
        { title: "Primaire · Programme TIC", desc: "Alliance des programmes national, international et traditionnel avec pratique quotidienne des langues.", tag: "Primaire · 1–6" },
        { title: "Collège · Externat & Internat", desc: "Formation du caractère, maîtrise de l'arabe et de l'anglais, et préparation académique internationale.", tag: "Collège" },
        { title: "Lycée · 5 Filières TIC", desc: "Parcours dédiés : Markaz Al-Qur'an, Amérique–Europe, Moyen-Orient et Programme International.", tag: "Lycée · 5 Filières" },
        { title: "Cambridge ID438 & British Council", desc: "Enregistrée officiellement auprès de Cambridge Assessment et partenaire du British Council.", tag: "Accréditation Internationale" }
      ],
      qcGo: "Voir les frais",
      sections: {
        ex: "Une éducation <em>extraordinaire</em>",
        cm: "Ancrée dans la <em>Foi</em>, tournée vers l'avenir",
        jn: "Des moments qui <em>façonnent</em> l'avenir",
        sj: "Le parcours de votre enfant, <em>étape par étape.</em>",
        fq: "Questions <em>fréquentes</em> des parents",
        kd: "Une année, <em>douze</em> chapitres.",
        ad: "Leur avenir <em>commence ici.</em>",
        cr: "Éduquons ensemble une génération <em>d'excellence</em>",
        sc: "Le quotidien d'AL-WILDAN, <em>en direct.</em>"
      },
      faqPlaceholder: "Rechercher une question",
      kaldikToday: "Aujourd'hui",
      sehariHint: "Faites défiler pour avancer la journée ↓",
      langHead: "Choisir la langue",
      waTitle: "Informations & Admissions"
    },
    es: {
      title: "AL-WILDAN ISLAMIC SCHOOL — Educación Islámica de Alto Estándar",
      nav: { home: "Inicio", exp: "Experiencia", commit: "Compromiso", journey: "Trayectoria", faq: "FAQ", kaldik: "Calendario", career: "Carreras", register: "Inscribirse" },
      heroEyebrow: "Escuela Islámica Internacional · Cambridge ID438",
      heroCopy: "Cultivando la fe, inspirando mentes y formando a las futuras generaciones en 28 campus de jornada completa e internado.",
      heroCta: "Admisiones 2027/2028",
      slides: [
        { title: "Preescolar AL-WILDAN", desc: "Bases de fe, valores islámicos, memorización gradual, fonética y numeración en grupos reducidos.", tag: "Preescolar" },
        { title: "Primaria · Currículo TIC", desc: "Integra el currículo nacional, internacional y tradicional con idiomas extranjeros activos.", tag: "Primaria · 1–6" },
        { title: "Secundaria · Día e Internado", desc: "Formación del carácter, dominio de árabe e inglés y preparación académica global.", tag: "Secundaria" },
        { title: "Bachillerato · 5 Rutas TIC", desc: "Rutas especializadas: Markaz Al-Qur'an, América–Europa, Medio Oriente y Programa Internacional.", tag: "5 Rutas de Futuro" },
        { title: "Cambridge ID438 y British Council", desc: "Registrada oficialmente en Cambridge Assessment y escuela socia del British Council.", tag: "Acreditación Internacional" }
      ],
      qcGo: "Ver costos",
      sections: {
        ex: "Educación <em>Extraordinaria</em>",
        cm: "Arraigados en la <em>Fe</em>, construyendo el futuro",
        jn: "Momentos que <em>Forman</em> el Futuro",
        sj: "El camino de tu hijo, <em>paso a paso.</em>",
        fq: "Preguntas <em>frecuentes</em> de los padres",
        kd: "Un año, <em>doce</em> capítulos.",
        ad: "Su Futuro <em>Comienza Aquí.</em>",
        cr: "Eduquemos juntos una generación <em>ejemplar</em>",
        sc: "El día a día en AL-WILDAN, <em>en vivo.</em>"
      },
      faqPlaceholder: "Buscar preguntas",
      kaldikToday: "Ir a hoy",
      sehariHint: "Desplaza para recorrer el día ↓",
      langHead: "Elegir idioma",
      waTitle: "Información y Admisiones"
    }
  };

  function setNavText(href, text) {
    document.querySelectorAll('a[href="' + href + '"].sgm-nav-trigger, a[href="' + href + '"].site-nav-link, #aw-mobile-drawer a[href="' + href + '"]').forEach(function (el) {
      if (el.classList.contains("sgm-cta") || el.classList.contains("top-cta")) return;
      el.textContent = text;
    });
  }

  function applyLang(code, updateUrl) {
    var lang = DICT[code] ? code : "id";
    var meta = FLAGS[lang];
    var t = DICT[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = t.title;

    try {
      localStorage.setItem("aw_lang", lang);
    } catch {}

    if (updateUrl && window.history && window.history.replaceState) {
      var u = new URL(window.location.href);
      if (lang === "id") u.searchParams.delete("lang");
      else u.searchParams.set("lang", lang);
      window.history.replaceState({}, "", u.toString());
    }

    // Update language button flag & 2-letter code
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-label", t.langHead + ": " + meta.name);
      var wf = btn.querySelector(".wflag");
      if (wf) {
        wf.className = "wflag " + meta.cls;
        wf.style.setProperty("--src", "url(" + meta.src + ")");
      }
      var chars = btn.querySelectorAll(".lang-code span[data-l]");
      if (chars.length >= 2) {
        chars[0].dataset.l = meta.code[0];
        chars[0].textContent = meta.code[0];
        chars[1].dataset.l = meta.code[1];
        chars[1].textContent = meta.code[1];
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

    // Update Navbar links & CTA buttons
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

    // Hero eyebrow, copy, CTA & 5 slides
    var eyebrow = document.querySelector(".aw-nubo-eyebrow");
    if (eyebrow) eyebrow.textContent = t.heroEyebrow;
    var heroCopy = document.querySelector(".aw-nubo-copy p");
    if (heroCopy) heroCopy.textContent = t.heroCopy;
    var heroCta = document.querySelector(".aw-nubo-cta");
    if (heroCta) heroCta.textContent = t.heroCta;

    window.dispatchEvent(new CustomEvent("aw:langchange", { detail: { lang: lang, dir: meta.dir, slides: t.slides } }));

    // Quick Check CTA
    var qcGo = document.querySelector(".qc-go");
    if (qcGo) qcGo.textContent = t.qcGo;

    // Section Headings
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
    document.querySelectorAll('.lang-menu a[data-code]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        applyLang(a.dataset.code, true);
      });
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
