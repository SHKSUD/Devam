/**
 * Devam Unified Step-by-Step Whiteboard Manifest
 * Single source of truth for all Class VI whiteboard subjects, chapters & data packs.
 * Loaded by WEBAPPS/WHITEBOARD/whiteboard.html and scripts/validate-content.js.
 */
(function (root) {
  const MANIFEST = {
    MATH: {
      label: 'Mathematics',
      shortLabel: 'Maths',
      book: 'Ganita Prakash',
      accent: '#38BDF8',
      accentSoft: 'rgba(56, 189, 248, 0.16)',
      accentBorder: 'rgba(56, 189, 248, 0.48)',
      script: 'latin',
      sketchTitle: 'Live Sketch',
      pauseChars: ['=', ',', '·'],
      chapters: {
        1:  { title: 'Step-by-Step Math · Ch 1 Patterns',           chip: 'Ch 1 · Patterns',          file: '../GANITAPRAKAASH_MATH/data/ch1_patterns.js',       global: 'STEP_SOLVER_DATA' },
        2:  { title: 'Step-by-Step Math · Ch 2 Lines & Angles',     chip: 'Ch 2 · Lines & Angles',    file: '../GANITAPRAKAASH_MATH/data/ch2_lines_angles.js',   global: 'STEP_SOLVER_DATA' },
        3:  { title: 'Step-by-Step Math · Ch 3 Number Play',        chip: 'Ch 3 · Number Play',       file: '../GANITAPRAKAASH_MATH/data/ch3_number_play.js',    global: 'STEP_SOLVER_DATA' },
        4:  { title: 'Step-by-Step Math · Ch 4 Data Handling',      chip: 'Ch 4 · Data Handling',     file: '../GANITAPRAKAASH_MATH/data/ch4_data_handling.js',  global: 'STEP_SOLVER_DATA' },
        5:  { title: 'Step-by-Step Math · Ch 5 Prime Time',         chip: 'Ch 5 · Prime Time',        file: '../GANITAPRAKAASH_MATH/data/ch5_prime_time.js',     global: 'STEP_SOLVER_DATA' },
        6:  { title: 'Step-by-Step Math · Ch 6 Perimeter & Area',   chip: 'Ch 6 · Perimeter & Area',  file: '../GANITAPRAKAASH_MATH/data/ch6_perimeter_area.js', global: 'STEP_SOLVER_DATA' },
        7:  { title: 'Step-by-Step Math · Ch 7 Fractions',          chip: 'Ch 7 · Fractions',         file: '../GANITAPRAKAASH_MATH/data/ch7_fractions.js',      global: 'STEP_SOLVER_DATA' },
        8:  { title: 'Step-by-Step Math · Ch 8 Constructions',      chip: 'Ch 8 · Constructions',     file: '../GANITAPRAKAASH_MATH/data/ch8_constructions.js',  global: 'STEP_SOLVER_DATA' },
        9:  { title: 'Step-by-Step Math · Ch 9 Symmetry',           chip: 'Ch 9 · Symmetry',          file: '../GANITAPRAKAASH_MATH/data/ch9_symmetry.js',       global: 'STEP_SOLVER_DATA' },
        10: { title: 'Step-by-Step Math · Ch 10 Integers',          chip: 'Ch 10 · Integers',         file: '../GANITAPRAKAASH_MATH/data/ch10_integers.js',      global: 'STEP_SOLVER_DATA' }
      }
    },
    ENGLISH: {
      label: 'English',
      shortLabel: 'English',
      book: 'Poorvi',
      accent: '#A78BFA',
      accentSoft: 'rgba(167, 139, 250, 0.16)',
      accentBorder: 'rgba(167, 139, 250, 0.48)',
      script: 'latin',
      sketchTitle: 'Answer Map',
      pauseChars: ['.', ',', '—'],
      chapters: {
        1: { title: 'Step-by-Step English · Ch 1 A Bottle of Dew',     chip: 'Ch 1 · Bottle of Dew',     file: '../POORVI_ENGLISH/data/ch1_bottle_of_dew.js',      global: 'ENG_STEP_SOLVER_DATA' },
        2: { title: 'Step-by-Step English · Ch 2 The Raven & the Fox', chip: 'Ch 2 · Raven & Fox',       file: '../POORVI_ENGLISH/data/ch2_raven_and_fox.js',      global: 'ENG_STEP_SOLVER_DATA' },
        3: { title: 'Step-by-Step English · Ch 3 Rama to the Rescue',  chip: 'Ch 3 · Rama to Rescue',    file: '../POORVI_ENGLISH/data/ch3_rama_to_the_rescue.js', global: 'ENG_STEP_SOLVER_DATA' },
        4: { title: 'Step-by-Step English · Ch 4 Sports & Wellness',   chip: 'Ch 4 · Sports & Wellness', file: '../POORVI_ENGLISH/data/ch4_sports_wellness.js',    global: 'ENG_STEP_SOLVER_DATA' },
        5: { title: 'Step-by-Step English · Ch 5 Culture & Tradition', chip: 'Ch 5 · Culture',           file: '../POORVI_ENGLISH/data/ch5_culture_tradition.js',  global: 'ENG_STEP_SOLVER_DATA' },
        6: { title: 'Step-by-Step English · Ch 6 Grammar Practice',    chip: 'Ch 6 · Grammar',           file: '../POORVI_ENGLISH/data/ch6_grammar_practice.js',   global: 'ENG_STEP_SOLVER_DATA' }
      }
    },
    SCIENCE: {
      label: 'Science',
      shortLabel: 'Science',
      book: 'Curiosity',
      accent: '#34D399',
      accentSoft: 'rgba(52, 211, 153, 0.16)',
      accentBorder: 'rgba(52, 211, 153, 0.48)',
      script: 'latin',
      sketchTitle: 'Concept Sketch',
      pauseChars: ['.', ',', '→'],
      chapters: {
        1: { title: 'Step-by-Step Science · Ch 1 The Wonderful World of Science', chip: 'Ch 1 · Wonder of Science', file: '../CURIOSITY_SCIENCE/data/ch1_wonderful_world.js',    global: 'DEVAM_WB_DATA' },
        2: { title: 'Step-by-Step Science · Ch 2 Diversity in Living World',   chip: 'Ch 2 · Diversity',         file: '../CURIOSITY_SCIENCE/data/ch2_diversity_living.js',   global: 'DEVAM_WB_DATA' },
        3: { title: 'Step-by-Step Science · Ch 3 Mindful Eating',              chip: 'Ch 3 · Mindful Eating',    file: '../CURIOSITY_SCIENCE/data/ch3_mindful_eating.js',     global: 'DEVAM_WB_DATA' },
        4: { title: 'Step-by-Step Science · Ch 4 Exploring Magnets',           chip: 'Ch 4 · Magnets',           file: '../CURIOSITY_SCIENCE/data/ch4_exploring_magnets.js',  global: 'DEVAM_WB_DATA' },
        5: { title: 'Step-by-Step Science · Ch 5 Measurement & Motion',        chip: 'Ch 5 · Length & Motion',   file: '../CURIOSITY_SCIENCE/data/ch5_measurement_motion.js', global: 'DEVAM_WB_DATA' },
        6: { title: 'Step-by-Step Science · Ch 6 Materials Around Us',         chip: 'Ch 6 · Materials',         file: '../CURIOSITY_SCIENCE/data/ch6_materials_around_us.js', global: 'DEVAM_WB_DATA' },
        7: { title: 'Step-by-Step Science · Ch 7 Temperature & Measurement',   chip: 'Ch 7 · Temperature',       file: '../CURIOSITY_SCIENCE/data/ch7_temperature.js',         global: 'DEVAM_WB_DATA' },
        8: { title: 'Step-by-Step Science · Ch 8 States of Water',             chip: 'Ch 8 · States of Water',   file: '../CURIOSITY_SCIENCE/data/ch8_states_of_water.js',     global: 'DEVAM_WB_DATA' },
        9: { title: 'Step-by-Step Science · Ch 9 Methods of Separation',       chip: 'Ch 9 · Separation',        file: '../CURIOSITY_SCIENCE/data/ch9_separation_methods.js',  global: 'DEVAM_WB_DATA' },
        10:{ title: 'Step-by-Step Science · Ch 10 Living Creatures',           chip: 'Ch 10 · Living Creatures', file: '../CURIOSITY_SCIENCE/data/ch10_living_creatures.js',   global: 'DEVAM_WB_DATA' },
        11:{ title: "Step-by-Step Science · Ch 11 Nature's Treasures",         chip: "Ch 11 · Treasures",        file: '../CURIOSITY_SCIENCE/data/ch11_natures_treasures.js',  global: 'DEVAM_WB_DATA' },
        12:{ title: 'Step-by-Step Science · Ch 12 Beyond Earth',               chip: 'Ch 12 · Beyond Earth',     file: '../CURIOSITY_SCIENCE/data/ch12_beyond_earth.js',       global: 'DEVAM_WB_DATA' }
      }
    },
    SSC: {
      label: 'Social Science',
      shortLabel: 'SSC',
      book: 'Exploring Society',
      accent: '#FB923C',
      accentSoft: 'rgba(251, 146, 60, 0.16)',
      accentBorder: 'rgba(251, 146, 60, 0.48)',
      script: 'latin',
      sketchTitle: 'Concept Map',
      pauseChars: ['.', ',', '→'],
      chapters: {
        1: { title: 'Step-by-Step SSC · Ch 1 Locating Places on the Earth',    chip: 'Ch 1 · Locating Places',   file: '../SSC/data/ch1_locating_places.js',     global: 'DEVAM_WB_DATA' },
        2: { title: 'Step-by-Step SSC · Ch 2 Oceans and Continents',          chip: 'Ch 2 · Oceans & Cont.',    file: '../SSC/data/ch2_oceans_continents.js',   global: 'DEVAM_WB_DATA' },
        3: { title: 'Step-by-Step SSC · Ch 3 Landforms and Life',             chip: 'Ch 3 · Landforms',         file: '../SSC/data/ch3_landforms_and_life.js',  global: 'DEVAM_WB_DATA' },
        4: { title: 'Step-by-Step SSC · Ch 4 Timeline & Sources of History',  chip: 'Ch 4 · Timeline',          file: '../SSC/data/ch4_timeline_sources.js',    global: 'DEVAM_WB_DATA' },
        5: { title: 'Step-by-Step SSC · Ch 5 India, That is Bharat',          chip: 'Ch 5 · India / Bharat',    file: '../SSC/data/ch5_india_bharat.js',        global: 'DEVAM_WB_DATA' },
        6: { title: 'Step-by-Step SSC · Ch 6 Beginnings of Indian Civ.',      chip: 'Ch 6 · Harappa',           file: '../SSC/data/ch6_indian_civilisation.js', global: 'DEVAM_WB_DATA' },
        7: { title: "Step-by-Step SSC · Ch 7 India's Cultural Roots",         chip: 'Ch 7 · Cultural Roots',    file: '../SSC/data/ch7_cultural_roots.js',      global: 'DEVAM_WB_DATA' },
        8: { title: 'Step-by-Step SSC · Ch 8 Unity in Diversity',             chip: 'Ch 8 · Unity & Diversity', file: '../SSC/data/ch8_unity_diversity.js',     global: 'DEVAM_WB_DATA' },
        9: { title: 'Step-by-Step SSC · Ch 9 Family and Community',           chip: 'Ch 9 · Family & Comm.',    file: '../SSC/data/ch9_family_community.js',    global: 'DEVAM_WB_DATA' },
        10:{ title: 'Step-by-Step SSC · Ch 10 Governance',                    chip: 'Ch 10 · Governance',       file: '../SSC/data/ch10_governance.js',         global: 'DEVAM_WB_DATA' },
        11:{ title: 'Step-by-Step SSC · Ch 11 Rural Local Govt',              chip: 'Ch 11 · Panchayati Raj',   file: '../SSC/data/ch11_rural_govt.js',         global: 'DEVAM_WB_DATA' },
        12:{ title: 'Step-by-Step SSC · Ch 12 Urban Local Govt',              chip: 'Ch 12 · Urban Govt',       file: '../SSC/data/ch12_urban_govt.js',         global: 'DEVAM_WB_DATA' },
        13:{ title: 'Step-by-Step SSC · Ch 13 The Value of Work',             chip: 'Ch 13 · Value of Work',    file: '../SSC/data/ch13_value_of_work.js',      global: 'DEVAM_WB_DATA' },
        14:{ title: 'Step-by-Step SSC · Ch 14 Economic Activities',           chip: 'Ch 14 · Sectors',          file: '../SSC/data/ch14_economic_activities.js', global: 'DEVAM_WB_DATA' }
      }
    },
    HINDI: {
      label: 'Hindi',
      shortLabel: 'हिंदी',
      book: 'Malhaar',
      accent: '#F472B6',
      accentSoft: 'rgba(244, 114, 182, 0.16)',
      accentBorder: 'rgba(244, 114, 182, 0.48)',
      script: 'devanagari',
      sketchTitle: 'भाव एवं क्रम',
      pauseChars: ['।', ',', '—'],
      chapters: {
        1: { title: 'चरण-दर-चरण हिंदी · पाठ 1 मातृभूमि',      chip: 'पाठ 1 · मातृभूमि',      file: '../MALHAAR_HINDI/data/ch1_matribhumi.js',    global: 'DEVAM_WB_DATA' },
        2: { title: 'चरण-दर-चरण हिंदी · पाठ 2 गोल',           chip: 'पाठ 2 · गोल',           file: '../MALHAAR_HINDI/data/ch2_gol.js',           global: 'DEVAM_WB_DATA' },
        3: { title: 'चरण-दर-चरण हिंदी · पाठ 3 पहली बूँद',     chip: 'पाठ 3 · पहली बूँद',     file: '../MALHAAR_HINDI/data/ch3_pahli_boond.js',   global: 'DEVAM_WB_DATA' },
        4: { title: 'चरण-दर-चरण हिंदी · पाठ 4 हार की जीत',    chip: 'पाठ 4 · हार की जीत',    file: '../MALHAAR_HINDI/data/ch4_haar_ki_jeet.js',  global: 'DEVAM_WB_DATA' },
        5: { title: 'चरण-दर-चरण हिंदी · पाठ 5 रहीम के दोहे',  chip: 'पाठ 5 · रहीम के दोहे',  file: '../MALHAAR_HINDI/data/ch5_rahim_ke_dohe.js', global: 'DEVAM_WB_DATA' },
        6: { title: 'चरण-दर-चरण हिंदी · पाठ 6 मेरी माँ',       chip: 'पाठ 6 · मेरी माँ',       file: '../MALHAAR_HINDI/data/ch6_meri_maa.js',      global: 'DEVAM_WB_DATA' },
        7: { title: 'चरण-दर-चरण हिंदी · पाठ 7 जलाते चलो',          chip: 'पाठ 7 · जलाते चलो',      file: '../MALHAAR_HINDI/data/ch7_jalate_chalo.js',      global: 'DEVAM_WB_DATA' },
        8: { title: 'चरण-दर-चरण हिंदी · पाठ 8 सत्रिया और बिहू',     chip: 'पाठ 8 · सत्रिया व बिहू', file: '../MALHAAR_HINDI/data/ch8_sattriya_bihu.js',     global: 'DEVAM_WB_DATA' },
        9: { title: 'चरण-दर-चरण हिंदी · पाठ 9 मैया मैं नहिं माखन',  chip: 'पाठ 9 · माखन खायो',      file: '../MALHAAR_HINDI/data/ch9_maiya_makhan.js',      global: 'DEVAM_WB_DATA' },
        10:{ title: 'चरण-दर-चरण हिंदी · पाठ 10 परीक्षा',            chip: 'पाठ 10 · परीक्षा',        file: '../MALHAAR_HINDI/data/ch10_pariksha.js',         global: 'DEVAM_WB_DATA' },
        11:{ title: 'चरण-दर-चरण हिंदी · पाठ 11 चेतक की वीरता',      chip: 'पाठ 11 · चेतक',           file: '../MALHAAR_HINDI/data/ch11_chetak_virta.js',     global: 'DEVAM_WB_DATA' },
        12:{ title: 'चरण-दर-चरण हिंदी · पाठ 12 छोटा-सा हिंदुस्तान', chip: 'पाठ 12 · मॉरीशस',         file: '../MALHAAR_HINDI/data/ch12_chhota_hindustan.js', global: 'DEVAM_WB_DATA' },
        13:{ title: 'चरण-दर-चरण हिंदी · पाठ 13 पेड़ की बात',         chip: 'पाठ 13 · पेड़ की बात',    file: '../MALHAAR_HINDI/data/ch13_ped_ki_baat.js',      global: 'DEVAM_WB_DATA' },
        14:{ title: 'चरण-दर-चरण हिंदी · पाठ 14 अभ्यास और व्याकरण',  chip: 'पाठ 14 · व्याकरण',        file: '../MALHAAR_HINDI/data/ch14_vyakaran_abhyas.js',  global: 'DEVAM_WB_DATA' }
      }
    },
    SANSKRIT: {
      label: 'Sanskrit',
      shortLabel: 'संस्कृतम्',
      book: 'Deepakam',
      accent: '#FBBF24',
      accentSoft: 'rgba(251, 191, 36, 0.16)',
      accentBorder: 'rgba(251, 191, 36, 0.48)',
      script: 'devanagari',
      sketchTitle: 'पद-योजना',
      pauseChars: ['।', ',', '—'],
      chapters: {
        1: { title: 'संस्कृत श्वेतफलकम् · पाठ 1 वर्णमाला',           chip: 'पाठ 1 · वर्णमाला',     file: '../DIPAKAM_SANSKRIT/data/ch1_varnamala.js',        global: 'DEVAM_WB_DATA' },
        2: { title: 'संस्कृत श्वेतफलकम् · पाठ 2 एषः कः / एषा का',     chip: 'पाठ 2 · एषः कः',       file: '../DIPAKAM_SANSKRIT/data/ch2_eshah_kah.js',        global: 'DEVAM_WB_DATA' },
        3: { title: 'संस्कृत श्वेतफलकम् · पाठ 3 अहं च त्वं च',        chip: 'पाठ 3 · अहं च त्वम्',   file: '../DIPAKAM_SANSKRIT/data/ch3_aham_tvam.js',        global: 'DEVAM_WB_DATA' },
        4: { title: 'संस्कृत श्वेतफलकम् · पाठ 4 अहं प्रातः उत्तिष्ठामि', chip: 'पाठ 4 · दिनचर्या',     file: '../DIPAKAM_SANSKRIT/data/ch4_pratah_utthish.js',   global: 'DEVAM_WB_DATA' },
        5: { title: 'संस्कृत श्वेतफलकम् · पाठ 5 शूराः वयं धीराः वयम्',  chip: 'पाठ 5 · शूराः वयम्',    file: '../DIPAKAM_SANSKRIT/data/ch5_shurah_vayam.js',     global: 'DEVAM_WB_DATA' },
        6: { title: 'संस्कृत श्वेतफलकम् · पाठ 6 महान् चित्रकारः',     chip: 'पाठ 6 · चित्रकारः',     file: '../DIPAKAM_SANSKRIT/data/ch6_chitrakarah.js',      global: 'DEVAM_WB_DATA' },
        7: { title: 'संस्कृत श्वेतफलकम् · पाठ 7 अतिथिदेवो भव',        chip: 'पाठ 7 · अतिथिदेवो भव', file: '../DIPAKAM_SANSKRIT/data/ch7_atithidevo_bhava.js', global: 'DEVAM_WB_DATA' },
        8: { title: 'संस्कृत श्वेतफलकम् · पाठ 8 अव्ययपदानि और सदाचारः',    chip: 'पाठ 8 · अव्ययपदानि',  file: '../DIPAKAM_SANSKRIT/data/ch8_avyaya_sadachara.js', global: 'DEVAM_WB_DATA' },
        9: { title: 'संस्कृत श्वेतफलकम् · पाठ 9 शब्दरूपाणि (बालक, लता, फल)', chip: 'पाठ 9 · शब्दरूपाणि',   file: '../DIPAKAM_SANSKRIT/data/ch9_shabdroop.js',        global: 'DEVAM_WB_DATA' },
        10:{ title: 'संस्कृत श्वेतफलकम् · पाठ 10 धातुरूपाणि (लट् एवं लृट्)', chip: 'पाठ 10 · धातुरूपाणि',  file: '../DIPAKAM_SANSKRIT/data/ch10_dhaturoop.js',       global: 'DEVAM_WB_DATA' },
        11:{ title: 'संस्कृत श्वेतफलकम् · पाठ 11 संस्कृत संख्या और सूक्तयः', chip: 'पाठ 11 · संख्या 1–20', file: '../DIPAKAM_SANSKRIT/data/ch11_sankhya.js',         global: 'DEVAM_WB_DATA' },
        12:{ title: 'संस्कृत श्वेतफलकम् · पाठ 12 लङ् लकारः (भूतकाल)',       chip: 'पाठ 12 · लङ् लकारः',   file: '../DIPAKAM_SANSKRIT/data/ch12_lang_lakara.js',     global: 'DEVAM_WB_DATA' },
        13:{ title: 'संस्कृत श्वेतफलकम् · पाठ 13 लोट् लकारः (आज्ञार्थक)',   chip: 'पाठ 13 · लोट् लकारः',  file: '../DIPAKAM_SANSKRIT/data/ch13_lot_lakara.js',      global: 'DEVAM_WB_DATA' },
        14:{ title: 'संस्कृत श्वेतफलकम् · पाठ 14 सुभाषितानि',              chip: 'पाठ 14 · सुभाषितानि',  file: '../DIPAKAM_SANSKRIT/data/ch14_subhashitani.js',    global: 'DEVAM_WB_DATA' },
        15:{ title: 'संस्कृत श्वेतफलकम् · पाठ 15 समय-लेखनम्',               chip: 'पाठ 15 · समय-लेखनम्',  file: '../DIPAKAM_SANSKRIT/data/ch15_samaya_lekhanam.js', global: 'DEVAM_WB_DATA' },
        16:{ title: 'संस्कृत श्वेतफलकम् · पाठ 16 क्त्वा एवं तुमुन् प्रत्यय', chip: 'पाठ 16 · प्रत्यय',     file: '../DIPAKAM_SANSKRIT/data/ch16_pratyaya.js',        global: 'DEVAM_WB_DATA' },
        17:{ title: 'संस्कृत श्वेतफलकम् · पाठ 17 विलोम, पर्याय व वाक्य',    chip: 'पाठ 17 · विलोम/पर्याय',file: '../DIPAKAM_SANSKRIT/data/ch17_vilom_paryaya.js',   global: 'DEVAM_WB_DATA' }
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MANIFEST;
  }
  root.DEVAM_WB_MANIFEST = MANIFEST;
})(typeof window !== 'undefined' ? window : globalThis);
