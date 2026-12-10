const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-t1-studio",
    imageUrl: "/src/assets/images/op_p1_t1_infection_assessment_1796837160259.jpg",
    supportsXray: false,
    imageAlt: "Pretreatment Considerations Infection Control Medical History and Chief Complaint",
    hudTitleAr: "مكافحة العدوى والتاريخ الطبي والشكوى الرئيسية",
    hudBadgeEn: "Infection Control · 4 Barriers",
    interactiveParam: {
      labelAr: "ترتيب خطوات الاستقبال قبل الفحص السريري",
      minLabel: "1 حماية حاجزية",
      maxLabel: "3 شكوى رئيسية",
      defaultVal: 18,
      formatReadout: (v) => {
        if (v < 34) return { text: "مرحلة 1 Infection Control قبل الفحص", tone: "ok" };
        if (v < 68) return { text: "مرحلة 2 Comprehensive Medical History", tone: "warn" };
        return { text: "مرحلة 3 Chief Complaint بكلام المريض", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.14, y: 0.77 },
      p1: { x: 0.86, y: 0.77 },
      handleLabel: "اسحب مرحلة التقييم"
    },
    targets: [
      {
        id: "t1-mask-eyewear",
        labelAr: "الكمامة والنظارة الواقية",
        titleEn: "Masks & Protective Eyewear",
        descIq: "هذني من أدوات الحماية الحاجزية للكادر الطبي ولازم نطبقهن قبل وأثناء وبعد كل زيارة للمريض",
        syncKeywords: ["masks", "protective eyewear"],
        posPct: { x: 19, y: 34 },
        color: "#38BDF8"
      },
      {
        id: "t2-gloves-gown",
        labelAr: "الكفوف والصدرية الطبية",
        titleEn: "Gloves & Gowns",
        descIq: "هذني يكملن عناصر الحماية الحاجزية الأربعة وصارن متطلب قياسي لازم بكل شغل بعيادة الأسنان",
        syncKeywords: ["gloves", "gowns"],
        posPct: { x: 19, y: 58 },
        color: "#2DD4BF"
      },
      {
        id: "t3-systemic-cardiac",
        labelAr: "الأمراض الجهازية والقلبية",
        titleEn: "Systemic Diseases & Cardiac Abnormalities",
        descIq: "أمراض عامة ومشاكل بالقلب تخلينا نشتغل بإجراءات أقل إجهاداً للمريض أو ننطيه تغطية بمضاد حيوي وقائي",
        syncKeywords: ["Systemic diseases", "cardiac abnormalities", "prophylactic antibiotic"],
        posPct: { x: 51, y: 53 },
        color: "#F87171"
      },
      {
        id: "t4-aging-allergy",
        labelAr: "العمر والحساسية والأمراض المعدية",
        titleEn: "Aging Changes, Allergies & Contagious Diseases",
        descIq: "التاريخ الطبي الكامل يكشف النا الأمراض المعدية والحساسية اللي تمنع أدوية معينة وهمين التغيرات الفسلجية ويا التقدم بالعمر",
        syncKeywords: ["Physiologic changes associated with aging", "Contagious diseases", "Allergies"],
        posPct: { x: 51, y: 28 },
        color: "#FBBF24"
      },
      {
        id: "t5-chief-complaint",
        labelAr: "الشكوى الرئيسية بكلام المريض",
        titleEn: "Chief Complaint (Onset, Duration & Factors)",
        descIq: "أول معلومة ناخذها من المريض عموماً بكلامه الخاص نفسه ونخليه يشرح البداية والمدة والأعراض والعوامل المرتبطة",
        syncKeywords: ["Chief complaints", "in his own words", "onset, duration"],
        posPct: { x: 89, y: 40 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-infection",
        labelAr: "1 الحماية الحاجزية ومكافحة العدوى",
        badgeEn: "Infection Control · 4 Barriers",
        duration: 8,
        focus: { cx: 0.28, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t1-mask-eyewear",
        defaultParam: 15,
        seeIq: "معدات الحماية الحاجزية الأربعة قدامك الكمامات والنظارات الواقية والكفوف والصدرية الطبية",
        whyIq: "قبل الفحص والتشخيص لازم ننطي أولوية لمكافحة العدوى ونطبق إجراءاتها قبل وأثناء وبعد كل زيارة للمريض",
        tipIq: "أدوات الحماية الحاجزية القياسية الأربعة هي masks و protective eyewear و gloves و gowns",
        tipEn: "Before examination and diagnosis, barrier protection (masks, protective eyewear, gloves, gowns) is standard before, during, and after every visit."
      },
      {
        id: "sc-medical",
        labelAr: "2 التاريخ الطبي والحالات الجهازية",
        badgeEn: "Medical History · 4 Risk Groups",
        duration: 9,
        focus: { cx: 0.50, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t3-systemic-cardiac",
        defaultParam: 50,
        seeIq: "التركيز هنا على القلب والأوعية والرأس حتى نقيم الحالات الجهازية وتغيرات التقدم بالعمر",
        whyIq: "التاريخ الطبي الشامل يساعد الطبيب يلكط الحالات اللي ممكن تغيّر أو تعقّد أو تمنع إجراءات الأسنان",
        tipIq: "فرق بين الفئات الأربعة المعدية تريد احتياطات أو إحالة والقلب والجهازية تريد شغل أقل إجهاداً أو مضاد وقائي والحساسية تمنع أدوية معينة",
        tipEn: "Comprehensive medical history identifies conditions that alter, complicate, or contraindicate dental procedures."
      },
      {
        id: "sc-cc",
        labelAr: "3 استجواب الشكوى الرئيسية",
        badgeEn: "Chief Complaint · 1st Info Obtained",
        duration: 8,
        focus: { cx: 0.72, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t5-chief-complaint",
        defaultParam: 88,
        seeIq: "الطبيب يسمع ويوجه المريضة وهي تحجي عن شكواها بكلماتها الخاصة",
        whyIq: "الشكوى الرئيسية هي عموماً أول معلومة ناخذها ولازم نشجع ونوجه المريض حتى يناقش البداية والمدة والأعراض والعوامل المرتبطة",
        tipIq: "ركز على عبارة in his own words ويا العناصر الأربعة onset و duration و symptoms و related factors",
        tipEn: "Chief complaint is generally the first information obtained in the patient's own words covering onset, duration, symptoms, and related factors."
      }
    ],
    drawOverlay(ctx, _vw, _vh, tNorm, state, toPx, h) {
      const stageFrac = clamp(state.paramVal / 100, 0, 1);
      let spot = { x: 0.19, y: 0.47 };
      let rad = 0.19;
      let label = "Barrier Protection (4 Items)";
      if (stageFrac >= 0.34 && stageFrac < 0.68) {
        spot = { x: 0.50, y: 0.45 };
        rad = 0.21;
        label = "Medical Systemic Care";
      } else if (stageFrac >= 0.68) {
        spot = { x: 0.81, y: 0.46 };
        rad = 0.20;
        label = "Chief Complaint (Own Words)";
      }
      h.drawSpotlight(ctx, spot, rad, 0.26, "rgba(56, 189, 248, 0.14)");

      const p1 = toPx(0.29, 0.46);
      const p2 = toPx(0.42, 0.46);
      const p3 = toPx(0.59, 0.46);
      const p4 = toPx(0.71, 0.46);
      h.drawFlowTrack(ctx, [p1, p2], tNorm, "#38BDF8", { width: 2.4, pulseCount: 1, showTip: true });
      h.drawFlowTrack(ctx, [p3, p4], tNorm, "#2DD4BF", { width: 2.4, pulseCount: 1, showTip: true });

      if (stageFrac < 0.34) {
        const sp1 = toPx(0.19, 0.34);
        const sp2 = toPx(0.19, 0.58);
        h.drawShockRings(ctx, sp1.x, sp1.y, tNorm, 24, "#38BDF8");
        h.drawShockRings(ctx, sp2.x, sp2.y, (tNorm + 0.5) % 1, 24, "#2DD4BF");
      } else if (stageFrac < 0.68) {
        const heart = toPx(0.51, 0.53);
        const pulse = 0.5 + 0.5 * Math.sin(tNorm * Math.PI * 4);
        h.drawShockRings(ctx, heart.x, heart.y, tNorm, 18 + pulse * 10, "#F87171");
      } else {
        const pt = toPx(0.87, 0.39);
        const doc = toPx(0.76, 0.36);
        h.drawFlowTrack(ctx, [pt, doc], tNorm, "#A78BFA", { width: 2.2, pulseCount: 2, showTip: true });
      }
      const badgePos = toPx(spot.x, 0.20);
      h.drawCanvasPill(ctx, badgePos.x, badgePos.y, label, "#2DD4BF");
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-t1-studio",
    imageUrl: "/src/assets/images/op_p2_t1_cc_dental_v2_1796839629295.jpg",
    supportsXray: false,
    imageAlt: "Goals of Chief Complaint Discussion and Dental History",
    hudTitleAr: "أهداف الشكوى الرئيسية والتاريخ السني",
    hudBadgeEn: "C.C Goals · Dental History",
    interactiveParam: {
      labelAr: "تسلسل جمع المعطيات من الشكوى إلى أسئلة الأسنان",
      minLabel: "توثيق C C",
      maxLabel: "تحسس حراري ومضغ",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 35) return { text: "توثيق C C وبداية إيجابية للعلاقة", tone: "ok" };
        if (v < 68) return { text: "اشتباه Pulpal Damage أو Incomplete Fracture", tone: "warn" };
        return { text: "أسئلة محددة حرارة ومضغ ونزف لثة وألم", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.80 },
      p1: { x: 0.88, y: 0.80 },
      handleLabel: "اسحب مرحلة التاريخ السني"
    },
    targets: [
      {
        id: "t1-cc-record",
        labelAr: "تثبيت C C في قائمة المشاكل",
        titleEn: "Writing C.C in Problem List",
        descIq: "من نكتب الشكوى الرئيسية C C بالسجل يضمن الطبيب إنها ما تنسي ولا تنحذف من قائمة المشاكل",
        syncKeywords: ["By writing C.C", "omitted from the problem list"],
        posPct: { x: 20, y: 55 },
        color: "#FBBF24"
      },
      {
        id: "t2-cc-trust",
        labelAr: "بداية علاقة الطبيب والمريض",
        titleEn: "Positive Doctor-Patient Relationship",
        descIq: "المريض من يحس إن مشاكله مقدّرة ومفهومة تبدي العلاقة وياه بشكل إيجابي وتوضح النا الحاجة للفحوصات التشخيصية",
        syncKeywords: ["doctor-patient relationship", "recognized", "specific diagnostic tests"],
        posPct: { x: 18, y: 26 },
        color: "#2DD4BF"
      },
      {
        id: "t3-fracture-pulp",
        labelAr: "تضرر اللب وكسر السن غير المكتمل",
        titleEn: "Pulpal Damage & Incomplete Tooth Fracture",
        descIq: "السؤال عن الحشوات المكسورة أو الواكعة والرضوض والأعراض يدلنا على ضرر بالعصب أو كسر غير مكتمل ويستوجب فحوصات محددة",
        syncKeywords: ["pulpal damage", "incomplete tooth fracture", "fractured or lost restorations"],
        posPct: { x: 49, y: 39 },
        color: "#F87171"
      },
      {
        id: "t4-thermal",
        labelAr: "التحسس الحراري حار وبارد",
        titleEn: "Thermal Sensitivity Inquiry",
        descIq: "هواي مرضى ما يحجون هاي الأعراض من كيفهم لذلك لازم نسألهم مباشرة عن التحسس الحراري",
        syncKeywords: ["thermal sensitivity", "Patients may not volunteer"],
        posPct: { x: 69, y: 44 },
        color: "#38BDF8"
      },
      {
        id: "t5-chew-bleed",
        labelAr: "انزعاج المضغ ونزف اللثة",
        titleEn: "Chewing Discomfort & Gingival Bleeding",
        descIq: "الأسئلة المحددة بالعيادة همين تشمل الانزعاج ويا المضغ ونزف اللثة والألم",
        syncKeywords: ["discomfort during chewing", "gingival bleeding"],
        posPct: { x: 87, y: 50 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-cc-goals",
        labelAr: "1 توثيق C C والأهداف الثلاثة",
        badgeEn: "C.C Goals · Problem List Safety",
        duration: 8,
        focus: { cx: 0.28, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t1-cc-record",
        defaultParam: 18,
        seeIq: "الطبيب يسجل الشكوى الرئيسية C C بالملف قدام المريض حتى يبني علاقة علاجية زينة",
        whyIq: "هاي المعلومات كلش حيوية حتى نحدد يا فحوصات تشخيصية نحتاجها ونعرف السبب والعلاج ونضمن ما تنحذف الشكوى من الـ problem list",
        tipIq: "الـ C C تعني Chief Complaint وكتابتها تضمن عدم نسيانها من قائمة المشاكل",
        tipEn: "Writing C.C ensures the chief complaint is not omitted from the problem list and determines needed diagnostic tests."
      },
      {
        id: "sc-fracture",
        labelAr: "2 الحشوة المكسورة وتضرر العصب",
        badgeEn: "Dental History · Fracture & Pulp",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t3-fracture-pulp",
        defaultParam: 52,
        seeIq: "ضرس بحشوة مكسورة وخط فطر غير مكتمل نازل بالعاج باتجاه حجرة العصب",
        whyIq: "سؤال المريض عن الحشوات المكسورة أو الواكعة والرضوض ينبه الطبيب لمشاكل محتملة ويوجهه للفحص السريري والشعاعي وفحوصات محددة",
        tipIq: "أعراض تدل على pulpal damage أو incomplete tooth fracture توجب نسوي specific diagnosis tests أثناء الفحص",
        tipEn: "History suggestive of pulpal damage or incomplete tooth fracture requires specific diagnostic tests during examination."
      },
      {
        id: "sc-questions",
        labelAr: "3 الأسئلة الأربعة الموجهة بالمباشر",
        badgeEn: "Specific Questions · Cold/Hot/Chew/Bleed",
        duration: 8,
        focus: { cx: 0.72, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t4-thermal",
        defaultParam: 88,
        seeIq: "الموجات الحرارية حول التاج والتلامس الإطباقي بالمضغ والنزف عند حافة اللثة",
        whyIq: "المرضى هواي مرات ما يذكرون هاي الأعراض من كيفهم فلازم نسأل مباشرة عن الحرارة والمضغ ونزف اللثة والألم",
        tipIq: "الأسئلة الأربعة المحددة هي thermal sensitivity و discomfort during chewing و gingival bleeding و pain",
        tipEn: "Specific questions regarding thermal sensitivity, discomfort during chewing, gingival bleeding, and pain are warranted."
      }
    ],
    drawOverlay(ctx, _vw, _vh, tNorm, state, toPx, h) {
      const stage = clamp(state.paramVal / 100, 0, 1);
      let spot = { x: 0.20, y: 0.46 };
      let rad = 0.19;
      let pillTxt = "C.C Goals · Problem List";
      if (stage >= 0.35 && stage < 0.68) {
        spot = { x: 0.49, y: 0.45 };
        rad = 0.19;
        pillTxt = "Fracture & Pulpal Alert";
      } else if (stage >= 0.68) {
        spot = { x: 0.80, y: 0.47 };
        rad = 0.20;
        pillTxt = "4 Direct Symptom Questions";
      }
      h.drawSpotlight(ctx, spot, rad, 0.26, "rgba(251, 191, 36, 0.13)");

      if (stage < 0.35) {
        const clip = toPx(0.20, 0.55);
        h.drawShockRings(ctx, clip.x, clip.y, tNorm, 24, "#FBBF24");
      } else if (stage < 0.68) {
        const crackTop = toPx(0.485, 0.22);
        const crackMid = toPx(0.50, 0.34);
        const crackEnd = toPx(0.50, 0.46);
        h.drawFlowTrack(ctx, [crackTop, crackMid, crackEnd], tNorm, "#F87171", { width: 2.3, pulseCount: 2, showTip: true });
      } else {
        const cold = toPx(0.69, 0.44);
        const chew = toPx(0.81, 0.43);
        const bleed = toPx(0.94, 0.53);
        h.drawShockRings(ctx, cold.x, cold.y, tNorm, 20, "#38BDF8");
        h.drawShockRings(ctx, chew.x, chew.y, (tNorm + 0.35) % 1, 20, "#FBBF24");
        h.drawShockRings(ctx, bleed.x, bleed.y, (tNorm + 0.7) % 1, 18, "#FB7185");
      }
      const lblPt = toPx(spot.x, 0.17);
      h.drawCanvasPill(ctx, lblPt.x, lblPt.y, pillTxt, "#FBBF24");
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-t2-studio",
    imageUrl: "/src/assets/images/op_p2_t2_clinical_v2_1796839631249.jpg",
    supportsXray: false,
    imageAlt: "Clinical Examination Instruments Periodontium Dentition Occlusion and Prophylaxis",
    hudTitleAr: "أدوات الفحص السريري وتقييم البلاك",
    hudBadgeEn: "Clinical Exam · Clean Dry Mouth",
    interactiveParam: {
      labelAr: "مراحل الفحص السريري وتقييم الأسنان",
      minLabel: "1 تنظيف وتجفيف",
      maxLabel: "3 أدوات الفحص",
      defaultVal: 22,
      formatReadout: (v) => {
        if (v < 34) return { text: "Scaling مع Flossing مع Prophylaxis أولاً", tone: "ok" };
        if (v < 68) return { text: "فحص Periodontium و Dentition و Occlusion", tone: "info" };
        return { text: "استعمال Mirror و Explorer و Periodontal Probe", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.84, y: 0.78 },
      p1: { x: 0.16, y: 0.78 },
      handleLabel: "تسلسل خطوة الفحص"
    },
    targets: [
      {
        id: "t1-instruments",
        labelAr: "المرر والبروب والبريودنتل بروب",
        titleEn: "Mirror, Explorer & Periodontal Probe",
        descIq: "هذني الأدوات المناسبة اللي نحتاجها حتى نسوي الفحص السريري بترتيب داخل فم نظيف وجاف ومضوي زين",
        syncKeywords: ["mirror, explorer, and periodontal probe", "well-illuminated mouth"],
        posPct: { x: 18, y: 38 },
        color: "#38BDF8"
      },
      {
        id: "t2-periodontium",
        labelAr: "تقييم الأنسجة الداعمة Periodontium",
        titleEn: "Periodontium Assessment",
        descIq: "جزء من الفحص داخل الفم حتى نلاحظ بعيننا وبإيدنا الأنسجة المحيطة بالسن ونفرق الطبيعي عن غير الطبيعي",
        syncKeywords: ["periodontium", "hands-on"],
        posPct: { x: 49, y: 30 },
        color: "#FB7185"
      },
      {
        id: "t3-dentition-occlusion",
        labelAr: "الأسنان والإطباق Dentition & Occlusion",
        titleEn: "Dentition & Occlusion Examination",
        descIq: "نفحص الأسنان نفسهن وتطابقهن الفوك والجوا ونحكم بالتشخيص على أي اختلاف عن الوضع الطبيعي",
        syncKeywords: ["dentition", "occlusion", "variations from normal"],
        posPct: { x: 49, y: 50 },
        color: "#2DD4BF"
      },
      {
        id: "t4-prophylaxis",
        labelAr: "التنظيف الوقائي قبل الفحص",
        titleEn: "Scaling, Flossing & Toothbrushing Prophylaxis",
        descIq: "الفحص الدقيق ما يصير إلا من تكون الأسنان نظيفة وجافة وهالشي مرات يحتاج تنظيف جير أولي وخيط وتفريش وقائي قبل ما نفحص",
        syncKeywords: ["initial scaling, flossing, and a toothbrushing prophylaxis", "clean and dry"],
        posPct: { x: 85, y: 45 },
        color: "#FBBF24"
      },
      {
        id: "t5-plaque-risk",
        labelAr: "خطر التسوس الأساسي ومستوى البلاك",
        titleEn: "Baseline Caries Risk & Plaque Levels",
        descIq: "تحديده بأول فحص هو أساس التواصل ويا المريض والطبيب ويعطينا التوقع المستقبلي للعلاج ومن يكمل تقييم البلاك يلا نفحص باقي المناطق",
        syncKeywords: ["baseline caries risk", "plaque levels", "Once plaque assessment completed"],
        posPct: { x: 76, y: 56 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-prophy",
        labelAr: "1 التنظيف الوقائي وتقييم البلاك",
        badgeEn: "Clean Dry Teeth · Caries Risk",
        duration: 8,
        focus: { cx: 0.72, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t4-prophylaxis",
        defaultParam: 20,
        seeIq: "تنظيف الجير بالمقشطة وتمرير الخيط بين الأسنان والفرشاة تنظف السطح الخدي للضرس",
        whyIq: "الفحص الدقيق ما يصير إلا بأسنان نظيفة وجافة ومن يخلص تقييم البلاك يلا نكدر نفحص بقية المناطق",
        tipIq: "خطوات النظافة التمهيدية ثلاث initial scaling و flossing و toothbrushing prophylaxis قبل فحص الأسنان",
        tipEn: "Accurate examination requires clean, dry teeth via scaling, flossing, and toothbrushing prophylaxis; plaque assessment comes first."
      },
      {
        id: "sc-intraoral",
        labelAr: "2 فحص Periodontium و Dentition و Occlusion",
        badgeEn: "Intraoral Triad · Diagnosis",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t3-dentition-occlusion",
        defaultParam: 54,
        seeIq: "النموذج الشفاف يبينلك اللثة والأنسجة الداعمة وتراصف الأسنان والإطباق بين الفكين",
        whyIq: "الفحص داخل الفم يشمل Periodontium و Dentition و Occlusion حتى نلاحظ الطبيعي وغير الطبيعي ونحكم على الانحرافات",
        tipIq: "فرق بين Clinical examination ملاحظة باليد و Diagnosis الحكم على الانحراف عن الطبيعي",
        tipEn: "Intraoral assessments involve an examination of the periodontium, dentition, and occlusion."
      },
      {
        id: "sc-instruments",
        labelAr: "3 الأدوات الثلاثة والبيئة القياسية",
        badgeEn: "Mirror · Explorer · Probe",
        duration: 8,
        focus: { cx: 0.28, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t1-instruments",
        defaultParam: 88,
        seeIq: "المرر والبروب والبريودنتل بروب مرتبات يساراً جاهزات للفحص السريري المنظم",
        whyIq: "الفحص السريري نسويه بترتيب داخل فم نظيف وجاف ومضوي زين مع توفر هاي الأدوات الثلاثة",
        tipIq: "الأدوات الثلاثة المطلوبة هي mirror و explorer و periodontal probe",
        tipEn: "Systematic exam in a clean, dry, well-illuminated mouth requires a mirror, explorer, and periodontal probe."
      }
    ],
    drawOverlay(ctx, _vw, _vh, tNorm, state, toPx, h) {
      const stage = clamp(state.paramVal / 100, 0, 1);
      let spot = { x: 0.80, y: 0.49 };
      let rad = 0.20;
      let pillTxt = "Prophylaxis & Plaque Risk";
      if (stage >= 0.34 && stage < 0.68) {
        spot = { x: 0.49, y: 0.47 };
        rad = 0.20;
        pillTxt = "Periodontium · Dentition · Occlusion";
      } else if (stage >= 0.68) {
        spot = { x: 0.18, y: 0.46 };
        rad = 0.19;
        pillTxt = "Mirror · Explorer · Probe";
      }
      h.drawSpotlight(ctx, spot, rad, 0.26, "rgba(45, 212, 191, 0.14)");

      if (stage < 0.34) {
        const s1 = toPx(0.75, 0.51);
        const s2 = toPx(0.89, 0.42);
        h.drawFlowTrack(ctx, [s1, s2], tNorm, "#FBBF24", { width: 2.2, reciprocate: true, pulseCount: 1 });
      } else if (stage < 0.68) {
        const occ1 = toPx(0.37, 0.50);
        const occ2 = toPx(0.60, 0.50);
        h.drawFixedGuide(ctx, occ1, occ2, "Occlusion Plane", "#2DD4BF", true);
      } else {
        const inst = toPx(0.18, 0.42);
        h.drawShockRings(ctx, inst.x, inst.y, tNorm, 28, "#38BDF8");
      }
      const head = toPx(spot.x, 0.17);
      h.drawCanvasPill(ctx, head.x, head.y, pillTxt, "#2DD4BF");
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-t1-studio",
    imageUrl: "/src/assets/images/op_p3_t1_caries_v2_1796839632399.jpg",
    supportsXray: false,
    imageAlt: "Detection of Pit and Fissure and Smooth Surface Caries Lesions",
    hudTitleAr: "تشخيص تسوس الشقوق والسطوح الملساء",
    hudBadgeEn: "Caries Detection · Pit & Smooth",
    interactiveParam: {
      labelAr: "المقارنة السريرية لطرق اكتشاف آفات التسوس",
      minLabel: "بروب حاد خطر",
      maxLabel: "ضوء وأشعة وليزر",
      defaultVal: 42,
      formatReadout: (v) => {
        if (v < 26) return { text: "بروب حاد يسبب Cavitation ويمنع Remineralization", tone: "warn" };
        if (v < 58) return { text: "فحص بصري بالتكبير منطقة Gray-Yellow Opaque بأمان", tone: "ok" };
        return { text: "أشعة للخلفية وضوء للأمامية وتقنيات Air Abrasion و Laser", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.30, y: 0.52 },
      p1: { x: 0.67, y: 0.52 },
      handleLabel: "اسحب طريقة الكشف"
    },
    targets: [
      {
        id: "t1-sharp-explorer",
        labelAr: "خطر البروب الحاد بالـ Fissure",
        titleEn: "Sharp Explorer Cavitation Risk",
        descIq: "الضغط القوي بالبروب الحاد مو موثوق ويطلع نتائج كاذبة ويكسر الشق الضعيف ويسوي حفرة تمنع إعادة التمعدن",
        syncKeywords: ["sharp explorer", "sticky sensation", "cavitation", "remineralization"],
        posPct: { x: 15, y: 24 },
        color: "#F87171"
      },
      {
        id: "t2-visual-loupes",
        labelAr: "الفحص البصري بالتكبير آمن",
        titleEn: "Visual Observation with Magnification",
        descIq: "طريقة موثوقة وما تدمر السن من نفحصه وهو نظيف وجاف فتطلع الآفة كمنطقة معتمة رمادية أو رمادية مصفرة عبر المينا",
        syncKeywords: ["Visual observation with magnification", "gray or gray-yellow opaque area"],
        posPct: { x: 18, y: 74 },
        color: "#2DD4BF"
      },
      {
        id: "t3-anterior-fiber",
        labelAr: "التمرير الضوئي للأسنان الأمامية",
        titleEn: "Fiberoptic Transillumination (Anterior)",
        descIq: "يساعد برؤية تسوس الشقوق وبالأسنان الأمامية نكدر نشخص التسوس الجانبي بالأشعة أو بالفحص البصري بتمرير الضو",
        syncKeywords: ["Fiberoptic transillumination", "anterior teeth", "transillumination"],
        posPct: { x: 49, y: 31 },
        color: "#38BDF8"
      },
      {
        id: "t4-buccal-smooth",
        labelAr: "تسوس الـ Buccal و Lingual الأملس",
        titleEn: "Buccal & Lingual Smooth Caries",
        descIq: "نكدر نلكطه بسهولة بالفحص البصري وباللمس لأن السطح مكشوف كدامنا",
        syncKeywords: ["buccal and lingual surface", "easily detected"],
        posPct: { x: 53, y: 73 },
        color: "#A78BFA"
      },
      {
        id: "t5-proximal-xray-laser",
        labelAr: "الـ Proximal بالأشعة والليزر والهواء",
        titleEn: "Posterior Proximal Radiograph, Air Abrasion & Laser",
        descIq: "التسوس الجانبي الأصعب سريرياً وبالخلفية نلكطه عادة بالأشعة ويا تقنيات حديثة مثل Air abrasion و Laser",
        syncKeywords: ["proximal caries", "radiograph", "air abrasion and laser"],
        posPct: { x: 83, y: 42 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-explorer-risk",
        labelAr: "1 خطورة البروب الحاد بالـ Fissure",
        badgeEn: "Explorer Risk · Cavitation Danger",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.0 },
        highlightTargetId: "t1-sharp-explorer",
        defaultParam: 12,
        seeIq: "البروب الحاد يضغط داخل الشق المتآكل قرب الـ DEJ ويكسر المينا الضعيفة ويسوي حفرة فعلية",
        whyIq: "هاي الطريقة مو موثوقة وتنطي هواي تشخيصات موجبة كاذبة وسالبة كاذبة وتمنع السن من إعادة التمعدن",
        tipIq: "تسوس الشقوق يبدي قرب الـ DEJ لذا صعب ينكشف مبكراً بالأشعة إلا إذا صار واسع",
        tipEn: "Firm sharp explorer pressure produces false diagnoses and causes cavitation in demineralized pits, preventing remineralization."
      },
      {
        id: "sc-visual-mag",
        labelAr: "2 الفحص البصري بالتكبير لسن جاف",
        badgeEn: "Reliable Non-Destructive · Magnification",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.0 },
        highlightTargetId: "t2-visual-loupes",
        defaultParam: 42,
        seeIq: "العدسات المكبرة تسلط الضو على سن نظيف وجاف وتبين البقعة المعتمة الرمادية المصفرة جوا المينا",
        whyIq: "الملاحظة البصرية ويا التكبير لسن نظيف وجاف هي الطريقة الموثوقة اللي ما تدمر السن",
        tipIq: "شكل تسوس الشقوق هو gray or gray-yellow opaque area عبر الـ enamel",
        tipEn: "Visual observation with magnification of a clean dry tooth reveals a gray or gray-yellow opaque area through enamel."
      },
      {
        id: "sc-anterior-buccal",
        labelAr: "3 التمرير الضوئي الأمامي والـ Buccal",
        badgeEn: "Transillumination & Buccal Surface",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.0 },
        highlightTargetId: "t3-anterior-fiber",
        defaultParam: 68,
        seeIq: "مسبار الألياف البصرية بين قاطعين أماميين فوك وآفة السطح الخدي الأملس واضحة على الضرس جوا",
        whyIq: "التسوس الجانبي محصور عن البصر واللمس وبالأمامية ينكشف بالأشعة أو بالـ transillumination بينما الـ buccal و lingual سهل بصرياً وبالبروب",
        tipIq: "فرق بين الأمامية والخلفية والـ buccal والـ lingual لأن تجي هواي بالامتحان",
        tipEn: "Anterior proximal caries may use radiograph or visual transillumination; buccal and lingual lesions are easily detected."
      },
      {
        id: "sc-posterior-prox",
        labelAr: "4 الـ Proximal بالخلفية والأشعة والليزر",
        badgeEn: "Posterior Proximal · Radiograph & Laser",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.0 },
        highlightTargetId: "t5-proximal-xray-laser",
        defaultParam: 92,
        seeIq: "تماس محكم بين ضرسين خلفيين يخفي التسوس الجانبي وفوكاهم الكشط الهوائي والليزر وبالأسفل فيلم الأشعة كامل",
        whyIq: "التسوس الجانبي الخلفي نلكطه عادة بالأشعة ويا تقييم تقنيات جديدة مثل air abrasion و laser",
        tipIq: "الـ Posterior proximal lesions عادة بالـ radiograph والتقنيات قيد التقييم تشمل air abrasion و laser",
        tipEn: "Posterior proximal lesions are usually detected by radiograph; newer evaluated tools include air abrasion and laser."
      }
    ],
    drawOverlay(ctx, _vw, _vh, tNorm, state, toPx, h) {
      const val = clamp(state.paramVal / 100, 0, 1);
      let spot = { x: 0.16, y: 0.35 };
      let rad = 0.17;
      let label = "Explorer Danger (DEJ)";
      if (val >= 0.26 && val < 0.58) {
        spot = { x: 0.20, y: 0.67 };
        rad = 0.18;
        label = "Magnification · Clean Dry";
      } else if (val >= 0.58 && val < 0.80) {
        spot = { x: 0.50, y: 0.50 };
        rad = 0.21;
        label = "Transillumination & Buccal";
      } else if (val >= 0.80) {
        spot = { x: 0.83, y: 0.50 };
        rad = 0.21;
        label = "Posterior Radiograph & Laser";
      }
      h.drawSpotlight(ctx, spot, rad, 0.27, val < 0.26 ? "rgba(248, 113, 113, 0.16)" : "rgba(45, 212, 191, 0.14)");

      if (val < 0.26) {
        const tip = toPx(0.145, 0.21);
        const dej = toPx(0.15, 0.32);
        h.drawFlowTrack(ctx, [tip, dej], tNorm, "#F87171", { width: 2.3, reciprocate: true, pulseCount: 1 });
        h.drawShockRings(ctx, dej.x, dej.y, tNorm, 20, "#F87171");
      } else if (val < 0.58) {
        const occl = toPx(0.17, 0.72);
        h.drawShockRings(ctx, occl.x, occl.y, tNorm, 24, "#2DD4BF");
      } else if (val < 0.80) {
        const wand = toPx(0.45, 0.47);
        const prox = toPx(0.495, 0.34);
        const buc = toPx(0.53, 0.71);
        h.drawFlowTrack(ctx, [wand, prox], tNorm, "#38BDF8", { width: 2.5, pulseCount: 2, showTip: true });
        h.drawShockRings(ctx, buc.x, buc.y, (tNorm + 0.4) % 1, 20, "#A78BFA");
      } else {
        const contact = toPx(0.83, 0.41);
        const xray = toPx(0.83, 0.76);
        h.drawShockRings(ctx, contact.x, contact.y, tNorm, 20, "#FBBF24");
        h.drawShockRings(ctx, xray.x, xray.y, (tNorm + 0.5) % 1, 20, "#38BDF8");
      }
      const pillPt = toPx(spot.x, spot.y > 0.58 ? 0.42 : 0.14);
      h.drawCanvasPill(ctx, pillPt.x, pillPt.y, label, val < 0.26 ? "#F87171" : "#2DD4BF");
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-t2-studio",
    imageUrl: "/src/assets/images/op_p3_t2_pulp_v2_1796839633759.jpg",
    supportsXray: false,
    imageAlt: "Assessment of Pulp Vitality Thermal EPT and Test Cavity",
    hudTitleAr: "تقييم حيوية اللب الحراري والكهربائي وتجويف الفحص",
    hudBadgeEn: "Pulp Vitality · Thermal EPT Cavity",
    interactiveParam: {
      labelAr: "تسلسل اختبارات حيوية العصب وموثوقيتها",
      minLabel: "1 حراري بارد وحار",
      maxLabel: "3 Test Cavity",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 35) return { text: "الحراري Tetrafluoroethane أو Ice أو Gutta-percha", tone: "info" };
        if (v < 70) return { text: "EPT يمنع في Wet Field أو Metallic Restorations بدون عزل", tone: "warn" };
        return { text: "Test Cavity تحضير بدون مخدر حتى قطع Dentin بالـ Bur", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.80 },
      p1: { x: 0.84, y: 0.80 },
      handleLabel: "تدرج اختبارات العصب"
    },
    targets: [
      {
        id: "t1-cold-test",
        labelAr: "الاختبار البارد Tetrafluoroethane أو ثلج",
        titleEn: "Cold Testing (Tetrafluoroethane & Ice Pencil)",
        descIq: "قطنة مشبعة برذاذ مبرد مثل Tetrafluoroethane أو قلم ثلج مجمد جوا كاربولة تخدير معقمة نخليه على السن حتى نفحص الحيوية",
        syncKeywords: ["tetrafluoroethane", "pencil of ice", "sterilized anaesthetic cartridge"],
        posPct: { x: 14, y: 40 },
        color: "#38BDF8"
      },
      {
        id: "t2-hot-gp",
        labelAr: "الاختبار الحار Heated Gutta-Percha",
        titleEn: "Hot Application (Heated Gutta-Percha)",
        descIq: "نخلي قطعة مسخنة من مادة الـ gutta-percha على سطح السن حتى نشوف استجابة العصب للحرارة",
        syncKeywords: ["heated piece of gutta-percha"],
        posPct: { x: 24, y: 36 },
        color: "#FB7185"
      },
      {
        id: "t3-ept-probe",
        labelAr: "جهاز فحص العصب الكهربائي EPT",
        titleEn: "Electric Pulp Tester (Limitations)",
        descIq: "يفحصلك حيوية العصب بس ما يعكس صحة اللب الحقيقية ولا مستقبله وتوقعه العلاجي prognosis",
        syncKeywords: ["Electric pulp tester", "does not reflect the health of the pulp"],
        posPct: { x: 47, y: 43 },
        color: "#FBBF24"
      },
      {
        id: "t4-ept-insulate",
        labelAr: "محددات الـ EPT الرطوبة والمعادن",
        titleEn: "Wet Field & Metallic Restoration Insulation",
        descIq: "ما يصير تستخدمه بمكان رطب ولا على أسنان بيها حشوات معدنية إلا إذا عزلت الأسنان المجاورة زين",
        syncKeywords: ["wet field", "metallic restorations", "insulate adjacent teeth"],
        posPct: { x: 54, y: 48 },
        color: "#F87171"
      },
      {
        id: "t5-test-cavity",
        labelAr: "تجويف الاختبار Test Cavity بدون مخدر",
        titleEn: "Test Cavity Without Anesthetic",
        descIq: "نلجأ إله من يفشل الحراري والكهربائي والسن محتاج حشوة فنبدي نحفر بدون بنج ومن يحس بألم عند قطع العاج بالبير تتأكد حيوية العصب",
        syncKeywords: ["test cavity", "without using anesthetic", "dentin is cut with a bur"],
        posPct: { x: 83, y: 45 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-thermal",
        labelAr: "1 الاختبار الحراري البارد والحار",
        badgeEn: "Thermal · Cold & Heated Gutta-Percha",
        duration: 8,
        focus: { cx: 0.28, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t1-cold-test",
        defaultParam: 18,
        seeIq: "كرة القطن المبردة وقلم الثلج بكاربولة التخدير المعقمة ويا قطعة الـ gutta-percha المسخنة على سطح السن",
        whyIq: "كل سن بيه حشوة واسعة أو لب مشكوك بحيويته لازم نفحصه والبارد والحار طريقة كلش مفيدة حتى نحدد الحيوية",
        tipIq: "البارد tetrafluoroethane أو pencil of ice بكاربولة معقمة والحار heated piece of gutta-percha",
        tipEn: "Cold uses tetrafluoroethane spray or ice pencil from sterilized cartridge; hot uses heated gutta-percha."
      },
      {
        id: "sc-ept",
        labelAr: "2 محددات جهاز الـ EPT وعزل المعادن",
        badgeEn: "EPT Limitations · No Wet / Metallic Contact",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t4-ept-insulate",
        defaultParam: 52,
        seeIq: "مسبار الـ EPT على السن الجاف ويا شريحة عزل عمودية شفافة تفصله عن السن المجاور اللي بيه حشوة معدنية",
        whyIq: "ما يصير نستخدمه بحقل رطب ولا على أسنان بحشوات معدنية بلا عزل وهمين ما يعكس صحة العصب أو إنذاره",
        tipIq: "أهم نقطتين ممنوع بالـ wet field وبلا عزل مع الـ metallic restorations ولا يعكس صحة اللب أو الـ prognosis",
        tipEn: "EPT cannot be used in a wet field or with metallic restorations unless adjacent teeth are insulated and does not reflect pulp health."
      },
      {
        id: "sc-test-cavity",
        labelAr: "3 حفرة الاختبار Test Cavity بدون بنج",
        badgeEn: "Last Resort · Dentin Cut No Anesthetic",
        duration: 8,
        focus: { cx: 0.72, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t5-test-cavity",
        defaultParam: 88,
        seeIq: "قطع المينا ثم العاج بالبير بدون بنج وتبين شرارة التنبيه العصبي فوك حجرة اللب الحي",
        whyIq: "نسويه من يفشل الحراري والكهربائي وتكون الحشوة مطلوبة ومن يطلع ألم وقت قطع العاج بالبير تتأكد حيوية العصب",
        tipIq: "شرطان للـ test cavity فشل الحراري والـ EPT ثنينهم مع وجود حاجة لحشوة ونبدي بدون anesthetic",
        tipEn: "Used when thermal and EPT fail and restoration is indicated; pain when cutting dentin with a bur confirms vitality."
      }
    ],
    drawOverlay(ctx, _vw, _vh, tNorm, state, toPx, h) {
      const stage = clamp(state.paramVal / 100, 0, 1);
      let spot = { x: 0.19, y: 0.48 };
      let rad = 0.19;
      let pillTxt = "Thermal · Cold & Hot";
      if (stage >= 0.35 && stage < 0.70) {
        spot = { x: 0.51, y: 0.47 };
        rad = 0.19;
        pillTxt = "EPT · Insulate Metallic";
      } else if (stage >= 0.70) {
        spot = { x: 0.83, y: 0.47 };
        rad = 0.17;
        pillTxt = "Test Cavity (No Anesthetic)";
      }
      h.drawSpotlight(ctx, spot, rad, 0.26, "rgba(56, 189, 248, 0.14)");

      if (stage < 0.35) {
        const cPt = toPx(0.13, 0.38);
        const hPt = toPx(0.20, 0.42);
        h.drawShockRings(ctx, cPt.x, cPt.y, tNorm, 22, "#38BDF8");
        h.drawShockRings(ctx, hPt.x, hPt.y, (tNorm + 0.5) % 1, 20, "#FB7185");
      } else if (stage < 0.70) {
        const probe = toPx(0.47, 0.43);
        const insTop = toPx(0.525, 0.25);
        const insBot = toPx(0.545, 0.62);
        h.drawShockRings(ctx, probe.x, probe.y, tNorm, 22, "#FBBF24");
        h.drawFixedGuide(ctx, insTop, insBot, "Insulation Strip", "#2DD4BF", true);
      } else {
        const dentin = toPx(0.83, 0.42);
        const pulp = toPx(0.83, 0.52);
        h.drawFlowTrack(ctx, [dentin, pulp], tNorm, "#F87171", { width: 2.4, pulseCount: 2, showTip: true });
        h.drawShockRings(ctx, pulp.x, pulp.y, tNorm, 22, "#2DD4BF");
      }
      const badgePos = toPx(spot.x, 0.15);
      h.drawCanvasPill(ctx, badgePos.x, badgePos.y, pillTxt, "#2DD4BF");
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-t1-studio",
    imageUrl: "/src/assets/images/op_p4_t1_perc_palp_v2_1796839634604.jpg",
    supportsXray: false,
    imageAlt: "Percussion Test Maxillary Sinus Proximity and Palpation Over Apical Region",
    hudTitleAr: "اختبار الطرق Percussion والجس Palpation",
    hudBadgeEn: "Percussion & Palpation Tests",
    interactiveParam: {
      labelAr: "التمييز التشريحي بين طرق السن العلوي وجس الذروة",
      minLabel: "1 طرق بمقبض المرر",
      maxLabel: "3 جس خراج الذروة",
      defaultVal: 22,
      formatReadout: (v) => {
        if (v < 36) return { text: "Percussion إصابة بالـ Periodontal Membrane", tone: "info" };
        if (v < 68) return { text: "تنبيه Maxillary Sinusitis قد تعطي ألم طرق بالعلوي", tone: "warn" };
        return { text: "Palpation Alveolar Abscess متقدم أو Periapical Pathosis", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.22, y: 0.85 },
      p1: { x: 0.78, y: 0.85 },
      handleLabel: "انتقل بين الطرق والجس"
    },
    targets: [
      {
        id: "t1-mirror-tap",
        labelAr: "الطرق اللطيف بنهاية مقبض المرر",
        titleEn: "Gently Tapping with Mouth Mirror Handle",
        descIq: "نسويه بالطرق الخفيف على السطوح الطاحنة أو القاطعة للسن المشتبه بيه والأسنان اللي بصفه بنهاية يد المرر",
        syncKeywords: ["gently tapping", "handle of a mouth mirror", "adjacent teeth"],
        posPct: { x: 25, y: 63 },
        color: "#38BDF8"
      },
      {
        id: "t2-pdl-injury",
        labelAr: "إصابة الغشاء حول الجذر Periodontal Membrane",
        titleEn: "Periodontal Membrane Injury",
        descIq: "الوجع ويا الطرق يدل على إصابة محتملة بالـ periodontal membrane بسبب التهاب العصب أو اللثة والأنسجة الداعمة",
        syncKeywords: ["periodontal membrane", "pulpal or periodontal inflammation"],
        posPct: { x: 24, y: 44 },
        color: "#FBBF24"
      },
      {
        id: "t3-max-sinus",
        labelAr: "قرب الجيب الفكي والتهاب الجيوب",
        titleEn: "Maxillary Sinus Proximity & Sinusitis",
        descIq: "لازم ندير بالنا من نفسر استجابة موجبة بالأسنان العلوية لأن قربها من الجيوب الفكية همين يخليها توجع بالطرق ويا التهاب الجيوب",
        syncKeywords: ["maxillary sinuses", "maxillary sinusitis", "positive response"],
        posPct: { x: 23, y: 21 },
        color: "#F87171"
      },
      {
        id: "t4-palpation-finger",
        labelAr: "جس الغشاء المخاطي بإصبع السبابة",
        titleEn: "Index Finger Palpation (Facial & Lingual Mucosa)",
        descIq: "نسويه بدعك إصبع السبابة على طول الـ facial والـ lingual mucosa اللي تغطي المنطقة الذروية للسن",
        syncKeywords: ["rubbing the index finger", "facial and lingual mucosa"],
        posPct: { x: 76, y: 61 },
        color: "#2DD4BF"
      },
      {
        id: "t5-apical-abscess",
        labelAr: "الخراج السنخي المتقدم ومرض الذروة",
        titleEn: "Advanced Alveolar Abscess / Periapical Pathosis",
        descIq: "الخراج السنخي بمرحلة متقدمة أو أي periapical pathosis ثانية ممكن تطلع ألم من تجسها بإصبعك",
        syncKeywords: ["apical region", "alveolar abscess in an advanced stage", "periapical pathosis"],
        posPct: { x: 70, y: 69 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-percussion",
        labelAr: "1 الطرق بمقبض المرر والرباط السني",
        badgeEn: "Percussion · Mirror Handle Tapping",
        duration: 8,
        focus: { cx: 0.30, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t1-mirror-tap",
        defaultParam: 20,
        seeIq: "نهاية يد المرر تطرق بلطف السطح الطاحن للضرس العلوي والاهتزاز ينزل للغشاء المحيط بالجذر",
        whyIq: "الألم ويا الطرق يدل على إصابة محتملة بالـ periodontal membrane من التهاب عصب أو التهاب لثوي حول السن",
        tipIq: "تذكر الطرق يصير بـ end of the handle of a mouth mirror وبشكل لطيف على السن المشتبه بيه و adjacent teeth",
        tipEn: "Gently tap occlusal or incisal surfaces of suspected and adjacent teeth with the mouth mirror handle end."
      },
      {
        id: "sc-sinusitis",
        labelAr: "2 مهم وراد بالامتحان الجيوب الفكية العلوية",
        badgeEn: "Caution · Maxillary Sinusitis",
        duration: 8,
        focus: { cx: 0.30, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t3-max-sinus",
        defaultParam: 54,
        seeIq: "تجويف الجيب الفكي العلوي يبين فوك قمم جذور الأضراس العلوية مباشرة وملاصق إلها",
        whyIq: "الأسنان القريبة من الجيوب الفكية همين ممكن تطلع وجع ويا الطرق من يكون عند المريض التهاب بالجيوب الفكية",
        tipIq: "مهم وراد بالامتحان دير بالك من تفسر نتيجة طرق موجبة على الـ maxillary teeth لاحتمال وجود maxillary sinusitis",
        tipEn: "Positive percussion on maxillary teeth requires caution because proximity to maxillary sinuses causes pain in maxillary sinusitis."
      },
      {
        id: "sc-palpation",
        labelAr: "3 الجس فوق المنطقة الذروية والخراج",
        badgeEn: "Palpation · Facial & Lingual Mucosa",
        duration: 8,
        focus: { cx: 0.70, cy: 0.50, scale: 1.06 },
        highlightTargetId: "t4-palpation-finger",
        defaultParam: 88,
        seeIq: "إصبع السبابة بالقفاز يدعك الغشاء المخاطي الوجهي فوك المنطقة الذروية اللي بيها خراج سنخي",
        whyIq: "الخراج السنخي بمرحلة متقدمة أو أي periapical pathosis ثانية ممكن تسوي وجع ويا الجس",
        tipIq: "الجس يصير بدعك الـ index finger على طول الـ facial و lingual mucosa فوك الـ apical region",
        tipEn: "Rubbing the index finger along facial and lingual mucosa over the apical region detects tenderness from advanced alveolar abscess."
      }
    ],
    drawOverlay(ctx, _vw, _vh, tNorm, state, toPx, h) {
      const stage = clamp(state.paramVal / 100, 0, 1);
      let spot = { x: 0.25, y: 0.52 };
      let rad = 0.21;
      let pillTxt = "Percussion · Handle End";
      if (stage >= 0.36 && stage < 0.68) {
        spot = { x: 0.24, y: 0.32 };
        rad = 0.19;
        pillTxt = "Caution: Maxillary Sinusitis";
      } else if (stage >= 0.68) {
        spot = { x: 0.72, y: 0.62 };
        rad = 0.20;
        pillTxt = "Palpation · Apical Abscess";
      }
      h.drawSpotlight(ctx, spot, rad, 0.26, stage >= 0.36 && stage < 0.68 ? "rgba(248, 113, 113, 0.16)" : "rgba(45, 212, 191, 0.14)");

      if (stage < 0.36) {
        const tap = toPx(0.25, 0.62);
        const root = toPx(0.24, 0.44);
        h.drawFlowTrack(ctx, [tap, root], tNorm, "#38BDF8", { width: 2.3, reciprocate: true, pulseCount: 1 });
        h.drawShockRings(ctx, tap.x, tap.y, tNorm, 20, "#38BDF8");
        h.drawShockRings(ctx, root.x, root.y, (tNorm + 0.4) % 1, 22, "#FBBF24");
      } else if (stage < 0.68) {
        const sinPt = toPx(0.23, 0.21);
        const apexPt = toPx(0.24, 0.36);
        h.drawShockRings(ctx, sinPt.x, sinPt.y, tNorm, 26, "#F87171");
        h.drawFixedGuide(ctx, sinPt, apexPt, "Sinus Proximity", "#F87171", true);
      } else {
        const f1 = toPx(0.75, 0.59);
        const f2 = toPx(0.79, 0.64);
        const ab = toPx(0.70, 0.69);
        h.drawFlowTrack(ctx, [f1, f2], tNorm, "#2DD4BF", { width: 2.3, reciprocate: true, pulseCount: 1 });
        h.drawShockRings(ctx, ab.x, ab.y, tNorm, 24, "#FB7185");
      }
      const lbl = toPx(spot.x, 0.10);
      h.drawCanvasPill(ctx, lbl.x, lbl.y, pillTxt, stage >= 0.36 ? "#FBBF24" : "#38BDF8");
    }
  }
};

export { TOPIC_STUDIOS };
