/** Class VI — practice quiz questions, keyed by subject id. */
(function () {
  const quiz = {
    MATH: [
      {
        id: "m1",
        conceptId: "m1-sequences",
        chapter: "Chapter 1 - Patterns in Mathematics / Numbers",
        question: "What is the place value of 5 in the number 45,672?",
        options: ["50", "500", "5,000", "50,000"],
        correct: 2,
        explanation: "In 45,672, the digit 5 is in the thousands place, so its value is 5,000."
      },
      {
        id: "m2",
        conceptId: "m2-types",
        chapter: "Chapter 2 - Lines and Angles",
        question: "An angle measuring exactly 90 degrees is called a:",
        options: ["Acute angle", "Obtuse angle", "Right angle", "Straight angle"],
        correct: 2,
        explanation: "A right angle measures exactly 90°."
      },
      {
        id: "m3",
        conceptId: "m5-primes",
        chapter: "Chapter 3 - Number Play",
        question: "Which of the following numbers is prime?",
        options: ["12", "15", "17", "21"],
        correct: 2,
        explanation: "17 has only two factors: 1 and 17, making it a prime number."
      },
      {
        id: "m4",
        conceptId: "m4-organise",
        chapter: "Chapter 4 - Data Handling",
        question: "What is the average (mean) of numbers 4, 8, 12, and 16?",
        options: ["8", "10", "12", "40"],
        correct: 1,
        explanation: "Sum = 4 + 8 + 12 + 16 = 40. Mean = 40 ÷ 4 = 10."
      },
      {
        id: "m5",
        conceptId: "m7-equivalent",
        chapter: "Fractions & Decimals",
        question: "What is 3/4 converted into a percentage?",
        options: ["25%", "50%", "75%", "80%"],
        correct: 2,
        explanation: "(3 / 4) * 100 = 75%."
      }
    ],
    SCIENCE: [
      {
        id: "s1",
        conceptId: "s3-balanced",
        chapter: "Chapter 1 - Components of Food",
        question: "Which vitamin deficiency causes Rickets in children?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        correct: 3,
        explanation: "Vitamin D deficiency leads to weak bones and rickets in children."
      },
      {
        id: "s2",
        conceptId: "s2-plants",
        chapter: "Chapter 2 - Diversity in the Living World",
        question: "Plants with green and tender stems are called:",
        options: ["Trees", "Herbs", "Shrubs", "Climbers"],
        correct: 1,
        explanation: "Herbs are small plants with soft green stems."
      },
      {
        id: "s3",
        conceptId: "s3-nutrients",
        chapter: "Chapter 3 - Mindful Eating",
        question: "Which nutrient primarily provides energy to our body?",
        options: ["Carbohydrates", "Proteins", "Vitamins", "Minerals"],
        correct: 0,
        explanation: "Carbohydrates and fats are the primary energy providers."
      },
      {
        id: "s4",
        conceptId: "s4-poles",
        chapter: "Chapter 4 - Magnetism",
        question: "Where is the magnetic force strongest in a bar magnet?",
        options: ["At the center", "At the poles", "Uniform everywhere", "Outside"],
        correct: 1,
        explanation: "Magnetic force is concentrated and strongest at the North and South poles."
      },
      {
        id: "s5",
        conceptId: "s13-light",
        chapter: "Chapter 5 - Light and Shadows",
        question: "An object that does not allow light to pass through it is called:",
        options: ["Transparent", "Translucent", "Opaque", "Reflective"],
        correct: 2,
        explanation: "Opaque materials block all light and cast distinct shadows."
      }
    ],
    ENGLISH: [
      {
        id: "e1",
        conceptId: "e1-dew",
        chapter: "Chapter 1 - A Bottle of Dew",
        question: "What is the noun form of the adjective 'Honest'?",
        options: ["Honestly", "Honesty", "Honestness", "Dishonest"],
        correct: 1,
        explanation: "'Honesty' is the abstract noun of 'honest'."
      },
      {
        id: "e2",
        conceptId: "e1-dew",
        chapter: "Grammar & Vocabulary",
        question: "Choose the correct antonym of the word 'Ancient':",
        options: ["Old", "Modern", "Historic", "Traditional"],
        correct: 1,
        explanation: "'Modern' means new, which is the exact opposite of 'Ancient'."
      },
      {
        id: "e3",
        conceptId: "e3-rama",
        chapter: "Poetry - The Rainbow",
        question: "Who is the poet of the famous poem 'The Rainbow'?",
        options: ["Christina Rossetti", "Robert Frost", "William Wordsworth", "Sarojini Naidu"],
        correct: 0,
        explanation: "Christina Rossetti wrote the famous poem 'The Rainbow'."
      },
      {
        id: "e4",
        conceptId: "e4-friends",
        chapter: "Chapter 4 - Unit 4 & PA-2 Grammar",
        question: "Change into Passive Voice: 'Rohan wrote a diary entry.'",
        options: [
          "A diary entry is written by Rohan.",
          "A diary entry was written by Rohan.",
          "Rohan was writing a diary entry.",
          "A diary entry has been written by Rohan."
        ],
        correct: 1,
        explanation: "Simple past ('wrote') changes to 'was written' in Passive Voice."
      },
      {
        id: "e5",
        conceptId: "e5-prayer",
        chapter: "Chapter 5 - Unit 5: Hamara Bharat & Prepositions",
        question: "Choose the correct preposition: 'The book is lying ___ the table.'",
        options: ["on", "between", "into", "among"],
        correct: 0,
        explanation: "'On' indicates a surface position above the table."
      },
      {
        id: "e6",
        conceptId: "e6-chair",
        chapter: "Chapter 6 - PA-2 Literature & Conjunctions",
        question: "Which conjunction joins two contrasting ideas? 'He is tired ___ he finished his essay.'",
        options: ["and", "yet", "because", "so"],
        correct: 1,
        explanation: "'Yet' (or 'but') connects two contrasting statements."
      },
      {
        id: "e7",
        conceptId: "e1-dew",
        chapter: "Chapter 1 - A Bottle of Dew (Annual Grammar)",
        question: "Identify the type of sentence: 'Please submit your science project on Monday.'",
        options: ["Declarative", "Interrogative", "Imperative", "Exclamatory"],
        correct: 2,
        explanation: "A sentence giving a polite request or command is an Imperative sentence."
      },
      {
        id: "e8",
        conceptId: "e5-prayer",
        chapter: "Chapter 5 - Unit 5: Ila Sachani & National War Memorial",
        question: "In Poorvi Unit 5, Ila Sachani from Gujarat became famous for mastering Kathiawar embroidery using her:",
        options: ["Feet", "Left hand only", "Loom machine", "Paintbrush"],
        correct: 0,
        explanation: "Born without usable hands, Ila Sachani learned to thread needles and create intricate Kathiawar embroidery with her feet."
      },
      {
        id: "e9",
        conceptId: "e6-chair",
        chapter: "Chapter 6 - Unit 5: The Kites & Clauses",
        question: "In 'When the wind blows, the colourful kites soar high', the underlined group 'When the wind blows' is a:",
        options: ["Dependent (Subordinate) Clause", "Preposition", "Interjection", "Proper Noun"],
        correct: 0,
        explanation: "It has a subject ('wind') and verb ('blows') but cannot stand alone as a complete sentence."
      },
      {
        id: "e10",
        conceptId: "e1-characters",
        chapter: "Chapter 1 - A Bottle of Dew",
        question: "How many years did Rama Natha spend planting banana trees and collecting morning dew?",
        options: ["Two years", "Four years", "Six years", "Ten years"],
        correct: 2,
        explanation: "For six long years Rama Natha worked daily on his plantation, unknowingly creating real wealth."
      },
      {
        id: "e11",
        conceptId: "e1-vocab",
        chapter: "Chapter 1 - A Bottle of Dew",
        question: "Choose the abstract noun in the sentence: 'Wisdom comes from honest effort.'",
        options: ["comes", "honest", "Wisdom", "from"],
        correct: 2,
        explanation: "'Wisdom' names a quality/concept we cannot physically touch, making it an abstract noun."
      },
      {
        id: "e12",
        conceptId: "e2-raven",
        chapter: "Chapter 2 - The Raven and the Fox",
        question: "Which character trait led the Raven to lose his morsel of food?",
        options: ["Generosity", "Vanity / Pride", "Honesty", "Bravery"],
        correct: 1,
        explanation: "The Raven believed the Fox’s flattery and felt too proud, opening his beak to sing."
      },
      {
        id: "e13",
        conceptId: "e2-devices",
        chapter: "Chapter 2 - The Raven and the Fox",
        question: "Identify the poetic device in: 'The sly fox spoke softly and sweetly.'",
        options: ["Simile", "Alliteration", "Metaphor", "Personification"],
        correct: 1,
        explanation: "The repeating initial 's' sound in 'sly', 'spoke', 'softly', 'sweetly' is Alliteration."
      },
      {
        id: "e14",
        conceptId: "e2-sva",
        chapter: "Chapter 2 - The Raven and the Fox",
        question: "Select the correct verb: 'Either the raven or the foxes ___ taken the berries.'",
        options: ["has", "have", "is", "was"],
        correct: 1,
        explanation: "With 'either...or', the verb agrees with the nearer plural subject ('foxes' → 'have')."
      },
      {
        id: "e15",
        conceptId: "e3-rama",
        chapter: "Chapter 3 - Rama to the Rescue",
        question: "Why did the couple whisper loudly about naming their future son 'Rama'?",
        options: ["They had already bought baby clothes", "To secretly summon Rama, the village watchman, against the thief", "They wanted to wake up the neighbours for a party", "They forgot the baby’s name"],
        correct: 1,
        explanation: "Calling out 'Rama!' alerted the kotwal without tipping off the thief to run away."
      },
      {
        id: "e16",
        conceptId: "e3-neem",
        chapter: "Chapter 3 - Rama to the Rescue",
        question: "In 'What a Bird Thought', what was the LAST and widest view the bird discovered?",
        options: ["A pale blue shell", "A straw nest", "Green leaves", "The vast open sky"],
        correct: 3,
        explanation: "When the bird flew beyond the nest and trees, it saw the endless open sky."
      },
      {
        id: "e17",
        conceptId: "e3-speech",
        chapter: "Chapter 3 - Rama to the Rescue",
        question: "Convert to Indirect Speech: Meera said, 'I am reading a story.'",
        options: [
          "Meera said that she is reading a story.",
          "Meera said that she was reading a story.",
          "Meera says she was reading a story.",
          "Meera told that I am reading a story."
        ],
        correct: 1,
        explanation: "Present continuous ('am reading') shifts to past continuous ('was reading') in indirect speech."
      },
      {
        id: "e18",
        conceptId: "e4-friends",
        chapter: "Chapter 4 - Unit 4: Sports & Wellness",
        question: "What made Prabhat change his attitude towards losing in 'Change of Heart'?",
        options: ["He broke his racket", "He saw Surya enjoy every moment of the game fairly", "He won a gold medal", "His coach cancelled matches"],
        correct: 1,
        explanation: "Surya’s joy and fair play taught Prabhat that sportsmanship matters more than the scoreboard."
      },
      {
        id: "e19",
        conceptId: "e4-winner",
        chapter: "Chapter 4 - Unit 4: Sports & Wellness",
        question: "What poetic device is used in the line 'Night wins!' from the poem 'The Winner'?",
        options: ["Personification", "Alliteration", "Simile", "Rhyme"],
        correct: 0,
        explanation: "Giving Night the human action of 'winning' a game is Personification."
      },
      {
        id: "e20",
        conceptId: "e4-voice",
        chapter: "Chapter 4 - Unit 4: Sports & Wellness",
        question: "Change to Passive Voice: 'The students plant neem saplings.'",
        options: [
          "Neem saplings are planted by the students.",
          "Neem saplings were planted by the students.",
          "The students are planting neem saplings.",
          "Neem saplings will be planted by the students."
        ],
        correct: 0,
        explanation: "Simple present ('plant') converts to 'are planted' with the plural subject 'neem saplings'."
      },
      {
        id: "e21",
        conceptId: "e5-bharat",
        chapter: "Chapter 5 - Unit 5: Culture & Tradition",
        question: "In 'Hamara Bharat', Dhokra metal craft is famously associated with which state?",
        options: ["Punjab", "Odisha", "Goa", "Assam"],
        correct: 1,
        explanation: "Dhokra is an ancient bell-metal craft practised in Odisha (and parts of eastern India)."
      },
      {
        id: "e22",
        conceptId: "e5-ila",
        chapter: "Chapter 5 - Unit 5: Culture & Tradition",
        question: "What inspiring lesson do we learn from Ila Sachani’s life?",
        options: ["Only rich people can succeed", "Determination and skill can overcome physical challenges", "Embroidery is only for machines", "Give up when something feels difficult"],
        correct: 1,
        explanation: "Ila proved that courage, practice, and family encouragement can achieve extraordinary mastery."
      },
      {
        id: "e23",
        conceptId: "e6-clauses",
        chapter: "Chapter 6 - Unit 5 & Grammar Practice",
        question: "Choose the correct preposition: 'Our English exam is scheduled ___ Wednesday morning.'",
        options: ["at", "in", "on", "to"],
        correct: 2,
        explanation: "Days of the week always take the preposition 'on' (e.g., on Wednesday)."
      },
      {
        id: "e24",
        conceptId: "e6-writing",
        chapter: "Chapter 6 - Unit 5 & Grammar Practice",
        question: "In a School Notice, which three details MUST be clearly mentioned in the body?",
        options: ["Weather, height, and hobby", "What (event), When (date/time), and Where (venue)", "Friend’s address, PIN code, and phone number", "Poem rhyme scheme and author name"],
        correct: 1,
        explanation: "Every complete notice informs readers clearly about What, When, and Where."
      }
    ],
    HINDI: [
      {
        id: "h1",
        conceptId: "h1-matribhumi",
        chapter: "Chapter 1 - मल्हार",
        question: "'सूर्य' शब्द का सही पर्यायवाची शब्द कौन सा है?",
        options: ["निशाकर", "रवि", "जलद", "पवन"],
        correct: 1,
        explanation: "'रवि' सूर्य का प्रसिद्ध पर्यायवाची शब्द है।"
      },
      {
        id: "h2",
        conceptId: "h14-vyakaran",
        chapter: "Chapter 14 - व्याकरण",
        question: "संज्ञा के स्थान पर प्रयोग होने वाले शब्दों को क्या कहते हैं?",
        options: ["विशेषण", "क्रिया", "सर्वनाम", "अव्यय"],
        correct: 2,
        explanation: "जो शब्द संज्ञा के स्थान पर बोले या लिखे जाते हैं, उन्हें सर्वनाम कहते हैं।"
      },
      {
        id: "h3",
        conceptId: "h8-idgah",
        chapter: "Chapter 8 - ईदगाह",
        question: "'ईदगाह' कहानी के लेखक कौन हैं?",
        options: ["सूरदास", "प्रेमचंद", "कबीरदास", "सुभद्रा कुमारी चौहान"],
        correct: 1,
        explanation: "प्रसिद्ध कहानी 'ईदगाह' मुंशी प्रेमचंद द्वारा लिखी गई है।"
      },
      {
        id: "h4",
        conceptId: "h14-vyakaran",
        chapter: "Chapter 14 - व्याकरण (विलोम)",
        question: "'आशा' शब्द का सही विलोम शब्द क्या है?",
        options: ["उत्साह", "निराशा", "प्रसन्नता", "सफलता"],
        correct: 1,
        explanation: "'आशा' का विपरीतार्थक (विलोम) शब्द 'निराशा' है।"
      },
      {
        id: "h5",
        conceptId: "h8-idgah",
        chapter: "Chapter 8 - ईदगाह",
        question: "अमीना हामिद की रिश्ते में क्या लगती थी?",
        options: ["माता", "दादी", "नानी", "मौसी"],
        correct: 1,
        explanation: "हामिद अपनी बूढ़ी दादी अमीना के साथ रहता था।"
      },
      {
        id: "h6",
        conceptId: "h8-idgah",
        chapter: "Chapter 8 - ईदगाह",
        question: "ईदगाह मेले में जाने से पहले हामिद के मन में क्या भाव था?",
        options: ["उत्साह और प्रसन्नता", "उदासी", "डर", "क्रोध"],
        correct: 0,
        explanation: "गरीबी के बावजूद हामिद ईद के दिन सबसे अधिक प्रसन्न और उत्साहित था।"
      },
      {
        id: "h7",
        conceptId: "h9-saye",
        chapter: "Chapter 9 - साए",
        question: "'शीतल' शब्द का सही विलोम शब्द क्या है?",
        options: ["उष्ण (गर्म)", "ठंडा", "मधुर", "कोमल"],
        correct: 0,
        explanation: "'शीतल' का अर्थ ठंडा और इसका विलोम 'उष्ण' (गर्म) होता है।"
      },
      {
        id: "h8",
        conceptId: "h9-saye",
        chapter: "Chapter 9 - साए",
        question: "वृक्ष मनुष्य को परोपकार का क्या संदेश देते हैं?",
        options: [
          "स्वयं धूप सहकर दूसरों को शीतल छाया देना",
          "दूसरों से बदला लेना",
          "सब कुछ अपने पास रखना",
          "हमेशा अकेले रहना"
        ],
        correct: 0,
        explanation: "पेड़ स्वयं कड़ी धूप सहते हैं और राहगीरों को छाया व फल देते हैं।"
      },
      {
        id: "h9",
        conceptId: "h9-saye",
        chapter: "Chapter 9 - साए",
        question: "पेड़ों के संरक्षण से हमें मुख्य रूप से क्या प्राप्त होता है?",
        options: ["शुद्ध वायु और छाया", "लोहा और कोयला", "प्लास्टिक", "काँच"],
        correct: 0,
        explanation: "पेड़ ऑक्सीजन (शुद्ध वायु) देते हैं और पर्यावरण का संतुलन बनाए रखते हैं।"
      },
      {
        id: "h10",
        conceptId: "h10-kabir",
        chapter: "Chapter 10 - कबीर के दोहे",
        question: "'ऐसी बानी बोलिए, मन का आपा खोय' में 'आपा' शब्द का क्या अर्थ है?",
        options: ["अहंकार (घमंड)", "धन", "आँखें", "परिवार"],
        correct: 0,
        explanation: "'आपा खोना' अर्थात अपने अहंकार व घमंड को मिटाकर मीठे वचन बोलना।"
      },
      {
        id: "h11",
        conceptId: "h10-kabir",
        chapter: "Chapter 10 - कबीर के दोहे",
        question: "'पोथी पढ़ि पढ़ि जग मुआ, पंडित भया न कोय' — कबीरदास जी किस ज्ञान को सच्चा मानते हैं?",
        options: ["प्रेम और मानवीय संवेदना का ज्ञान", "केवल किताबें रटना", "बहुत धन कमाना", "दूसरों से लड़ना"],
        correct: 0,
        explanation: "कबीर के अनुसार केवल किताबें पढ़ने से नहीं, बल्कि प्रेम और सद्भाव से ही सच्चा ज्ञान मिलता है।"
      },
      {
        id: "h12",
        conceptId: "h14-vyakaran",
        chapter: "Chapter 14 - व्याकरण",
        question: "'घोड़ा बहुत तेज़ दौड़ता है' — इस वाक्य में 'तेज़' शब्द क्या है?",
        options: ["संज्ञा", "सर्वनाम", "क्रियाविशेषण", "विस्मयादिबोधक"],
        correct: 2,
        explanation: "'तेज़' शब्द दौड़ने (क्रिया) की रीति बता रहा है, अतः यह क्रियाविशेषण है।"
      },
      {
        id: "h13",
        conceptId: "h14-vyakaran",
        chapter: "Chapter 14 - व्याकरण (पर्यायवाची)",
        question: "निम्नलिखित में से कौन-सा शब्द 'जल' का पर्यायवाची नहीं है?",
        options: ["पानी", "नीर", "अनल", "वारि"],
        correct: 2,
        explanation: "'अनल' अग्नि (आग) का पर्यायवाची है, जल का नहीं।"
      }
    ],
    SSC: [
      {
        id: "ssc1",
        conceptId: "ssc1-grid",
        chapter: "Chapter 1 - Locating Places on the Earth",
        question: "The 0° Latitude line passing horizontally around the Earth is known as:",
        options: ["Equator", "Prime Meridian", "Tropic of Cancer", "Arctic Circle"],
        correct: 0,
        explanation: "The Equator divides the Earth into Northern and Southern Hemispheres at 0° latitude."
      },
      {
        id: "ssc2",
        conceptId: "ssc2-oceans",
        chapter: "Chapter 2 - Oceans and Continents",
        question: "Which is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        correct: 2,
        explanation: "The Pacific Ocean is the world's largest and deepest ocean."
      },
      {
        id: "ssc3",
        conceptId: "ssc3-landforms",
        chapter: "Chapter 3 - Landforms and Life",
        question: "Which landform is known as a 'Plateau'?",
        options: ["Low land between hills", "Flat-topped elevated landform", "Vast water body", "Steep mountain peak"],
        correct: 1,
        explanation: "A plateau is a flat-topped tableland elevated above surrounding areas."
      }
    ],
    SANSKRIT: [
      {
        id: "san1",
        conceptId: "san1-basics",
        chapter: "Chapter 1 - दीपकम",
        question: "'बालकः पठति' वाक्यस्य हिन्दी भाषायां अर्थः कः?",
        options: ["बालक खेलता है", "बालक पढ़ता है", "बालक सोता है", "बालक दौड़ता है"],
        correct: 1,
        explanation: "'पठति' इत्यस्य अर्थः 'पढ़ता है' भवति।"
      },
      {
        id: "san2",
        conceptId: "san8-avyaya",
        chapter: "Chapter 8 - अव्ययपदानि",
        question: "'सः अधुना गच्छति' — अस्मिन् वाक्ये 'अधुना' पदस्य अर्थः कः?",
        options: ["कल", "यहाँ", "अब (इस समय)", "वहाँ"],
        correct: 2,
        explanation: "'अधुना' एकम् अव्ययपदम् अस्ति यस्य अर्थः 'अब' भवति।"
      },
      {
        id: "san3",
        conceptId: "san10-dhaturoop",
        chapter: "Chapter 10 - धातुरूपाणि",
        question: "'अहम् विद्यालयं ___।' रिक्तस्थाने उचितं क्रियापदं चित्वा लिखत:",
        options: ["गच्छति", "गच्छसि", "गच्छामि", "गच्छन्ति"],
        correct: 2,
        explanation: "'अहम्' उत्तमपुरुष-एकवचनम् अस्ति, अतः 'गच्छामि' भवति।"
      },
      {
        id: "san4",
        conceptId: "san8-avyaya",
        chapter: "Chapter 8 - अव्ययपदानि",
        question: "'श्वः' (आने वाला कल) इत्यस्य कः अर्थः?",
        options: ["Yesterday (बीता हुआ कल)", "Tomorrow (आने वाला कल)", "Today (आज)", "Now (अब)"],
        correct: 1,
        explanation: "'श्वः' इत्युक्ते आने वाला कल (Tomorrow), 'ह्यः' इत्युक्ते बीता हुआ कल (Yesterday)।"
      },
      {
        id: "san5",
        conceptId: "san9-shabdroop",
        chapter: "Chapter 9 - शब्दरूपाणि",
        question: "'लता' शब्दस्य तृतीया-एकवचने किं रूपं भवति?",
        options: ["लतया", "लताम्", "लतायाः", "लतायै"],
        correct: 0,
        explanation: "आकारान्त स्त्रीलिङ्ग 'लता' शब्दस्य तृतीया-एकवचने 'लतया' रूपं भवति।"
      },
      {
        id: "san6",
        conceptId: "san9-shabdroop",
        chapter: "Chapter 9 - शब्दरूपाणि",
        question: "'बालकेन' पदे का विभक्तिः अस्ति?",
        options: ["प्रथमा", "द्वितीया", "तृतीया", "चतुर्थी"],
        correct: 2,
        explanation: "अकारान्त पुंलिङ्ग 'बालक' शब्दस्य तृतीया-एकवचने 'बालकेन' भवति।"
      },
      {
        id: "san7",
        conceptId: "san10-dhaturoop",
        chapter: "Chapter 10 - धातुरूपाणि",
        question: "'सह ग्रन्थं पठिष्यति' — अस्मिन् वाक्ये कः लकारः प्रयुक्तः?",
        options: ["लट् लकारः (वर्तमान)", "लृट् लकारः (भविष्यत्)", "लोट् लकारः (आज्ञा)", "लङ् लकारः (भूतकाल)"],
        correct: 1,
        explanation: "'पठिष्यति' भविष्यत्कालस्य (लृट् लकारस्य) प्रथमपुरुष-एकवचनम् अस्ति।"
      },
      {
        id: "san8",
        conceptId: "san11-sankhya",
        chapter: "Chapter 11 - संस्कृतसंख्या",
        question: "संस्कृतभाषायां 'पञ्च' (5) कति सूचयति?",
        options: ["चार", "पाँच", "सात", "दस"],
        correct: 1,
        explanation: "'पञ्च' इत्युक्ते संख्या 5 (पाँच)।"
      },
      {
        id: "san9",
        conceptId: "san11-sankhya",
        chapter: "Chapter 11 - संस्कृतसंख्या",
        question: "'विंशतिः' संख्यायाः कृते कः अङ्कः अस्ति?",
        options: ["10", "12", "15", "20"],
        correct: 3,
        explanation: "'विंशतिः' इत्यस्य अर्थः 20 (बीस) भवति।"
      }
    ],
    FRENCH: [
      {
        id: "fr1",
        chapter: "Basic Expressions",
        question: "How do you say 'Good morning' or 'Hello' in French?",
        options: ["Bonjour", "Bonsoir", "Merci", "Au revoir"],
        correct: 0,
        explanation: "'Bonjour' is the standard French greeting for Good morning/Hello."
      }
    ]
  };

  registerClassData('6', { quiz });
})();
