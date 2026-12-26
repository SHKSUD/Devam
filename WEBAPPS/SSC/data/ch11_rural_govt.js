window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SSC = window.DEVAM_WB_DATA.SSC || {};
window.DEVAM_WB_DATA.SSC['11'] = {
  title: 'Step-by-Step SSC · Ch 11 Rural Local Government',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'ss11_l1_q1', level: 1, tag: 'Panchayati Raj · 3 Tiers',
      question: 'Name the three tiers of Panchayati Raj (rural local government) from village to district.',
      hint: 'Gram Panchayat → Block Samiti → Zila Parishad!',
      shape: { type: 'hierarchy_tree', root: 'Panchayati Raj', children: ['Gram Panchayat', 'Block Samiti', 'Zila Parishad'] },
      steps: [
        { label: 'Village', text: 'Gram Panchayat (serves a village or cluster of villages).' },
        { label: 'Block', text: 'Panchayat Samiti / Mandal Parishad (block level).' },
        { label: 'District', text: 'Zila Parishad (top rural tier at district level).' },
        { label: 'Final Answer', text: 'Gram Panchayat → Panchayat Samiti → Zila Parishad.' }
      ],
      distractors: [{ text: 'Supreme Court is the village-level tier.', why: 'Gram Panchayat is the village tier; Supreme Court is the top national court.' }]
    },
    {
      id: 'ss11_l1_q2', level: 1, tag: 'Gram Sabha · Who?',
      question: 'Who are the members of a village Gram Sabha?',
      hint: 'ALL adult voters (18+) registered in that village!',
      shape: { type: 'vocab_card', word: 'Gram Sabha', meaning: 'All adult voters (18+) of village' },
      steps: [
        { label: 'Eligibility', text: 'Every adult citizen aged 18+ listed on the village voter roll.' },
        { label: 'Power', text: 'Meets to discuss village needs, review budgets, and question the Panchayat.' },
        { label: 'Final Answer', text: 'The Gram Sabha consists of all registered adult voters (18+) of the village.' }
      ],
      distractors: [{ text: 'Only the single richest farmer belongs to the Gram Sabha.', why: 'Every adult voter — man or woman — is an equal member.' }]
    },
    {
      id: 'ss11_l1_q3', level: 1, tag: 'Sarpanch · Head',
      question: 'What is the elected head of a Gram Panchayat called?',
      hint: 'Sarpanch (or Pradhan / Mukhiya in some states)!',
      shape: { type: 'vocab_card', word: 'Sarpanch', meaning: 'Elected head of Gram Panchayat' },
      steps: [
        { label: 'Election', text: 'Directly elected by voters (or elected by ward Panchs depending on state).' },
        { label: 'Role', text: 'Chairs meetings and leads village development projects.' },
        { label: 'Final Answer', text: 'The Sarpanch (or Pradhan) heads the Gram Panchayat.' }
      ],
      distractors: [{ text: 'The Sarpanch is appointed by a foreign king.', why: 'The Sarpanch is democratically elected by villagers.' }]
    },
    {
      id: 'ss11_l1_q4', level: 1, tag: 'Panchayat Secretary',
      question: 'Who keeps official written records and accounts for the Gram Panchayat?',
      hint: 'Appointed government officer — Panchayat Secretary (Patwari helps with land records)!',
      shape: { type: 'compare_card', leftTitle: 'Sarpanch (Elected)', rightTitle: 'Secretary (Appointed)', left: 'Leads decisions', right: 'Records & accounts' },
      steps: [
        { label: 'Appointment', text: 'The Panchayat Secretary is appointed by the government (not elected).' },
        { label: 'Duty', text: 'Calls meetings, writes minutes, and tracks spending records honestly.' },
        { label: 'Final Answer', text: 'The Panchayat Secretary maintains official meetings, records, and accounts.' }
      ],
      distractors: [{ text: 'Nobody ever records how village funds are spent.', why: 'Written records ensure transparency and accountability.' }]
    },
    {
      id: 'ss11_l1_q5', level: 1, tag: 'Village Duties · List',
      question: 'Name THREE basic services managed by a Gram Panchayat.',
      hint: 'Drinking water, village roads, street lights, drainage, primary schools!',
      shape: { type: 'hierarchy_tree', root: 'Gram Panchayat Work', children: ['Water & Drains', 'Roads & Lamps', 'Health & School'] },
      steps: [
        { label: 'Infrastructure', text: 'Maintaining village roads, street lamps, ponds, and drainage.' },
        { label: 'Welfare', text: 'Clean drinking water, sanitation, and supporting local schools/clinics.' },
        { label: 'Final Answer', text: 'Clean water, village roads, street lights, drainage, and sanitation.' }
      ],
      distractors: [{ text: 'Launching lunar rockets from the village.', why: 'Space missions belong to ISRO / Central Government.' }]
    },
    {
      id: 'ss11_l1_q6', level: 1, tag: 'Women Reservation',
      question: 'What minimum fraction of seats are reserved for women in Panchayati Raj institutions?',
      hint: 'At least ONE-THIRD (33%) — many states now reserve 50%!',
      shape: { type: 'number_box', top: 'At least 1/3 (33%)', bottom: 'Many states: 50%' },
      steps: [
        { label: 'Minimum Rule', text: 'India’s Constitution reserves at least one-third (33%) of seats for women.' },
        { label: 'Progress', text: 'Several states raise this even further to 50%!' },
        { label: 'Final Answer', text: 'At least one-third (1/3) of Panchayat seats are reserved for women.' }
      ],
      distractors: [{ text: 'Zero seats are allowed for women.', why: 'Women actively lead millions of Panchayats across India.' }]
    },
    {
      id: 'ss11_l1_q7', level: 1, tag: 'Bal Panchayat · Kids',
      question: 'What is a "Bal Panchayat" (Children’s Panchayat)?',
      hint: 'Children discussing school hygiene, learning, and stopping child labour/marriage!',
      shape: { type: 'vocab_card', word: 'Bal Panchayat', meaning: 'Children’s voice in villages' },
      steps: [
        { label: 'Idea', text: 'Encourages children and teens to raise issues affecting them.' },
        { label: 'Impact', text: 'Helped bring kids back to school and improve school toilets/water.' },
        { label: 'Final Answer', text: 'A Bal Panchayat empowers children to voice local school and welfare concerns.' }
      ],
      distractors: [{ text: 'A Bal Panchayat stops kids from attending school.', why: 'It champions children’s education, health, and rights.' }]
    },
    {
      id: 'ss11_l1_q8', level: 1, tag: 'Ward · Panch',
      question: 'What is each small section of a village called, and who represents it?',
      hint: 'Ward — represented by a Ward Member (Panch)!',
      shape: { type: 'concept_chain', nodes: ['Village Split into Wards', 'Elect 1 Panch Each', 'Form Gram Panchayat!'] },
      steps: [
        { label: 'Division', text: 'Every village is divided into smaller areas called wards.' },
        { label: 'Representative', text: 'Voters in each ward elect a Ward Member (Panch).' },
        { label: 'Final Answer', text: 'Small village divisions are wards, each represented by an elected Panch.' }
      ],
      distractors: [{ text: 'Each village is called a continent.', why: 'Wards are local election divisions inside a village/town.' }]
    },
    {
      id: 'ss11_l1_q9', level: 1, tag: 'Patwari · Land Records',
      question: 'What is the main duty of a Patwari (Lekhpal) in rural areas?',
      hint: 'Measures agricultural fields and keeps exact land-ownership records!',
      shape: { type: 'vocab_card', word: 'Patwari', meaning: 'Keeps rural land records' },
      steps: [
        { label: 'Land Duty', text: 'Measures farm plots and maintains updated maps of land ownership.' },
        { label: 'Crops', text: 'Records crops grown and assists during drought/flood relief checks.' },
        { label: 'Final Answer', text: 'The Patwari maintains accurate rural land records and crop updates.' }
      ],
      distractors: [{ text: 'Patwari flies passenger jets between countries.', why: 'Patwaris handle village land records.' }]
    },
    {
      id: 'ss11_l1_q10', level: 1, tag: 'Meaning · Self-Govt',
      question: 'What does "self-government" in villages mean?',
      hint: 'Villagers manage their own everyday local affairs!',
      shape: { type: 'concept_chain', nodes: ['Villagers Know Needs', 'Elect Own Leaders', 'Solve Local Issues!'] },
      steps: [
        { label: 'Idea', text: 'Local people run their own local services instead of waiting on distant capitals.' },
        { label: 'Benefit', text: 'Brings accountability, faster repairs, and real participation.' },
        { label: 'Final Answer', text: 'Self-government means rural citizens manage local development themselves.' }
      ],
      distractors: [{ text: 'Self-government means zero cooperation with state laws.', why: 'It works within India’s democratic constitutional framework.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'ss11_l2_q1', level: 2, tag: 'Gram Sabha vs Panchayat',
      question: 'Clearly distinguish between the Gram Sabha and the Gram Panchayat.',
      hint: 'ALL voters vs. the SMALL elected committee!',
      shape: { type: 'compare_card', leftTitle: 'Gram Sabha', rightTitle: 'Gram Panchayat', left: 'All adult voters', right: 'Elected committee' },
      steps: [
        { label: 'Gram Sabha', text: 'General body containing ALL adult voters (18+) of the village.' },
        { label: 'Gram Panchayat', text: 'Smaller executive committee of elected Panchs + Sarpanch.' },
        { label: 'Check', text: 'The Gram Sabha reviews and checks the Panchayat’s work!' },
        { label: 'Final Answer', text: 'Gram Sabha = all voters (checks work); Gram Panchayat = elected leaders (does work).' }
      ],
      distractors: [{ text: 'They are both just alternate names for the same single person.', why: 'One is the full voter assembly; the other is the elected council.' }]
    },
    {
      id: 'ss11_l2_q2', level: 2, tag: 'Hiware Bazar · Success',
      question: 'How did the village of Hiware Bazar (Maharashtra) turn drought into prosperity?',
      hint: 'Watershed conservation, tree planting, and smart crop choices led by the Gram Sabha!',
      shape: { type: 'concept_chain', nodes: ['Severe Drought', 'Watershed + Trees', 'Rich Farming Village!'] },
      steps: [
        { label: 'Leadership', text: 'Led by Sarpanch Popatrao Pawar and active Gram Sabha teamwork.' },
        { label: 'Action', text: 'Built contour trenches/check dams, planted trees, and banned water-hungry crops.' },
        { label: 'Final Answer', text: 'Hiware Bazar revived groundwater and income through unified grassroots governance.' }
      ],
      distractors: [{ text: 'They paved the entire village in black concrete.', why: 'Watershed restoration and water-saving crops revived the village.' }]
    },
    {
      id: 'ss11_l2_q3', level: 2, tag: 'Inspiring Sarpanch · Dnyaneshwar',
      question: 'Why did the chapter highlight real women & youth Sarpanches (like Vandana Bahadur Maida or Dnyaneshwar Kamble)?',
      hint: 'Proving inclusive leadership transforms village sanitation, water, and education!',
      shape: { type: 'concept_chain', nodes: ['Inclusive Leadership', 'Tackles Real Needs', 'Stronger Village!'] },
      steps: [
        { label: 'Example', text: 'Leaders like Vandana Bahadur Maida championed rural education and sanitation.' },
        { label: 'Message', text: 'Dedicated grassroots leaders make huge visible differences.' },
        { label: 'Final Answer', text: 'Diverse grassroots leaders show democracy works best when everyone can lead.' }
      ],
      distractors: [{ text: 'Only old wealthy men can ever improve a village.', why: 'Women and youth Sarpanches lead transformative rural progress.' }]
    },
    {
      id: 'ss11_l2_q4', level: 2, tag: 'Funding · Panchayat Money',
      question: 'Name TWO sources of funds used by a Gram Panchayat to repair roads and wells.',
      hint: 'Local taxes/fees + State/Central government grants!',
      shape: { type: 'compare_card', leftTitle: 'Local Sources', rightTitle: 'Govt Grants', left: 'House/market tax', right: 'State & Central aid' },
      steps: [
        { label: 'Local', text: 'Small taxes on houses, village shops/fairs, and community donations.' },
        { label: 'Grants', text: 'Development funds sent via Zila Parishad, State, and Union schemes.' },
        { label: 'Final Answer', text: 'Local taxes/donations plus State and Central government grants.' }
      ],
      distractors: [{ text: 'Panchayats print their own paper currency.', why: 'Only RBI/Central Govt issues currency.' }]
    },
    {
      id: 'ss11_l2_q5', level: 2, tag: 'Social Audit',
      question: 'Why should the Gram Sabha check the Panchayat’s spending bills publicly?',
      hint: 'Prevents corruption and ensures every rupee fixes real needs!',
      shape: { type: 'concept_chain', nodes: ['Open Public Audit', 'Villagers Check Bills', 'Zero Misuse of Funds!'] },
      steps: [
        { label: 'Transparency', text: 'Reading out exact expenses lets villagers verify finished work.' },
        { label: 'Impact', text: 'Builds trust and discourages fake bills or corruption.' },
        { label: 'Final Answer', text: 'Public review keeps the Panchayat honest, transparent, and accountable.' }
      ],
      distractors: [{ text: 'Keeping budgets strictly secret reduces mistakes.', why: 'Open public checks prevent misuse of money.' }]
    },
    {
      id: 'ss11_l2_q6', level: 2, tag: 'Block Samiti · Link Role',
      question: 'Why do we need the middle tier (Panchayat Samiti / Block Samiti) between villages and the district?',
      hint: 'Coordinates multi-village projects like connecting roads and canals!',
      shape: { type: 'concept_chain', nodes: ['Cluster of Villages', 'Block Samiti Links', 'Shared Big Projects!'] },
      steps: [
        { label: 'Problem', text: 'A single village alone cannot plan a road spanning 15 villages.' },
        { label: 'Role', text: 'Panchayat Samiti coordinates block-wide schools, health, and roads.' },
        { label: 'Final Answer', text: 'The Block tier bridges individual villages and coordinates shared regional projects.' }
      ],
      distractors: [{ text: 'Block Samiti handles international passports.', why: 'Passports are a Central Govt responsibility.' }]
    },
    {
      id: 'ss11_l2_q7', level: 2, tag: 'Zila Parishad · Top Rural',
      question: 'What is the main role of the Zila Parishad at the district level?',
      hint: 'Overall development plans & distributing funds to Block Samitis!',
      shape: { type: 'hierarchy_tree', root: 'Zila Parishad', children: ['District Plans', 'Approve Budgets', 'Guide Blocks'] },
      steps: [
        { label: 'Scope', text: 'Covers all rural areas across an entire district.' },
        { label: 'Duty', text: 'Reviews block budgets and plans district-wide roads, water, and welfare.' },
        { label: 'Final Answer', text: 'Zila Parishad oversees district-level rural planning and funding.' }
      ],
      distractors: [{ text: 'Zila Parishad rules over all foreign countries.', why: 'Its role covers rural development within one district.' }]
    },
    {
      id: 'ss11_l2_q8', level: 2, tag: 'Arthashastra · History',
      question: 'Which ancient Indian text by Kautilya described organised village and district governance centuries ago?',
      hint: 'Starts with A — Kautilya’s Arthashastra!',
      shape: { type: 'vocab_card', word: 'Arthashastra', meaning: 'Kautilya’s governance text' },
      steps: [
        { label: 'Author', text: 'Written by Kautilya (Chanakya) over 2,300 years ago.' },
        { label: 'Link', text: 'Described structured administration from village clusters up to the capital.' },
        { label: 'Final Answer', text: 'Kautilya’s Arthashastra outlined ancient India’s tiered rural administration.' }
      ],
      distractors: [{ text: 'It was a cookbook written yesterday.', why: 'Arthashastra is a classic treatise on governance and economics.' }]
    },
    {
      id: 'ss11_l2_q9', level: 2, tag: 'Term Length',
      question: 'How many years is the normal elected term of a Gram Panchayat?',
      hint: 'Same as Lok Sabha and State Assemblies — 5 years!',
      shape: { type: 'number_box', top: '5 Years', bottom: 'Regular local elections' },
      steps: [
        { label: 'Duration', text: 'Elected members serve a 5-year term.' },
        { label: 'Renewal', text: 'Fresh elections let villagers re-elect good leaders or choose new ones.' },
        { label: 'Final Answer', text: 'A Gram Panchayat is elected for a term of 5 years.' }
      ],
      distractors: [{ text: 'A Sarpanch holds power for 50 years without elections.', why: 'Elections every 5 years keep local leaders accountable.' }]
    },
    {
      id: 'ss11_l2_q10', level: 2, tag: 'Child-Friendly Village',
      question: 'Name one practical project a Bal Panchayat could propose to its Gram Panchayat.',
      hint: 'Safe drinking water tap, clean toilets, playground, or tree planting!',
      shape: { type: 'concept_chain', nodes: ['Spot School Need', 'Propose at Meeting', 'Safer Better School!'] },
      steps: [
        { label: 'Identify', text: 'Example: broken boundary wall or lack of clean drinking water at school.' },
        { label: 'Action', text: 'Present the request formally to the Sarpanch and Gram Sabha.' },
        { label: 'Final Answer', text: 'Proposing clean school toilets, safe water taps, or library books helps every child.' }
      ],
      distractors: [{ text: 'Demand closing down all schools permanently.', why: 'Child-friendly villages strengthen education and safety.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'ss11_l3_q1', level: 3, tag: 'Gram Sabha Problem-Solving',
      question: 'Half the village gets dirty well water. Trace how Gram Sabha + Panchayat solve this in 3 steps.',
      hint: 'Raise in Gram Sabha → approve budget/plan → execute & verify!',
      shape: { type: 'concept_chain', nodes: ['1. Raise in Gram Sabha', '2. Approve Water Plan', '3. Clean & Verify!'] },
      steps: [
        { label: 'Step 1', text: 'Villagers raise the dirty water issue openly in the Gram Sabha meeting.' },
        { label: 'Step 2', text: 'Gram Panchayat allocates funds with Secretary recording the exact budget.' },
        { label: 'Step 3', text: 'Handpump/well is repaired, tested, and verified by villagers.' },
        { label: 'Final Answer', text: 'Raise issue → budget & repair → transparent community verification.' }
      ],
      distractors: [{ text: 'Wait silently for ten years hoping it clears up.', why: 'Active Gram Sabha participation solves urgent local problems.' }]
    },
    {
      id: 'ss11_l3_q2', level: 3, tag: 'Bottom-Up Planning',
      question: 'Why is "bottom-up planning" (village → block → district) smarter than forcing one plan on all villages?',
      hint: 'A dry desert village needs check dams; a flooded river village needs embankments!',
      shape: { type: 'compare_card', leftTitle: 'Dry Village', rightTitle: 'Flood Village', left: 'Needs check dams', right: 'Needs embankments' },
      steps: [
        { label: 'Unique Needs', text: 'Every village faces different terrain, crops, and weather issues.' },
        { label: 'Benefit', text: 'Letting local priorities flow upward avoids wasting money on mismatched projects.' },
        { label: 'Final Answer', text: 'Bottom-up planning matches real local needs instead of one-size-fits-all orders.' }
      ],
      distractors: [{ text: 'Every single village in India needs identical ski lifts.', why: 'Local geography dictates tailored priorities.' }]
    },
    {
      id: 'ss11_l3_q3', level: 3, tag: 'Why Women Leaders Matter',
      question: 'How has reserving ≥1/3 seats for women changed priorities in many Indian villages?',
      hint: 'Stronger focus on clean water, toilets, schools, health, and stopping waste!',
      shape: { type: 'hierarchy_tree', root: 'Impact of Women', children: ['Safe Drinking Water', 'Girls’ Education', 'Better Sanitation'] },
      steps: [
        { label: 'Lived Insight', text: 'Women directly experience daily burdens like fetching water and sanitation gaps.' },
        { label: 'Outcome', text: 'Greater focus on piped water, school attendance, and community health.' },
        { label: 'Final Answer', text: 'Women’s leadership brings vital attention to water, health, safety, and education.' }
      ],
      distractors: [{ text: 'Women leaders ignore village water and schools.', why: 'Empirical evidence shows strong focus on core family welfare.' }]
    },
    {
      id: 'ss11_l3_q4', level: 3, tag: '73rd Amendment · 1992',
      question: 'Why was giving Panchayati Raj constitutional status (1992) such a milestone?',
      hint: 'Made regular 5-year elections and local funds legally guaranteed nationwide!',
      shape: { type: 'concept_chain', nodes: ['1992 Amendment', 'Regular Elections', 'Guaranteed Local Voice!'] },
      steps: [
        { label: 'Before', text: 'Elections were often delayed and powers varied wildly.' },
        { label: 'After', text: 'Guaranteed 5-year elections, reservation for women/marginalised groups, and clear powers.' },
        { label: 'Final Answer', text: 'It permanently strengthened grassroots democracy across every Indian state.' }
      ],
      distractors: [{ text: 'It abolished all Gram Panchayats forever.', why: 'It constitutionally protected and empowered them.' }]
    },
    {
      id: 'ss11_l3_q5', level: 3, tag: 'Transparency · Digital Tool',
      question: 'How does publishing Panchayat budgets and works online help prevent corruption?',
      hint: 'Anyone with a phone can check if the promised road was really built!',
      shape: { type: 'concept_chain', nodes: ['Budget Posted Online', 'Citizens Verify Work', 'Higher Trust!'] },
      steps: [
        { label: 'Visibility', text: 'Open records show sanctioned cost, contractor, and completion date.' },
        { label: 'Check', text: 'Villagers spot discrepancies quickly and raise them at Gram Sabha.' },
        { label: 'Final Answer', text: 'Digital transparency empowers citizens to verify public spending honestly.' }
      ],
      distractors: [{ text: 'Online portals hide all numbers from voters.', why: 'Public dashboards increase openness and trust.' }]
    },
    {
      id: 'ss11_l3_q6', level: 3, tag: 'Dispute Resolution · Land',
      question: 'Two farmers dispute a narrow boundary ridge between their fields. Which official’s map settles it fairly?',
      hint: 'The Patwari’s official land map and record!',
      shape: { type: 'concept_chain', nodes: ['Boundary Dispute', 'Check Patwari Map', 'Fair Peaceful Fix!'] },
      steps: [
        { label: 'Record', text: 'The Patwari keeps official measured field maps (khasra records).' },
        { label: 'Resolution', text: 'Checking exact measurements prevents fights and settles boundaries fairly.' },
        { label: 'Final Answer', text: 'The Patwari’s verified land records provide objective proof to resolve disputes.' }
      ],
      distractors: [{ text: 'Whoever shouts loudest gets the extra land.', why: 'Official measured records ensure fair justice.' }]
    },
    {
      id: 'ss11_l3_q7', level: 3, tag: 'Inclusion · Scheduled Groups',
      question: 'Why are seats reserved for SC, ST, and women candidates in Panchayats?',
      hint: 'To ensure every section of the village has a real voice in decisions!',
      shape: { type: 'concept_chain', nodes: ['Diverse Village', 'Reserved Fair Seats', 'All Voices Heard!'] },
      steps: [
        { label: 'Challenge', text: 'Historically, poorer or marginalised groups were often left out of leadership.' },
        { label: 'Solution', text: 'Reserved seats guarantee inclusive representation and fairer budgets.' },
        { label: 'Final Answer', text: 'Reservation ensures marginalised voices and women shape village progress equally.' }
      ],
      distractors: [{ text: 'To exclude ordinary citizens from voting.', why: 'Every voter still participates; reservations widen fair leadership.' }]
    },
    {
      id: 'ss11_l3_q8', level: 3, tag: 'Compare · Secretary vs Sarpanch',
      question: 'Why shouldn’t the SAME person be both Sarpanch AND Panchayat Secretary?',
      hint: 'Separating elected leadership from record-keeping ensures honest checks!',
      shape: { type: 'compare_card', leftTitle: 'Sarpanch', rightTitle: 'Secretary', left: 'Elected leader', right: 'Independent records' },
      steps: [
        { label: 'Roles', text: 'Sarpanch represents voters; Secretary ensures rules and records follow law.' },
        { label: 'Check', text: 'Splitting them prevents one person from hiding financial mistakes.' },
        { label: 'Final Answer', text: 'Keeping them separate balances leadership with accurate, honest record-keeping.' }
      ],
      distractors: [{ text: 'Keeping records independent is useless.', why: 'Separation builds trust and reduces conflict of interest.' }]
    },
    {
      id: 'ss11_l3_q9', level: 3, tag: 'Rural-Urban Link',
      question: 'Why does strong rural governance (good roads, schools, water) ALSO help big cities?',
      hint: 'Fresh food supply + fewer forced migrations + thriving local economies!',
      shape: { type: 'concept_chain', nodes: ['Thriving Villages', 'Better Jobs & Food', 'Balanced Healthy Cities!'] },
      steps: [
        { label: 'Food & Trade', text: 'Good rural roads help farmers bring fresh produce quickly to cities.' },
        { label: 'Balance', text: 'Strong local schools and jobs reduce overcrowding in metro cities.' },
        { label: 'Final Answer', text: 'Healthy villages strengthen food security and ease pressure on overcrowded cities.' }
      ],
      distractors: [{ text: 'Cities benefit when rural roads break down.', why: 'Cities and villages depend directly on each other.' }]
    },
    {
      id: 'ss11_l3_q10', level: 3, tag: 'Synthesis · Panchayat Spirit',
      question: 'Summarise why Gandhi ji called strong village Panchayats the backbone of India.',
      hint: 'Real democracy begins when the smallest village shapes its own future!',
      shape: { type: 'hierarchy_tree', root: 'Gram Swaraj', children: ['Local Voice', 'Shared Care', 'Honest Action'] },
      steps: [
        { label: 'Vision', text: 'When villages govern themselves fairly, democracy reaches every doorstep.' },
        { label: 'Reality', text: 'Clean water, active schools, and inclusive leaders build a strong nation from the ground up.' },
        { label: 'Final Answer', text: 'Empowered villages create self-reliant, fair, and deeply democratic foundations for India.' }
      ],
      distractors: [{ text: 'Villages have no role in India’s democracy.', why: 'Most Indians live in villages powered by Panchayati Raj.' }]
    }
  ]
};
