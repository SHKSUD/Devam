window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SSC = window.DEVAM_WB_DATA.SSC || {};
window.DEVAM_WB_DATA.SSC['13'] = {
  title: 'Step-by-Step SSC · Ch 13 The Value of Work',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'ss13_l1_q1', level: 1, tag: 'Two Types of Activities',
      question: 'What are the two broad categories of human activities studied in economics?',
      hint: 'Done for money/income vs. done out of love, care, or duty!',
      shape: { type: 'compare_card', leftTitle: 'Economic', rightTitle: 'Non-Economic', left: 'Earns money/value', right: 'Love, care, duty' },
      steps: [
        { label: 'Economic', text: 'Activities done to earn money or livelihood (e.g., doctor, farmer, shopkeeper).' },
        { label: 'Non-Economic', text: 'Activities done out of love, affection, or service (e.g., parent cooking for family).' },
        { label: 'Final Answer', text: 'Economic activities (for income) and Non-economic activities (for love/care/duty).' }
      ],
      distractors: [{ text: 'Only outdoor sports count as economic activities.', why: 'Income-earning livelihood work defines economic activity.' }]
    },
    {
      id: 'ss13_l1_q2', level: 1, tag: 'Economic · Example',
      question: 'Give two clear examples of economic activities.',
      hint: 'Teacher earning salary, baker selling bread, auto driver driving passengers!',
      shape: { type: 'hierarchy_tree', root: 'Economic Work', children: ['Baker Sells Bread', 'Doctor Treats Fee', 'Farmer Sells Crops'] },
      steps: [
        { label: 'Example 1', text: 'A shopkeeper selling groceries to earn a livelihood.' },
        { label: 'Example 2', text: 'A software engineer or teacher working for a monthly salary.' },
        { label: 'Final Answer', text: 'Any work performed in exchange for money/payment is an economic activity.' }
      ],
      distractors: [{ text: 'Helping your younger sibling tie shoelaces for free.', why: 'That is a caring non-economic activity.' }]
    },
    {
      id: 'ss13_l1_q3', level: 1, tag: 'Non-Economic · Example',
      question: 'Give two examples of non-economic activities.',
      hint: 'Grandparent telling bedtime stories, cleaning a temple/park as seva!',
      shape: { type: 'hierarchy_tree', root: 'Non-Economic Work', children: ['Parent Cooking', 'Free Seva / Langar', 'Teaching Sibling'] },
      steps: [
        { label: 'At Home', text: 'Parents caring for children or elders without charging money.' },
        { label: 'In Community', text: 'Volunteering at a free langar or planting saplings on Sunday.' },
        { label: 'Final Answer', text: 'Caring for family at home and free community service (seva) are non-economic.' }
      ],
      distractors: [{ text: 'Running a restaurant charging ₹200 per plate.', why: 'Charging money for meals is an economic activity.' }]
    },
    {
      id: 'ss13_l1_q4', level: 1, tag: 'Value Beyond Money',
      question: 'Does "non-economic" mean "not valuable"? Explain in 1 line!',
      hint: 'A mother’s care or a volunteer’s rescue is PRICELESS!',
      shape: { type: 'vocab_card', word: 'Priceless Value', meaning: 'Care cannot be measured in ₹' },
      steps: [
        { label: 'Distinction', text: 'Non-economic simply means no money changed hands — NOT zero value!' },
        { label: 'Truth', text: 'Family love, friendship, and volunteering hold immense social and human value.' },
        { label: 'Final Answer', text: 'No — non-economic work is often priceless and holds society together.' }
      ],
      distractors: [{ text: 'Yes, if no money is paid, the work is completely useless.', why: 'Care, parenting, and seva are deeply valuable.' }]
    },
    {
      id: 'ss13_l1_q5', level: 1, tag: 'Payment · Salary vs Wage',
      question: 'Compare a monthly "salary" with a daily "wage".',
      hint: 'Fixed regular monthly pay vs. hourly/daily pay per shift!',
      shape: { type: 'compare_card', leftTitle: 'Salary', rightTitle: 'Wage', left: 'Fixed monthly pay', right: 'Daily / hourly pay' },
      steps: [
        { label: 'Salary', text: 'A fixed regular amount paid usually once a month (e.g., teacher, clerk).' },
        { label: 'Wage', text: 'Payment calculated by the hour, day, or task completed (e.g., mason, farm labourer).' },
        { label: 'Final Answer', text: 'Salary = fixed monthly payment; Wage = daily/hourly payment for work.' }
      ],
      distractors: [{ text: 'Salary is paid in pebbles while wages are paid in gold.', why: 'Both are money payments differing mainly in pay interval.' }]
    },
    {
      id: 'ss13_l1_q6', level: 1, tag: 'Payment in Kind',
      question: 'What is "payment in kind"?',
      hint: 'Paid with useful goods (like sacks of grain or meals) instead of cash!',
      shape: { type: 'vocab_card', word: 'Payment in Kind', meaning: 'Goods given instead of cash' },
      steps: [
        { label: 'Define', text: 'Rewarding a worker with non-cash goods/produce instead of money.' },
        { label: 'Example', text: 'A farm helper receiving a share of harvested mangoes or wheat.' },
        { label: 'Final Answer', text: 'Payment in kind means paying for work with goods rather than money.' }
      ],
      distractors: [{ text: 'Paying only with a smiling emoji.', why: 'Payment in kind uses real physical goods like grain or food.' }]
    },
    {
      id: 'ss13_l1_q7', level: 1, tag: 'Value Addition · Meaning',
      question: 'What does "value addition" mean when a carpenter turns plain wood into a chair?',
      hint: 'Skill + labour transforms raw material into a more useful, higher-value product!',
      shape: { type: 'concept_chain', nodes: ['Raw Wood (₹600)', '+ Skill & Tools', 'Sturdy Chair (₹2000)!'] },
      steps: [
        { label: 'Raw Input', text: 'A plain plank of wood has limited use and lower price.' },
        { label: 'Skill Added', text: 'Cutting, shaping, sanding, and polishing turn it into a useful chair.' },
        { label: 'Final Answer', text: 'Value addition transforms raw material into a more useful, higher-value item.' }
      ],
      distractors: [{ text: 'Breaking a chair back into firewood adds value.', why: 'Value addition increases usefulness and worth through skill.' }]
    },
    {
      id: 'ss13_l1_q8', level: 1, tag: 'Fee · Professional',
      question: 'What is the payment paid directly to an independent lawyer, doctor, or architect called?',
      hint: 'Starts with F — consultation ______!',
      shape: { type: 'vocab_card', word: 'Fee', meaning: 'Payment for expert service' },
      steps: [
        { label: 'Identify', text: 'Self-employed professionals charge a fee for expert advice/service.' },
        { label: 'Example', text: 'A clinic consultation fee paid to a doctor.' },
        { label: 'Final Answer', text: 'Payment for specialised professional advice or service is called a fee.' }
      ],
      distractors: [{ text: 'It is called a birthday gift.', why: 'Professional service payment is formally called a fee.' }]
    },
    {
      id: 'ss13_l1_q9', level: 1, tag: 'Seva · Langar',
      question: 'In a Gurudwara langar where volunteers cook and serve free meals to everyone, is it economic or non-economic?',
      hint: 'Zero money charged — driven purely by seva and equality!',
      shape: { type: 'concept_chain', nodes: ['Free Volunteer Cooking', 'No Money Charged', 'Non-Economic (Seva)!'] },
      steps: [
        { label: 'Check Money', text: 'Volunteers work freely and meals are served free to all guests.' },
        { label: 'Classify', text: 'Driven by selfless service (seva) → non-economic activity.' },
        { label: 'Final Answer', text: 'Langar service is a deeply valuable non-economic activity (seva).' }
      ],
      distractors: [{ text: 'It is an economic business charging high prices.', why: 'Free community service driven by love/seva is non-economic.' }]
    },
    {
      id: 'ss13_l1_q10', level: 1, tag: 'Swachh Bharat · Action',
      question: 'When neighbours spend Sunday morning cleaning a local park together for free, what type of activity is that?',
      hint: 'Community service (shramdaan) — non-economic!',
      shape: { type: 'vocab_card', word: 'Shramdaan', meaning: 'Voluntary donated labour' },
      steps: [
        { label: 'Term', text: 'Donating one’s time and effort freely for community good is shramdaan.' },
        { label: 'Category', text: 'No payment expected → non-economic civic activity.' },
        { label: 'Final Answer', text: 'Cleaning a park together voluntarily is non-economic community service.' }
      ],
      distractors: [{ text: 'It is paid factory wage work.', why: 'Unpaid voluntary effort is non-economic.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'ss13_l2_q1', level: 2, tag: 'Same Action, Two Types!',
      question: 'A chef cooks a meal in a hotel for paying guests, then cooks dinner at home for her kids. Classify BOTH!',
      hint: 'Hotel = economic (earns salary); Home = non-economic (care & love)!',
      shape: { type: 'compare_card', leftTitle: 'Hotel Kitchen', rightTitle: 'Home Kitchen', left: 'Economic (salary)', right: 'Non-Economic (love)' },
      steps: [
        { label: 'Hotel', text: 'Cooked in exchange for salary → economic activity.' },
        { label: 'Home', text: 'Cooked out of love for family → non-economic activity.' },
        { label: 'Final Answer', text: 'The SAME task shifts category depending on whether it is done for income or care.' }
      ],
      distractors: [{ text: 'Cooking is always strictly economic even at home.', why: 'Context (money vs care) determines the classification.' }]
    },
    {
      id: 'ss13_l2_q2', level: 2, tag: 'Market vs Non-Market',
      question: 'What is a "market"? Does it always mean a physical crowded bazaar?',
      hint: 'Any place/platform where buyers and sellers exchange goods/services — even online!',
      shape: { type: 'compare_card', leftTitle: 'Physical Market', rightTitle: 'Online Market', left: 'Local shop / mandi', right: 'Apps / websites' },
      steps: [
        { label: 'Define', text: 'A market is any arrangement where goods or services are bought and sold.' },
        { label: 'Forms', text: 'Includes street shops, weekly haats, malls, AND online digital marketplaces.' },
        { label: 'Final Answer', text: 'A market covers both physical bazaars and digital platforms connecting buyers and sellers.' }
      ],
      distractors: [{ text: 'Online shopping apps are not markets.', why: 'Digital exchanges are modern markets too.' }]
    },
    {
      id: 'ss13_l2_q3', level: 2, tag: 'Calculate Value Addition',
      question: 'A potter buys clay for ₹100, shapes pots, paints them, and sells them for ₹450. How much value did he add?',
      hint: 'Selling price − raw material cost!',
      shape: { type: 'number_box', top: '₹450 − ₹100 = ₹350', bottom: 'Value added by skill' },
      steps: [
        { label: 'Input Cost', text: 'Raw clay = ₹100.' },
        { label: 'Output Value', text: 'Finished painted pots = ₹450.' },
        { label: 'Subtract', text: '₹450 − ₹100 = ₹350 value added.' },
        { label: 'Final Answer', text: 'The potter added ₹350 worth of value through skill and labour.' }
      ],
      distractors: [{ text: '₹450 + ₹100 = ₹550 value added.', why: 'Subtract input cost to measure added value.' }]
    },
    {
      id: 'ss13_l2_q4', level: 2, tag: 'Classify · 4 Examples',
      question: 'Classify: (a) Pilot flying passengers, (b) Grandma knitting for grandson, (c) Tailor stitching for ₹300, (d) Free beach cleanup.',
      hint: 'Paid = Economic; Free care/service = Non-economic.',
      shape: { type: 'compare_card', leftTitle: 'Economic', rightTitle: 'Non-Economic', left: 'Pilot, Tailor', right: 'Grandma, Cleanup' },
      steps: [
        { label: 'Economic', text: '(a) Pilot (salary) and (c) Tailor (₹300 charge).' },
        { label: 'Non-Economic', text: '(b) Grandma (affection) and (d) Beach cleanup (volunteering).' },
        { label: 'Final Answer', text: 'Economic: (a), (c) · Non-Economic: (b), (d).' }
      ],
      distractors: [{ text: 'Pilot and grandma are both unpaid.', why: 'Airline pilots earn salaries for economic work.' }]
    },
    {
      id: 'ss13_l2_q5', level: 2, tag: 'Money’s Role',
      question: 'How did the invention of money make exchanging work MUCH easier than barter?',
      hint: 'No need to find someone who wants your exact wheat and owns exact shoes!',
      shape: { type: 'compare_card', leftTitle: 'Barter', rightTitle: 'Money', left: 'Direct swap (hard)', right: 'Common value (easy)' },
      steps: [
        { label: 'Barter Problem', text: 'Needed a "double coincidence" — matching exact wants directly.' },
        { label: 'Money Solution', text: 'Everyone accepts money, making saving and trading quick and fair.' },
        { label: 'Final Answer', text: 'Money acts as a common medium of exchange, simplifying trade greatly.' }
      ],
      distractors: [{ text: 'Money made buying groceries impossible.', why: 'Money vastly simplified exchange compared to barter.' }]
    },
    {
      id: 'ss13_l2_q6', level: 2, tag: 'Dignity of Labour',
      question: 'What does "Dignity of Labour" mean?',
      hint: 'Every honest job deserves equal respect — none is "low" or shameful!',
      shape: { type: 'vocab_card', word: 'Dignity of Labour', meaning: 'All honest work merits respect' },
      steps: [
        { label: 'Core Idea', text: 'Whether sweeping roads or designing rockets, every honest task helps society.' },
        { label: 'Attitude', text: 'No honest job should ever be mocked or looked down upon.' },
        { label: 'Final Answer', text: 'Dignity of labour means respecting every worker doing honest, useful work.' }
      ],
      distractors: [{ text: 'Only office work deserves polite words.', why: 'Manual, skilled, and service jobs are all equally vital.' }]
    },
    {
      id: 'ss13_l2_q7', level: 2, tag: 'Non-Economic → Social Capital',
      question: 'Give one way unpaid volunteer work helps save real government money and improve life.',
      hint: 'Planting trees, tutoring kids, blood donation, disaster rescue!',
      shape: { type: 'concept_chain', nodes: ['Volunteer Time', 'Trees / Blood / Help', 'Stronger Safer Society!'] },
      steps: [
        { label: 'Example', text: 'Donating blood or tutoring neighbourhood children costs zero fees.' },
        { label: 'Impact', text: 'Saves lives, raises literacy, and builds trust across society.' },
        { label: 'Final Answer', text: 'Volunteering creates real community wealth and goodwill beyond rupees.' }
      ],
      distractors: [{ text: 'Volunteer blood donation has zero real impact.', why: 'Unpaid acts like blood donation save millions of lives.' }]
    },
    {
      id: 'ss13_l2_q8', level: 2, tag: 'Farmer’s Value Chain',
      question: 'Trace a wheat grain from field to bakery loaf showing who adds value along the way.',
      hint: 'Farmer → Miller (flour) → Baker (bread) → Shopkeeper!',
      shape: { type: 'cycle_ring', stages: ['Farmer (Wheat)', 'Miller (Flour)', 'Baker (Bread)', 'Shop (Sells)'] },
      steps: [
        { label: 'Step 1–2', text: 'Farmer grows wheat; miller grinds wheat into fine flour.' },
        { label: 'Step 3–4', text: 'Baker turns flour into fresh bread; shopkeeper brings it close to buyers.' },
        { label: 'Final Answer', text: 'Each worker adds distinct value — farming, grinding, baking, and retail.' }
      ],
      distractors: [{ text: 'Only the bakery adds any value; farmers do nothing.', why: 'Every step in the chain is essential.' }]
    },
    {
      id: 'ss13_l2_q9', level: 2, tag: 'Self-Employed vs Employed',
      question: 'Compare an independent shop owner with a salaried schoolteacher.',
      hint: 'Works for own profit/risk vs. earns fixed salary from an employer!',
      shape: { type: 'compare_card', leftTitle: 'Self-Employed', rightTitle: 'Salaried Employee', left: 'Earns profit (shop)', right: 'Fixed salary (school)' },
      steps: [
        { label: 'Self-Employed', text: 'Runs own business/shop; income varies with sales and profit.' },
        { label: 'Employee', text: 'Hired by an organisation for a predictable monthly salary.' },
        { label: 'Final Answer', text: 'Shop owners earn variable profit; teachers earn a fixed salary.' }
      ],
      distractors: [{ text: 'A self-employed tailor never takes any business risk.', why: 'Self-employed owners manage costs, customers, and earnings.' }]
    },
    {
      id: 'ss13_l2_q10', level: 2, tag: 'Teacher at Home',
      question: 'A schoolteacher teaches 30 students in class for a salary, then teaches her own daughter free at night. Compare both.',
      hint: 'Class = economic; Daughter = non-economic — BOTH create huge value!',
      shape: { type: 'compare_card', leftTitle: 'At School', rightTitle: 'At Home', left: 'Economic (paid)', right: 'Non-Economic (care)' },
      steps: [
        { label: 'At School', text: 'Paid monthly salary → economic activity.' },
        { label: 'At Home', text: 'Free parental guidance → non-economic activity.' },
        { label: 'Final Answer', text: 'Same teaching skill — economic at work, non-economic at home, equally valuable.' }
      ],
      distractors: [{ text: 'Helping her daughter teaches zero knowledge.', why: 'Non-economic teaching builds huge lifelong value.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'ss13_l3_q1', level: 3, tag: 'Invisible Work · GDP Note',
      question: 'Homemakers cook, clean, budget, and care for kids every day for ₹0 salary. Why is society deeply dependent on this unpaid work?',
      hint: 'Without care work at home, nobody could go to school, office, or factories smoothly!',
      shape: { type: 'concept_chain', nodes: ['Unpaid Home Care', 'Supports All Workers', 'Powers Whole Economy!'] },
      steps: [
        { label: 'Scale', text: 'Cooking, laundry, childcare, and elder care take hours daily.' },
        { label: 'Link', text: 'This foundation lets children learn and adults perform paid jobs productively.' },
        { label: 'Final Answer', text: 'Unpaid care work sustains every family and indirectly powers the entire economy.' }
      ],
      distractors: [{ text: 'Unpaid home work saves zero time or money.', why: 'Hiring replacements for all home care would cost enormous sums.' }]
    },
    {
      id: 'ss13_l3_q2', level: 3, tag: 'Economic Value vs Moral Value',
      question: 'A firefighter rescues a child from fire. Explain how this involves BOTH economic and moral value.',
      hint: 'Paid salary for skill (economic) + courage/saving a priceless life (moral)!',
      shape: { type: 'compare_card', leftTitle: 'Economic Side', rightTitle: 'Human / Moral Side', left: 'Earns salary', right: 'Saves priceless life' },
      steps: [
        { label: 'Economic', text: 'Firefighters receive a government salary for their trained profession.' },
        { label: 'Human', text: 'Bravery and saving a human life hold value far beyond any rupee figure.' },
        { label: 'Final Answer', text: 'Many real jobs blend livelihood (economic) with priceless human service.' }
      ],
      distractors: [{ text: 'A human life costs the same as a plastic pen.', why: 'Compassion and courage carry immeasurable value beyond money.' }]
    },
    {
      id: 'ss13_l3_q3', level: 3, tag: 'Fair Pay · Fairness',
      question: 'Why should daily wage workers be paid fairly and on time for their labour?',
      hint: 'Supports their family’s food, rent, and kids’ schooling — upholds dignity!',
      shape: { type: 'concept_chain', nodes: ['Honest Hard Work', 'Fair Timely Pay', 'Family Dignity & Trust'] },
      steps: [
        { label: 'Need', text: 'Daily earners depend directly on each day’s wage for meals and rent.' },
        { label: 'Ethics', text: 'Underpaying or delaying wages is unfair and violates dignity of labour.' },
        { label: 'Final Answer', text: 'Fair, timely payment respects workers’ dignity and builds a trustworthy economy.' }
      ],
      distractors: [{ text: 'Delaying wages for a year helps daily workers save.', why: 'Timely fair wages are essential for daily survival.' }]
    },
    {
      id: 'ss13_l3_q4', level: 3, tag: 'Craft Value Addition',
      question: 'A weaver buys silk thread for ₹800, spends 10 days weaving a Banarasi scarf, and sells it for ₹4,000. What earned the extra ₹3,200?',
      hint: 'Artistry, time, design skill, and value addition!',
      shape: { type: 'number_box', top: '₹4,000 − ₹800 = ₹3,200', bottom: 'Skill + Time + Art' },
      steps: [
        { label: 'Raw Material', text: 'Plain silk thread = ₹800.' },
        { label: 'Value Added', text: '₹4,000 − ₹800 = ₹3,200.' },
        { label: 'Why', text: 'Skilled craftsmanship, intricate design, and 10 days of patient labour.' },
        { label: 'Final Answer', text: 'The weaver added ₹3,200 through artistry, skill, and dedicated labour.' }
      ],
      distractors: [{ text: 'The silk thread magically turned into gold.', why: 'Human skill and effort generate value addition.' }]
    },
    {
      id: 'ss13_l3_q5', level: 3, tag: 'Barter vs Money · Math',
      question: 'Give one real problem with trying to buy school books using sacks of potatoes (barter).',
      hint: 'Perishable, heavy to carry, hard to divide, and shopkeeper may not want potatoes!',
      shape: { type: 'hierarchy_tree', root: 'Barter Trouble', children: ['Hard to Carry', 'Spoils Quickly', 'Mismatched Wants'] },
      steps: [
        { label: 'Carry & Spoil', text: 'Potatoes are bulky and rot over time.' },
        { label: 'Match Problem', text: 'The bookstore owner might want shoes or cash, not 20 kg of potatoes.' },
        { label: 'Final Answer', text: 'Barter fails on portability, storage, and matching exact wants — money solves all three.' }
      ],
      distractors: [{ text: 'Potatoes fit neatly inside a coin purse forever.', why: 'Money is compact, durable, and universally accepted.' }]
    },
    {
      id: 'ss13_l3_q6', level: 3, tag: 'Community Kitchen · Hybrid',
      question: 'How does a free community meal (langar/annadanam) ALSO support local farmers?',
      hint: 'Donations buy vegetables, wheat, and dal from local markets/farmers!',
      shape: { type: 'cycle_ring', stages: ['Donations', 'Buy Local Grain', 'Cook Free Seva', 'Feeds Everyone'] },
      steps: [
        { label: 'Input', text: 'Community donations purchase grain, veggies, and fuel (economic link).' },
        { label: 'Output', text: 'Volunteers cook and serve freely (non-economic seva).' },
        { label: 'Final Answer', text: 'Economic and non-economic activities often reinforce each other smoothly.' }
      ],
      distractors: [{ text: 'Non-economic acts exist on a separate planet from markets.', why: 'The two spheres weave together daily.' }]
    },
    {
      id: 'ss13_l3_q7', level: 3, tag: 'Profit vs Cost',
      question: 'A student runs a lemonade stall spending ₹120 on lemons/sugar and earning ₹200 in sales. Find profit.',
      hint: 'Profit = Revenue − Cost.',
      shape: { type: 'number_box', top: '₹200 − ₹120 = ₹80', bottom: 'Profit = Sales − Cost' },
      steps: [
        { label: 'Formula', text: 'Profit = Total Sales − Total Cost.' },
        { label: 'Calculate', text: '₹200 − ₹120 = ₹80.' },
        { label: 'Final Answer', text: 'Profit earned = ₹80 (reward for effort and organising).' }
      ],
      distractors: [{ text: 'Profit = ₹200 + ₹120 = ₹320.', why: 'Subtract costs from sales to find profit.' }]
    },
    {
      id: 'ss13_l3_q8', level: 3, tag: 'Respect + Gratitude',
      question: 'Why does saying "Thank you" to a bus driver or security guard matter even though they get paid?',
      hint: 'Payment buys time/skill; kindness honours their human dignity!',
      shape: { type: 'compare_card', leftTitle: 'Salary', rightTitle: 'Respect / Thanks', left: 'Pays for service', right: 'Honours dignity' },
      steps: [
        { label: 'Beyond Money', text: 'Wages cover livelihood, not emotional respect.' },
        { label: 'Social Bond', text: 'Gratitude builds a warm, caring community where everyone feels valued.' },
        { label: 'Final Answer', text: 'Politeness acknowledges every worker’s human dignity beyond their paycheck.' }
      ],
      distractors: [{ text: 'Paid workers should never be thanked.', why: 'Mutual respect makes every workplace and city kinder.' }]
    },
    {
      id: 'ss13_l3_q9', level: 3, tag: 'Career Choice · Both Values',
      question: 'When choosing a future career, why should people weigh BOTH income AND social usefulness?',
      hint: 'Money meets needs; purpose brings joy and helps society!',
      shape: { type: 'compare_card', leftTitle: 'Fair Income', rightTitle: 'Purpose / Impact', left: 'Supports family', right: 'Helps society thrive' },
      steps: [
        { label: 'Income', text: 'Fair earnings support food, housing, and family security.' },
        { label: 'Purpose', text: 'Meaningful work brings pride, curiosity, and positive impact on others.' },
        { label: 'Final Answer', text: 'The best livelihoods balance honest earnings with genuine service to society.' }
      ],
      distractors: [{ text: 'Only cheating for quick cash builds a happy life.', why: 'Honest, purposeful work builds lasting dignity and trust.' }]
    },
    {
      id: 'ss13_l3_q10', level: 3, tag: 'Synthesis · Value of Work',
      question: 'Sum up the chapter’s biggest lesson in one memorable sentence.',
      hint: 'Work creates value both in rupees AND in love, care, and service!',
      shape: { type: 'hierarchy_tree', root: 'True Value of Work', children: ['Economic Income', 'Human Care (Seva)', 'Equal Dignity'] },
      steps: [
        { label: 'Paid Work', text: 'Economic work sustains livelihoods and drives trade.' },
        { label: 'Unpaid Work', text: 'Non-economic care and seva hold families and society together.' },
        { label: 'Final Answer', text: 'Every honest activity — paid or unpaid — adds real value and deserves respect.' }
      ],
      distractors: [{ text: 'Only high-salaried jobs matter to humanity.', why: 'Both economic and caring non-economic work are indispensable.' }]
    }
  ]
};
