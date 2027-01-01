(function () {
  /**
   * Master Study App — Class VI Academic Suite
   * Reference Data: Quick Formulas, Grammar Tables, and Curated Chapter Videos
   */
  
  const formulas = [
    // ---------------- MATHEMATICS ----------------
    {
      id: 'math_perimeter_area',
      subject: 'MATH',
      subjectName: 'Mathematics',
      category: 'Mensuration',
      title: 'Perimeter & Area Formulas',
      summary: 'Core formulas for calculating perimeter and area of 2D geometric shapes.',
      content: [
        { label: 'Perimeter of Rectangle', formula: '2 × (Length + Breadth)', note: 'P = 2(l + b)' },
        { label: 'Area of Rectangle', formula: 'Length × Breadth', note: 'A = l × b' },
        { label: 'Perimeter of Square', formula: '4 × Side', note: 'P = 4s' },
        { label: 'Area of Square', formula: 'Side × Side', note: 'A = s²' },
        { label: 'Perimeter of Equilateral Triangle', formula: '3 × Side', note: 'P = 3a' },
        { label: 'Perimeter of Regular Hexagon', formula: '6 × Side', note: 'P = 6s' }
      ]
    },
    {
      id: 'math_divisibility',
      subject: 'MATH',
      subjectName: 'Mathematics',
      category: 'Number Play',
      title: 'Divisibility Rules (2 to 11)',
      summary: 'Quick mental tests to check if a number divides evenly without long division.',
      content: [
        { label: 'Divisible by 2', formula: 'Last digit is even (0, 2, 4, 6, 8)', note: 'e.g. 4,598' },
        { label: 'Divisible by 3', formula: 'Sum of all digits is a multiple of 3', note: 'e.g. 729 → 7+2+9=18 (divisible)' },
        { label: 'Divisible by 4', formula: 'Number formed by last 2 digits is divisible by 4', note: 'e.g. 1,324 → 24 ÷ 4 = 6' },
        { label: 'Divisible by 5', formula: 'Last digit is 0 or 5', note: 'e.g. 845, 12,390' },
        { label: 'Divisible by 6', formula: 'Divisible by both 2 AND 3', note: 'Must be even & digit sum multiple of 3' },
        { label: 'Divisible by 8', formula: 'Number formed by last 3 digits is divisible by 8', note: 'e.g. 5,128 → 128 ÷ 8 = 16' },
        { label: 'Divisible by 9', formula: 'Sum of all digits is a multiple of 9', note: 'e.g. 8,118 → 8+1+1+8=18 (divisible)' },
        { label: 'Divisible by 10', formula: 'Last digit is exactly 0', note: 'e.g. 4,320' },
        { label: 'Divisible by 11', formula: '|Sum of odd place digits - Sum of even place digits| = 0 or multiple of 11', note: 'e.g. 1,331 → (1+3)-(3+1)=0' }
      ]
    },
    {
      id: 'math_integers',
      subject: 'MATH',
      subjectName: 'Mathematics',
      category: 'Integers',
      title: 'Integers & Number Line Rules',
      summary: 'Sign rules for addition, subtraction, and absolute values.',
      content: [
        { label: 'Addition (Same Signs)', formula: '(+) + (+) = (+),  (-) + (-) = (-)', note: 'Add values and keep the common sign' },
        { label: 'Addition (Opposite Signs)', formula: 'Subtract smaller from larger, keep sign of larger absolute value', note: 'e.g. (-8) + 5 = -3,  8 + (-5) = +3' },
        { label: 'Subtraction Rule', formula: 'a - b = a + (-b)', note: 'Subtracting a number is adding its additive inverse' },
        { label: 'Subtracting Negative', formula: 'a - (-b) = a + b', note: 'Two consecutive minuses turn into plus: 7 - (-3) = 10' },
        { label: 'Absolute Value', formula: '|x| ≥ 0 always', note: 'Distance from 0 on number line: |-7| = 7, |7| = 7' }
      ]
    },
    {
      id: 'math_fractions_decimals',
      subject: 'MATH',
      subjectName: 'Mathematics',
      category: 'Fractions',
      title: 'Fractions & Decimals Conversion',
      summary: 'Equivalent fractions, benchmarks, and percentage conversions.',
      content: [
        { label: '1/2', formula: '0.5 = 50%', note: 'Half' },
        { label: '1/4', formula: '0.25 = 25%', note: 'Quarter' },
        { label: '3/4', formula: '0.75 = 75%', note: 'Three-quarters' },
        { label: '1/5', formula: '0.2 = 20%', note: 'One-fifth' },
        { label: '1/10', formula: '0.1 = 10%', note: 'One-tenth' },
        { label: 'Mixed to Improper', formula: 'a b/c = (a × c + b) / c', note: 'e.g. 2 3/4 = (2×4 + 3)/4 = 11/4' }
      ]
    },
    {
      id: 'math_angles',
      subject: 'MATH',
      subjectName: 'Mathematics',
      category: 'Geometry',
      title: 'Angle Classifications',
      summary: 'Measurement bounds for angles in geometry.',
      content: [
        { label: 'Acute Angle', formula: '0° < θ < 90°', note: 'Sharper than a square corner' },
        { label: 'Right Angle', formula: 'θ = 90°', note: 'Exact square corner' },
        { label: 'Obtuse Angle', formula: '90° < θ < 180°', note: 'Wider than a right angle' },
        { label: 'Straight Angle', formula: 'θ = 180°', note: 'Exact straight line' },
        { label: 'Reflex Angle', formula: '180° < θ < 360°', note: 'Greater than half turn' },
        { label: 'Complete Turn', formula: 'θ = 360°', note: 'Full circle rotation' }
      ]
    },
  
    // ---------------- SCIENCE ----------------
    {
      id: 'sci_vitamins',
      subject: 'SCIENCE',
      subjectName: 'Science',
      category: 'Nutrition',
      title: 'Vitamins & Deficiency Diseases Table',
      summary: 'Essential dietary nutrients, deficiency syndromes, and major symptoms.',
      content: [
        { label: 'Vitamin A', formula: 'Loss of Vision / Night Blindness', note: 'Poor vision in darkness, complete vision loss' },
        { label: 'Vitamin B1', formula: 'Beriberi', note: 'Weak muscles and very little energy to work' },
        { label: 'Vitamin C', formula: 'Scurvy', note: 'Bleeding gums, wounds take longer time to heal' },
        { label: 'Vitamin D', formula: 'Rickets', note: 'Bones become soft and bent' },
        { label: 'Calcium', formula: 'Bone and Tooth Decay', note: 'Weak bones, tooth decay' },
        { label: 'Iodine', formula: 'Goitre', note: 'Glands in the neck appear swollen, mental disability in children' },
        { label: 'Iron', formula: 'Anaemia', note: 'General fatigue and weakness' }
      ]
    },
    {
      id: 'sci_magnetism',
      subject: 'SCIENCE',
      subjectName: 'Science',
      category: 'Physics',
      title: 'Magnetism Laws & Properties',
      summary: 'Fundamental rules of magnetic materials and poles.',
      content: [
        { label: 'Magnetic Poles', formula: 'Every magnet has two poles: North (N) and South (S)', note: 'Magnetic force is strongest at the poles' },
        { label: 'Law of Attraction', formula: 'Opposite poles attract: N ↔ S', note: 'Unlike poles pull together' },
        { label: 'Law of Repulsion', formula: 'Similar poles repel: N ⇆ N,  S ⇆ S', note: 'Repulsion is the sure test of magnetism' },
        { label: 'Freely Suspended Magnet', formula: 'Always points North-South direction', note: 'Basis of the magnetic compass' },
        { label: 'Magnetic Materials', formula: 'Iron, Cobalt, Nickel', note: 'Attracted by magnets' },
        { label: 'Demagnetization', formula: 'Heating, hammering, or dropping from height', note: 'Causes a magnet to lose properties' }
      ]
    },
    {
      id: 'sci_si_units',
      subject: 'SCIENCE',
      subjectName: 'Science',
      category: 'Measurement',
      title: 'SI Units & Metric Prefixes',
      summary: 'Standard International units of measurement for length, mass, and time.',
      content: [
        { label: 'Length (SI Unit)', formula: 'Meter (m)', note: '1 km = 1,000 m,  1 m = 100 cm,  1 cm = 10 mm' },
        { label: 'Mass / Weight (SI Unit)', formula: 'Kilogram (kg)', note: '1 kg = 1,000 grams (g),  1 g = 1,000 milligrams (mg)' },
        { label: 'Time (SI Unit)', formula: 'Second (s)', note: '1 hour = 60 minutes = 3,600 seconds' },
        { label: 'Temperature (SI Unit)', formula: 'Kelvin (K) / Celsius (°C)', note: 'Water freezes at 0°C, boils at 100°C' },
        { label: 'Rectilinear Motion', formula: 'Motion along a straight line', note: 'e.g. Sprinter in 100m race' },
        { label: 'Periodic Motion', formula: 'Repeats after regular interval', note: 'e.g. Pendulum, hands of a clock' }
      ]
    },
    {
      id: 'sci_separation',
      subject: 'SCIENCE',
      subjectName: 'Science',
      category: 'Chemistry',
      title: 'Separation of Substances Cheat Sheet',
      summary: 'Techniques used to separate mixtures in everyday life.',
      content: [
        { label: 'Handpicking', formula: 'Separating larger impurities by hand', note: 'e.g. Stones from rice or wheat' },
        { label: 'Threshing', formula: 'Beating stalks to free grain seeds', note: 'Done manually or with bullocks/machines' },
        { label: 'Winnowing', formula: 'Wind separation of heavier & lighter components', note: 'Separates husk from grains' },
        { label: 'Sieving', formula: 'Separation based on particle size difference', note: 'Flour sieve removes bran' },
        { label: 'Sedimentation & Decantation', formula: 'Heavier solid settles down, clear liquid poured off', note: 'Muddy water settling' },
        { label: 'Filtration', formula: 'Passing liquid through a fine filter paper or cloth', note: 'Tea leaves, paneer separation' },
        { label: 'Evaporation', formula: 'Liquid turning into vapor leaving dissolved solids', note: 'Obtaining salt from sea water' }
      ]
    },
  
    // ---------------- SANSKRIT & HINDI ----------------
    {
      id: 'san_karak',
      subject: 'SANSKRIT',
      subjectName: 'Sanskrit & Hindi',
      category: 'Grammar',
      title: 'कारक एवं विभक्ति सारणी (Karak & Vibhakti)',
      summary: 'Eight cases, case endings (विभक्तियाँ), and case markers (कारक चिह्न).',
      content: [
        { label: 'प्रथमा विभक्ति', formula: 'कर्ता (Subject) — चिह्न: "ने"', note: 'रामः (राम ने)' },
        { label: 'द्वितीया विभक्ति', formula: 'कर्म (Object) — चिह्न: "को"', note: 'रामम् (राम को)' },
        { label: 'तृतीया विभक्ति', formula: 'करण (Instrument) — चिह्न: "से / के द्वारा"', note: 'रामेण (राम से/द्वारा)' },
        { label: 'चतुर्थी विभक्ति', formula: 'सम्प्रदान (Recipient) — चिह्न: "के लिए"', note: 'रामाय (राम के लिए)' },
        { label: 'पञ्चमी विभक्ति', formula: 'अपादान (Separation) — चिह्न: "से (अलग होना)"', note: 'रामात् (राम से अलग)' },
        { label: 'षष्ठी विभक्ति', formula: 'सम्बन्ध (Possessive) — चिह्न: "का, के, की"', note: 'रामस्य (राम का/के/की)' },
        { label: 'सप्तमी विभक्ति', formula: 'अधिकरण (Locative) — चिह्न: "में, पर"', note: 'रामे (राम में/पर)' },
        { label: 'सम्बोधन', formula: 'सम्बोधन (Vocative) — चिह्न: "हे!, अरे!"', note: 'हे राम! (हे राम!)' }
      ]
    },
    {
      id: 'san_dhatu_path',
      subject: 'SANSKRIT',
      subjectName: 'Sanskrit',
      category: 'Dhatu Roop',
      title: 'पठ् धातु रूप (लट् लकार — वर्तमान काल)',
      summary: 'Present tense conjugations for root verb पठ् (to read).',
      content: [
        { label: 'प्रथम पुरुष (Third Person)', formula: 'पठति (एकवचन) | पठतः (द्विवचन) | पठन्ति (बहुवचन)', note: 'सः पठति / तौ पठतः / ते पठन्ति' },
        { label: 'मध्यम पुरुष (Second Person)', formula: 'पठसि (एकवचन) | पठथः (द्विवचन) | पठथ (बहुवचन)', note: 'त्वम् पठसि / युवाम् पठथः / यूयम् पठथ' },
        { label: 'उत्तम पुरुष (First Person)', formula: 'पठामि (एकवचन) | पठावः (द्विवचन) | पठामः (बहुवचन)', note: 'अहम् पठामि / आवाम् पठावः / वयम् पठामः' }
      ]
    },
    {
      id: 'san_lakaras_all',
      subject: 'SANSKRIT',
      subjectName: 'Sanskrit',
      category: 'Dhatu Roop',
      title: 'चार प्रमुख लकार तुलना (लट् · लृट् · लङ् · लोट्)',
      summary: 'Side-by-side verb endings across all four Class VI tenses/moods (पठ् धातु).',
      content: [
        { label: 'लट् (वर्तमान काल)', formula: 'पठति · पठतः · पठन्ति  |  पठसि · पठामि', note: 'सः पठति (वह पढ़ता है)' },
        { label: 'लृट् (भविष्यत् काल)', formula: 'पठिष्यति · पठिष्यतः · पठिष्यन्ति  |  पठिष्यामि', note: 'सः श्वः पठिष्यति (कल पढ़ेगा)' },
        { label: 'लङ् (भूतकाल)', formula: 'अपठत् · अपठताम् · अपठन्  |  अपठः · अपठम्', note: 'सः ह्यः अपठत् (कल पढ़ा) — प्रारंभ में "अ"' },
        { label: 'लोट् (आज्ञार्थक)', formula: 'पठतु · पठताम् · पठन्तु  |  पठ · पठानि', note: 'सत्यं वद! / सः पठतु!' }
      ]
    },
    {
      id: 'san_sankhya_samaya',
      subject: 'SANSKRIT',
      subjectName: 'Sanskrit',
      category: 'Vocabulary',
      title: 'संस्कृत संख्या (1–20) एवं समय-लेखनम्',
      summary: 'Quick chart for Class VI numbers (including gender rules for 1–4) and clock reading.',
      content: [
        { label: '1–4 (त्रिलिङ्ग)', formula: 'पुं.: एकः, द्वौ, त्रयः, चत्वारः | स्त्री.: एका, द्वे, तिस्रः, चतस्रः', note: 'नपुं.: एकम्, द्वे, त्रीणि, चत्वारि' },
        { label: '5–10 (सर्वत्र समान)', formula: 'पञ्च, षट्, सप्त, अष्ट, नव, दश', note: '5 से आगे सभी लिङ्गों में समान रूप' },
        { label: '11–20', formula: 'एकादश, द्वादश, त्रयोदश, चतुर्दश, पञ्चदश, षोडश, सप्तदश, अष्टादश, नवदश, विंशतिः', note: '19 = नवदश / एकोनविंशतिः' },
        { label: 'समय सूत्र', formula: ':00 वादनम् | :15 सपाद | :30 सार्ध | :45 पादोन (अगला घंटा)', note: '5:45 = पादोन-षड्वादनम् · वाक्य में "वादने"' }
      ]
    },
    {
      id: 'san_avyaya_pratyaya',
      subject: 'SANSKRIT',
      subjectName: 'Sanskrit',
      category: 'Grammar',
      title: 'प्रमुख अव्यय एवं प्रत्यय (क्त्वा · तुमुन्)',
      summary: 'Unchanging indeclinable words plus key verb suffixes for concise sentences.',
      content: [
        { label: 'स्थानवाचक अव्यय', formula: 'अत्र (यहाँ) · तत्र (वहाँ) · कुत्र (कहाँ) · सर्वत्र (सब जगह)', note: 'तीनों लिङ्गों व वचनों में अपरिवर्तित' },
        { label: 'कालवाचक अव्यय', formula: 'ह्यः (बीता कल) · अद्य (आज) · श्वः (आने वाला कल) · अधुना (अब)', note: 'ह्यः → लङ् · अद्य → लट् · श्वः → लृट्' },
        { label: 'क्त्वा प्रत्यय ("करके")', formula: 'पठ्+क्त्वा = पठित्वा · गम्+क्त्वा = गत्वा · कृ+क्त्वा = कृत्वा', note: 'उपसर्ग सहित ल्यप् (आगत्य, प्रणम्य)' },
        { label: 'तुमुन् प्रत्यय ("के लिए")', formula: 'पठ्+तुमुन् = पठितुम् · गम्+तुमुन् = गन्तुम् · दृश्+तुमुन् = द्रष्टुम्', note: 'दो वाक्यों को जोड़ने के लिए अव्यय रूप' }
      ]
    },

    // ---------------- HINDI (मल्हार व्याकरण) ----------------
    {
      id: 'hin_sangya_sarvanam',
      subject: 'HINDI',
      subjectName: 'Hindi',
      category: 'व्याकरण',
      title: 'संज्ञा और सर्वनाम (भेद एवं उदाहरण)',
      summary: 'कक्षा 6 हिंदी के लिए संज्ञा व सर्वनाम के सभी प्रमुख भेद और पहचान।',
      content: [
        { label: 'व्यक्तिवाचक संज्ञा', formula: 'किसी विशेष व्यक्ति, स्थान या वस्तु का नाम', note: 'मेजर ध्यानचंद, हिमालय, भारत, मल्हार' },
        { label: 'जातिवाचक संज्ञा', formula: 'संपूर्ण वर्ग या जाति का बोध', note: 'नदी, पर्वत, पेड़, बालक, खिलाड़ी' },
        { label: 'भाववाचक संज्ञा', formula: 'गुण, दशा, भाव या अवस्था (छू नहीं सकते)', note: 'वीरता, मित्रता, बचपन, मिठास, ईमानदारी' },
        { label: 'सर्वनाम (6 भेद)', formula: 'पुरुषवाचक, निश्चयवाचक, अनिश्चयवाचक, प्रश्नवाचक, सम्बन्धवाचक, निजवाचक', note: 'मैं/तुम/वह, यह/वह, कोई/कुछ, कौन/क्या, जो-सो, स्वयं' }
      ]
    },
    {
      id: 'hin_visheshan_kriya',
      subject: 'HINDI',
      subjectName: 'Hindi',
      category: 'व्याकरण',
      title: 'विशेषण एवं क्रिया (भेद सहित)',
      summary: 'संज्ञा-सर्वनाम की विशेषता बताने वाले शब्द तथा कर्म के आधार पर क्रिया।',
      content: [
        { label: 'गुणवाचक विशेषण', formula: 'गुण, दोष, रंग, आकार या अवस्था', note: 'वीर सैनिक, नीला आकाश, मीठी बूँद' },
        { label: 'संख्यावाचक विशेषण', formula: 'गिनती या क्रम (निश्चित / अनिश्चित)', note: 'चार वेद, कुछ छात्र, पहला स्थान' },
        { label: 'परिमाणवाचक विशेषण', formula: 'माप-तोल की मात्रा', note: 'दो लीटर दूध, थोड़ा पानी' },
        { label: 'सकर्मक vs अकर्मक क्रिया', formula: 'सकर्मक: कर्म हो (फल खाया) · अकर्मक: कर्म न हो (बच्चा सोया)', note: 'क्रिया से "क्या/किसे" प्रश्न पूछकर पहचानें' }
      ]
    },
    {
      id: 'hin_karak_kaal',
      subject: 'HINDI',
      subjectName: 'Hindi',
      category: 'व्याकरण',
      title: 'कारक-चिह्न एवं तीन काल',
      summary: 'आठों कारकों की विभक्तियाँ तथा भूत, वर्तमान और भविष्यत् काल की पहचान।',
      content: [
        { label: 'कारक 1–4', formula: 'कर्ता (ने) · कर्म (को) · करण (से/के द्वारा) · संप्रदान (के लिए/को)', note: 'सुंदर ने पत्र को कलम से लिखा।' },
        { label: 'कारक 5–8', formula: 'अपादान (से अलग) · संबंध (का/के/की) · अधिकरण (में/पर) · संबोधन (हे!/अरे!)', note: 'पेड़ से पत्ता गिरा (अपादान)।' },
        { label: 'भूत व वर्तमान काल', formula: 'भूत: बीता समय (गया था) · वर्तमान: चल रहा समय (जा रहा है)', note: 'पहचान: था/थे/थी · है/हैं/हूँ' },
        { label: 'भविष्यत् काल', formula: 'आने वाला समय', note: 'पहचान: गा / गे / गी (कल पढ़ेगा)' }
      ]
    },
    {
      id: 'hin_shabd_bhandar',
      subject: 'HINDI',
      subjectName: 'Hindi',
      category: 'शब्द-भंडार',
      title: 'विलोम, पर्यायवाची, मुहावरे एवं उपसर्ग-प्रत्यय',
      summary: 'मल्हार पाठों में सर्वाधिक पूछे जाने वाले शब्द-रचना नियम व उदाहरण।',
      content: [
        { label: 'उपसर्ग (आगे जुड़े)', formula: 'अ + सत्य = असत्य · वि + जय = विजय · सु + विचार = सुविचार', note: 'मूल शब्द के प्रारंभ में जुड़कर अर्थ बदलता है' },
        { label: 'प्रत्यय (पीछे जुड़े)', formula: 'वीर + ता = वीरता · भारत + ईय = भारतीय · दया + लु = दयालु', note: 'मूल शब्द के अंत में जुड़ता है' },
        { label: 'प्रमुख पर्यायवाची', formula: 'मातृभूमि = धरा/वसुधा · मेघ = बादल/जलद · पक्षी = खग/विहग', note: 'जल = नीर/वारि · वृक्ष = तरु/पेड़' },
        { label: 'प्रमुख मुहावरे', formula: 'आँखों का तारा (अति प्रिय) · हार न मानना (साहस रखना) · नौ दो ग्यारह (भाग जाना)', note: 'वाक्य प्रयोग में हमेशा मूल रूप स्पष्ट हो' }
      ]
    },
    {
      id: 'hin_patra_anuchchhed',
      subject: 'HINDI',
      subjectName: 'Hindi',
      category: 'लेखन',
      title: 'पत्र-लेखन (औपचारिक/अनौपचारिक) एवं अनुच्छेद प्रारूप',
      summary: 'परीक्षा में पूरे अंक पाने के लिए स्वच्छ पत्र व अनुच्छेद ढाँचा।',
      content: [
        { label: 'औपचारिक पत्र क्रम', formula: 'सेवा में → पद व पता → दिनांक → विषय → महोदय/महोदया → मुख्य भाग → धन्यवाद → भवदीय', note: 'प्रधानाचार्य या संपादक को लिखा जाने वाला पत्र' },
        { label: 'अनौपचारिक पत्र क्रम', formula: 'प्रेषक का पता → दिनांक → संबोधन (प्रिय मित्र/पूज्य पिताजी) → अभिवादन → संदेश → आपका/तुम्हारा', note: 'मित्र, भाई-बहन या माता-पिता को' },
        { label: 'अनुच्छेद लेखन (80–100 शब्द)', formula: 'भूमिका (1–2 वाक्य) → मुख्य बिंदु/उदाहरण (4–5 वाक्य) → निष्कर्ष (1–2 वाक्य)', note: 'एक ही गद्यांश में स्पष्ट व सरल वाक्य लिखें' },
        { label: 'वर्तनी जाँच', formula: 'मात्राएँ, बिंदु/चंद्रबिंदु (है/हैं, माँ), और पूर्ण विराम (।) अवश्य जाँचें', note: 'अंत में एक बार पूरा उत्तर पढ़कर देखें' }
      ]
    },

    // ---------------- FRENCH ----------------
    {
      id: 'frn_basics_greetings',
      subject: 'FRENCH',
      subjectName: 'French',
      category: 'Grammar',
      title: 'French Basics: Greetings, Pronouns & Numbers (0–20)',
      summary: 'Essential starter reference sheet aligned with the Class VI French syllabus.',
      content: [
        { label: 'Greetings', formula: 'Bonjour (Hello) · Salut (Hi) · Merci (Thank you) · Au revoir (Goodbye)', note: 'Comment ça va? → Ça va bien, merci!' },
        { label: 'Subject Pronouns', formula: 'Je (I) · Tu (You) · Il/Elle (He/She) · Nous (We) · Vous (You polite/pl.) · Ils/Elles (They)', note: 'Use "vous" for teachers and elders' },
        { label: 'Être (to be)', formula: 'je suis · tu es · il/elle est · nous sommes · vous êtes · ils/elles sont', note: 'Je suis élève. (I am a student.)' },
        { label: 'Numbers 0–10', formula: 'zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix', note: '11–20: onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt' }
      ]
    },
  
    // ---------------- ENGLISH ----------------
    {
      id: 'eng_active_passive',
      subject: 'ENGLISH',
      subjectName: 'English',
      category: 'Grammar',
      title: 'Active & Passive Voice Rules',
      summary: 'Tense-wise formulas to swap the doer (subject) and receiver (object) cleanly.',
      content: [
        { label: 'Core Rule', formula: 'Active: S + V + O  →  Passive: O + be-verb + V3 + by + S', note: 'Always use the Past Participle (V3) form of the main verb' },
        { label: 'Simple Present', formula: 'is / am / are + V3', note: 'She writes a letter. → A letter is written by her.' },
        { label: 'Simple Past', formula: 'was / were + V3', note: 'Rohan wrote a diary. → A diary was written by Rohan.' },
        { label: 'Simple Future', formula: 'will be / shall be + V3', note: 'They will plant trees. → Trees will be planted by them.' },
        { label: 'Present Continuous', formula: 'is / am / are + being + V3', note: 'He is flying a kite. → A kite is being flown by him.' },
        { label: 'Pronoun Shifts', formula: 'I→me, He→him, She→her, We→us, They→them', note: 'You and It stay unchanged' }
      ]
    },
    {
      id: 'eng_tenses_sva',
      subject: 'ENGLISH',
      subjectName: 'English',
      category: 'Grammar',
      title: 'Tenses & Subject-Verb Agreement',
      summary: 'Fast anchor rules for verb forms and matching singular/plural subjects.',
      content: [
        { label: 'Simple Present', formula: 'He/She/It + V1(+s/es)  |  I/You/We/They + V1', note: 'Habits & general truths: The sun rises in the east.' },
        { label: 'Simple Past', formula: 'Subject + V2 (past form)', note: 'Completed actions: Rama Natha tended the plantation.' },
        { label: 'Simple Future', formula: 'Subject + will/shall + V1', note: 'Upcoming actions: We will play at dusk.' },
        { label: 'Singular vs Plural', formula: 'Singular subject → singular verb (is/was/has/V+s)', note: 'The fox praises (singular). The foxes praise (plural).' },
        { label: 'Either...or / Neither...nor', formula: 'Verb agrees with the NEARER subject', note: 'Neither the fox nor the crows are hungry.' },
        { label: 'Collective Nouns', formula: 'Acting as one unit → singular verb', note: 'The team is practising for the match.' }
      ]
    },
    {
      id: 'eng_direct_indirect',
      subject: 'ENGLISH',
      subjectName: 'English',
      category: 'Grammar',
      title: 'Direct & Indirect Speech (Narration)',
      summary: 'Rules for reporting spoken words without quotation marks.',
      content: [
        { label: 'Tense Backshift', formula: 'Simple Present → Simple Past  |  Present Cont. → Past Cont.', note: 'Only when the reporting verb is in the past (said, told)' },
        { label: 'Can / Will / May', formula: 'can → could  |  will → would  |  may → might', note: 'He said, "I will help." → He said that he would help.' },
        { label: 'Time Words', formula: 'now → then  |  today → that day  |  tomorrow → the next day', note: 'yesterday → the previous day; here → there' },
        { label: 'Statement Connector', formula: 'said to → told + object + that', note: 'She said, "I am happy." → She said that she was happy.' },
        { label: 'Universal Truths', formula: 'No tense change', note: 'The teacher said, "The Earth is round." → ...that the Earth is round.' }
      ]
    },
    {
      id: 'eng_adverbs_prep_conj',
      subject: 'ENGLISH',
      subjectName: 'English',
      category: 'Parts of Speech',
      title: 'Adverbs, Prepositions & Conjunctions',
      summary: 'Quick cheat-sheet for modifiers, position/time words, and sentence linkers.',
      content: [
        { label: 'Adverbs of Manner', formula: 'Answer "How?" (often end in -ly)', note: 'Buntee waited patiently; Rama worked tirelessly.' },
        { label: 'Adverbs of Time / Place', formula: 'Answer "When?" / "Where?"', note: 'Time: soon, daily, yesterday | Place: outside, nearby, upstairs' },
        { label: 'Prepositions of Place', formula: 'in (enclosed) | on (surface) | at (exact point)', note: 'in the room, on the table, at the gate' },
        { label: 'Prepositions of Time', formula: 'at (clock time) | on (days/dates) | in (months/years)', note: 'at 6 p.m., on Monday, in February' },
        { label: 'Coordinating Conjunctions', formula: 'FANBOYS: for, and, nor, but, or, yet, so', note: 'Join equal ideas: He was tired, yet he finished the race.' },
        { label: 'Subordinating Conjunctions', formula: 'because, although, when, if, unless, while', note: 'Link dependent clauses: She practises yoga because it builds focus.' }
      ]
    },
    {
      id: 'eng_poetic_devices',
      subject: 'ENGLISH',
      subjectName: 'English',
      category: 'Literature',
      title: 'Poetic Devices & Literary Terms (Poorvi)',
      summary: 'Key figures of speech tested in extracts and poem appreciation.',
      content: [
        { label: 'Alliteration', formula: 'Repetition of initial consonant sounds', note: 'e.g., "sly and sweet", "tall trees towering"' },
        { label: 'Simile', formula: 'Direct comparison using "like" or "as"', note: 'e.g., "kites like coloured birds", "brave as a lion"' },
        { label: 'Metaphor', formula: 'Implied comparison (without like/as)', note: 'e.g., "hard work is the real magic potion"' },
        { label: 'Personification', formula: 'Giving human actions to non-human things', note: 'e.g., "Night wins!", "The wind whispered softly"' },
        { label: 'Rhyme Scheme', formula: 'Label end-sounds with letters (AABB, ABAB)', note: 'Found by matching final stressed syllables of each line' },
        { label: 'Imagery', formula: 'Words appealing to sight, sound, touch, smell', note: 'Helps readers picture the meadow, sky, and kites vividly' }
      ]
    },
    {
      id: 'eng_writing_formats',
      subject: 'ENGLISH',
      subjectName: 'English',
      category: 'Writing Skills',
      title: 'Writing Formats (Diary, Notice & Letter)',
      summary: 'Exact CBSE/school layout checklist for full format marks.',
      content: [
        { label: 'Diary Entry', formula: 'Date & Day → Time → "Dear Diary," → 1st-person body → Name', note: 'Tone: personal, reflective; use past tense for events' },
        { label: 'School Notice', formula: 'BOX → School Name → NOTICE → Date → Heading → Body → Name & Post', note: 'Include What, When, Where & Who in 40–50 words' },
        { label: 'Informal Letter', formula: 'Sender Address → Date → "Dear [Name]," → Body → "Yours lovingly," → Name', note: 'Friendly tone; 3 short paragraphs (opening, main news, closing)' },
        { label: 'Paragraph Writing', formula: 'Topic Sentence → 3–4 Supporting Details → Concluding Line', note: 'Stick to one central idea; keep sentences clear and linked' }
      ]
    },

    // ---------------- SOCIAL SCIENCE ----------------
    {
      id: 'ssc_lat_long',
      subject: 'SSC',
      subjectName: 'Social Science',
      category: 'Geography',
      title: 'Important Latitudes & Earth Grid',
      summary: 'Key parallels of latitude and heat zones of the Earth.',
      content: [
        { label: 'Equator', formula: '0° Latitude', note: 'Divides Earth into Northern and Southern Hemispheres' },
        { label: 'Tropic of Cancer', formula: '23½° N (23.5° North)', note: 'Passes through center of India' },
        { label: 'Tropic of Capricorn', formula: '23½° S (23.5° South)', note: 'Southern tropical limit' },
        { label: 'Arctic Circle', formula: '66½° N (66.5° North)', note: 'Northern polar circle' },
        { label: 'Antarctic Circle', formula: '66½° S (66.5° South)', note: 'Southern polar circle' },
        { label: 'Torrid Zone', formula: 'Between Tropic of Cancer & Capricorn', note: 'Receives maximum heat' },
        { label: 'Frigid Zone', formula: 'Beyond 66½° to Poles (90°)', note: 'Extremely cold; sun never rises high' },
        { label: 'Prime Meridian', formula: '0° Longitude (Greenwich, London)', note: 'Standard reference for world time zones' }
      ]
    },
    {
      id: 'ssc_continents_oceans',
      subject: 'SSC',
      subjectName: 'Social Science',
      category: 'Geography',
      title: '7 Continents & 5 Oceans (By Size)',
      summary: 'World physical landmasses and water bodies in descending order.',
      content: [
        { label: '1. Asia (Largest)', formula: 'One-third of Earth land area', note: 'Surrounded by Arctic, Pacific, Indian Oceans' },
        { label: '2. Africa', formula: 'Second largest continent', note: 'Equator, Tropic of Cancer & Capricorn all pass through' },
        { label: '3. North America', formula: 'Third largest', note: 'Linked to South America by Isthmus of Panama' },
        { label: '4. South America', formula: 'Home to Amazon & Andes', note: 'World longest mountain range' },
        { label: '5. Antarctica', formula: 'Permanently frozen south pole', note: 'Indian stations: Maitri and Bharati' },
        { label: '6. Europe & 7. Australia', formula: 'Australia is an Island Continent', note: 'Smallest continent, entirely in Southern hemisphere' },
        { label: 'Pacific Ocean (Largest)', formula: 'Almost circular; Mariana Trench', note: 'Deepest point on Earth (11,022 meters)' },
        { label: 'Atlantic Ocean', formula: 'S-shaped; busiest ocean for trade', note: 'Indented natural coastline for ports' },
        { label: 'Indian Ocean', formula: 'Only ocean named after a country', note: 'Almost triangular in shape' }
      ]
    }
  ];
  
  // Curated Educational Video Playlist Database (Class 6 NCERT)
  const videos = [
    // MATHEMATICS
    {
      id: 'vid_math_ch1',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 1,
      chapterTitle: 'Patterns in Mathematics / Numbers',
      title: 'Patterns in Math & Place Value Masterclass',
      duration: '18 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'class 6 math patterns in mathematics ncert',
      description: 'Visual breakdown of numerical sequences, spatial arrangements, and number patterns.'
    },
    {
      id: 'vid_math_ch2',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 2,
      chapterTitle: 'Lines and Angles',
      title: 'Complete Geometry: Points, Rays, Lines & Angles',
      duration: '22 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'class 6 lines and angles ncert ganita prakash',
      description: 'Master acute, right, obtuse, and reflex angles with real-life architectural examples.'
    },
    {
      id: 'vid_math_ch3',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 3,
      chapterTitle: 'Number Play & Prime Numbers',
      title: 'Prime, Composite & Divisibility Rules Made Easy',
      duration: '25 min',
      source: 'Manocha Academy / Khan Academy',
      embedId: '9vKqVkMQHKk',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'class 6 prime numbers and divisibility rules',
      description: 'Sieve of Eratosthenes, prime factorisation, and speed tricks for divisibility.'
    },
    {
      id: 'vid_math_ch4',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 4,
      chapterTitle: 'Data Handling',
      title: 'Data Handling: Tally Marks, Pictographs & Bar Graphs',
      duration: '20 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'class 6 data handling bar graphs ncert',
      description: 'Organising unstructured information into readable frequency charts and visual bars.'
    },
    {
      id: 'vid_math_ch5',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 5,
      chapterTitle: 'Prime Time',
      title: 'Factors, Multiples, Prime Factorisation, HCF & LCM',
      duration: '20 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'prime factorisation factors multiples class 6 ganita prakash khan academy',
      description: 'Master prime vs composite numbers, factor trees, division method, and finding HCF and LCM.'
    },
    {
      id: 'vid_math_ch6',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 6,
      chapterTitle: 'Perimeter and Area',
      title: 'Perimeter & Area of Rectangles, Squares & Polygons',
      duration: '24 min',
      source: 'Khan Academy India',
      embedId: 'rSVMrPu0__U',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'class 6 perimeter and area formulas and word problems',
      description: 'Understand the difference between perimeter boundary and enclosed surface area.'
    },
    {
      id: 'vid_math_ch7',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 7,
      chapterTitle: 'Fractions',
      title: 'Fractions Visualised: Proper, Improper & Mixed Numbers',
      duration: '21 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'class 6 fractions ncert ganita prakash',
      description: 'Fraction number line representations, equivalent fractions, and simplest forms.'
    },
    {
      id: 'vid_math_ch8',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 8,
      chapterTitle: 'Playing with Constructions',
      title: 'Constructing Circles, Squares & Rectangles with Compass and Ruler',
      duration: '17 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'construction of circle compass ruler class 6 ganita prakash khan academy',
      description: 'Step-by-step compass and straightedge techniques to construct accurate circles, arcs, and right-angled figures.'
    },
    {
      id: 'vid_math_ch9',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 9,
      chapterTitle: 'Symmetry',
      title: 'Multiple Lines of Symmetry & Mirror Reflection',
      duration: '15 min',
      source: 'Khan Academy India',
      embedId: 'jg84L1LTqe4',
      embedUrl: 'https://www.youtube-nocookie.com/embed/jg84L1LTqe4',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'symmetry multiple lines of symmetry class 6 ganita prakash khan academy',
      description: 'Identify lines of symmetry in polygons, letters, and patterns using reflection and rotational intuition.'
    },
    {
      id: 'vid_math_ch10',
      subjectId: 'MATH',
      subjectName: 'Mathematics',
      chapterNum: 10,
      chapterTitle: 'The Other Side of Zero (Integers)',
      title: 'Negative Numbers, Integers & Number Line Operations',
      duration: '19 min',
      source: 'Khan Academy India',
      embedId: '',
      embedUrl: '',
      khanUnitUrl: 'https://www.khanacademy.org/math/in-ncert-class-6-math',
      khanQuery: 'integers negative numbers number line class 6 ganita prakash khan academy',
      description: 'Understand integers on the number line, compare positive and negative values, and add or subtract visually.'
    },
  
    // SCIENCE — All 13 NCERT Curiosity Chapters Stitched with Khan Academy Topic Sequences
    {
      id: 'vid_sci_ch1',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 1,
      chapterTitle: 'The Wonderful World of Science',
      title: 'How Scientists Think: Curiosity, Observation & The Scientific Method',
      duration: '14 min • 2 Stitched Topics',
      source: 'Khan Academy',
      embedId: '4YdPXRPpZFk',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 science the wonderful world of science scientific method',
      description: 'Stitched masterclass covering how everyday curiosity turns into hypotheses, fair tests, and scientific discovery.',
      topics: [
        { title: '1. The Scientific Method: Observation to Hypothesis', embedId: '4YdPXRPpZFk', duration: '7 min', section: '§ 1.1–1.2' },
        { title: '2. Exploring the Living & Non-Living World Around Us', embedId: 'tMfaKTBH6d8', duration: '7 min', section: '§ 1.3' }
      ]
    },
    {
      id: 'vid_sci_ch2',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 2,
      chapterTitle: 'Diversity in the Living World',
      title: 'Plant Diversity, Leaf Venation, Root Systems & Habitat Adaptations',
      duration: '18 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'qpDOWitPKUY',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 diversity in the living world plants adaptations khan academy',
      description: 'How to group herbs, shrubs, and trees, link leaf venation to taproots vs. fibrous roots, and compare desert & mountain adaptations.',
      topics: [
        { title: '1. Diversity in Plants: Herbs, Shrubs, Trees & Roots', embedId: 'qpDOWitPKUY', duration: '9 min', section: '§ 2.1–2.2' },
        { title: '2. Adaptations in Plants & Habitats (Desert, Mountain, Aquatic)', embedId: '_HD8WimMjBw', duration: '9 min', section: '§ 2.3–2.5' }
      ]
    },
    {
      id: 'vid_sci_ch3',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 3,
      chapterTitle: 'Mindful Eating: A Path to a Healthy Body',
      title: 'Macronutrients, Vitamins, Balanced Diet & Deficiency Diseases',
      duration: '16 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'tZB6qj_AcZ0',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 science mindful eating components of food deficiency diseases',
      description: 'Complete nutrition masterclass: energy-giving vs. body-building nutrients, starch/protein/fat lab tests, and vitamin deficiency syndromes.',
      topics: [
        { title: '1. Macronutrients: Carbohydrates, Proteins & Fats', embedId: 'tZB6qj_AcZ0', duration: '8 min', section: '§ 3.1–3.2' },
        { title: '2. Vitamins, Minerals & Deficiency Diseases (Scurvy, Rickets, Goitre)', embedId: 'mMAgwglfH5U', duration: '8 min', section: '§ 3.3–3.5' }
      ]
    },
    {
      id: 'vid_sci_ch4',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 4,
      chapterTitle: 'Exploring Magnets',
      title: 'Magnetic Materials, Poles, Attraction/Repulsion & Compass Directions',
      duration: '21 min • 3 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'X931qHVvrJ4',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 exploring magnets poles compass khan academy',
      description: 'Three-part Khan Academy sequence covering magnetic vs. non-magnetic materials, magnetic field effects, and freely suspended magnets.',
      topics: [
        { title: '1. Magnetic and Non-Magnetic Substances', embedId: 'X931qHVvrJ4', duration: '7 min', section: '§ 4.1' },
        { title: '2. Freely Suspended Magnet, Poles & Finding Directions', embedId: '-dKV5LVGoJs', duration: '7 min', section: '§ 4.2–4.3' },
        { title: '3. Magnetic Effect Through Non-Magnetic Materials', embedId: '' /* unavailable on YouTube — app opens a search */, duration: '7 min', section: '§ 4.4–4.5' }
      ]
    },
    {
      id: 'vid_sci_ch5',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 5,
      chapterTitle: 'Measurement of Length and Motion',
      title: 'Reference Points, SI Units of Length & Types of Motion',
      duration: '22 min • 3 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'Hz9MqliHG5U',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 measurement of length and motion types of motion khan academy',
      description: 'Why we need standard SI units, how reference points define motion, and comparing linear, circular, rotational, and oscillatory motion.',
      topics: [
        { title: '1. Reference Point & Measurement of Length (SI Units)', embedId: 'Hz9MqliHG5U', duration: '7 min', section: '§ 5.1–5.4' },
        { title: '2. Linear, Circular and Rotational Motion', embedId: 'cMa726kli84', duration: '8 min', section: '§ 5.5' },
        { title: '3. Periodic and Oscillatory Motion', embedId: 'e62NaIyuljg', duration: '7 min', section: '§ 5.5' }
      ]
    },
    {
      id: 'vid_sci_ch6',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 6,
      chapterTitle: 'Materials Around Us',
      title: 'Sorting Materials: Lustre, Hardness, Solubility & Transparency',
      duration: '16 min • 3 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'JOb9xcq0EL4',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 materials around us sorting materials properties khan academy',
      description: 'Classifying everyday objects by physical properties: appearance, hardness, soluble vs. insoluble in water, and transparent/translucent/opaque.',
      topics: [
        { title: '1. Introduction to Objects & Material Classification', embedId: 'JOb9xcq0EL4', duration: '6 min', section: '§ 6.1–6.2' },
        { title: '2. Dissolution & Solubility of Solids and Gases in Water', embedId: 'cj96k_BG2Rs', duration: '5 min', section: '§ 6.3.4' },
        { title: '3. Transparent, Translucent & Opaque Materials', embedId: 'f6_kp6jcdIM', duration: '5 min', section: '§ 6.3.3' }
      ]
    },
    {
      id: 'vid_sci_ch7',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 7,
      chapterTitle: 'Temperature and its Measurement',
      title: 'Thermometers: Clinical vs. Laboratory & Temperature Scales (°C, °F, K)',
      duration: '14 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'reI5_Eyecxk',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 temperature and its measurement clinical laboratory thermometer',
      description: 'How clinical, digital, and laboratory thermometers work, reading scales accurately, and converting between Celsius, Fahrenheit, and Kelvin.',
      topics: [
        { title: '1. Measuring Temperature: Clinical & Laboratory Thermometers', embedId: 'reI5_Eyecxk', duration: '8 min', section: '§ 7.1–7.3' },
        { title: '2. Thermal Energy, Temperature & Heat Effects', embedId: 'bL-NoRyJalY', duration: '6 min', section: '§ 7.4' }
      ]
    },
    {
      id: 'vid_sci_ch8',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 8,
      chapterTitle: 'A Journey through States of Water',
      title: 'Evaporation, Condensation, Cooling Effect & The Water Cycle',
      duration: '16 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'r2dnUvP1JgM',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 a journey through states of water evaporation condensation water cycle',
      description: 'Investigating ice, liquid water, and water vapour, factors speeding up evaporation, earthenware pot cooling, and cloud formation.',
      topics: [
        { title: '1. Factors Affecting Evaporation & Cooling Effect', embedId: 'bL-NoRyJalY', duration: '8 min', section: '§ 8.1–8.3' },
        { title: '2. Condensation, Cloud Formation & The Water Cycle', embedId: 'r2dnUvP1JgM', duration: '8 min', section: '§ 8.4–8.5' }
      ]
    },
    {
      id: 'vid_sci_ch9',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 9,
      chapterTitle: 'Methods of Separation in Everyday Life',
      title: 'Complete Separation Toolkit: Threshing, Winnowing, Sieving & Filtration',
      duration: '26 min • 4 Stitched Topics',
      source: 'Khan Academy India',
      embedId: '-FIxZ9fNftA',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 methods of separation in everyday life khan academy',
      description: 'Four-part stitched Khan Academy series covering every separation method from grain harvesting to laboratory filtration.',
      topics: [
        { title: '1. Threshing: Separating Grain Seeds from Stalks', embedId: 'DUycwn5y-K8', duration: '6 min', section: '§ 9.1' },
        { title: '2. Winnowing: Wind Separation of Husk & Grain', embedId: 'v2skK5_JXWU', duration: '6 min', section: '§ 9.1' },
        { title: '3. Handpicking & Sieving by Particle Size', embedId: '-FIxZ9fNftA', duration: '7 min', section: '§ 9.1' },
        { title: '4. Sedimentation, Decantation & Filtration', embedId: 'FOOt9JvS8H8', duration: '7 min', section: '§ 9.2' }
      ]
    },
    {
      id: 'vid_sci_ch10',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 10,
      chapterTitle: 'Living Creatures: Exploring their Characteristics',
      title: 'What Makes Something Living? Growth, Respiration, Stimulus & Life Cycles',
      duration: '15 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'tMfaKTBH6d8',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 living creatures exploring their characteristics germination life cycle',
      description: 'Distinguishing living from non-living things, seed germination conditions, plant phototropism, and life cycles of frogs and mosquitoes.',
      topics: [
        { title: '1. What Makes Something Living? Core Characteristics', embedId: 'tMfaKTBH6d8', duration: '8 min', section: '§ 10.1–10.2' },
        { title: '2. Plant Growth, Seed Germination & Life Cycles', embedId: 'qpDOWitPKUY', duration: '7 min', section: '§ 10.3–10.5' }
      ]
    },
    {
      id: 'vid_sci_ch11',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 11,
      chapterTitle: "Nature's Treasures",
      title: 'Natural Resources: Air, Water, Soil, Forests & Renewable Energy',
      duration: '16 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'Dozbgnftdao',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 natures treasures air water soil forests fossil fuels khan academy',
      description: 'Exploring Earth’s vital resources: atmosphere composition, rainwater harvesting, soil formation from rocks, and renewable vs. non-renewable resources.',
      topics: [
        { title: '1. Water: Freshwater Scarcity, Conservation & Harvesting', embedId: 'Dozbgnftdao', duration: '8 min', section: '§ 11.2' },
        { title: '2. Soil, Rocks, Minerals & Forest Ecosystems', embedId: 'JdDOv0HXDpw', duration: '8 min', section: '§ 11.4–11.6' }
      ]
    },
    {
      id: 'vid_sci_ch12',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 12,
      chapterTitle: 'Beyond Earth',
      title: 'The Night Sky: Stars, Constellations, The Solar System & Milky Way',
      duration: '17 min • 2 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'wTyqO-tfs7Q',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 beyond earth solar system constellations moon khan academy',
      description: 'Journey from night-sky constellations (Saptarishi, Orion, Pole Star) through the 8 planets of our Solar System, the Moon, and the Milky Way galaxy.',
      topics: [
        { title: '1. The Solar System: Sun, Inner/Outer Planets & Asteroids', embedId: 'wTyqO-tfs7Q', duration: '9 min', section: '§ 12.2' },
        { title: '2. The Moon, Phases & Night Sky Observation', embedId: 'PEplWMXI1YQ', duration: '8 min', section: '§ 12.1, 12.3' }
      ]
    },
    {
      id: 'vid_sci_ch13',
      subjectId: 'SCIENCE',
      subjectName: 'Science',
      chapterNum: 13,
      chapterTitle: 'Light, Shadows and Reflections',
      title: 'Sources of Light, Shadow Formation, Umbra/Penumbra & Mirrors',
      duration: '21 min • 3 Stitched Topics',
      source: 'Khan Academy India',
      embedId: 'krVJWL5DyrM',
      khanUnitUrl: 'https://www.khanacademy.org/science/ncert-science-class-6',
      khanQuery: 'class 6 light shadows and reflections pinhole camera khan academy',
      description: 'Three-part Khan Academy physics module on luminous bodies, rectilinear propagation of light, shadow geometry, pinhole cameras, and plane mirrors.',
      topics: [
        { title: '1. Sources of Light & Rectilinear Propagation', embedId: 'krVJWL5DyrM', duration: '7 min', section: '§ 13.1' },
        { title: '2. How Shadows Are Formed (Opaque, Translucent, Transparent)', embedId: 'f6_kp6jcdIM', duration: '7 min', section: '§ 13.2' },
        { title: '3. Umbra, Penumbra, Pinhole Camera & Reflections', embedId: 'oWozL4TqjiQ', duration: '7 min', section: '§ 13.3–13.4' }
      ]
    },
  
    // ENGLISH (POORVI)
    {
      id: 'vid_eng_ch1',
      subjectId: 'ENGLISH',
      subjectName: 'English',
      chapterNum: 1,
      chapterTitle: 'A Bottle of Dew',
      title: 'A Bottle of Dew — Story Summary, Moral & Q&A',
      duration: '14 min',
      source: 'NCERT Poorvi / Class 6 English',
      embedId: '',
      khanQuery: 'A Bottle of Dew Class 6 Poorvi NCERT English animated story explanation',
      description: 'Sudha Murty’s story of Rama Natha, Madhumati, and Sage Mahipati — why six years of honest labour is the real magic potion.'
    },
    {
      id: 'vid_eng_ch2',
      subjectId: 'ENGLISH',
      subjectName: 'English',
      chapterNum: 2,
      chapterTitle: 'The Raven and the Fox',
      title: 'The Raven and the Fox — Poem Explanation & Poetic Devices',
      duration: '16 min',
      source: 'Magnet Brains / NCERT Poorvi',
      embedId: 'w1CRu9d8Olo',
      khanQuery: 'The Raven and the Fox Class 6 Poorvi NCERT English poem explanation',
      description: 'Line-by-line walkthrough of Jean de La Fontaine’s fable on pride, flattery, rhyme scheme, and vocabulary.'
    },
    {
      id: 'vid_eng_ch3',
      subjectId: 'ENGLISH',
      subjectName: 'English',
      chapterNum: 3,
      chapterTitle: 'Rama to the Rescue',
      title: 'Rama to the Rescue — Story Explanation & Quick Wit Lesson',
      duration: '15 min',
      source: 'NCERT Poorvi / Class 6 English',
      embedId: '',
      khanQuery: 'Rama to the Rescue Class 6 Poorvi NCERT English full explanation',
      description: 'How a clever couple stays calm under danger and outsmarts a thief by calling out the village watchman Rama.'
    },
    {
      id: 'vid_eng_ch4',
      subjectId: 'ENGLISH',
      subjectName: 'English',
      chapterNum: 4,
      chapterTitle: 'Unit 4: Sports & Wellness',
      title: 'Unit 4: Change of Heart, The Winner & Yoga — Complete Review',
      duration: '20 min',
      source: 'NCERT Poorvi / Class 6 English',
      embedId: '',
      khanQuery: 'Change of Heart The Winner Class 6 Poorvi NCERT English Unit 4',
      description: 'Sportsmanship in Change of Heart, dusk imagery in The Winner, and mindfulness in Yoga — A Way of Life.'
    },
    {
      id: 'vid_eng_ch5',
      subjectId: 'ENGLISH',
      subjectName: 'English',
      chapterNum: 5,
      chapterTitle: 'Unit 5: Culture & Tradition',
      title: 'Unit 5: Hamara Bharat, The Kites & Ila Sachani',
      duration: '22 min',
      source: 'NCERT Poorvi / Class 6 English',
      embedId: '',
      khanQuery: 'Hamara Bharat The Kites Ila Sachani Class 6 Poorvi NCERT Unit 5',
      description: 'Celebrating India’s craft heritage, the soaring joy of The Kites, and Ila Sachani’s inspiring Kathiawar embroidery.'
    },
    {
      id: 'vid_eng_ch6',
      subjectId: 'ENGLISH',
      subjectName: 'English',
      chapterNum: 6,
      chapterTitle: 'Unit 5 & Grammar Practice',
      title: 'Class 6 Grammar Masterclass: Active/Passive Voice, Adverbs & Conjunctions',
      duration: '18 min',
      source: 'Class 6 English Grammar',
      embedId: '',
      khanQuery: 'Class 6 English Grammar Active and Passive Voice Adverbs Conjunctions',
      description: 'Step-by-step practice on tense-wise Voice conversion, adverb types, prepositions, clauses, and conjunctions.'
    },

    // SOCIAL SCIENCE
    {
      id: 'vid_ssc_ch1',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 1,
      chapterTitle: 'Locating Places on the Earth',
      title: 'Globe: Latitudes, Longitudes & Prime Meridian Grid',
      duration: '25 min',
      source: 'National Geographic / NCERT',
      embedId: '', // unavailable on YouTube — app opens a YouTube search instead
      embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL4wbsp29g8738XvX9k_p2bX8Q1mZ_xV5k',
      khanQuery: 'class 6 geography latitudes and longitudes globe',
      description: 'Understand coordinate systems, heat zones, and how longitude determines local standard time.'
    },
    {
      id: 'vid_ssc_ch2',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 2,
      chapterTitle: 'Oceans and Continents',
      title: 'Major Domains of the Earth: Lithosphere & Hydrosphere',
      duration: '22 min',
      source: 'NCERT Social Science',
      embedId: 'rSVMrPu0__U',
      embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL4wbsp29g8728XvX9k_p2bX8Q1mZ_xV5k',
      khanQuery: 'class 6 oceans and continents exploring society',
      description: 'Tectonic plates, 7 continents, 5 ocean trenches, and the biosphere.'
    },
    {
      id: 'vid_ssc_ch3',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 3,
      chapterTitle: 'Landforms and Life',
      title: 'Mountains, Plateaus & Plains: How Landforms Shape Human Life',
      duration: '18 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Landforms and Life Class 6 NCERT Exploring Society',
      description: 'Explore how mountains, plateaus, and fertile plains influence climate, farming, and settlements.'
    },
    {
      id: 'vid_ssc_ch4',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 4,
      chapterTitle: 'Timeline and Sources of History',
      title: 'BCE/CE Timelines & Primary Sources of History',
      duration: '16 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Timeline and Sources of History Class 6 NCERT Exploring Society',
      description: 'Read BCE/CE timelines accurately and distinguish archaeological, written, and oral sources.'
    },
    {
      id: 'vid_ssc_ch5',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 5,
      chapterTitle: 'India, That is Bharat',
      title: 'How India Got Its Names: Bharatavarsha, Jambudvipa & Hind',
      duration: '15 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'India That is Bharat Class 6 NCERT Exploring Society',
      description: 'Trace how ancient Indian texts, travellers, and the Constitution describe our homeland.'
    },
    {
      id: 'vid_ssc_ch6',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 6,
      chapterTitle: 'The Beginnings of Indian Civilisation',
      title: 'Harappan Cities: Town Planning, Drainage & Trade',
      duration: '22 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'The Beginnings of Indian Civilisation Class 6 Harappan NCERT',
      description: 'Discover the Great Bath, citadel planning, seals, and maritime trade of the Indus-Sarasvati civilisation.'
    },
    {
      id: 'vid_ssc_ch7',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 7,
      chapterTitle: "India's Cultural Roots",
      title: 'Vedas, Upanishads, Buddhism, Jainism & Folk Traditions',
      duration: '21 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Indias Cultural Roots Class 6 NCERT Exploring Society',
      description: 'Understand the philosophical foundations and living folk traditions that shaped Indian culture.'
    },
    {
      id: 'vid_ssc_ch8',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 8,
      chapterTitle: 'Unity in Diversity',
      title: 'Food, Textiles, Epics & Festivals Across India',
      duration: '15 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Unity in Diversity Class 6 NCERT Exploring Society',
      description: 'See how regional cuisines, weaves, and shared stories celebrate unity in diversity.'
    },
    {
      id: 'vid_ssc_ch9',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 9,
      chapterTitle: 'Family and Community',
      title: 'Roles, Cooperation & Shared Responsibility in Society',
      duration: '14 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Family and Community Class 6 NCERT Exploring Society',
      description: 'Compare joint and nuclear families and see how communities care for one another.'
    },
    {
      id: 'vid_ssc_ch10',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 10,
      chapterTitle: 'Grassroots Democracy - Part 1 (Governance)',
      title: 'Three Organs of Government & Levels of Governance',
      duration: '17 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Grassroots Democracy Part 1 Governance Class 6 NCERT',
      description: 'Learn how legislature, executive, and judiciary work across local, state, and central levels.'
    },
    {
      id: 'vid_ssc_ch11',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 11,
      chapterTitle: 'Grassroots Democracy - Part 2 (Rural Local Govt)',
      title: 'Panchayati Raj: Gram Sabha, Gram Panchayat & Zila Parishad',
      duration: '18 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Grassroots Democracy Part 2 Local Government Rural Areas Class 6 NCERT',
      description: 'Understand the three-tier rural local government system and how villages solve local issues.'
    },
    {
      id: 'vid_ssc_ch12',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 12,
      chapterTitle: 'Grassroots Democracy - Part 3 (Urban Local Govt)',
      title: 'Municipal Corporations, Councils & City Services',
      duration: '17 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Grassroots Democracy Part 3 Urban Local Government Class 6 NCERT',
      description: 'Explore how wards, councillors, and civic bodies manage water, sanitation, and roads in cities.'
    },
    {
      id: 'vid_ssc_ch13',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 13,
      chapterTitle: 'The Value of Work',
      title: 'Economic vs Non-Economic Activities in Daily Life',
      duration: '14 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'The Value of Work Class 6 NCERT Exploring Society',
      description: 'Distinguish paid livelihoods from acts of care, service, and community volunteering.'
    },
    {
      id: 'vid_ssc_ch14',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 14,
      chapterTitle: 'Economic Activities Around Us',
      title: 'Primary, Secondary & Tertiary Sectors Connected',
      duration: '18 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Economic Activities Around Us Class 6 NCERT Exploring Society',
      description: 'Trace how milk, wood, and crops move through farming, manufacturing, and services.'
    },
    {
      id: 'vid_ssc_ch15',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 15,
      chapterTitle: 'NCERT Glossary & Key Terms',
      title: 'Key Social Science Terms & Quick Revision Walkthrough',
      duration: '12 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Social Science Exploring Society key terms glossary revision',
      description: 'Rapid recap of core geography, history, civics, and economics vocabulary from the textbook.'
    },
    {
      id: 'vid_ssc_ch16',
      subjectId: 'SSC',
      subjectName: 'Social Science',
      chapterNum: 16,
      chapterTitle: 'Constitution Preamble & Textbook Overview',
      title: 'Understanding the Preamble of the Constitution of India',
      duration: '14 min',
      source: 'NCERT Exploring Society',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Preamble of Indian Constitution explained for Class 6 students',
      description: 'Learn the meaning of Sovereign, Socialist, Secular, Democratic, Republic, Justice, Liberty, Equality, and Fraternity.'
    },

    // HINDI — Malhaar (All 14 Chapters)
    {
      id: 'vid_hin_ch1',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 1,
      chapterTitle: 'मातृभूमि',
      title: 'मातृभूमि — कविता वाचन, भावार्थ एवं प्रश्नोत्तर',
      duration: '14 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'मातृभूमि Class 6 Hindi Malhaar NCERT explanation',
      description: 'भारतभूमि की सुंदरता, हिमालय, नदियों और देशप्रेम के भाव की सरल व्याख्या।'
    },
    {
      id: 'vid_hin_ch2',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 2,
      chapterTitle: 'गोल',
      title: 'गोल (मेजर ध्यानचंद) — पाठ व्याख्या एवं सीख',
      duration: '16 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'गोल मेजर ध्यानचंद Class 6 Hindi Malhaar NCERT',
      description: 'हॉकी के जादूगर मेजर ध्यानचंद के अनुशासन, टीम-भावना और लगन की कहानी।'
    },
    {
      id: 'vid_hin_ch3',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 3,
      chapterTitle: 'पहली बूँद',
      title: 'पहली बूँद — वर्षा वर्णन और काव्यात्मक सौंदर्य',
      duration: '13 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'पहली बूँद Class 6 Hindi Malhaar NCERT poem explanation',
      description: 'पहली बारिश की बूँद से प्यासी धरती में आने वाले नवजीवन का भावार्थ।'
    },
    {
      id: 'vid_hin_ch4',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 4,
      chapterTitle: 'हार की जीत',
      title: 'हार की जीत (सुदर्शन) — बाबा भारती और खड्गसिंह',
      duration: '18 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'हार की जीत Class 6 Hindi Malhaar NCERT story',
      description: 'विश्वास, दया और नैतिकता की जीत दर्शाने वाली सुदर्शन की कालजयी कहानी।'
    },
    {
      id: 'vid_hin_ch5',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 5,
      chapterTitle: 'रहीम के दोहे',
      title: 'रहीम के दोहे — अर्थ, जीवन-मूल्य एवं उदाहरण',
      duration: '15 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'रहीम के दोहे Class 6 Hindi Malhaar NCERT explanation',
      description: 'रहीम दास जी के प्रसिद्ध नीति-दोहों का सरल हिंदी भावार्थ।'
    },
    {
      id: 'vid_hin_ch6',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 6,
      chapterTitle: 'मेरी माँ',
      title: 'मेरी माँ (रामप्रसाद बिस्मिल) — आत्मकथा अंश',
      duration: '15 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'मेरी माँ रामप्रसाद बिस्मिल Class 6 Hindi Malhaar NCERT',
      description: 'क्रांतिकारी बिस्मिल जी के जीवन में उनकी माँ के त्याग और मार्गदर्शन का प्रसंग।'
    },
    {
      id: 'vid_hin_ch7',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 7,
      chapterTitle: 'जलाते चलो',
      title: 'जलाते चलो — प्रेरणादायक कविता व्याख्या',
      duration: '13 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'जलाते चलो Class 6 Hindi Malhaar NCERT poem',
      description: 'आशा, प्रेम और एकता का दीप निरंतर जलाते चलने का संदेश।'
    },
    {
      id: 'vid_hin_ch8',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 8,
      chapterTitle: 'सत्रिया और बिहू नृत्य',
      title: 'सत्रिया और बिहू नृत्य — असम की लोक व शास्त्रीय संस्कृति',
      duration: '16 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'सत्रिया और बिहू नृत्य Class 6 Hindi Malhaar NCERT',
      description: 'असम के प्रसिद्ध शास्त्रीय नृत्य सत्रिया और लोकनृत्य बिहू की विशेषताएँ।'
    },
    {
      id: 'vid_hin_ch9',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 9,
      chapterTitle: 'मैया मैं नहिं माखन खायो',
      title: 'मैया मैं नहिं माखन खायो (सूरदास) — बाल लीला पद',
      duration: '14 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'मैया मैं नहिं माखन खायो Class 6 Hindi Malhaar सूरदास',
      description: 'सूरदास के मधुर पद में बालकृष्ण के भोले तर्क और वात्सल्य रस की व्याख्या।'
    },
    {
      id: 'vid_hin_ch10',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 10,
      chapterTitle: 'परीक्षा',
      title: 'परीक्षा (मुंशी प्रेमचंद) — कहानी सारांश व चरित्र-चित्रण',
      duration: '19 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'परीक्षा प्रेमचंद Class 6 Hindi Malhaar NCERT',
      description: 'सच्चे नेतृत्व, साहस और दया के गुण परखने वाली प्रेमचंद की रोचक कहानी।'
    },
    {
      id: 'vid_hin_ch11',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 11,
      chapterTitle: 'चेतक की वीरता',
      title: 'चेतक की वीरता (श्यामनारायण पांडेय) — वीर रस कविता',
      duration: '14 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'चेतक की वीरता Class 6 Hindi Malhaar NCERT poem',
      description: 'महाराणा प्रताप के वीर अश्व चेतक के शौर्य और स्वामीभक्ति का वर्णन।'
    },
    {
      id: 'vid_hin_ch12',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 12,
      chapterTitle: 'हिंद महासागर में छोटा-सा हिंदुस्तान',
      title: 'मॉरीशस यात्रा वृत्तांत — हिंद महासागर में छोटा-सा हिंदुस्तान',
      duration: '17 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'हिंद महासागर में छोटा सा हिंदुस्तान Class 6 Hindi Malhaar',
      description: 'रामधारी सिंह दिनकर की नज़र से मॉरीशस की भारतीय संस्कृति और भाषाई विरासत।'
    },
    {
      id: 'vid_hin_ch13',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 13,
      chapterTitle: 'पेड़ की बात',
      title: 'पेड़ की बात (जगदीशचंद्र बसु) — वैज्ञानिक निबंध',
      duration: '15 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'पेड़ की बात Class 6 Hindi Malhaar जगदीशचंद्र बसु',
      description: 'पौधों के जीवन, जड़-तना-पत्तों के कार्य और संवेदनशीलता की रोचक प्रस्तुति।'
    },
    {
      id: 'vid_hin_ch14',
      subjectId: 'HINDI',
      subjectName: 'Hindi',
      chapterNum: 14,
      chapterTitle: 'अभ्यास और व्याकरण',
      title: 'कक्षा 6 हिंदी व्याकरण रिवीज़न — संज्ञा, सर्वनाम, कारक, काल',
      duration: '20 min',
      source: 'NCERT मल्हार',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Hindi Vyakaran full revision संज्ञा सर्वनाम विशेषण क्रिया कारक',
      description: 'परीक्षा की दृष्टि से सभी प्रमुख व्याकरण नियमों का त्वरित पुनरावलोकन।'
    },

    // SANSKRIT — Deepakam (All 17 Chapters)
    {
      id: 'vid_san_ch1',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 1,
      chapterTitle: 'पाठ 1: वर्णमाला (स्वर एवं व्यञ्जन)',
      title: 'संस्कृत वर्णमाला — स्वर, व्यञ्जन एवं उच्चारण',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 1 varnmaala NCERT',
      description: 'संस्कृत वर्णों, अयोगवाह और शुद्ध उच्चारण अभ्यास की सरल शुरुआत।'
    },
    {
      id: 'vid_san_ch2',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 2,
      chapterTitle: 'पाठ 2: एषः कः / एषा का',
      title: 'एषः कः / एषा का / एतत् किम् — तीनों लिङ्ग परिचय',
      duration: '13 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 2 eshah kah NCERT',
      description: 'समीपवर्ती सर्वनामों से पुंलिङ्ग, स्त्रीलिङ्ग और नपुंसकलिङ्ग की पहचान।'
    },
    {
      id: 'vid_san_ch3',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 3,
      chapterTitle: 'पाठ 3: अहं च त्वं च',
      title: 'अहं च त्वं च — उत्तम व मध्यम पुरुष संवाद',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 3 aham tvam NCERT',
      description: 'सरल संवाद वाक्यों के माध्यम से अहम्, आवाम्, वयम् व त्वम् का प्रयोग।'
    },
    {
      id: 'vid_san_ch4',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 4,
      chapterTitle: 'पाठ 4: अहं प्रातः उत्तिष्ठामि',
      title: 'अहं प्रातः उत्तिष्ठामि — संस्कृत दिनचर्या पाठ',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 4 pratah utthishthami NCERT',
      description: 'प्रातःकाल से रात्रि तक की दिनचर्या के लिए लट् लकार क्रियापद अभ्यास।'
    },
    {
      id: 'vid_san_ch5',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 5,
      chapterTitle: 'पाठ 5: शूराः वयं धीराः वयम्',
      title: 'शूराः वयं धीराः वयम् — गीत वाचन व भावार्थ',
      duration: '13 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 5 shurah vayam NCERT',
      description: 'साहस, धैर्य और आत्मविश्वास जगाने वाला संस्कृत प्रेरणा गीत।'
    },
    {
      id: 'vid_san_ch6',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 6,
      chapterTitle: 'पाठ 6: महान् चित्रकारः',
      title: 'महान् चित्रकारः — प्रथमा से तृतीया विभक्ति प्रयोग',
      duration: '15 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 6 mahan chitrakarah NCERT',
      description: 'कर्ता, कर्म और करण कारक के सहज अनुप्रयोग सहित पाठ व्याख्या।'
    },
    {
      id: 'vid_san_ch7',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 7,
      chapterTitle: 'पाठ 7: अतिथिदेवो भव',
      title: 'अतिथिदेवो भव — आतिथ्य संस्कार व विभक्ति बोध',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Deepakam Chapter 7 atithidevo bhava NCERT',
      description: 'भारतीय आतिथ्य परंपरा, शिष्टाचार व चतुर्थी–सप्तमी विभक्ति का अभ्यास।'
    },
    {
      id: 'vid_san_ch8',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 8,
      chapterTitle: 'पाठ 8: अव्ययपदानि और सदाचारः',
      title: 'अव्ययपदानि और सदाचारः — अत्र, तत्र, ह्यः, श्वः',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Avyaya padani NCERT Deepakam',
      description: 'अपरिवर्तित अव्यय पदों की पहचान और दैनिक सदाचार वाक्यों में प्रयोग।'
    },
    {
      id: 'vid_san_ch9',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 9,
      chapterTitle: 'पाठ 9: शब्दरूपाणि (बालक, लता, फल)',
      title: 'शब्दरूपाणि — बालक (पुं.), लता (स्त्री.), फल (नपुं.)',
      duration: '18 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Shabdroop balak lata phal easy trick',
      description: 'तीनों लिङ्गों के आधार शब्दरूप याद करने की सरल सारणी व ट्रिक।'
    },
    {
      id: 'vid_san_ch10',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 10,
      chapterTitle: 'पाठ 10: धातुरूपाणि (लट् एवं लृट् लकारः)',
      title: 'धातुरूपाणि — पठ्, गम्, भू (वर्तमान व भविष्यत् काल)',
      duration: '17 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Dhaturoop lat lrit lakar easy',
      description: 'लट् और लृट् लकार के प्रत्ययों से धातु रूप आसानी से बनाना सीखें।'
    },
    {
      id: 'vid_san_ch11',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 11,
      chapterTitle: 'पाठ 11: संस्कृत संख्या (1–20) और सूक्तयः',
      title: 'संस्कृत संख्या (1–20) एवं प्रमुख सूक्तियाँ',
      duration: '13 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit sankhya 1 to 20 NCERT',
      description: '1 से 4 तक के लिङ्ग भेद और 5 से 20 तक की संख्याएँ तुरंत याद करें।'
    },
    {
      id: 'vid_san_ch12',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 12,
      chapterTitle: 'पाठ 12: लङ् लकारः (भूतकाल)',
      title: 'लङ् लकारः (भूतकाल) — अपठत्, अगच्छत्, आसीत्',
      duration: '15 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit lang lakar bhootkal easy',
      description: 'धातु से पूर्व "अ" जोड़कर भूतकाल के वाक्य बनाना सीखें।'
    },
    {
      id: 'vid_san_ch13',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 13,
      chapterTitle: 'पाठ 13: लोट् लकारः (आज्ञार्थक)',
      title: 'लोट् लकारः — आज्ञा, प्रार्थना और आशीर्वाद वाक्य',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit lot lakar agyarthak easy',
      description: 'सत्यं वद, सर्वे भवन्तु सुखिनः जैसे प्रसिद्ध लोट् लकार रूपों का अभ्यास।'
    },
    {
      id: 'vid_san_ch14',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 14,
      chapterTitle: 'पाठ 14: सुभाषितानि (विद्या और परिश्रम)',
      title: 'सुभाषितानि — श्लोक वाचन एवं सरल हिंदी भावार्थ',
      duration: '15 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit Subhashitani NCERT explanation',
      description: 'विद्या, विनय, परिश्रम और परोपकार के प्रेरणादायक श्लोक।'
    },
    {
      id: 'vid_san_ch15',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 15,
      chapterTitle: 'पाठ 15: समय-लेखनम्',
      title: 'संस्कृत समय-लेखनम् — वादनम्, सपाद, सार्ध, पादोन',
      duration: '14 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit samaya lekhanam clock reading',
      description: 'घड़ी देखकर संस्कृत में सवा, साढ़े और पौने समय लिखने की अचूक ट्रिक।'
    },
    {
      id: 'vid_san_ch16',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 16,
      chapterTitle: 'पाठ 16: क्त्वा एवं तुमुन् प्रत्यय',
      title: 'क्त्वा एवं तुमुन् प्रत्यय — पठित्वा vs पठितुम्',
      duration: '15 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit ktva tumun pratyaya easy',
      description: '"करके" (क्त्वा) और "के लिए" (तुमुन्) प्रत्यय से वाक्य जोड़ना सीखें।'
    },
    {
      id: 'vid_san_ch17',
      subjectId: 'SANSKRIT',
      subjectName: 'Sanskrit',
      chapterNum: 17,
      chapterTitle: 'पाठ 17: विलोम, पर्याय एवं वाक्य-रचना',
      title: 'संस्कृत विलोम, पर्याय एवं शुद्ध वाक्य-रचना पुनरावलोकन',
      duration: '16 min',
      source: 'NCERT दीपकम्',
      embedId: '',
      embedUrl: '',
      khanQuery: 'Class 6 Sanskrit vilom paryay vakya rachna revision',
      description: 'संपूर्ण वार्षिक परीक्षा रिवीज़न — शब्दकोश, विभक्ति और लकार संयोजन।'
    },

    // FRENCH — Starter Syllabus
    {
      id: 'vid_frn_ch1',
      subjectId: 'FRENCH',
      subjectName: 'French',
      chapterNum: 1,
      chapterTitle: 'Introduction to French Grammar & Vocabulary',
      title: 'French Basics for Beginners: Greetings, Numbers & Être',
      duration: '15 min',
      source: 'French Language Curriculum',
      embedId: '',
      embedUrl: '',
      khanQuery: 'French basics greetings numbers 0 to 20 etre for Class 6 beginners',
      description: 'Friendly introduction to French pronunciation, greetings, pronouns, and basic verb être.'
    }
  ];

  // Curated Local Experiment Videos Bucket (Flow / Lab Demonstrations)
  // To add a new experiment video: place the .mp4 under MEDIA/<SUBJECT>/ and append one entry below.
  const experiments = [
    {
      id: 'exp_sci_ch9_separation',
      subjectId: 'SCIENCE',
      chapterNum: 9,
      title: 'Lab Experiment: Separating Iron, Sand & Salt from Water',
      duration: '8 sec · Macro Demo',
      videoPath: 'MEDIA/SCIENCE/ch09_separation_mixtures.mp4',
      summary: 'Watch Magnetic Separation → Filtration (Residue & Filtrate) → Evaporation crystallising pure white salt.'
    }
  ];

  registerClassData('6', { formulas, videos, experiments });
})();
