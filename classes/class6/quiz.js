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
      },
      {
        id: "h14",
        conceptId: "h3-pahli-boond",
        chapter: "Chapter 3 - पहली बूँद",
        question: "'पहली बूँद' कविता में वर्षा की पहली बूँद के गिरने से किसमें नई उमंग और हरियाली छा जाती है?",
        options: ["प्यासी धरती में", "बंद कमरों में", "केवल बर्फ़ीले पहाड़ों में", "रेगिस्तानी सड़कों पर"],
        correct: 0,
        explanation: "ग्रीष्म से तपती हुई प्यासी धरती पहली बूँद पाकर अंकुरित और हरी-भरी हो जाती है।"
      },
      {
        id: "h15",
        conceptId: "h3-pahli-boond",
        chapter: "Chapter 3 - पहली बूँद",
        question: "'पहली बूँद' कविता के रचयिता कौन हैं?",
        options: ["प्रेमचंद", "गोपालकृष्ण कौल", "सूरदास", "सुभद्रा कुमारी चौहान"],
        correct: 1,
        explanation: "'पहली बूँद' कविता गोपालकृष्ण कौल द्वारा लिखी गई है।"
      },
      {
        id: "h16",
        conceptId: "h6-meri-maa",
        chapter: "Chapter 6 - मेरी माँ",
        question: "'मेरी माँ' पाठ किस महान क्रांतिकारी की आत्मकथा का अंश है?",
        options: ["भगत सिंह", "रामप्रसाद बिस्मिल", "सुभाषचंद्र बोस", "चंद्रशेखर आज़ाद"],
        correct: 1,
        explanation: "'मेरी माँ' अमर शहीद रामप्रसाद बिस्मिल की आत्मकथा से लिया गया प्रेरक पाठ है।"
      },
      {
        id: "h17",
        conceptId: "h6-meri-maa",
        chapter: "Chapter 6 - मेरी माँ",
        question: "बिस्मिल जी के जीवन में सही मार्ग और शिक्षा का सबसे बड़ा श्रेय वे किसे देते हैं?",
        options: ["अपनी माँ को", "धनवान पड़ोसियों को", "केवल पुस्तकों को", "राजदरबार को"],
        correct: 0,
        explanation: "बिस्मिल जी की माँ ने कठिन परिस्थितियों में भी उन्हें स्वाभिमान, साहस और सत्य का मार्ग दिखाया।"
      },
      {
        id: "h18",
        conceptId: "h7-boond-samudra",
        chapter: "Chapter 7 - जलाते चलो",
        question: "कविता के अनुसार छोटे-छोटे दीप जलाते चलने से क्या दूर होता है?",
        options: ["प्रकाश", "निराशा और अँधेरा", "मित्रता", "साहस"],
        correct: 1,
        explanation: "लगातार आशा और स्नेह का दीप जलाते चलने से समाज का अँधेरा और निराशा मिट जाती है।"
      },
      {
        id: "h19",
        conceptId: "h7-boond-samudra",
        chapter: "Chapter 7 - जलाते चलो",
        question: "'जलाते चलो ये दिये स्नेह भर-भर' हमें किस मूल्य की प्रेरणा देता है?",
        options: ["स्वार्थ और घमंड", "आशा, एकता और परोपकार", "आलस्य और डर", "केवल प्रतिस्पर्धा"],
        correct: 1,
        explanation: "यह कविता मिलकर आशा, प्रेम और भाईचारे का प्रकाश फैलाने का संदेश देती है।"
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
      },
      {
        id: "ssc4",
        conceptId: "ssc8-unity",
        chapter: "Chapter 8 - Unity in Diversity",
        question: "Which famous Indian scholar coined the phrase 'Unity in Diversity' to describe India?",
        options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Dr. B.R. Ambedkar", "Rabindranath Tagore"],
        correct: 1,
        explanation: "Jawaharlal Nehru popularized the phrase 'Unity in Diversity' in 'The Discovery of India'."
      },
      {
        id: "ssc5",
        conceptId: "ssc8-unity",
        chapter: "Chapter 8 - Unity in Diversity",
        question: "What best reflects India's unity across diverse regions and cultures?",
        options: ["Shared epics like Ramayana and Mahabharata, staple foods, and festivals", "Everyone speaking only one single language", "Wearing identical clothes in all climates", "Having only one festival across the country"],
        correct: 0,
        explanation: "Despite regional variety in food, dress, and language, shared traditions, grains, and stories unite India."
      },
      {
        id: "ssc6",
        conceptId: "ssc9-family",
        chapter: "Chapter 9 - Family and Community",
        question: "What is the key difference between a joint family and a nuclear family?",
        options: ["A joint family includes multiple generations living together", "A nuclear family has only neighbours", "A joint family never shares responsibilities", "A nuclear family cannot have children"],
        correct: 0,
        explanation: "A joint family includes grandparents, parents, uncles, aunts, and cousins living together and sharing duties."
      },
      {
        id: "ssc7",
        conceptId: "ssc9-family",
        chapter: "Chapter 9 - Family and Community",
        question: "What does a 'community' such as a neighbourhood or village primarily provide to families?",
        options: ["Mutual support, cooperation, and shared festivals/services", "Strict isolation from neighbours", "Only entertainment with no rules", "Complete replacement of parents"],
        correct: 0,
        explanation: "Communities cooperate during festivals, emergencies, and shared civic care."
      },
      {
        id: "ssc8",
        conceptId: "ssc13-work",
        chapter: "Chapter 13 - The Value of Work",
        question: "Which of the following is an example of a NON-economic activity?",
        options: ["A baker selling bread for money", "A parent cooking dinner for the family out of love", "A doctor charging a consultation fee", "A driver earning wages at a company"],
        correct: 1,
        explanation: "Non-economic activities are performed out of care, duty, or love without monetary payment."
      },
      {
        id: "ssc9",
        conceptId: "ssc13-work",
        chapter: "Chapter 13 - The Value of Work",
        question: "Which term describes work performed in exchange for a salary, wage, or profit?",
        options: ["Economic activity", "Non-economic activity", "Volunteer hobby", "Family tradition"],
        correct: 0,
        explanation: "Economic activities generate income or money's worth through goods or services."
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
      },
      {
        id: "san10",
        conceptId: "san2-sarvanama",
        chapter: "Chapter 2 - एषः कः / एषा का",
        question: "समीपवर्ती पुंलिङ्ग एकवचन के लिए कौन-सा सर्वनाम सही है?",
        options: ["एषः", "एषा", "एतत्", "ते"],
        correct: 0,
        explanation: "'एषः' पुंलिङ्ग, 'एषा' स्त्रीलिङ्ग और 'एतत्' नपुंसकलिङ्ग (यह) के लिए प्रयोग होता है।"
      },
      {
        id: "san11",
        conceptId: "san2-sarvanama",
        chapter: "Chapter 2 - एषः कः / एषा का",
        question: "'एतत् फलम् अस्ति' में 'एतत्' का लिङ्ग क्या है?",
        options: ["पुंलिङ्ग", "स्त्रीलिङ्ग", "नपुंसकलिङ्ग", "सर्वलिङ्ग"],
        correct: 2,
        explanation: "'फलम्' नपुंसकलिङ्ग है, अतः समीपवर्ती सर्वनाम 'एतत्' लगा है।"
      },
      {
        id: "san12",
        conceptId: "san3-prashna",
        chapter: "Chapter 3 - अहं च त्वं च",
        question: "पुंलिङ्ग एकवचन में 'कौन?' पूछने के लिए कौन-सा प्रश्नवाचक पद आता है?",
        options: ["कः", "का", "किम्", "कुत्र"],
        correct: 0,
        explanation: "कः (पुं.), का (स्त्री.), किम् (नपुं.)।"
      },
      {
        id: "san13",
        conceptId: "san3-prashna",
        chapter: "Chapter 3 - अहं च त्वं च",
        question: "'एषा बालिका अस्ति।' का सही प्रश्ननिर्माण क्या होगा?",
        options: ["एषा कः अस्ति?", "एषा का अस्ति?", "एषा किम् अस्ति?", "एषः का अस्ति?"],
        correct: 1,
        explanation: "'बालिका' स्त्रीलिङ्ग एकवचन है, अतः 'का' उपयुक्त प्रश्नवाचक है।"
      },
      {
        id: "san14",
        conceptId: "san4-vachana",
        chapter: "Chapter 4 - अहं प्रातः उत्तिष्ठामि",
        question: "उत्तम पुरुष बहुवचन ('हम सब') का सही संस्कृत सर्वनाम क्या है?",
        options: ["अहम्", "आवाम्", "वयम्", "यूयम्"],
        correct: 2,
        explanation: "अहम् (मैं), आवाम् (हम दोनों), वयम् (हम सब)।"
      },
      {
        id: "san15",
        conceptId: "san4-vachana",
        chapter: "Chapter 4 - अहं प्रातः उत्तिष्ठामि",
        question: "'आवाम् विद्यालयं ____।' सही क्रियापद चुनिए:",
        options: ["गच्छामि", "गच्छावः", "गच्छामः", "गच्छन्ति"],
        correct: 1,
        explanation: "'आवाम्' उत्तम पुरुष द्विवचन है, इसलिए 'गच्छावः' लगता है।"
      },
      {
        id: "san16",
        conceptId: "san5-madhyama",
        chapter: "Chapter 5 - शूराः वयं धीराः वयम्",
        question: "मध्यम पुरुष बहुवचन ('तुम सब') के लिए कौन-सा सर्वनाम प्रयुक्त होता है?",
        options: ["त्वम्", "युवाम्", "यूयम्", "वयम्"],
        correct: 2,
        explanation: "त्वम् (तुम), युवाम् (तुम दोनों), यूयम् (तुम सब)।"
      },
      {
        id: "san17",
        conceptId: "san5-madhyama",
        chapter: "Chapter 5 - शूराः वयं धीराः वयम्",
        question: "'यूयम् सत्यं ____।' (लट् लकार) सही क्रिया चुनिए:",
        options: ["वदसि", "वदथः", "वदथ", "वदामः"],
        correct: 2,
        explanation: "'यूयम्' मध्यम पुरुष बहुवचन के साथ 'वदथ' आता है।"
      },
      {
        id: "san18",
        conceptId: "san6-karaka-1",
        chapter: "Chapter 6 - महान् चित्रकारः",
        question: "कर्म कारक (द्वितीया विभक्ति) का हिंदी चिह्न क्या है?",
        options: ["ने", "को", "से (अलग होना)", "में / पर"],
        correct: 1,
        explanation: "प्रथमा (कर्ता: ने), द्वितीया (कर्म: को), तृतीया (करण: से/के द्वारा)।"
      },
      {
        id: "san19",
        conceptId: "san6-karaka-1",
        chapter: "Chapter 6 - महान् चित्रकारः",
        question: "'सः कलमेन लिखति' में 'कलमेन' में कौन-सी विभक्ति है?",
        options: ["प्रथमा", "द्वितीया", "तृतीया (करण कारक)", "चतुर्थी"],
        correct: 2,
        explanation: "लिखने के साधन (कलम से) में तृतीया विभक्ति ('कलमेन') लगती है।"
      },
      {
        id: "san20",
        conceptId: "san7-karaka-2",
        chapter: "Chapter 7 - अतिथिदेवो भव",
        question: "'वने सिंहाः वसन्ति' में 'वने' (वन में) में कौन-सी विभक्ति है?",
        options: ["चतुर्थी", "पञ्चमी", "षष्ठी", "सप्तमी (अधिकरण)"],
        correct: 3,
        explanation: "स्थान ('में/पर') बताने के लिए अधिकरण कारक (सप्तमी विभक्ति) लगती है।"
      },
      {
        id: "san21",
        conceptId: "san7-karaka-2",
        chapter: "Chapter 7 - अतिथिदेवो भव",
        question: "'अतिथिदेवो भव' सूक्ति का क्या अर्थ है?",
        options: ["अतिथि को देवता के समान सम्मान दें", "अतिथि से बातचीत न करें", "केवल राजा ही अतिथि हैं", "अतिथि का अर्थ शत्रु है"],
        correct: 0,
        explanation: "अतिथि = बिना पूर्व सूचना आए मेहमान; उन्हें देवतुल्य प्रेम व सत्कार देना भारतीय संस्कार है।"
      },
      {
        id: "san22",
        conceptId: "san12-lang",
        chapter: "Chapter 12 - लङ् लकारः",
        question: "'ते छात्राः पत्रम् ____।' (लङ् लकार बहुवचन) सही रूप क्या है?",
        options: ["अलिखत्", "अलिखताम्", "अलिखन्", "लिखन्ति"],
        correct: 2,
        explanation: "लङ् लकार प्रथम पुरुष बहुवचन में 'अलिखन्' रूप बनता है।"
      },
      {
        id: "san23",
        conceptId: "san12-lang",
        chapter: "Chapter 12 - लङ् लकारः",
        question: "भूतकाल 'ह्यः' (बीता कल) के साथ किस लकार की क्रिया लगती है?",
        options: ["लट् लकारः", "लृट् लकारः", "लङ् लकारः", "लोट् लकारः"],
        correct: 2,
        explanation: "बीते कल ('ह्यः') के साथ सदैव भूतकाल (लङ् लकार) आता है।"
      },
      {
        id: "san24",
        conceptId: "san13-lot",
        chapter: "Chapter 13 - लोट् लकारः",
        question: "'सः विद्यालयं गच्छतु' में कौन-सा लकार है?",
        options: ["लट् लकारः", "लोट् लकारः (आज्ञार्थक)", "लङ् लकारः", "लृट् लकारः"],
        correct: 1,
        explanation: "'-तु' प्रत्यय लोट् लकार प्रथम पुरुष एकवचन (आज्ञा/आशीर्वाद) की पहचान है।"
      },
      {
        id: "san25",
        conceptId: "san13-lot",
        chapter: "Chapter 13 - लोट् लकारः",
        question: "'सर्वे ____ सुखिनः।' रिक्त स्थान में सही लोट् बहुवचन रूप भरिए:",
        options: ["भवतु", "भवताम्", "भवन्तु", "भवति"],
        correct: 2,
        explanation: "'सर्वे' बहुवचन के साथ लोट् बहुवचन 'भवन्तु' लगता है।"
      },
      {
        id: "san26",
        conceptId: "san14-subhashitani",
        chapter: "Chapter 14 - सुभाषितानि",
        question: "'विद्या ददाति ____।' रिक्त स्थान भरिए:",
        options: ["विनयम्", "क्रोधम्", "आलस्यम्", "भयम्"],
        correct: 0,
        explanation: "सच्ची विद्या विनम्रता ('विनयम्') देती है।"
      },
      {
        id: "san27",
        conceptId: "san14-subhashitani",
        chapter: "Chapter 14 - सुभाषितानि",
        question: "सुभाषित के अनुसार मनुष्य का शरीर में स्थित सबसे बड़ा शत्रु कौन है?",
        options: ["उद्यमः", "आलस्यम्", "विद्या", "सत्यम्"],
        correct: 1,
        explanation: "'आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः' — आलस्य सबसे बड़ा शत्रु है।"
      },
      {
        id: "san28",
        conceptId: "san15-samaya",
        chapter: "Chapter 15 - समय-लेखनम्",
        question: "संस्कृत में '5:45' (पौने छह बजे) को क्या लिखते हैं?",
        options: ["पादोन-पञ्चवादनम्", "पादोन-षड्वादनम्", "सपाद-षड्वादनम्", "सार्ध-पञ्चवादनम्"],
        correct: 1,
        explanation: "पौने लिखते समय अगला घंटा लिखा जाता है — 6 बजने में 15 मिनट कम = पादोन-षड्वादनम्।"
      },
      {
        id: "san29",
        conceptId: "san15-samaya",
        chapter: "Chapter 15 - समय-लेखनम्",
        question: "'सपाद-अष्टवादनम्' घड़ी के किस समय को दर्शाता है?",
        options: ["8:00", "8:15", "8:30", "7:45"],
        correct: 1,
        explanation: "'सपाद' का अर्थ सवा (15 मिनट अधिक) होता है — 8:15।"
      },
      {
        id: "san30",
        conceptId: "san16-pratyaya",
        chapter: "Chapter 16 - क्त्वा एवं तुमुन् प्रत्यय",
        question: "'पठितुम्' शब्द में कौन-सा प्रत्यय है?",
        options: ["क्त्वा", "तुमुन्", "ल्यप्", "शतृ"],
        correct: 1,
        explanation: "'-तुम्' अंत वाले शब्द ('के लिए' अर्थ) तुमुन् प्रत्यय से बनते हैं।"
      },
      {
        id: "san31",
        conceptId: "san16-pratyaya",
        chapter: "Chapter 16 - क्त्वा एवं तुमुन् प्रत्यय",
        question: "'गम् + क्त्वा' से कौन-सा शुद्ध अव्यय शब्द बनता है?",
        options: ["गमित्वा", "गत्वा", "गन्तुम्", "आगत्य"],
        correct: 1,
        explanation: "गम् + क्त्वा = गत्वा (जाकर)।"
      },
      {
        id: "san32",
        conceptId: "san17-varnaparichaya",
        chapter: "Chapter 17 - विलोम व पर्यायपदानि",
        question: "निम्नलिखित में से 'जलम्' का पर्यायवाची कौन-सा है?",
        options: ["वारि", "अनलः", "गगनम्", "रविः"],
        correct: 0,
        explanation: "जलम् = वारि, नीरम्, तोयम्।"
      },
      {
        id: "san33",
        conceptId: "san17-varnaparichaya",
        chapter: "Chapter 17 - विलोम व पर्यायपदानि",
        question: "'सुखम्' शब्द का सही विलोम पद क्या है?",
        options: ["हर्षः", "दुःखम्", "मित्रम्", "प्रकाशः"],
        correct: 1,
        explanation: "सुखम् × दुःखम्।"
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
      },
      {
        id: "fr2",
        chapter: "Basic Expressions",
        question: "How do you say 'Thank you' in French?",
        options: ["Salut", "Merci", "Oui", "Pardon"],
        correct: 1,
        explanation: "'Merci' means 'Thank you' in French."
      },
      {
        id: "fr3",
        chapter: "Numbers 0-20",
        question: "Which French word means the number '10'?",
        options: ["Cinq", "Sept", "Dix", "Vingt"],
        correct: 2,
        explanation: "Cinq = 5, Sept = 7, Dix = 10, Vingt = 20."
      }
    ]
  };

  registerClassData('6', { quiz });
})();
