import type { L10n } from "../i18n/types";
import { site } from "./site.config";

export type ServiceIcon = "filling" | "deep" | "clean" | "crown" | "cosmetic";

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  icon: ServiceIcon;
  image: string;
  imagePosition?: string;
  imageAlt: L10n;
  title: L10n;
  short: L10n;
  intro: L10n<string[]>;
  involves: L10n<string[]>;
  candidates: L10n<string[]>;
  faqs: L10n<ServiceFaq[]>;
  note: L10n;
}

export const generalProcess: L10n<{ title: string; text: string }[]> = {
  ar: [
    { title: "الاستشارة والفحص", text: "يبدأ الطبيب بمناقشة ما يشغلك وفحص الفم والأسنان لفهم الحالة." },
    { title: "شرح الخيارات", text: "توضيح الخيارات المتاحة والمزايا والاعتبارات الخاصة بكل خيار بلغة مفهومة." },
    { title: "خطة العلاج", text: "الاتفاق على خطة مناسبة لحالتك، مع مناقشة الخطوات والتكلفة قبل البدء." },
    { title: "المتابعة", text: "تحديد ما يلزم بعد العلاج حسب توصيات الطبيب وحالة كل مريض." },
  ],
  en: [
    { title: "Consultation & examination", text: "Your dentist listens to your concerns and examines your mouth and teeth to understand the situation." },
    { title: "Clear options", text: "The available options, benefits and considerations are explained in straightforward language." },
    { title: "Your treatment plan", text: "You agree on a plan suited to your situation, with the steps and cost discussed before starting." },
    { title: "Follow-up", text: "Any aftercare or review is arranged according to your dentist's recommendations and individual needs." },
  ],
};

