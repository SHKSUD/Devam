window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SSC = window.DEVAM_WB_DATA.SSC || {};
window.DEVAM_WB_DATA.SSC['12'] = {
  title: 'Step-by-Step SSC · Ch 12 Urban Local Government',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'ss12_l1_q1', level: 1, tag: 'Urban Tiers · 3 Types',
      question: 'Name the two main types of urban local bodies based on city size.',
      hint: 'Small towns = Municipal Council; Big metros (>10 lakh) = Municipal Corporation!',
      shape: { type: 'compare_card', leftTitle: 'Municipal Council', rightTitle: 'Municipal Corp.', left: 'Smaller towns', right: 'Big metro cities' },
      steps: [
        { label: 'Small/Medium Towns', text: 'Managed by a Municipal Council (Nagar Palika).' },
        { label: 'Large Cities', text: 'Cities with over 10 lakh people have a Municipal Corporation (Mahanagar Nigam).' },
        { label: 'Final Answer', text: 'Municipal Council (smaller towns) and Municipal Corporation (large cities).' }
      ],
      distractors: [{ text: 'Mega cities like Mumbai are run by a single village Panch.', why: 'Large cities require a Municipal Corporation.' }]
    },
    {
      id: 'ss12_l1_q2', level: 1, tag: 'Wards · Councillor',
      question: 'Into what smaller areas is a city divided for local elections, and who represents each area?',
      hint: 'Wards — each represented by an elected Ward Councillor!',
      shape: { type: 'concept_chain', nodes: ['City Split into Wards', 'Elect Ward Councillor', 'Raise Local Issues!'] },
      steps: [
        { label: 'Division', text: 'Big cities are split into many neighbourhoods called wards.' },
        { label: 'Representative', text: 'Voters in each ward elect a Ward Councillor (Parshad).' },
        { label: 'Final Answer', text: 'Cities are divided into wards, each represented by an elected Ward Councillor.' }
      ],
      distractors: [{ text: 'Cities are split into oceans and continents.', why: 'Wards are local municipal voting units.' }]
    },
    {
      id: 'ss12_l1_q3', level: 1, tag: 'Mayor vs Commissioner',
      question: 'Who is the elected head of a Municipal Corporation vs. the appointed chief executive officer?',
      hint: 'Mayor (elected) vs. Municipal Commissioner (appointed IAS officer)!',
      shape: { type: 'compare_card', leftTitle: 'Mayor', rightTitle: 'Commissioner', left: 'Elected leader', right: 'Appointed officer' },
      steps: [
        { label: 'Mayor', text: 'Elected political head who chairs Corporation meetings.' },
        { label: 'Commissioner', text: 'Appointed administrative officer who implements budgets and daily operations.' },
        { label: 'Final Answer', text: 'Mayor = elected head · Municipal Commissioner = appointed administrative chief.' }
      ],
      distractors: [{ text: 'Both are appointed by a school principal.', why: 'Mayor is elected; Commissioner is appointed by the state government.' }]
    },
    {
      id: 'ss12_l1_q4', level: 1, tag: 'City Services · List',
      question: 'Name THREE essential everyday services provided by a Municipality.',
      hint: 'Garbage collection, street lights, water supply, roads, parks, disease control!',
      shape: { type: 'hierarchy_tree', root: 'Municipal Services', children: ['Water & Waste', 'Roads & Lamps', 'Parks & Health'] },
      steps: [
        { label: 'Hygiene', text: 'Daily garbage collection, sewage drainage, and mosquito fogging.' },
        { label: 'Access', text: 'Drinking water supply, paved lanes, street lights, and public parks.' },
        { label: 'Final Answer', text: 'Waste collection, safe water, street lights, drainage, and park upkeep.' }
      ],
      distractors: [{ text: 'Issuing passports and running the navy.', why: 'Defence and passports belong to the Central Government.' }]
    },
    {
      id: 'ss12_l1_q5', level: 1, tag: 'Oldest Corp · Madras',
      question: 'Which was India’s FIRST Municipal Corporation, founded in 1688?',
      hint: 'Old name for Chennai!',
      shape: { type: 'vocab_card', word: 'Madras (1688)', meaning: 'India’s oldest corporation' },
      steps: [
        { label: 'History', text: 'Set up in 1688 in Madras (now Chennai).' },
        { label: 'Significance', text: 'Marks over 335 years of organised city self-government in India!' },
        { label: 'Final Answer', text: 'Madras (Chennai) Municipal Corporation (1688) is India’s oldest.' }
      ],
      distractors: [{ text: 'It was founded in 2020.', why: 'Madras Corporation dates back to 1688.' }]
    },
    {
      id: 'ss12_l1_q6', level: 1, tag: 'City Taxes · Revenue',
      question: 'Name two local taxes that fund a city’s Municipal Corporation.',
      hint: 'Property (house) tax, water tax, shop/advertisement fees!',
      shape: { type: 'hierarchy_tree', root: 'City Revenue', children: ['Property Tax', 'Water / Trade Tax', 'Govt Grants'] },
      steps: [
        { label: 'Local Taxes', text: 'Property tax (on homes/buildings), water charges, and business/parking fees.' },
        { label: 'Grants', text: 'Extra support comes from State and Central government grants.' },
        { label: 'Final Answer', text: 'Property tax, water/market fees, plus State and Central grants fund cities.' }
      ],
      distractors: [{ text: 'Cities fund roads strictly with movie tickets.', why: 'Property tax and municipal fees are the main local revenue.' }]
    },
    {
      id: 'ss12_l1_q7', level: 1, tag: 'Waste Segregation',
      question: 'Why do city waste trucks ask homes to separate WET waste from DRY waste?',
      hint: 'Wet peels turn into compost; dry paper/plastic gets recycled!',
      shape: { type: 'compare_card', leftTitle: 'Wet (Green Bin)', rightTitle: 'Dry (Blue Bin)', left: 'Food → Compost', right: 'Paper/Plastic → Recycle' },
      steps: [
        { label: 'Wet Organic', text: 'Vegetable peels and leftovers decompose safely into rich compost.' },
        { label: 'Dry Recyclable', text: 'Clean paper, cardboard, metal, and bottles can be recycled.' },
        { label: 'Final Answer', text: 'Segregation keeps landfills smaller and enables composting and recycling.' }
      ],
      distractors: [{ text: 'Mixing wet food with electronics makes recycling faster.', why: 'Mixing ruins recyclables and poisons landfills.' }]
    },
    {
      id: 'ss12_l1_q8', level: 1, tag: 'Ward Committee',
      question: 'What is the role of a Ward Committee in an urban neighbourhood?',
      hint: 'Brings citizens and the councillor together to track local cleanliness & repairs!',
      shape: { type: 'concept_chain', nodes: ['Local Residents', '+ Ward Councillor', 'Track Local Fixes!'] },
      steps: [
        { label: 'Members', text: 'Ward Councillor plus local resident representatives.' },
        { label: 'Focus', text: 'Handles street cleaning, broken drains, park lights, and citizen complaints.' },
        { label: 'Final Answer', text: 'Ward Committees give city residents a direct voice in neighbourhood issues.' }
      ],
      distractors: [{ text: 'Ward Committees regulate airplane flights.', why: 'They handle hyper-local ward civic needs.' }]
    },
    {
      id: 'ss12_l1_q9', level: 1, tag: 'Property Tax · Meaning',
      question: 'Who pays property tax in a city?',
      hint: 'Owners of houses, flats, shops, and buildings!',
      shape: { type: 'vocab_card', word: 'Property Tax', meaning: 'Paid by building owners' },
      steps: [
        { label: 'Who Pays', text: 'Homeowners, shopkeepers, and landlords based on property size/location.' },
        { label: 'Return', text: 'Funds street lamps, parks, roads, and waste collection around them.' },
        { label: 'Final Answer', text: 'Owners of homes, shops, and buildings pay property tax for civic services.' }
      ],
      distractors: [{ text: 'Only pet dogs pay property tax.', why: 'Property owners contribute this key municipal tax.' }]
    },
    {
      id: 'ss12_l1_q10', level: 1, tag: 'Subcontracting · Waste',
      question: 'What does a municipality do when it hires a private agency to collect garbage or maintain a park?',
      hint: 'Called subcontracting — still monitored by the city government!',
      shape: { type: 'concept_chain', nodes: ['City Signs Contract', 'Agency Does Pickup', 'City Monitors Quality!'] },
      steps: [
        { label: 'Practice', text: 'Municipalities sometimes hire private workers/agencies for specific jobs.' },
        { label: 'Oversight', text: 'The city remains responsible for checking safety, fair pay, and cleanliness.' },
        { label: 'Final Answer', text: 'Subcontracting hires an external agency while the municipality oversees quality.' }
      ],
      distractors: [{ text: 'The city forgets about garbage forever once hired.', why: 'Public accountability always stays with the municipality.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'ss12_l2_q1', level: 2, tag: 'Indore · Cleanest City',
      question: 'How did Indore (Madhya Pradesh) become India’s cleanest city year after year?',
      hint: 'Active citizen pride + door-to-door waste sorting + strict recycling!',
      shape: { type: 'concept_chain', nodes: ['Door-to-Door Sorting', 'Citizen Participation', 'Cleanest City Award!'] },
      steps: [
        { label: 'System', text: 'Every home sorted wet, dry, and hazardous waste before truck pickup.' },
        { label: 'Pride', text: 'Active citizens stopped littering and teamed up with sanitation workers.' },
        { label: 'Final Answer', text: 'Citizen discipline + municipal innovation transformed Indore into a cleanliness model.' }
      ],
      distractors: [{ text: 'Indore hid all garbage inside parks.', why: 'Strict segregation, composting, and citizen pride powered its success.' }]
    },
    {
      id: 'ss12_l2_q2', level: 2, tag: 'Rural vs Urban Local',
      question: 'Compare Gram Panchayat (rural) with Municipal Corporation (urban) on head and scale.',
      hint: 'Sarpanch / village vs. Mayor / big city!',
      shape: { type: 'compare_card', leftTitle: 'Gram Panchayat', rightTitle: 'Municipal Corp.', left: 'Sarpanch · village', right: 'Mayor · big city' },
      steps: [
        { label: 'Rural', text: 'Gram Panchayat led by Sarpanch; smaller village population.' },
        { label: 'Urban', text: 'Municipal Corporation led by Mayor + Commissioner; lakhs/crores of residents.' },
        { label: 'Final Answer', text: 'Rural uses Panchayats (Sarpanch); big cities use Corporations (Mayor & Commissioner).' }
      ],
      distractors: [{ text: 'Both serve identical tiny populations.', why: 'Urban bodies manage huge dense city populations and utilities.' }]
    },
    {
      id: 'ss12_l2_q3', level: 2, tag: 'Complaint Path · Streetlight',
      question: 'Your street’s lights have been broken for a week. Whom should residents contact first?',
      hint: 'The local Ward Councillor or Municipal helpline/app!',
      shape: { type: 'concept_chain', nodes: ['Spot Dark Street', 'Call Ward Councillor / App', 'Repair Crew Fixes It!'] },
      steps: [
        { label: 'Step 1', text: 'Report the exact pole/lane to your Ward Councillor or city grievance helpline.' },
        { label: 'Step 2', text: 'Get a complaint tracking number for follow-up.' },
        { label: 'Final Answer', text: 'Contact the Ward Councillor or Municipal helpline with the exact street location.' }
      ],
      distractors: [{ text: 'Email the President of another continent.', why: 'Civic complaints start locally at the Ward/Municipal office.' }]
    },
    {
      id: 'ss12_l2_q4', level: 2, tag: 'Nagar Panchayat',
      question: 'What type of urban body governs a small town transitioning from a village into a city?',
      hint: 'Nagar Panchayat!',
      shape: { type: 'vocab_card', word: 'Nagar Panchayat', meaning: 'Transition town (rural→urban)' },
      steps: [
        { label: 'Population', text: 'Fits growing towns bigger than a village but smaller than a full city.' },
        { label: 'Order', text: 'Nagar Panchayat → Municipal Council → Municipal Corporation.' },
        { label: 'Final Answer', text: 'A Nagar Panchayat governs towns transitioning from rural to urban.' }
      ],
      distractors: [{ text: 'Mega metro cities use Nagar Panchayats.', why: 'Big cities use Municipal Corporations.' }]
    },
    {
      id: 'ss12_l2_q5', level: 2, tag: 'Sanitation Workers',
      question: 'Why should citizens treat municipal sanitation workers with kindness, safety gear support, and respect?',
      hint: 'They protect our health every single morning from disease and filth!',
      shape: { type: 'concept_chain', nodes: ['Daily Waste Cleanup', 'Stops Epidemics', 'Deserves High Respect!'] },
      steps: [
        { label: 'Impact', text: 'Without daily collection, cities face clogged drains, flies, and illness.' },
        { label: 'Duty', text: 'Segregating waste sharply prevents glass/needle injuries to workers.' },
        { label: 'Final Answer', text: 'They keep cities healthy; separating hazardous waste and greeting them kindly honours their work.' }
      ],
      distractors: [{ text: 'Wrap broken glass loosely inside wet kitchen waste.', why: 'Always wrap sharp items separately so workers stay safe.' }]
    },
    {
      id: 'ss12_l2_q6', level: 2, tag: 'Public Health · Monsoon',
      question: 'How does a municipality prevent dengue and malaria outbreaks after heavy monsoon rains?',
      hint: 'Clearing drains, fogging, removing stagnant water, and awareness!',
      shape: { type: 'hierarchy_tree', root: 'Monsoon Health', children: ['Clear Drains', 'Anti-Larva Spray', 'Public Alerts'] },
      steps: [
        { label: 'Prevention', text: 'Unclog storm drains so rainwater doesn’t pool on streets.' },
        { label: 'Control', text: 'Spray anti-larva treatments and remind residents to empty rooftop pots.' },
        { label: 'Final Answer', text: 'Draining stagnant water, fogging, and awareness stop mosquito-borne diseases.' }
      ],
      distractors: [{ text: 'Fill city parks with stagnant muddy tyres.', why: 'Stagnant water breeds mosquitoes fast.' }]
    },
    {
      id: 'ss12_l2_q7', level: 2, tag: 'Elected vs Appointed',
      question: 'Why does a city corporation have BOTH elected councillors AND appointed engineers/commissioners?',
      hint: 'Public voice (what citizens need) + technical skill (how to build it)!',
      shape: { type: 'compare_card', leftTitle: 'Councillors (Voice)', rightTitle: 'Engineers (Skill)', left: 'Know citizen needs', right: 'Design roads/pipes' },
      steps: [
        { label: 'Councillors', text: 'Represent voters’ priorities and approve budgets.' },
        { label: 'Specialists', text: 'Engineers, doctors, and IAS officers execute technical projects properly.' },
        { label: 'Final Answer', text: 'Democracy blends elected public voice with professional technical execution.' }
      ],
      distractors: [{ text: 'City water pipes need zero engineering expertise.', why: 'Safe urban water and roads require trained specialists.' }]
    },
    {
      id: 'ss12_l2_q8', level: 2, tag: 'Birth & Death Records',
      question: 'Which local office issues official birth certificates and death certificates in a city?',
      hint: 'The Municipal Corporation / Council!',
      shape: { type: 'vocab_card', word: 'Civic Records', meaning: 'Birth & death certificates' },
      steps: [
        { label: 'Registry', text: 'Every municipality maintains an official registry of births and deaths.' },
        { label: 'Use', text: 'Certificates help with school admissions, passports, and accurate census planning.' },
        { label: 'Final Answer', text: 'Municipal bodies issue official birth and death certificates.' }
      ],
      distractors: [{ text: 'A local ice-cream parlour issues birth certificates.', why: 'Local governments maintain vital civic records.' }]
    },
    {
      id: 'ss12_l2_q9', level: 2, tag: 'Citizen Duty · Tax',
      question: 'What happens to a city’s roads, parks, and garbage trucks if citizens stop paying municipal taxes?',
      hint: 'No funds → broken roads, uncollected waste, dark streets!',
      shape: { type: 'concept_chain', nodes: ['Unpaid Taxes', 'Empty City Budget', 'Services Break Down!'] },
      steps: [
        { label: 'Cause', text: 'Taxes pay worker salaries, street lamp bills, and repair materials.' },
        { label: 'Effect', text: 'Unpaid taxes directly reduce the city’s ability to keep lanes clean and lit.' },
        { label: 'Final Answer', text: 'Honest tax payment keeps vital urban public services running smoothly.' }
      ],
      distractors: [{ text: 'Unpaid taxes magically double city park budgets.', why: 'Public services rely directly on collected revenue.' }]
    },
    {
      id: 'ss12_l2_q10', level: 2, tag: 'Green Spaces · Why?',
      question: 'Why must growing cities protect public parks and roadside trees?',
      hint: 'Shade, cooler air, rainwater absorption, and happy play spaces!',
      shape: { type: 'hierarchy_tree', root: 'City Trees & Parks', children: ['Cooler Clean Air', 'Water Seepage', 'Kids Play Space'] },
      steps: [
        { label: 'Environment', text: 'Trees lower heat, absorb dust, and let rain recharge soil.' },
        { label: 'Well-being', text: 'Parks give kids safe playgrounds and elders peaceful walking paths.' },
        { label: 'Final Answer', text: 'Urban greenery cools heat islands, aids groundwater, and improves citizen health.' }
      ],
      distractors: [{ text: 'Cutting every tree makes summers cooler.', why: 'Concrete traps heat; trees cool city neighbourhoods naturally.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'ss12_l3_q1', level: 3, tag: 'City Budget · Priority',
      question: 'A city has limited funds for ONE urgent upgrade: (A) repainting a mall wall, or (B) fixing leaking drinking-water pipes. Decide and justify.',
      hint: 'Public health & basic needs come FIRST!',
      shape: { type: 'compare_card', leftTitle: 'Option A: Mall Wall', rightTitle: 'Option B: Water Pipes', left: 'Cosmetic only', right: 'Saves health & water ✓' },
      steps: [
        { label: 'Compare Impact', text: 'Repainting is cosmetic; leaking pipes waste clean water and spread illness.' },
        { label: 'Civic Priority', text: 'Basic necessities (safe water, health, sanitation) always rank first.' },
        { label: 'Final Answer', text: 'Fix the leaking water pipes — basic health and water conservation take top priority.' }
      ],
      distractors: [{ text: 'Repaint the mall wall because paint looks brighter.', why: 'Essential civic infrastructure must always come first.' }]
    },
    {
      id: 'ss12_l3_q2', level: 3, tag: 'Urban Flooding · Cause',
      question: 'Why do big Indian cities sometimes flood after just 2 hours of heavy rain?',
      hint: 'Plastic bags clogging drains + concrete blocking natural seepage!',
      shape: { type: 'concept_chain', nodes: ['Plastic Clogs Drains', '+ Concrete Everywhere', 'Water Has Nowhere to Go!'] },
      steps: [
        { label: 'Cause 1', text: 'Littered plastic blocks underground storm-water drains.' },
        { label: 'Cause 2', text: 'Excess concrete prevents rain from soaking naturally into soil.' },
        { label: 'Final Answer', text: 'Clearing drains pre-monsoon, banning plastic litter, and adding recharge pits prevents floods.' }
      ],
      distractors: [{ text: 'Floods happen because parks absorb too much water.', why: 'Parks actually reduce flooding by absorbing rain.' }]
    },
    {
      id: 'ss12_l3_q3', level: 3, tag: 'Participatory Budgeting',
      question: 'How does inviting residents to suggest colony priorities improve municipal spending?',
      hint: 'People who walk the street daily know which lane floods or needs a lamp!',
      shape: { type: 'concept_chain', nodes: ['Citizens Spot Real Gaps', 'Share in Ward Meeting', 'Smarter Tax Spending!'] },
      steps: [
        { label: 'Local Knowledge', text: 'Residents notice daily hazards officials might miss.' },
        { label: 'Trust', text: 'When people help choose projects, they care for and protect them better.' },
        { label: 'Final Answer', text: 'Citizen input aligns budgets with urgent real needs and builds community pride.' }
      ],
      distractors: [{ text: 'Ignoring residents always produces better parks.', why: 'Shared planning yields far more useful public spaces.' }]
    },
    {
      id: 'ss12_l3_q4', level: 3, tag: '74th Amendment · 1992',
      question: 'What did the 74th Constitutional Amendment (1992) do for urban local bodies?',
      hint: 'Same milestone as 73rd for villages — guaranteed regular elections & powers for cities!',
      shape: { type: 'compare_card', leftTitle: '73rd (1992)', rightTitle: '74th (1992)', left: 'Rural Panchayats', right: 'Urban Municipalities' },
      steps: [
        { label: 'Status', text: 'Gave Nagar Panchayats, Councils, and Corporations constitutional backing.' },
        { label: 'Guarantees', text: 'Regular 5-year elections, women’s reservation, and clear municipal duties.' },
        { label: 'Final Answer', text: 'The 74th Amendment strengthened democratic self-government in Indian towns and cities.' }
      ],
      distractors: [{ text: 'It replaced all city mayors with village elders.', why: 'It constitutionally protected urban municipal bodies.' }]
    },
    {
      id: 'ss12_l3_q5', level: 3, tag: 'Traffic & Public Transit',
      question: 'Why do smart cities invest in metros and electric buses instead of just widening roads forever?',
      hint: 'One bus/metro carries 50–1,000 people cleanly without giant traffic jams!',
      shape: { type: 'compare_card', leftTitle: 'Public Metro/Bus', rightTitle: 'Solo Cars Only', left: 'Clean, moves masses', right: 'Jams + high smoke' },
      steps: [
        { label: 'Space Limit', text: 'More roads quickly fill up with more private cars.' },
        { label: 'Efficiency', text: 'Metros and buses move huge numbers faster with far less pollution.' },
        { label: 'Final Answer', text: 'Strong public transit cuts congestion, fuel waste, and air pollution together.' }
      ],
      distractors: [{ text: 'One single private car carries more people than a metro train.', why: 'Public transit moves vastly more passengers per metre of road.' }]
    },
    {
      id: 'ss12_l3_q6', level: 3, tag: 'Circular Waste · Compost',
      question: 'Show how a colony can turn 100% of its kitchen peels into free park fertiliser.',
      hint: 'Green bin → colony compost pit → nutrient-rich soil for plants!',
      shape: { type: 'cycle_ring', stages: ['Kitchen Peels', 'Green Bin', 'Compost Pit', 'Lush Park Soil'] },
      steps: [
        { label: 'Collect', text: 'Homes put vegetable peels and dry leaves into green bins.' },
        { label: 'Compost', text: 'Aerobic compost pits break it down naturally over weeks.' },
        { label: 'Reuse', text: 'Free organic compost nourishes colony parks and cuts garbage truck loads!' },
        { label: 'Final Answer', text: 'On-site composting turns waste into rich soil while shrinking landfill volume.' }
      ],
      distractors: [{ text: 'Burn wet peels inside plastic bags.', why: 'Burning creates toxic smoke; composting makes clean fertiliser.' }]
    },
    {
      id: 'ss12_l3_q7', level: 3, tag: 'Hazardous Waste Safety',
      question: 'Where should dead batteries, expired medicines, and broken tubelights go — green, blue, or special e-waste bin?',
      hint: 'Separate special hazardous / e-waste collection!',
      shape: { type: 'vocab_card', word: 'E-Waste / Hazardous', meaning: 'Special safe disposal only' },
      steps: [
        { label: 'Danger', text: 'Batteries and mercury bulbs leak toxins into soil and water.' },
        { label: 'Safe Path', text: 'Hand them strictly to authorised e-waste / hazardous collection points.' },
        { label: 'Final Answer', text: 'Never mix batteries/bulbs with wet or dry bins — use special e-waste collection.' }
      ],
      distractors: [{ text: 'Put leaking batteries inside kitchen compost.', why: 'Heavy metals poison compost and groundwater.' }]
    },
    {
      id: 'ss12_l3_q8', level: 3, tag: 'Student Action · Indore Spirit',
      question: 'What is ONE realistic weekly habit your class can start to support your city municipality?',
      hint: 'Zero-litter classroom, sorting paper/peels, saving taps, reporting broken lights!',
      shape: { type: 'hierarchy_tree', root: 'My City Habit', children: ['Sort Classroom Bins', 'Carry Cloth Bag', 'Turn Off Leaks'] },
      steps: [
        { label: 'Habit', text: 'Carry a steel bottle and cloth bag; separate dry paper from lunch peels.' },
        { label: 'Ripple', text: 'Clean habits shrink daily garbage before the truck even arrives.' },
        { label: 'Final Answer', text: 'Daily waste reduction and proper sorting directly lighten the city’s load.' }
      ],
      distractors: [{ text: 'Leave chip wrappers under park benches.', why: 'Personal responsibility drives clean cities.' }]
    },
    {
      id: 'ss12_l3_q9', level: 3, tag: 'Municipal Accountability',
      question: 'If a contractor lays a poor road that cracks in 2 months, how can citizens push for accountability?',
      hint: 'Document photos, file complaint with ward office/portal, raise in Ward Committee!',
      shape: { type: 'concept_chain', nodes: ['Document With Photos', 'File Official Complaint', 'Demand Repair & Audit!'] },
      steps: [
        { label: 'Evidence', text: 'Note exact street, date, and photos of the cracked road.' },
        { label: 'Follow Up', text: 'Submit via municipal app/Ward Councillor and request inspection.' },
        { label: 'Final Answer', text: 'Polite, documented civic follow-up ensures public money delivers durable work.' }
      ],
      distractors: [{ text: 'Break the rest of the street lamps in anger.', why: 'Constructive documented accountability gets real repairs done.' }]
    },
    {
      id: 'ss12_l3_q10', level: 3, tag: 'Synthesis · Shared City',
      question: 'Why does a city work BEST when BOTH the Municipality AND Citizens do their part?',
      hint: 'City provides bins/trucks/drains; citizens sort waste, pay taxes, and stop littering!',
      shape: { type: 'compare_card', leftTitle: 'Municipality', rightTitle: 'Citizens', left: 'Bins, trucks, pipes', right: 'Sort, pay tax, care' },
      steps: [
        { label: 'City Duty', text: 'Provides reliable collection, clean water, safe streets, and fair management.' },
        { label: 'Citizen Duty', text: 'Uses services responsibly, sorts waste, pays taxes, and speaks up constructively.' },
        { label: 'Final Answer', text: 'Clean, safe, livable cities are a true partnership between government and citizens.' }
      ],
      distractors: [{ text: 'Cities run cleanly even if everyone throws trash out windows.', why: 'No truck fleet can overcome careless littering without citizen partnership.' }]
    }
  ]
};
