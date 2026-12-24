// Text of the pages listed in src/app/content/sitePages.ts. Paragraphs and list texts are HTML;
// {base} is the site root and {home} the home page of the same language.
//
// Facts to keep straight: the company is registered in Vancouver, BC, Canada and has no other office.
// It has clients in Saudi Arabia, DenDon and Khuzama among them. Do not claim offices, partners or clients anywhere else.
// BC stays on UTC-7 all year since March 2026, so Riyadh is always 10 hours ahead and Dubai 11.

export type Section = { heading: string; paragraphs?: string[]; list?: [title: string, text: string][] };
export type PageCopy = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: Section[];
  faq: [question: string, answer: string][];
};
/** `updated` goes into the sitemap. Change it when the text of the page changes. */
export type LandingPage = { updated: string; areaServed?: string[]; service?: boolean; en: PageCopy; ar?: PageCopy };

export const LANDING_PAGES: Record<string, LandingPage> = {
  'saudi-arabia': {
    updated: '2026-12-23',
    service: true,
    areaServed: ['SA'],
    en: {
      title: 'Game Development Company for Saudi Arabia | Dawaniyah Games',
      description:
        'Canadian game studio with clients in Saudi Arabia. Mobile, PC, console and VR games on Unity and Unreal, with Arabic built in from the first screen.',
      heading: 'Game development for companies in Saudi Arabia',
      intro:
        'We are a Canadian game studio in Vancouver with clients in Saudi Arabia. We design and build mobile, PC, console and VR games on Unity and Unreal, and we work with your team in Arabic or English.',
      sections: [
        {
          heading: 'What you can hire us for',
          list: [
            ['A full game', 'Design, engineering, art, testing and launch, from your idea to the stores.'],
            ['Part of a game', 'Engineering, UI/UX, art or optimization to strengthen a team you already have.'],
            ['A prototype', 'A small playable version that tests the idea before you pay for the whole game.'],
            ['Support after launch', 'Updates, live events and analytics once players are in.'],
          ],
        },
        {
          heading: 'Our work for clients in Saudi Arabia',
          list: [
            ['DenDon', 'Online Ludo for two or four players, with voice rooms, chat and animated gifts. Coming soon.'],
            ['Khuzama', 'Jackaroo and billiards with a Najdi look, voice rooms and leaderboards. In development.'],
          ],
        },
        {
          heading: 'Arabic is part of the design, not a translation at the end',
          paragraphs: [
            'An Arabic game interface is mirrored, not just translated. Menus, progress bars and back buttons change direction, letters have to join correctly, and text needs a font that stays readable on a small phone. Adding this to a finished English game usually means rebuilding its screens, so we plan both languages from the first wireframe.',
            'The calendar matters too. Ramadan, the two Eids, Founding Day (22 February) and National Day (23 September) are the natural dates for events and new content, and they need to be in the plan months ahead.',
          ],
        },
        {
          heading: 'Age rating in the Kingdom',
          paragraphs: [
            'Games released in Saudi Arabia are classified by age by the <a href="https://gamr.gov.sa/en/services/age-rating-for-video-games" rel="noopener">General Authority of Media Regulation</a>. Violence, gambling mechanics, dress and religious references can all affect the result, and changing them late is expensive. Decide the target age before the art starts, and check the current requirements with the Authority.',
          ],
        },
        {
          heading: 'Working with a studio in Vancouver',
          paragraphs: [
            'We have one office, in Vancouver, and we work remotely. It runs the same way whether your team is in Riyadh, Jeddah or Dammam.',
            'Riyadh is 10 hours ahead of Vancouver all year: 8 in the morning here is 6 in the evening there. Calls fit in your evening, and the rest of the work is done in writing, in Arabic or English.',
          ],
        },
      ],
      faq: [
        ['Do you have an office in Saudi Arabia?', 'No. Dawaniyah Games is registered in Vancouver, British Columbia, Canada. We have clients in Saudi Arabia and work with them remotely.'],
        ['How much does it cost to develop a game?', 'It depends on the scope: the number of features, the amount of art, whether players meet online, and how many platforms you launch on. Send us a short description and we agree scope, timeline and cost before work starts.'],
        ['Can you join a project that has already started?', 'Yes. We can add engineering, UI/UX, art or optimization to a team that is already working.'],
      ],
    },
    ar: {
      title: 'تطوير ألعاب للشركات في السعودية | ديوانية الألعاب',
      description:
        'استوديو ألعاب كندي لديه عملاء في السعودية. نطوّر ألعاب الجوال والكمبيوتر والكونسول بمحركي Unity وUnreal، والعربية جزء من التصميم من أول شاشة.',
      heading: 'تطوير الألعاب للشركات في السعودية',
      intro:
        'نحن استوديو ألعاب كندي في فانكوفر ولدينا عملاء في السعودية. نصمم ونطوّر ألعاب الجوال والكمبيوتر والكونسول والواقع الافتراضي بمحركي Unity وUnreal، ونعمل مع فريقك بالعربية أو الإنجليزية.',
      sections: [
        {
          heading: 'ما الذي يمكننا تنفيذه لك؟',
          list: [
            ['لعبة كاملة', 'التصميم والبرمجة والفن والاختبار والإطلاق، من فكرتك حتى المتاجر.'],
            ['جزء من لعبة', 'برمجة أو تصميم واجهات أو فن أو تحسين أداء، لدعم فريق موجود لديك.'],
            ['نموذج أولي', 'نسخة صغيرة قابلة للعب تختبر الفكرة قبل أن تدفع تكلفة اللعبة كاملة.'],
            ['دعم بعد الإطلاق', 'تحديثات وفعاليات وتحليلات بعد وصول اللاعبين.'],
          ],
        },
        {
          heading: 'أعمالنا لعملاء في السعودية',
          list: [
            ['دندون (DenDon)', 'لودو عبر الإنترنت للاعبَين أو أربعة، مع غرف صوتية ودردشة وهدايا متحركة. قريبًا.'],
            ['خزامى (Khuzama)', 'جاكارو وبلياردو بطابع نجدي، مع غرف صوتية وقوائم متصدرين. قيد التطوير.'],
          ],
        },
        {
          heading: 'العربية جزء من التصميم، وليست ترجمة في النهاية',
          paragraphs: [
            'واجهة اللعبة العربية لا تُترجم فقط، بل تنعكس: القوائم وأشرطة التقدم وأزرار الرجوع تغيّر اتجاهها، والحروف يجب أن تتصل بشكل صحيح، والخط يجب أن يبقى مقروءًا على شاشة جوال صغيرة. إضافة ذلك إلى لعبة إنجليزية مكتملة تعني غالبًا إعادة بناء شاشاتها، لذلك نخطط للغتين من أول رسم للواجهة.',
            'والتقويم مهم أيضًا: رمضان والعيدان ويوم التأسيس (22 فبراير) واليوم الوطني (23 سبتمبر) هي المواعيد الطبيعية للفعاليات والمحتوى الجديد، ويجب أن تدخل في الخطة قبل أشهر.',
          ],
        },
        {
          heading: 'التصنيف العمري في المملكة',
          paragraphs: [
            'تُصنَّف الألعاب التي تصدر في السعودية عمريًا من <a href="https://gamr.gov.sa/en/services/age-rating-for-video-games" rel="noopener">الهيئة العامة لتنظيم الإعلام</a>. العنف وآليات المقامرة والملابس والإشارات الدينية قد تؤثر في النتيجة، وتغييرها في وقت متأخر مكلف. حدّد الفئة العمرية قبل بدء الأعمال الفنية، وراجع المتطلبات الحالية لدى الهيئة.',
          ],
        },
        {
          heading: 'كيف تعمل مع استوديو في فانكوفر؟',
          paragraphs: [
            'لدينا مكتب واحد في فانكوفر ونعمل عن بُعد، وطريقة العمل واحدة سواء كان فريقك في الرياض أو جدة أو الدمام.',
            'الرياض متقدمة على فانكوفر بعشر ساعات طوال السنة: الثامنة صباحًا هنا هي السادسة مساءً هناك. نعقد المكالمات في مسائك، وننجز بقية العمل كتابةً بالعربية أو الإنجليزية.',
          ],
        },
      ],
      faq: [
        ['هل لديكم مكتب في السعودية؟', 'لا. ديوانية الألعاب شركة مسجلة في فانكوفر، مقاطعة بريتيش كولومبيا، كندا. لدينا عملاء في السعودية ونعمل معهم عن بُعد.'],
        ['كم تكلفة تطوير لعبة؟', 'تعتمد على حجم المشروع: عدد المزايا، وكمية الأعمال الفنية، وهل يلعب اللاعبون معًا عبر الإنترنت، وعدد المنصات. أرسل لنا وصفًا قصيرًا، ونتفق على النطاق والمدة والتكلفة قبل بدء العمل.'],
        ['هل يمكنكم الانضمام إلى مشروع بدأ بالفعل؟', 'نعم. يمكننا إضافة البرمجة أو تصميم الواجهات أو الفن أو تحسين الأداء إلى فريق يعمل حاليًا.'],
      ],
    },
  },

  gulf: {
    updated: '2026-12-23',
    service: true,
    areaServed: ['AE', 'KW', 'QA', 'BH', 'OM', 'SA'],
    en: {
      title: 'Game Development for the UAE, Kuwait, Qatar & the Gulf',
      description:
        'Planning a game for the Gulf? What changes between the UAE, Kuwait, Qatar, Bahrain, Oman and Saudi Arabia, and how our studio builds one game for all six.',
      heading: 'Game development for the UAE, Kuwait, Qatar and the Gulf',
      intro:
        'Most Gulf games launch in several countries at once. We build one game that works in all of them, in Arabic and English, on Unity or Unreal. We are based in Vancouver, Canada, and have clients in Saudi Arabia.',
      sections: [
        {
          heading: 'What changes from one Gulf country to the next',
          list: [
            ['Prices', 'The Kuwaiti dinar, Bahraini dinar and Omani rial have three decimal places. The Saudi riyal, UAE dirham and Qatari riyal have two. A store screen that assumes two shows wrong prices in half the region.'],
            ['Weekends', 'The UAE rests on Saturday and Sunday. Saudi Arabia, Kuwait, Qatar, Bahrain and Oman rest on Friday and Saturday. Weekend events need a schedule for each.'],
            ['Dialect', 'Menus work best in clear standard Arabic. Character voices and jokes can lean on Gulf dialect, but it has to be written by someone who speaks it.'],
            ['Age rating', 'Check the rating rules in each country where you launch, not only the first one. See our notes on <a href="{home}saudi-arabia/">Saudi Arabia</a>.'],
          ],
        },
        {
          heading: 'Games made for groups',
          paragraphs: [
            'A diwaniya is the room where friends and family meet in the evening, and card and board games have always been part of it. Our studio is named after it. If your game is for that audience, the social parts carry the most weight: rooms with friends, voice chat, short rounds, and a way to come back after a dropped connection.',
          ],
        },
        {
          heading: 'Services',
          list: [
            ['<a href="{home}mobile-game-development/">Mobile games</a>', 'iOS and Android, built for performance, retention and monetization.'],
            ['<a href="{home}game-design/">Game design and UI/UX</a>', 'Mechanics, player experience and interfaces in Arabic and English.'],
            ['<a href="{home}unity-game-development/">Unity development</a>', 'Full games, or engineers who strengthen your team.'],
          ],
        },
        {
          heading: 'Time difference',
          paragraphs: [
            'Vancouver stays on the same time all year. Kuwait, Qatar, Bahrain and Saudi Arabia are 10 hours ahead, and the UAE and Oman 11. Calls fit in your evening and our morning.',
          ],
        },
      ],
      faq: [
        ['Do you have an office in Dubai or elsewhere in the Gulf?', 'No. Our only office is in Vancouver, Canada, and we work remotely.'],
        ['Can one game serve every Gulf country?', 'Yes. One build can carry Arabic and English, local prices and separate event calendars, as long as that is planned from the start.'],
        ['Which languages do you work in?', 'Arabic and English, whichever your team prefers.'],
      ],
    },
    ar: {
      title: 'تطوير ألعاب في الإمارات والكويت وقطر والخليج | ديوانية الألعاب',
      description:
        'تخطط لإطلاق لعبة في الخليج؟ ما الذي يختلف بين الإمارات والكويت وقطر والبحرين وعُمان والسعودية، وكيف نبني لعبة واحدة تناسبها جميعًا.',
      heading: 'تطوير الألعاب للإمارات والكويت وقطر والخليج',
      intro:
        'أغلب ألعاب الخليج تُطلق في أكثر من دولة معًا. نبني لعبة واحدة تعمل فيها كلها، بالعربية والإنجليزية، بمحرك Unity أو Unreal. مقرنا فانكوفر في كندا، ولدينا عملاء في السعودية.',
      sections: [
        {
          heading: 'ما الذي يختلف بين دول الخليج؟',
          list: [
            ['الأسعار', 'للدينار الكويتي والدينار البحريني والريال العُماني ثلاث خانات عشرية، وللريال السعودي والدرهم الإماراتي والريال القطري خانتان. شاشة المتجر التي تفترض خانتين تعرض أسعارًا خاطئة في نصف المنطقة.'],
            ['عطلة نهاية الأسبوع', 'السبت والأحد في الإمارات، والجمعة والسبت في السعودية والكويت وقطر والبحرين وعُمان. فعاليات نهاية الأسبوع تحتاج إلى جدول لكل منهما.'],
            ['اللهجة', 'العربية الفصحى الواضحة هي الأنسب للقوائم. ويمكن لأصوات الشخصيات والمزاح أن تستخدم اللهجة الخليجية، بشرط أن يكتبها من يتحدثها.'],
            ['التصنيف العمري', 'راجع قواعد التصنيف في كل دولة تطلق فيها اللعبة، وليس الأولى فقط. اقرأ ملاحظاتنا عن <a href="{home}saudi-arabia/">السعودية</a>.'],
          ],
        },
        {
          heading: 'ألعاب تجمع الناس',
          paragraphs: [
            'الديوانية هي المجلس الذي يلتقي فيه الأصدقاء والأهل مساءً، وألعاب الورق والألعاب اللوحية جزء منها دائمًا. ومنها جاء اسم الاستوديو. إذا كانت لعبتك لهذا الجمهور، فالجوانب الاجتماعية هي الأهم: غرف مع الأصدقاء، ودردشة صوتية، وجولات قصيرة، وطريقة للعودة بعد انقطاع الاتصال.',
          ],
        },
        {
          heading: 'خدماتنا',
          list: [
            ['<a href="{home}mobile-game-development/">ألعاب الجوال</a>', 'ألعاب iOS وAndroid مبنية للأداء والاحتفاظ باللاعبين وتحقيق الإيرادات.'],
            ['<a href="{home}game-design/">تصميم الألعاب والواجهات</a>', 'الميكانيكيات وتجربة اللاعب والواجهات بالعربية والإنجليزية.'],
            ['<a href="{home}unity-game-development/">تطوير Unity</a>', 'ألعاب كاملة، أو مبرمجون يدعمون فريقك.'],
          ],
        },
        {
          heading: 'فارق التوقيت',
          paragraphs: [
            'توقيت فانكوفر ثابت طوال السنة. الكويت وقطر والبحرين والسعودية متقدمة عنها بعشر ساعات، والإمارات وعُمان بإحدى عشرة ساعة. تناسب المكالمات مساءكم وصباحنا.',
          ],
        },
      ],
      faq: [
        ['هل لديكم مكتب في دبي أو في الخليج؟', 'لا. مكتبنا الوحيد في فانكوفر، كندا، ونعمل عن بُعد.'],
        ['هل تكفي لعبة واحدة لكل دول الخليج؟', 'نعم. يمكن لنسخة واحدة أن تضم العربية والإنجليزية والأسعار المحلية وتقويم فعاليات لكل دولة، إذا خُطط لذلك من البداية.'],
        ['بأي لغة تعملون؟', 'بالعربية أو الإنجليزية، كما يفضّل فريقك.'],
      ],
    },
  },

  usa: {
    updated: '2026-12-23',
    service: true,
    areaServed: ['US'],
    en: {
      title: 'Game Development Studio for US Companies | Dawaniyah Games',
      description:
        'A Vancouver game studio on your clock. Unity and Unreal development for US companies: full games, co-development, game UI, and Arabic versions for the Gulf.',
      heading: 'A game development studio for US companies, on your side of the ocean',
      intro:
        'Dawaniyah Games is a Canadian studio in Vancouver, British Columbia. We take on projects from US companies and founders: full games, co-development on Unity and Unreal, game UI, and Arabic versions for the Gulf market.',
      sections: [
        {
          heading: 'Your working day is our working day',
          paragraphs: [
            'Vancouver is within an hour of Los Angeles and Seattle all year, and two to three hours behind New York. Questions can be answered the same day, and a standup does not need anyone to stay up late.',
          ],
        },
        {
          heading: 'Read our code before you hire us',
          paragraphs: [
            'Most studios ask you to trust a showreel. Our <a href="{base}uiframework/">UI Framework for Unity</a> is open source under the MIT license, with documentation, a tutorial and a complete sample app. Your lead engineer can <a href="https://github.com/dawaniyah-games/UiFramework" rel="noopener">read it on GitHub</a> and judge how we work.',
          ],
        },
        {
          heading: 'What US teams can bring us in for',
          list: [
            ['Full-cycle development', 'From concept to release on mobile, PC, console or VR.'],
            ['Co-development', 'Engineering, UI/UX, art or optimization alongside your own team.'],
            ['Game UI in Unity', 'Screens, popups and transitions on a structure your team can maintain.'],
            ['Arabic versions', 'Right-to-left interfaces, Arabic text and event calendars for players in Saudi Arabia and <a href="{base}gulf/">the Gulf</a>.'],
          ],
        },
        {
          heading: 'Two rules to settle early',
          list: [
            ['Children under 13', 'If your game is directed at them, the US children’s privacy law (COPPA) limits what you can collect without a parent’s consent. That affects accounts, chat, ads and analytics, so it belongs in the design.'],
            ['Age ratings', 'Digital stores such as Google Play use the IARC questionnaire, which gives an ESRB rating for North America. Answer it on paper before production, so nothing in the game surprises you at launch.'],
          ],
        },
      ],
      faq: [
        ['Where are you based?', 'In Vancouver, British Columbia, Canada. The company is registered there and it is our only office.'],
        ['Do you work with Unity or Unreal?', 'Both. We also publish our own open-source Unity tools.'],
        ['How do we start?', 'Send a short description of the game. We reply with questions and next steps, then agree scope, timeline and cost before work starts.'],
      ],
    },
  },

  'mobile-game-development': {
    updated: '2026-12-23',
    service: true,
    en: {
      title: 'Mobile Game Development Company: iOS & Android | Dawaniyah',
      description:
        'We design, build and support iOS and Android games on Unity and Unreal. See what drives the cost, how long it takes, and what to prepare before you start.',
      heading: 'Mobile game development for iOS and Android',
      intro:
        'We build mobile games from the first idea to the App Store and Google Play, and keep them running after launch. You can hire us for the whole game or for the part your team is missing.',
      sections: [
        {
          heading: 'What the work includes',
          list: [
            ['Design', 'The core loop, the first five minutes, progression and the economy.'],
            ['Engineering', 'Gameplay, multiplayer, accounts, purchases and analytics on Unity or Unreal.'],
            ['Art and UI', 'Characters, 2D and 3D art, animation, and interfaces in Arabic and English.'],
            ['Optimization', 'Smooth frame rates and fast loading on the phones your players own, not only the newest ones.'],
            ['LiveOps', 'Updates, events and analytics after launch.'],
          ],
        },
        {
          heading: 'What drives the cost of a mobile game',
          list: [
            ['Online play', 'Real-time multiplayer needs servers, matchmaking, reconnection and protection against cheating. It is often the largest single difference between two similar games.'],
            ['Amount of art', 'Ten characters with full animation cost far more than ten puzzle boards.'],
            ['Content after launch', 'A game with weekly events needs tools and a team to run them, not only a release.'],
            ['Platforms and languages', 'Each one adds testing, and Arabic adds right-to-left layouts.'],
          ],
        },
        {
          heading: 'How long it takes',
          paragraphs: [
            'A prototype takes weeks. A complete game takes several months or more, depending on the points above. We recommend the prototype first: it answers whether the game is fun while changes are still cheap.',
          ],
        },
        {
          heading: 'What to send us',
          paragraphs: [
            'A page is enough. Tell us who will play it, two or three games it resembles, whether people play together, how it earns money, and when you want to launch.',
          ],
        },
      ],
      faq: [
        ['Can you build both iOS and Android versions?', 'Yes. Unity and Unreal build both from one project.'],
        ['Will you publish the game for us?', 'We prepare the builds and the store release with you. The game should be published from a developer account your company owns.'],
        ['Do you support the game after launch?', 'Yes, with updates, live events, analytics and fixes.'],
      ],
    },
    ar: {
      title: 'شركة تطوير ألعاب جوال iOS وAndroid | ديوانية الألعاب',
      description:
        'نصمم ونبرمج ألعاب الجوال على iOS وAndroid بمحركي Unity وUnreal وندعمها بعد الإطلاق. تعرّف على ما يحدد التكلفة والمدة وما تجهّزه قبل البدء.',
      heading: 'تطوير وبرمجة ألعاب الجوال على iOS وAndroid',
      intro:
        'نبني ألعاب الجوال من الفكرة الأولى حتى App Store وGoogle Play، ونواصل تشغيلها بعد الإطلاق. يمكنك التعاقد معنا على اللعبة كاملة أو على الجزء الذي ينقص فريقك.',
      sections: [
        {
          heading: 'ماذا يشمل العمل؟',
          list: [
            ['التصميم', 'أسلوب اللعب الأساسي، والدقائق الخمس الأولى، والتقدم، واقتصاد اللعبة.'],
            ['البرمجة', 'أسلوب اللعب، واللعب الجماعي، والحسابات، والمشتريات، والتحليلات بمحرك Unity أو Unreal.'],
            ['الفن والواجهات', 'الشخصيات والفن ثنائي وثلاثي الأبعاد والتحريك، وواجهات بالعربية والإنجليزية.'],
            ['تحسين الأداء', 'حركة سلسة وتحميل سريع على الأجهزة التي يملكها لاعبوك فعلًا، وليس الأحدث فقط.'],
            ['التشغيل المستمر', 'تحديثات وفعاليات وتحليلات بعد الإطلاق.'],
          ],
        },
        {
          heading: 'ما الذي يحدد تكلفة لعبة الجوال؟',
          list: [
            ['اللعب عبر الإنترنت', 'اللعب الجماعي المباشر يحتاج إلى خوادم ونظام لجمع اللاعبين وإعادة اتصال وحماية من الغش، وهو غالبًا أكبر فرق في التكلفة بين لعبتين متشابهتين.'],
            ['كمية الأعمال الفنية', 'عشر شخصيات بتحريك كامل تكلف أكثر بكثير من عشر مراحل ألغاز.'],
            ['المحتوى بعد الإطلاق', 'اللعبة التي تقدم فعاليات أسبوعية تحتاج إلى أدوات وفريق لإدارتها، وليس إلى إطلاق فقط.'],
            ['المنصات واللغات', 'كل منصة ولغة تضيف اختبارات، والعربية تضيف واجهات من اليمين إلى اليسار.'],
          ],
        },
        {
          heading: 'كم يستغرق تطوير اللعبة؟',
          paragraphs: [
            'النموذج الأولي يستغرق أسابيع، واللعبة المتكاملة عدة أشهر أو أكثر حسب النقاط السابقة. ننصح بالنموذج الأولي أولًا: يجيبك هل اللعبة ممتعة، بينما التعديل ما زال رخيصًا.',
          ],
        },
        {
          heading: 'ماذا ترسل لنا؟',
          paragraphs: [
            'تكفي صفحة واحدة: من سيلعبها، ولعبتان أو ثلاث تشبهها، وهل يلعب الناس معًا، وكيف تحقق الإيرادات، ومتى تريد إطلاقها.',
          ],
        },
      ],
      faq: [
        ['هل تطوّرون نسختي iOS وAndroid معًا؟', 'نعم. يتيح Unity وUnreal بناء النسختين من مشروع واحد.'],
        ['هل تنشرون اللعبة بدلًا منا؟', 'نجهّز النسخ وإطلاق المتجر معك. ومن الأفضل أن تُنشر اللعبة من حساب مطور تملكه شركتك.'],
        ['هل تدعمون اللعبة بعد إطلاقها؟', 'نعم، بالتحديثات والفعاليات والتحليلات والإصلاحات.'],
      ],
    },
  },

  'unity-game-development': {
    updated: '2026-12-23',
    service: true,
    en: {
      title: 'Unity Game Development Company | Dawaniyah Games Studio',
      description:
        'Hire a Unity studio whose code you can read first. Full Unity games, co-development, game UI and optimization from the makers of UI Framework for Unity.',
      heading: 'Unity game development',
      intro:
        'We build games in Unity and publish the tools we make along the way. You can hire us for a full Unity game, or to strengthen your team on UI, gameplay, multiplayer or performance.',
      sections: [
        {
          heading: 'Our code is public',
          paragraphs: [
            '<a href="{base}uiframework/">UI Framework for Unity</a> is our open-source system for game UI: Addressable scenes on a state stack, shared elements, built-in animations, and an editor that generates the scripts, scenes and config. It supports Unity 2022.3 to Unity 6 under the MIT license. <a href="https://github.com/dawaniyah-games/UiFramework" rel="noopener">Read it on GitHub</a> before you talk to us.',
          ],
        },
        {
          heading: 'What we do in Unity',
          list: [
            ['Full games', 'Mobile, PC, console and VR, from prototype to launch.'],
            ['Game UI', 'Screens, popups and transitions that stay organized as the game grows. Our <a href="{base}uiframework/guides/organized-game-ui-unity/">guide to organized game UI</a> shows the approach.'],
            ['Multiplayer and social', 'Rooms, friends, voice chat and reconnection.'],
            ['Performance', 'Frame rate, memory, load times and build size on your target devices.'],
          ],
        },
        {
          heading: 'Unity or Unreal?',
          paragraphs: [
            'We work in both. Unity usually suits mobile games, 2D games, and teams that want small builds and fast iteration. Unreal usually suits PC and console games that depend on high-end 3D. If you are not sure, tell us the target devices and the kind of game, and we will say which we would choose and why.',
          ],
        },
        {
          heading: 'Taking over an existing Unity project',
          paragraphs: [
            'Tell us the Unity version, the render pipeline, the main packages and third-party assets, and the problem you want solved first. With that we can say what is realistic before anyone changes the code.',
          ],
        },
      ],
      faq: [
        ['Which Unity versions do you support?', 'Our own tools support Unity 2022.3 to Unity 6. For your project we work in the version it already uses, and say so if an upgrade is worth it.'],
        ['Can you work inside our repository?', 'Yes. We can work as part of your team on engineering, UI/UX, art or optimization.'],
        ['Is UI Framework really free?', 'Yes. It is under the MIT license, so you can use it in commercial games at no cost, with or without hiring us.'],
      ],
    },
    ar: {
      title: 'شركة تطوير ألعاب Unity (يونتي) | ديوانية الألعاب',
      description:
        'استوديو Unity يمكنك قراءة كوده قبل التعاقد معه: ألعاب كاملة، ودعم لفريقك، وواجهات ألعاب، وتحسين أداء، من مطوري UI Framework لمحرك Unity.',
      heading: 'تطوير الألعاب بمحرك Unity (يونتي)',
      intro:
        'نبني الألعاب بمحرك Unity وننشر الأدوات التي نطوّرها أثناء ذلك. يمكنك التعاقد معنا على لعبة كاملة، أو لدعم فريقك في الواجهات أو أسلوب اللعب أو اللعب الجماعي أو الأداء.',
      sections: [
        {
          heading: 'الكود الذي نكتبه منشور',
          paragraphs: [
            '<a href="{base}uiframework/">UI Framework لمحرك Unity</a> هو نظامنا مفتوح المصدر لواجهات الألعاب: مشاهد Addressables على كومة حالات، وعناصر مشتركة، وحركات جاهزة، ومحرر يولّد السكربتات والمشاهد والإعدادات. يدعم Unity 2022.3 حتى Unity 6 برخصة MIT. <a href="https://github.com/dawaniyah-games/UiFramework" rel="noopener">اقرأه على GitHub</a> قبل أن تتحدث معنا.',
          ],
        },
        {
          heading: 'ماذا ننفّذ بمحرك Unity؟',
          list: [
            ['ألعاب كاملة', 'للجوال والكمبيوتر والكونسول والواقع الافتراضي، من النموذج الأولي حتى الإطلاق.'],
            ['واجهات الألعاب', 'شاشات ونوافذ وانتقالات تبقى منظمة كلما كبرت اللعبة.'],
            ['اللعب الجماعي والاجتماعي', 'غرف وأصدقاء ودردشة صوتية وإعادة اتصال.'],
            ['الأداء', 'سلاسة الحركة والذاكرة وسرعة التحميل وحجم اللعبة على الأجهزة المستهدفة.'],
          ],
        },
        {
          heading: 'Unity أم Unreal؟',
          paragraphs: [
            'نعمل بالمحركين. يناسب Unity عادةً ألعاب الجوال والألعاب ثنائية الأبعاد والفرق التي تريد حجمًا صغيرًا وتعديلًا سريعًا. ويناسب Unreal عادةً ألعاب الكمبيوتر والكونسول التي تعتمد على رسوم ثلاثية الأبعاد عالية الجودة. إذا لم تكن متأكدًا، أخبرنا بالأجهزة المستهدفة ونوع اللعبة، ونقول لك أيهما نختار ولماذا.',
          ],
        },
        {
          heading: 'استلام مشروع Unity قائم',
          paragraphs: [
            'أخبرنا بإصدار Unity، ومسار العرض (Render Pipeline)، والحزم والأصول الخارجية الرئيسية، والمشكلة التي تريد حلها أولًا. بذلك يمكننا أن نحدد ما هو واقعي قبل أن يغيّر أحد الكود.',
          ],
        },
      ],
      faq: [
        ['ما إصدارات Unity التي تعملون بها؟', 'أدواتنا تدعم Unity 2022.3 حتى Unity 6. وفي مشروعك نعمل بالإصدار المستخدم فيه، ونخبرك إذا كانت الترقية تستحق.'],
        ['هل يمكنكم العمل داخل مستودع الكود الخاص بنا؟', 'نعم. يمكننا العمل كجزء من فريقك في البرمجة أو الواجهات أو الفن أو تحسين الأداء.'],
        ['هل UI Framework مجاني فعلًا؟', 'نعم. رخصته MIT، فيمكنك استخدامه في الألعاب التجارية دون مقابل، سواء تعاقدت معنا أم لا.'],
      ],
    },
  },

  'game-design': {
    updated: '2026-12-23',
    service: true,
    en: {
      title: 'Game Design Services: Mechanics, UI/UX and Art | Dawaniyah',
      description:
        'Turn a game idea into a design a team can build: core mechanics, player experience, game UI/UX, characters and a playable prototype, in Arabic and English.',
      heading: 'Game design services',
      intro:
        'Game design decides what the player does, why it is fun and why they come back. We take an idea and turn it into rules, screens, characters and a prototype you can play.',
      sections: [
        {
          heading: 'What we design',
          list: [
            ['Mechanics', 'The rules, the core loop, difficulty and progression.'],
            ['Player experience', 'The first session, rewards, and what happens after a player loses.'],
            ['Game UI/UX', 'Menus, in-game displays, stores and popups that are clear on a small screen, in Arabic and English.'],
            ['Characters and art', 'Character design, 2D and 3D game art and animation, made in-house and ready for production.'],
          ],
        },
        {
          heading: 'From idea to prototype',
          paragraphs: [
            'A long design document is not proof that a game works. We write down the few rules that matter, build a small version of them, watch people play it, and change what does not work. Only then is it worth designing fifty levels.',
          ],
        },
        {
          heading: 'Design, art and programming are different jobs',
          paragraphs: [
            'People often ask for a “game designer” when they need an artist, or a programmer. The designer decides how the game works, the artist how it looks, and the programmer makes it run. We cover all three, so you can start with the one you need and add the others later. See <a href="{home}mobile-game-development/">mobile game development</a> for the full build.',
          ],
        },
      ],
      faq: [
        ['I only have an idea. Is that enough?', 'Yes. Describe the idea, the players and two or three games you like. We reply with questions and next steps.'],
        ['Can you design a game that another team builds?', 'Yes. You can hire us for design, UI/UX or art only.'],
        ['Do you design interfaces in Arabic?', 'Yes, right to left, alongside English.'],
      ],
    },
    ar: {
      title: 'شركة تصميم ألعاب: الأفكار والواجهات والشخصيات | ديوانية الألعاب',
      description:
        'نحوّل فكرة اللعبة إلى تصميم قابل للتنفيذ: قواعد اللعب، وتجربة اللاعب، وواجهات الألعاب، والشخصيات، ونموذج أولي تجربه بنفسك، بالعربية والإنجليزية.',
      heading: 'خدمات تصميم الألعاب',
      intro:
        'تصميم اللعبة يحدد ماذا يفعل اللاعب، ولماذا يستمتع، ولماذا يعود. نأخذ فكرتك ونحوّلها إلى قواعد وشاشات وشخصيات ونموذج يمكنك أن تلعبه.',
      sections: [
        {
          heading: 'ماذا نصمم؟',
          list: [
            ['أسلوب اللعب', 'القواعد، والحلقة الأساسية، والصعوبة، والتقدم.'],
            ['تجربة اللاعب', 'الجلسة الأولى، والمكافآت، وما يحدث بعد الخسارة.'],
            ['واجهات الألعاب', 'قوائم وشاشات لعب ومتاجر ونوافذ واضحة على الشاشة الصغيرة، بالعربية والإنجليزية.'],
            ['الشخصيات والفن', 'تصميم الشخصيات، والفن ثنائي وثلاثي الأبعاد، والتحريك، داخل فريقنا وجاهزة للإنتاج.'],
          ],
        },
        {
          heading: 'من الفكرة إلى النموذج الأولي',
          paragraphs: [
            'وثيقة التصميم الطويلة لا تثبت أن اللعبة ناجحة. نكتب القواعد القليلة المهمة، ونبني نسخة صغيرة منها، ونراقب الناس وهم يلعبون، ونغيّر ما لا يعمل. بعدها فقط يستحق الأمر تصميم خمسين مرحلة.',
          ],
        },
        {
          heading: 'مصمم الألعاب والفنان ومبرمج الألعاب',
          paragraphs: [
            'كثيرًا ما يُطلب «مصمم ألعاب» والمطلوب فنان أو مبرمج. المصمم يقرر كيف تعمل اللعبة، والفنان كيف تبدو، ومبرمج الألعاب يجعلها تعمل. نغطي الثلاثة، فيمكنك أن تبدأ بما تحتاجه وتضيف الباقي لاحقًا. للتنفيذ الكامل اقرأ عن <a href="{home}mobile-game-development/">تطوير ألعاب الجوال</a>.',
          ],
        },
      ],
      faq: [
        ['لدي فكرة فقط، هل تكفي؟', 'نعم. صف الفكرة واللاعبين ولعبتين أو ثلاثًا تعجبك، ونرد عليك بالأسئلة والخطوات التالية.'],
        ['هل تصممون لعبة ينفذها فريق آخر؟', 'نعم. يمكنك التعاقد معنا على التصميم أو الواجهات أو الفن فقط.'],
        ['هل تصممون الألعاب لعملاء في جدة والرياض؟', 'نعم، نعمل عن بُعد مع أي مدينة. مقرنا فانكوفر في كندا، ولدينا عملاء في السعودية.'],
      ],
    },
  },

  about: {
    updated: '2026-12-23',
    en: {
      title: 'About Dawaniyah Games | Game Studio in Vancouver, Canada',
      description:
        'Dawaniyah Games is a Canadian game development company registered in Vancouver, British Columbia. Who we are, what we build and how to reach us.',
      heading: 'About Dawaniyah Games',
      intro:
        'Dawaniyah Games (ديوانية الألعاب) is a game development company registered in British Columbia, Canada, with its office in Vancouver. We build games for clients, make our own, and publish open-source tools for Unity developers.',
      sections: [
        {
          heading: 'The name',
          paragraphs: [
            'A diwaniya is the room in a Gulf home where guests gather, talk and play. We make games for the same reason people go there: to spend time together.',
          ],
        },
        {
          heading: 'Experience',
          paragraphs: [
            'Our founder brings 15 years on large productions, including XCOM and Angry Birds Evolution in past roles. We use that experience on client projects and in tools such as <a href="{base}uiframework/">UI Framework for Unity</a>.',
          ],
        },
        {
          heading: 'Company facts',
          list: [
            ['Registered in', 'British Columbia, Canada'],
            ['Office', 'Vancouver, British Columbia, our only office'],
            ['Clients', '<a href="{base}saudi-arabia/">Saudi Arabia</a>, including DenDon and Khuzama'],
            ['Languages', 'Arabic and English'],
            ['Engines', 'Unity and Unreal Engine'],
            ['Platforms', 'iOS, Android, PC, console and VR'],
          ],
        },
      ],
      faq: [
        ['Is Dawaniyah Games a Saudi company?', 'No. It is a Canadian company with clients in Saudi Arabia.'],
        ['How do I contact you?', 'Email info@dawaniyahgames.com or call +1 604 803 6135. You can write in Arabic or English.'],
      ],
    },
    ar: {
      title: 'من نحن | ديوانية الألعاب، استوديو ألعاب في فانكوفر، كندا',
      description:
        'ديوانية الألعاب شركة تطوير ألعاب كندية مسجلة في فانكوفر، مقاطعة بريتيش كولومبيا. من نحن، وماذا نبني، وكيف تتواصل معنا.',
      heading: 'عن ديوانية الألعاب',
      intro:
        'ديوانية الألعاب (Dawaniyah Games) شركة تطوير ألعاب مسجلة في مقاطعة بريتيش كولومبيا في كندا، ومكتبها في فانكوفر. نبني الألعاب لعملائنا، ونصنع ألعابنا الخاصة، وننشر أدوات مفتوحة المصدر لمطوري Unity.',
      sections: [
        {
          heading: 'الاسم',
          paragraphs: [
            'الديوانية هي المجلس الذي يجتمع فيه الضيوف في البيت الخليجي للحديث واللعب. ونصنع الألعاب للسبب نفسه الذي يذهب الناس إليها من أجله: قضاء الوقت معًا.',
          ],
        },
        {
          heading: 'الخبرة',
          paragraphs: [
            'لدى مؤسسنا خبرة 15 عامًا في إنتاجات كبرى، منها XCOM وAngry Birds Evolution في أدوار سابقة. نستخدم هذه الخبرة في مشاريع العملاء وفي أدوات مثل <a href="{base}uiframework/">UI Framework لمحرك Unity</a>.',
          ],
        },
        {
          heading: 'معلومات الشركة',
          list: [
            ['مسجلة في', 'بريتيش كولومبيا، كندا'],
            ['المكتب', 'فانكوفر، بريتيش كولومبيا، وهو مكتبنا الوحيد'],
            ['العملاء', '<a href="{home}saudi-arabia/">السعودية</a>، ومنهم دندون وخزامى'],
            ['اللغات', 'العربية والإنجليزية'],
            ['المحركات', 'Unity وUnreal Engine'],
            ['المنصات', 'iOS وAndroid والكمبيوتر والكونسول والواقع الافتراضي'],
          ],
        },
      ],
      faq: [
        ['هل ديوانية الألعاب شركة سعودية؟', 'لا. هي شركة كندية لديها عملاء في السعودية.'],
        ['كيف أتواصل معكم؟', 'راسلنا على info@dawaniyahgames.com أو اتصل على ‎+1 604 803 6135. يمكنك الكتابة بالعربية أو الإنجليزية.'],
      ],
    },
  },
};