/** The full library of treatment pages. */
const allServices: Service[] = [
  {
    slug: "dental-fillings",
    icon: "filling",
    image: "/images/dental-care.webp",
    imageAlt: {
      ar: "طبيب أسنان يعمل داخل الفم باستخدام أدوات دقيقة — صورة توضيحية",
      en: "Dentist working inside a patient's mouth with precise instruments — representative image",
    },
    title: { ar: "حشو الأسنان", en: "Dental Fillings" },
    short: {
      ar: "الحشو يعالج التسوس بتنظيف المنطقة المصابة واستعادة شكل السن ووظيفته. يحدد طبيب الأسنان المادة المناسبة بعد الفحص.",
      en: "A filling treats decay by cleaning the affected area and restoring the tooth's shape and function. Your dentist recommends the right material after an examination.",
    },
    intro: {
      ar: [
        "حشو الأسنان من أكثر العلاجات شيوعًا. يهدف إلى إزالة الجزء المتسوس من السن ثم إعادة بناء الجزء المفقود بمادة حشو مناسبة، للمساعدة في استعادة شكل السن ووظيفة المضغ.",
        "نوع الحشو وطريقة العلاج يعتمد على موضع التسوس وحجمه وحالة السن. لذلك يبدأ الأمر دائمًا بفحص ومناقشة مع طبيب الأسنان، وليس باختيار مسبق من الإنترنت.",
      ],
      en: [
        "Dental fillings are one of the most common treatments. The aim is to remove the decayed part of a tooth and rebuild the missing area with a suitable filling material, helping restore the tooth's shape and chewing function.",
        "The type of filling and the approach depend on where the decay is, how extensive it is and the condition of the tooth. That is why care always begins with an examination and a conversation with your dentist, not a pre-selected option online.",
      ],
    },
    involves: {
      ar: [
        "فحص السن وتحديد مدى التسوس، وأحيانًا استخدام أشعة إذا رأى الطبيب أنها ضرورية.",
        "تخدير المنطقة حسب ما يناسب الحالة، ثم إزالة الأنسجة المتسوسة وتنظيف التجويف.",
        "وضع مادة الحشو وتشكيلها لتتناسب مع السن، ثم ضبط الإطباق.",
        "مراجعة النتيجة وتقديم إرشادات العناية والمتابعة المناسبة.",
      ],
      en: [
        "Examining the tooth to assess the decay, sometimes with an X-ray if your dentist considers one necessary.",
        "Numbing the area as appropriate, then removing the decayed tissue and cleaning the cavity.",
        "Placing and shaping the filling material to fit the tooth, then checking your bite.",
        "Reviewing the result and explaining aftercare and any follow-up needed.",
      ],
    },
    candidates: {
      ar: [
        "من لديه سن متسوس تم اكتشافه في الفحص أو ظهرت عليه علامات مثل الحساسية أو تغير في اللون.",
        "من يعاني من ألم أو انزعاج مرتبط بسن معين، بعد التأكد من السبب بواسطة الطبيب.",
        "من يحتاج إلى إصلاح جزء مكسور أو قديم من ترميم سابق، وتحدده حالة السن.",
      ],
      en: [
        "People with a cavity found during an examination or signs such as sensitivity or a change in tooth colour.",
        "People with pain or discomfort around a specific tooth, once the cause has been assessed by a dentist.",
        "People who need part of a broken or older restoration repaired, depending on the condition of the tooth.",
      ],
    },
    faqs: {
      ar: [
        { q: "هل الحشو مؤلم؟", a: "يهدف العلاج إلى أن يكون مريحًا، ويستخدم الطبيب التخدير المناسب عند الحاجة. أخبر طبيبك بأي قلق أو حساسية قبل البدء." },
        { q: "كم يدوم الحشو؟", a: "المدة تختلف حسب نوع المادة وموضع السن والعادات اليومية والعناية. طبيبك هو من يمكنه تقدير ذلك لحالتك." },
        { q: "هل يمكن تأجيل علاج التسوس؟", a: "ترك التسوس دون تقييم قد يسمح له بالتقدم. إذا لاحظت حساسية أو ألمًا أو تغيرًا في السن، تواصل مع العيادة لتقييم الحالة." },
      ],
      en: [
        { q: "Will a filling hurt?", a: "The aim is comfortable treatment, and your dentist will use appropriate numbing when needed. Tell your dentist about any anxiety or sensitivity beforehand." },
        { q: "How long does a filling last?", a: "Longevity varies with the material, the tooth's position, daily habits and oral care. Your dentist can give you a better idea for your situation." },
        { q: "Can I delay treating a cavity?", a: "Leaving decay unassessed may allow it to progress. If you notice sensitivity, pain or a change in a tooth, contact the clinic for an assessment." },
      ],
    },
    note: {
      ar: "المعلومات هنا تعليمية عامة ولا تغني عن الفحص. لا يمكن تحديد نوع الحشو المناسب قبل تقييم الطبيب.",
      en: "This information is general education and does not replace an examination. The right filling cannot be decided before a dentist's assessment.",
    },
  },
  {
    slug: "deep-cleaning",
    icon: "deep",
    image: "/images/dental-exam.webp",
    imageAlt: {
      ar: "طبيب أسنان يفحص لثة مريض داخل العيادة — صورة توضيحية",
      en: "Dentist examining a patient's gums in a clinic — representative image",
    },
    title: { ar: "التنظيف العميق", en: "Deep Cleaning" },
    short: {
      ar: "التنظيف العميق يزيل البلاك والجير حول اللثة وتحت خط اللثة، ويُقترح عندما تحتاج اللثة إلى رعاية تتجاوز التنظيف الدوري.",
      en: "Deep cleaning removes plaque and tartar around and below the gumline. It is usually suggested when the gums need more than a routine cleaning.",
    },
    intro: {
      ar: [
        "التنظيف العميق هو إجراء لتنظيف الجير والبلاك من أسطح جذور الأسنان ومنطقة اللثة، بهدف المساعدة في السيطرة على التهابات اللثة وتهيئة بيئة أنظف حول السن.",
        "يختلف عن التنظيف الدوري الذي يركّز على الأسطح الظاهرة. يحدد طبيب الأسنان الحاجة إليه بعد فحص اللثة والأنسجة المحيطة، وقد يطلب أشعة أو قياسات للثة.",
      ],
      en: [
        "Deep cleaning removes tartar and plaque from the root surfaces and the gum area, helping to manage gum inflammation and create a cleaner environment around the teeth.",
        "It is different from a routine cleaning, which focuses on accessible surfaces. A dentist decides whether it is needed after examining the gums and surrounding tissues, sometimes with X-rays or gum measurements.",
      ],
    },
    involves: {
      ar: [
        "فحص اللثة وتقييم العمق والالتهاب قبل تحديد خطة التنظيف.",
        "تنظيف وتقليح الأسطح أسفل خط اللثة باستخدام أدوات مناسبة، مع تخدير عند الحاجة.",
        "تنعيم أسطح الجذور للمساعدة في تقليل تجمع البلاك، حسب ما يراه الطبيب مناسبًا.",
        "مراجعة تعليمات العناية اليومية وتحديد موعد متابعة لتقييم استجابة اللثة.",
      ],
      en: [
        "Examining the gums and assessing inflammation and pocket depth before planning treatment.",
        "Scaling and cleaning below the gumline with appropriate instruments, with numbing when needed.",
        "Root surface smoothing to help reduce plaque accumulation, where your dentist considers it appropriate.",
        "Reviewing daily care and arranging a follow-up to assess how the gums respond.",
      ],
    },
    candidates: {
      ar: [
        "من يلاحظ نزيفًا عند تفريش الأسنان أو تورمًا أو احمرارًا في اللثة.",
        "من لديه تراكم جير أو بلاك يصعب التعامل معه بالتنظيف المنزلي وحده.",
        "من أوصى له طبيب الأسنان بمتابعة حالة اللثة بشكل أعمق.",
      ],
      en: [
        "People who notice bleeding when brushing, or swelling or redness in the gums.",
        "People with tartar or plaque build-up that is difficult to manage with home care alone.",
        "People whose dentist has recommended a closer assessment of their gum health.",
      ],
    },
    faqs: {
      ar: [
        { q: "هل التنظيف العميق مثل التنظيف العادي؟", a: "لا. التنظيف العادي يزيل البلاك والجير من الأسطح الظاهرة، بينما التنظيف العميق يتعامل مع الأسطح تحت خط اللثة وحول الجذور." },
        { q: "هل يسبب انزعاجًا؟", a: "قد يشعر بعض المرضى بحساسية أو انزعاج مؤقت. يوضح الطبيب ما يمكن توقعه ويستخدم التخدير عند الحاجة." },
        { q: "كم مرة أحتاجه؟", a: "لا توجد إجابة واحدة للجميع؛ يعتمد ذلك على حالة اللثة والعناية اليومية. يحدد طبيب الأسنان الفاصل المناسب بعد المتابعة." },
      ],
      en: [
        { q: "Is deep cleaning the same as a regular cleaning?", a: "No. A routine cleaning removes plaque and tartar from accessible surfaces, while deep cleaning works below the gumline and around the roots." },
        { q: "Is it uncomfortable?", a: "Some patients experience temporary sensitivity or discomfort. Your dentist will explain what to expect and use numbing when needed." },
        { q: "How often do I need it?", a: "There is no single answer; it depends on your gum condition and daily care. Your dentist can recommend an interval after reviewing your response." },
      ],
    },
    note: {
      ar: "التنظيف العميق ليس علاجًا تجميليًا. الحاجة إليه تحددها حالة اللثة بعد الفحص.",
      en: "Deep cleaning is not a cosmetic treatment. The need for it is determined by your gum condition after examination.",
    },
  },
  {
    slug: "dental-cleaning",
    icon: "clean",
    image: "/images/exam.webp",
    imageAlt: {
      ar: "جلسة فحص وتنظيف أسنان في العيادة — صورة توضيحية",
      en: "Dental examination and cleaning session in a clinic — representative image",
    },
    title: { ar: "تنظيف الأسنان", en: "Dental Cleaning" },
    short: {
      ar: "تنظيف دوري يزيل البلاك والتصبغات السطحية ويساعد على دعم العناية اليومية بصحة الفم.",
      en: "A routine cleaning that removes plaque and surface stains and supports your everyday oral care.",
    },
    intro: {
      ar: [
        "تنظيف الأسنان الدوري إجراء وقائي يساعد على إزالة البلاك والجير من الأسطح الظاهرة للأسنان، وتلميعها لإزالة بعض التصبغات السطحية.",
        "التنظيف لا يغني عن التفريش والخيط اليومي، لكنه يساعد على الوصول إلى مناطق يصعب تنظيفها في المنزل، ويعطي الطبيب فرصة لفحص الفم والأسنان.",
      ],
      en: [
        "Routine dental cleaning is a preventive appointment that helps remove plaque and tartar from accessible tooth surfaces and polish away some surface staining.",
        "A cleaning does not replace daily brushing and flossing, but it helps reach areas that are difficult to clean at home and gives your dentist a chance to examine your mouth and teeth.",
      ],
    },
    involves: {
      ar: [
        "فحص سريع للفم والأسنان واللثة ومناقشة أي ملاحظات أو مخاوف.",
        "إزالة البلاك والجير باستخدام أدوات مخصصة، ثم تلميع الأسطح.",
        "توضيح النتائج وتقديم إرشادات عملية للعناية اليومية.",
        "تحديد موعد المتابعة أو التنظيف القادم حسب ما يقترحه الطبيب.",
      ],
      en: [
        "A brief examination of your mouth, teeth and gums, plus a discussion of any concerns.",
        "Removing plaque and tartar with dedicated instruments, then polishing the surfaces.",
        "Explaining the findings and offering practical everyday care guidance.",
        "Agreeing any follow-up or next cleaning interval as your dentist suggests.",
      ],
    },
    candidates: {
      ar: [
        "من يريد متابعة دورية لصحة الفم والأسنان.",
        "من يلاحظ تصبغات سطحية أو تراكم بلاك بالرغم من العناية اليومية.",
        "من لديه حساسية أو انزعاج يريد مناقشته مع طبيب الأسنان.",
      ],
      en: [
        "People who want a regular review of their oral health.",
        "People noticing surface staining or plaque build-up despite daily care.",
        "People with sensitivity or discomfort they would like to discuss with a dentist.",
      ],
    },
    faqs: {
      ar: [
        { q: "كم مرة ينصح بالتنظيف؟", a: "يختلف الفاصل المناسب من شخص لآخر. يحدد طبيب الأسنان الموعد التالي بناءً على حالة اللثة والأسنان والعناية اليومية." },
        { q: "هل التنظيف يبيّض الأسنان؟", a: "التنظيف يزيل بعض التصبغات السطحية ويعيد نظافة الأسطح، لكنه ليس جلسة تبييض. إذا كان التبييض يهمك، اسأل عن الخيارات المتاحة." },
        { q: "هل أشعر بحساسية بعده؟", a: "قد تكون هناك حساسية مؤقتة عند بعض الأشخاص، خصوصًا إذا كان هناك جير كثير. أخبر طبيبك بأي انزعاج يستمر." },
      ],
      en: [
        { q: "How often should I have a cleaning?", a: "The right interval varies. Your dentist will suggest your next appointment based on your gums, teeth and daily care." },
        { q: "Does cleaning whiten teeth?", a: "Cleaning removes some surface staining and refreshes the surfaces, but it is not a whitening session. If whitening interests you, ask about the options available." },
        { q: "Will my teeth feel sensitive afterwards?", a: "Some people experience temporary sensitivity, especially when there is a lot of tartar. Tell your dentist if any discomfort continues." },
      ],
    },
    note: {
      ar: "التنظيف الدوري لا يحدد وحده صحة الفم. الفحص المنتظم هو ما يوجّه خطة العناية المناسبة.",
      en: "A cleaning alone does not determine your oral health. Regular examinations guide the right care plan.",
    },
  },
  {
    slug: "dental-crowns",
    icon: "crown",
    image: "/images/crowns.webp",
    imageAlt: {
      ar: "نموذج توضيحي لتاج سني على سطح داكن — صورة توضيحية",
      en: "Illustrative dental crown model on a dark surface — representative image",
    },
    title: { ar: "تيجان الأسنان", en: "Dental Crowns" },
    short: {
      ar: "التاج غطاء يُصنع خصيصًا لتغطية السن التالف وحمايته واستعادة شكله وقوته ومظهره.",
      en: "A crown is a custom-made covering that protects a damaged tooth and restores its shape, strength and appearance.",
    },
    intro: {
      ar: [
        "تاج الأسنان غطاء يوضع فوق السن لتغطيته بالكامل. يُستخدم عادةً عندما يكون السن متضررًا بشكل يجعل الترميم المباشر غير كافٍ، أو لحماية سن بعد علاج معين، بحسب تقييم الطبيب.",
        "تُصنع التيجان لتناسب السن المحدد، ويمكن اختيار مادة ودرجة لون مناسبة بالتشاور مع الطبيب. الهدف هو استعادة الوظيفة والمظهر مع الحفاظ على أكبر قدر ممكن من بنية السن.",
      ],
      en: [
        "A dental crown is a covering placed over a tooth to protect it completely. It is usually used when a tooth is too damaged for a direct restoration, or to protect a tooth after certain treatment, based on your dentist's assessment.",
        "Crowns are made to fit the specific tooth, and the material and shade can be chosen in discussion with your dentist. The aim is to restore function and appearance while preserving as much of the tooth's structure as possible.",
      ],
    },
    involves: {
      ar: [
        "فحص السن والتأكد من أن التاج هو الخيار المناسب، مع أشعة عند الحاجة.",
        "تحضير السن وأخذ المقاسات أو المسح الرقمي حسب طريقة العمل في العيادة.",
        "تركيب تاج مؤقت في بعض الحالات، ثم تصنيع التاج الدائم.",
        "تجربة التاج وضبط الإطباق وتثبيته، ثم مراجعة العناية والمتابعة.",
      ],
      en: [
        "Examining the tooth to confirm a crown is appropriate, with X-rays if needed.",
        "Preparing the tooth and taking impressions or a digital scan, depending on the clinic's process.",
        "Fitting a temporary crown in some cases, then making the permanent crown.",
        "Trying the crown, checking the bite, fitting it, then reviewing care and follow-up.",
      ],
    },
    candidates: {
      ar: [
        "من لديه سن متضرر أو مكسور يحتاج إلى تغطية لحمايته.",
        "من يحتاج إلى حماية سن بعد علاج لبّي أو ترميم كبير، وفق تقييم الطبيب.",
        "من يسعى لتحسين شكل سن واضح مع الحفاظ على وظيفته، بعد مناقشة الخيارات.",
      ],
      en: [
        "People with a damaged or broken tooth that may need covering for protection.",
        "People who need a tooth protected after root canal treatment or a large restoration, according to their dentist.",
        "People looking to improve the appearance of a visible tooth while preserving function, after discussing the options.",
      ],
    },
    faqs: {
      ar: [
        { q: "كم زيارة يحتاج التاج؟", a: "عدد الزيارات يعتمد على حالة السن وطريقة التصنيع. يوضح لك الطبيب الخطوات والمواعيد المتوقعة قبل البدء." },
        { q: "هل سيبدو طبيعيًا؟", a: "تُصنع التيجان لتتناسب مع السن، ويتم اختيار المادة واللون بالتشاور معك. النتيجة تعتمد على الحالة والمواد المستخدمة." },
        { q: "كيف أعتني بالتاج؟", a: "التاج يحتاج إلى نفس العناية اليومية بالتفريش والخيط والفحص الدوري، مع الانتباه إلى منطقة التقاء التاج باللثة." },
      ],
      en: [
        { q: "How many visits does a crown need?", a: "The number of visits depends on the tooth and the way the crown is made. Your dentist will explain the steps and expected appointments before starting." },
        { q: "Will it look natural?", a: "Crowns are made to fit the tooth, and the material and shade are chosen with you. The result depends on your situation and the materials used." },
        { q: "How do I care for a crown?", a: "A crown needs the same daily brushing, flossing and regular examinations, with attention to the area where the crown meets the gum." },
      ],
    },
    note: {
      ar: "اختيار التاج ومادته قرار طبي يعتمد على الفحص. المعلومات هنا لا تحدد علاجًا بعينه.",
      en: "Choosing a crown and its material is a clinical decision based on examination. This information does not prescribe a specific treatment.",
    },
  },
  {
    slug: "cosmetic-dentistry",
    icon: "cosmetic",
    image: "/images/smile.webp",
    imageAlt: {
      ar: "ابتسامة طبيعية لامرأة — صورة توضيحية لأغراض التصميم",
      en: "A woman's natural smile — representative design image",
    },
    title: { ar: "تجميل الأسنان", en: "Cosmetic Dentistry" },
    short: {
      ar: "خيارات تهدف إلى تحسين مظهر الابتسامة، تُناقش وتُختار بعد استشارة وتقييم لما يناسب حالتك.",
      en: "Options that aim to improve the look of your smile, discussed and selected after a consultation and an assessment of what suits you.",
    },
    intro: {
      ar: [
        "تجميل الأسنان مجال يهتم بتحسين مظهر الأسنان والابتسامة، مع الحفاظ على صحة الفم ووظيفته. يشمل المجال عمومًا خيارات مثل التبييض والترميم التجميلي والقشور وتقويم الأسنان، لكن توفر كل خيار يختلف من عيادة لأخرى.",
        "الخطوة الأولى هي استشارة لمناقشة ما يزعجك في ابتسامتك وما تطمح إليه، ثم فحص الفم والأسنان. بناءً على ذلك يمكن مناقشة الخيارات المناسبة والواقعية، بما فيها ما هو متاح في العيادة حاليًا.",
      ],
      en: [
        "Cosmetic dentistry focuses on improving the appearance of teeth and the smile while protecting oral health and function. The field generally includes options such as whitening, cosmetic bonding, veneers and alignment, though availability differs between clinics.",
        "The first step is a consultation to discuss what bothers you about your smile and what you hope to change, followed by an examination. From there, suitable and realistic options can be discussed, including what is currently available at the clinic.",
      ],
    },
    involves: {
      ar: [
        "استشارة لسماع توقعاتك ومناقشة ما يهمك في شكل الابتسامة.",
        "فحص صحة الفم والأسنان للتأكد من أن الأساس سليم قبل أي خطوة تجميلية.",
        "شرح الخيارات المتاحة والمزايا والحدود والاعتبارات الخاصة بكل خيار.",
        "خطة واضحة تشمل الخطوات والمواعيد والتكلفة قبل اتخاذ أي قرار.",
      ],
      en: [
        "A consultation to hear your expectations and discuss what matters to you about your smile.",
        "An examination of your oral health to make sure the foundation is sound before any cosmetic step.",
        "An explanation of available options, their benefits, limits and considerations.",
        "A clear plan covering steps, appointments and cost before you decide.",
      ],
    },
    candidates: {
      ar: [
        "من يرغب في تحسين لون أو شكل أو تناسق أسنانه الأمامية.",
        "من لديه ترميمات قديمة تؤثر على مظهر الابتسامة ويريد مناقشة بدائلها.",
        "من يريد معرفة ما هو ممكن واقعيًا قبل الالتزام بأي إجراء.",
      ],
      en: [
        "People hoping to improve the colour, shape or harmony of their front teeth.",
        "People with older restorations affecting the appearance of their smile who want to discuss alternatives.",
        "People who want to understand what is realistically possible before committing to any treatment.",
      ],
    },
    faqs: {
      ar: [
        { q: "ما الفرق بين تنظيف الأسنان والتبييض؟", a: "التنظيف يزيل البلاك والتصبغات السطحية، بينما التبييض يستخدم مواد مخصصة لتفتيح لون السن. لكل منهما هدف مختلف ويُناقش مع الطبيب." },
        { q: "هل تجميل الأسنان مناسب للجميع؟", a: "ليس بالضرورة. يجب تقييم صحة الفم واللثة أولًا، وقد تكون بعض الحالات بحاجة إلى علاج أساسي قبل أي إجراء تجميلي." },
        { q: "كيف أعرف الخيارات المتاحة في العيادة؟", a: "الخدمات المؤكدة حاليًا تظهر في صفحة الخدمات. أي تفاصيل إضافية حول توفر خيارات تجميلية محددة يجب تأكيدها مباشرة مع العيادة." },
      ],
      en: [
        { q: "What is the difference between cleaning and whitening?", a: "Cleaning removes plaque and surface staining, while whitening uses dedicated products to lighten the tooth shade. Each has a different purpose and should be discussed with your dentist." },
        { q: "Is cosmetic dentistry suitable for everyone?", a: "Not necessarily. Oral and gum health must be assessed first, and some cases may need essential treatment before any cosmetic procedure." },
        { q: "How do I know which options the clinic offers?", a: "The currently confirmed services are shown on the services page. Any additional details about specific cosmetic options should be confirmed directly with the clinic." },
      ],
    },
    note: {
      ar: "لا يمكن ضمان نتيجة تجميلية قبل الفحص. هذه الصفحة تعليمية ولا تحدد خيارًا أو نتيجة متوقعة لحالتك.",
      en: "A cosmetic result cannot be guaranteed before an examination. This page is educational and does not prescribe an option or expected result for your situation.",
    },
  },
];

/** Only the treatments this clinic offers, in the order set in site.config.ts. */
export const services: Service[] = site.services
  .map((slug) => allServices.find((service) => service.slug === slug))
  .filter((service): service is Service => Boolean(service));

export function getService(slug: string | undefined) {
  return services.find((service) => service.slug === slug);
}

export const serviceDisclaimer: L10n = {
  ar: "هذه المعلومات تعليمية عامة وليست نصيحة طبية شخصية. يلزم فحص الطبيب لتحديد ما يناسب حالتك.",
  en: "This is general educational information, not personal medical advice. A dentist's examination is needed to decide what suits your situation.",
};