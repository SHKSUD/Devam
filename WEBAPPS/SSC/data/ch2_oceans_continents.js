window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SSC = window.DEVAM_WB_DATA.SSC || {};
window.DEVAM_WB_DATA.SSC['2'] = {
  title: 'Step-by-Step SSC · Ch 2 Oceans and Continents',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'ss2_l1_q1', level: 1, tag: 'Earth · Water vs Land',
      question: 'Roughly what fraction of Earth’s surface is covered by water vs. land?',
      hint: 'About 71% water (almost ¾) and 29% land (almost ¼).',
      shape: { type: 'bar_chart', labels: ['Water', 'Land'], values: [71, 29] },
      steps: [
        { label: 'Oceans', text: 'About 71% (nearly three-fourths) of Earth is covered by water.' },
        { label: 'Land', text: 'About 29% (just over one-fourth) is solid land.' },
        { label: 'Final Answer', text: 'Earth is ~71% water and ~29% land — giving it the nickname "Blue Planet".' }
      ],
      distractors: [{ text: '90% land and 10% water.', why: 'Oceans cover over two-thirds of Earth’s surface.' }]
    },
    {
      id: 'ss2_l1_q2', level: 1, tag: 'Continents · List of 7',
      question: 'Name the 7 continents of the world.',
      hint: 'Asia, Africa, North America, South America, Antarctica, Europe, Australia.',
      shape: { type: 'hierarchy_tree', root: '7 Continents', children: ['Asia, Africa', 'N/S America, Europe', 'Australia, Antarctica'] },
      steps: [
        { label: 'Largest 4', text: 'Asia, Africa, North America, South America.' },
        { label: 'Next 3', text: 'Antarctica, Europe, and Australia.' },
        { label: 'Final Answer', text: 'Asia, Africa, North America, South America, Antarctica, Europe, Australia.' }
      ],
      distractors: [{ text: 'India and Japan are separate continents.', why: 'India and Japan are countries inside the continent of Asia.' }]
    },
    {
      id: 'ss2_l1_q3', level: 1, tag: 'Oceans · List of 5',
      question: 'Name the 5 major oceans in order from LARGEST to SMALLEST.',
      hint: 'P–A–I–S–A (Pacific, Atlantic, Indian, Southern, Arctic)!',
      shape: { type: 'concept_chain', nodes: ['1. Pacific  2. Atlantic', '3. Indian  4. Southern', '5. Arctic (Smallest)'] },
      steps: [
        { label: 'Top 3', text: 'Pacific (largest), Atlantic, Indian.' },
        { label: 'Bottom 2', text: 'Southern Ocean (around Antarctica) and Arctic Ocean (smallest).' },
        { label: 'Final Answer', text: 'Pacific → Atlantic → Indian → Southern → Arctic.' }
      ],
      distractors: [{ text: 'Arctic Ocean is larger than the Pacific Ocean.', why: 'Pacific is the largest; Arctic is the smallest.' }]
    },
    {
      id: 'ss2_l1_q4', level: 1, tag: 'Largest & Smallest Continent',
      question: 'Which continent is the LARGEST and which is the SMALLEST?',
      hint: 'India sits in the largest; the smallest is also an island country!',
      shape: { type: 'compare_card', leftTitle: 'Largest', rightTitle: 'Smallest', left: 'Asia', right: 'Australia' },
      steps: [
        { label: 'Largest', text: 'Asia covers roughly one-third of Earth’s total land area.' },
        { label: 'Smallest', text: 'Australia is the smallest continent (entirely in the Southern Hemisphere).' },
        { label: 'Final Answer', text: 'Largest continent: Asia · Smallest continent: Australia.' }
      ],
      distractors: [{ text: 'Largest: Europe · Smallest: Africa.', why: 'Asia is largest; Australia is smallest.' }]
    },
    {
      id: 'ss2_l1_q5', level: 1, tag: 'Indian Ocean · Unique Fact',
      question: 'Which is the ONLY major ocean named after a country?',
      hint: 'Right south of India!',
      shape: { type: 'vocab_card', word: 'Indian Ocean', meaning: 'Only ocean named after a country' },
      steps: [
        { label: 'Location', text: 'Bounded by Asia (north), Africa (west), and Australia (east).' },
        { label: 'Name', text: 'Named after India — unique among all 5 oceans.' },
        { label: 'Final Answer', text: 'The Indian Ocean is the only ocean named after a country (India).' }
      ],
      distractors: [{ text: 'The Atlantic Ocean is named after India.', why: 'It is the Indian Ocean.' }]
    },
    {
      id: 'ss2_l1_q6', level: 1, tag: 'India · Two Seas',
      question: 'Name the two major arms of the Indian Ocean lying west and east of peninsular India.',
      hint: 'West = Arabian Sea; East = Bay of Bengal!',
      shape: { type: 'compare_card', leftTitle: 'West of India', rightTitle: 'East of India', left: 'Arabian Sea', right: 'Bay of Bengal' },
      steps: [
        { label: 'West Coast', text: 'Arabian Sea borders Gujarat, Maharashtra, Kerala.' },
        { label: 'East Coast', text: 'Bay of Bengal borders West Bengal, Odisha, Tamil Nadu.' },
        { label: 'Final Answer', text: 'Arabian Sea (west) and Bay of Bengal (east).' }
      ],
      distractors: [{ text: 'West: Arctic Ocean · East: Mediterranean Sea.', why: 'Arabian Sea is west and Bay of Bengal is east of India.' }]
    },
    {
      id: 'ss2_l1_q7', level: 1, tag: 'Islands · Definition',
      question: 'What is an island? Name India’s two major island groups.',
      hint: 'Land surrounded by water on ALL sides!',
      shape: { type: 'hierarchy_tree', root: 'India’s Islands', children: ['Lakshadweep (West)', 'Andaman & Nicobar'] },
      steps: [
        { label: 'Define', text: 'A smaller piece of land completely surrounded by water.' },
        { label: 'India’s 2 Groups', text: 'Lakshadweep (Arabian Sea) and Andaman & Nicobar Islands (Bay of Bengal).' },
        { label: 'Final Answer', text: 'Lakshadweep Islands and Andaman & Nicobar Islands.' }
      ],
      distractors: [{ text: 'An island is a mountain surrounded by sand dunes.', why: 'An island is completely surrounded by water.' }]
    },
    {
      id: 'ss2_l1_q8', level: 1, tag: 'Eurasia',
      question: 'Why are Europe and Asia sometimes grouped together as "Eurasia"?',
      hint: 'They form ONE continuous giant landmass!',
      shape: { type: 'concept_chain', nodes: ['Europe + Asia', 'Single Landmass', 'Called Eurasia'] },
      steps: [
        { label: 'Physical View', text: 'There is no ocean separating Europe and Asia.' },
        { label: 'Combined Name', text: 'Geographers often call this continuous landmass Eurasia.' },
        { label: 'Final Answer', text: 'Europe and Asia share one continuous landmass, often called Eurasia.' }
      ],
      distractors: [{ text: 'They are separated by the entire Pacific Ocean.', why: 'They are physically connected side by side.' }]
    },
    {
      id: 'ss2_l1_q9', level: 1, tag: 'Antarctica · Ice Continent',
      question: 'Why is Antarctica called the "white continent" with no permanent human cities?',
      hint: 'Extremely cold, buried under thick ice year-round!',
      shape: { type: 'vocab_card', word: 'Antarctica', meaning: 'Frozen continent · research only' },
      steps: [
        { label: 'Climate', text: 'Freezing temperatures cover Antarctica in thick ice all year.' },
        { label: 'Use', text: 'Only scientists live temporarily in research stations (India has Maitri & Bharati).' },
        { label: 'Final Answer', text: 'Extreme cold and year-round ice make Antarctica uninhabitable except for science bases.' }
      ],
      distractors: [{ text: 'Antarctica has the world’s largest tropical rainforests.', why: 'It is a frigid, ice-covered polar continent.' }]
    },
    {
      id: 'ss2_l1_q10', level: 1, tag: 'Tsunami · Definition',
      question: 'What natural event causes a huge, destructive ocean wave called a tsunami?',
      hint: 'Strong underwater earthquake or volcanic eruption!',
      shape: { type: 'concept_chain', nodes: ['Undersea Earthquake', 'Displaces Ocean Water', 'Giant Tsunami Wave'] },
      steps: [
        { label: 'Trigger', text: 'A powerful earthquake or volcanic eruption occurs beneath the ocean floor.' },
        { label: 'Wave', text: 'It pushes up massive waves rushing toward coastlines.' },
        { label: 'Final Answer', text: 'A tsunami is a huge ocean wave caused by an undersea earthquake or eruption.' }
      ],
      distractors: [{ text: 'A gentle afternoon breeze creates a tsunami.', why: 'Tsunamis require undersea earthquakes, volcanoes, or landslides.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'ss2_l2_q1', level: 2, tag: 'Oceans · Oxygen & Climate',
      question: 'Why are Earth’s oceans called the "lungs" and climate regulators of the planet?',
      hint: 'Tiny marine algae release over HALF of Earth’s oxygen + oceans feed the water cycle!',
      shape: { type: 'hierarchy_tree', root: 'Oceans Keep Earth Alive', children: ['50%+ Oxygen (Algae)', 'Cloud & Rain Cycle', 'Trade & Food'] },
      steps: [
        { label: 'Oxygen', text: 'Marine flora (tiny algae/plankton) produce over half of the world’s oxygen.' },
        { label: 'Rain & Heat', text: 'Evaporated seawater powers monsoons and moderates Earth’s temperature.' },
        { label: 'Final Answer', text: 'Oceans supply oxygen, drive rainfall/monsoons, and regulate global climate.' }
      ],
      distractors: [{ text: 'Oceans remove all rain clouds forever.', why: 'Oceans are the main engine feeding Earth’s rain clouds.' }]
    },
    {
      id: 'ss2_l2_q2', level: 2, tag: 'Hemispheres · Land vs Water',
      question: 'Compare the Northern Hemisphere and Southern Hemisphere in terms of land vs. water.',
      hint: 'More continents lie north of the Equator; far more ocean lies south!',
      shape: { type: 'compare_card', leftTitle: 'Northern Hemisphere', rightTitle: 'Southern Hemisphere', left: 'More LAND', right: 'More WATER' },
      steps: [
        { label: 'North', text: 'Most of Asia, Europe, North America, and half of Africa sit in the north.' },
        { label: 'South', text: 'Vast stretches of Pacific, Atlantic, Indian, and Southern oceans dominate the south.' },
        { label: 'Final Answer', text: 'The Northern Hemisphere holds most land; the Southern Hemisphere holds most ocean water.' }
      ],
      distractors: [{ text: 'Both hemispheres have identical amounts of land.', why: 'The north holds significantly more landmass.' }]
    },
    {
      id: 'ss2_l2_q3', level: 2, tag: 'India · Antarctic Stations',
      question: 'Name two active Indian scientific research stations located in Antarctica.',
      hint: 'Dakshin Gangotri (old), Maitri, Bharati.',
      shape: { type: 'hierarchy_tree', root: 'India in Antarctica', children: ['Maitri', 'Bharati', '(Dakshin Gangotri)'] },
      steps: [
        { label: 'Active Bases', text: 'India operates Maitri and Bharati for climate and ice research.' },
        { label: 'First Base', text: 'Dakshin Gangotri was India’s first Antarctic base (established 1983).' },
        { label: 'Final Answer', text: 'Maitri and Bharati are India’s active Antarctic research stations.' }
      ],
      distractors: [{ text: 'India operates no research stations in Antarctica.', why: 'India has studied Antarctica actively since 1983.' }]
    },
    {
      id: 'ss2_l2_q4', level: 2, tag: 'Continent vs Island',
      question: 'Why is Greenland called the world’s largest ISLAND, while Australia is called a CONTINENT?',
      hint: 'Size! Australia is vastly larger (~3.5× Greenland).',
      shape: { type: 'compare_card', leftTitle: 'Greenland', rightTitle: 'Australia', left: 'Largest Island', right: 'Smallest Continent' },
      steps: [
        { label: 'Compare Size', text: 'Australia is much larger than Greenland (over 3× the area).' },
        { label: 'Convention', text: 'By geographic convention, Greenland is an island; Australia is a continent.' },
        { label: 'Final Answer', text: 'Australia is much larger and classed as a continent; Greenland is the largest island.' }
      ],
      distractors: [{ text: 'Greenland is ten times bigger than Australia.', why: 'Australia is far larger than Greenland.' }]
    },
    {
      id: 'ss2_l2_q5', level: 2, tag: 'Marine Pollution',
      question: 'Give two ways human activities are harming ocean life today.',
      hint: 'Plastic waste dumping and overfishing!',
      shape: { type: 'concept_chain', nodes: ['Plastic + Overfishing', 'Harms Turtles & Fish', 'Protect Our Oceans!'] },
      steps: [
        { label: 'Plastic', text: 'Millions of tonnes of plastic waste choke sea turtles, birds, and fish.' },
        { label: 'Overfishing', text: 'Catching fish faster than they breed empties marine food chains.' },
        { label: 'Final Answer', text: 'Plastic pollution and overfishing seriously threaten ocean biodiversity.' }
      ],
      distractors: [{ text: 'Dumping plastic bags makes coral reefs healthier.', why: 'Plastic debris kills marine animals and pollutes habitats.' }]
    },
    {
      id: 'ss2_l2_q6', level: 2, tag: 'World Oceans Day',
      question: 'When is World Oceans Day celebrated, and why?',
      hint: 'June 8 every year!',
      shape: { type: 'vocab_card', word: 'June 8', meaning: 'World Oceans Day' },
      steps: [
        { label: 'Date', text: 'Celebrated every year on 8 June.' },
        { label: 'Purpose', text: 'Reminds humanity to keep oceans clean and protect marine ecosystems.' },
        { label: 'Final Answer', text: 'World Oceans Day is celebrated on June 8 to protect our oceans.' }
      ],
      distractors: [{ text: 'It is celebrated to encourage dumping oil in seas.', why: 'It raises awareness for clean, healthy oceans.' }]
    },
    {
      id: 'ss2_l2_q7', level: 2, tag: 'Atlantic · Trade Ocean',
      question: 'Which ocean is shaped roughly like the letter "S" and is the busiest for shipping trade?',
      hint: 'Lies between the Americas and Europe/Africa.',
      shape: { type: 'vocab_card', word: 'Atlantic Ocean', meaning: 'S-shaped · busiest trade' },
      steps: [
        { label: 'Shape', text: 'The Atlantic Ocean curves like a giant "S" between two continents on each side.' },
        { label: 'Trade', text: 'Indented natural coastlines make great harbours, powering busy global shipping.' },
        { label: 'Final Answer', text: 'The Atlantic Ocean is S-shaped and the busiest ocean for world trade.' }
      ],
      distractors: [{ text: 'The Arctic Ocean is the busiest warm-water route.', why: 'The Arctic is largely frozen; the Atlantic leads shipping trade.' }]
    },
    {
      id: 'ss2_l2_q8', level: 2, tag: 'Africa · 3 Lines',
      question: 'Which single continent do the Equator, Tropic of Cancer, AND Tropic of Capricorn ALL pass through?',
      hint: 'Earth’s second-largest continent!',
      shape: { type: 'hierarchy_tree', root: 'Africa (All 3 Lines)', children: ['Tropic of Cancer', 'Equator (0°)', 'Tropic of Capricorn'] },
      steps: [
        { label: 'Recall', text: 'Africa stretches broadly across both Northern and Southern Hemispheres.' },
        { label: 'Check Lines', text: 'Cancer (north), Equator (middle), and Capricorn (south) all cross Africa.' },
        { label: 'Final Answer', text: 'Africa is the only continent crossed by all three major latitude lines.' }
      ],
      distractors: [{ text: 'Antarctica is crossed by the Equator.', why: 'Antarctica sits strictly at the South Pole.' }]
    },
    {
      id: 'ss2_l2_q9', level: 2, tag: 'Oceans · Connected System',
      question: 'Are the 5 oceans completely walled off from each other or all connected?',
      hint: 'Seawater flows continuously around the entire globe!',
      shape: { type: 'concept_chain', nodes: ['5 Named Regions', 'No Solid Walls', '1 Connected World Ocean'] },
      steps: [
        { label: 'Fact', text: 'There are no physical walls separating the 5 named oceans.' },
        { label: 'Flow', text: 'Ocean currents and marine species move freely between them.' },
        { label: 'Final Answer', text: 'All 5 oceans are interconnected parts of one single global body of seawater.' }
      ],
      distractors: [{ text: 'High brick walls separate the Pacific and Indian Oceans.', why: 'All ocean boundaries are drawn by convention, not walls.' }]
    },
    {
      id: 'ss2_l2_q10', level: 2, tag: 'Pacific · Deepest Trench',
      question: 'Which ocean is the largest AND contains the deepest known point on Earth (Mariana Trench)?',
      hint: 'Covers nearly one-third of Earth’s entire surface!',
      shape: { type: 'vocab_card', word: 'Pacific Ocean', meaning: 'Largest · Mariana Trench' },
      steps: [
        { label: 'Size', text: 'Pacific Ocean covers almost one-third of our planet.' },
        { label: 'Depth', text: 'Contains Challenger Deep in the Mariana Trench (~11 km deep).' },
        { label: 'Final Answer', text: 'The Pacific Ocean is both the largest and deepest ocean.' }
      ],
      distractors: [{ text: 'The Indian Ocean contains the Mariana Trench.', why: 'The Mariana Trench lies in the western Pacific Ocean.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'ss2_l3_q1', level: 3, tag: 'Olympics Symbol · 5 Rings',
      question: 'What do the 5 interlocking rings of the Olympic flag represent?',
      hint: 'Uniting athletes from 5 inhabited parts of the world!',
      shape: { type: 'concept_chain', nodes: ['5 Olympic Rings', 'Unity Across Continents', 'Asia/Africa/Americas/Eu/Aus'] },
      steps: [
        { label: 'Count', text: 'Antarctica has no permanent cities, leaving 5 inhabited continental groupings.' },
        { label: 'Meaning', text: 'The 5 interlocking rings symbolise global friendship among athletes worldwide.' },
        { label: 'Final Answer', text: 'The 5 Olympic rings represent unity across the world’s 5 inhabited continent groups.' }
      ],
      distractors: [{ text: 'They represent the 5 planets closest to Mars.', why: 'They represent the inhabited continents united by sport.' }]
    },
    {
      id: 'ss2_l3_q2', level: 3, tag: '2004 Tsunami · Warning',
      question: 'Why did the 2004 Indian Ocean tsunami teach nations to build early warning systems?',
      hint: 'Deep-sea sensors detect quakes fast so coastal villages can evacuate to high ground!',
      shape: { type: 'concept_chain', nodes: ['Undersea Quake Sensor', 'Rapid Coastal Alert', 'Move to High Ground!'] },
      steps: [
        { label: 'Lesson', text: 'In 2004, waves hit coasts across Asia and Africa with little advance alert.' },
        { label: 'Action', text: 'India and partner nations built buoys and alarm systems to warn coasts in minutes.' },
        { label: 'Final Answer', text: 'Early warning systems buy crucial minutes to evacuate coasts and save thousands of lives.' }
      ],
      distractors: [{ text: 'Warning buoys stop earthquakes from happening.', why: 'They cannot prevent quakes, but alert people quickly to move to safety.' }]
    },
    {
      id: 'ss2_l3_q3', level: 3, tag: 'Sea vs Ocean',
      question: 'How is a "sea" (like the Arabian Sea) usually different from an "ocean" (like the Indian Ocean)?',
      hint: 'Seas are smaller and partly enclosed by land!',
      shape: { type: 'compare_card', leftTitle: 'Ocean', rightTitle: 'Sea', left: 'Vast open waters', right: 'Smaller, near land' },
      steps: [
        { label: 'Ocean', text: 'Massive open salt-water body separating continents.' },
        { label: 'Sea', text: 'Smaller division of an ocean partly bordered by land.' },
        { label: 'Final Answer', text: 'Seas are smaller coastal extensions of larger open oceans.' }
      ],
      distractors: [{ text: 'Seas are always bigger than oceans.', why: 'Oceans are vastly larger than seas.' }]
    },
    {
      id: 'ss2_l3_q4', level: 3, tag: 'Cyclones · Origin',
      question: 'Why do tropical cyclones form over warm ocean waters and weaken after hitting land?',
      hint: 'Warm seawater fuels their moist spinning energy!',
      shape: { type: 'concept_chain', nodes: ['Warm Ocean Water', 'Powers Spinning Storm', 'Hits Land → Weakens'] },
      steps: [
        { label: 'Fuel', text: 'Warm ocean water evaporates massively, feeding spinning low-pressure winds.' },
        { label: 'Landfall', text: 'On land, the storm loses its warm-water fuel and friction slows it down.' },
        { label: 'Final Answer', text: 'Warm oceans supply moisture and heat energy; cutting that off on land weakens cyclones.' }
      ],
      distractors: [{ text: 'Cyclones only form in dry deserts.', why: 'Tropical cyclones form strictly over warm ocean waters.' }]
    },
    {
      id: 'ss2_l3_q5', level: 3, tag: 'Continental Drift · Idea',
      question: 'Look at South America’s east coast and Africa’s west coast on a world map. Why do they fit like puzzle pieces?',
      hint: 'Continents slowly drifted apart over millions of years!',
      shape: { type: 'concept_chain', nodes: ['Ancient Supercontinent', 'Slow Plate Drift', 'Matching Coastlines!'] },
      steps: [
        { label: 'Clue', text: 'Matching shapes and identical fossils appear across both Atlantic coasts.' },
        { label: 'Explanation', text: 'Millions of years ago, continents were joined and slowly drifted apart.' },
        { label: 'Final Answer', text: 'They fit together because they were once joined in an ancient supercontinent.' }
      ],
      distractors: [{ text: 'Humans carved both coasts to match.', why: 'Earth’s moving tectonic plates slowly shaped the continents.' }]
    },
    {
      id: 'ss2_l3_q6', level: 3, tag: 'NDMA · Disaster Safety',
      question: 'In India, which national agency coordinates preparation for disasters like tsunamis and cyclones?',
      hint: 'National Disaster Management Authority — NDMA!',
      shape: { type: 'vocab_card', word: 'NDMA', meaning: 'Disaster safety & alerts' },
      steps: [
        { label: 'Full Form', text: 'NDMA = National Disaster Management Authority.' },
        { label: 'Role', text: 'Guides alerts, evacuation drills, shelters, and rapid rescue coordination.' },
        { label: 'Final Answer', text: 'NDMA coordinates disaster preparedness and response across India.' }
      ],
      distractors: [{ text: 'The school sports club manages tsunamis.', why: 'NDMA handles national disaster preparedness.' }]
    },
    {
      id: 'ss2_l3_q7', level: 3, tag: 'Coastal Climate Link',
      question: 'Why does Mumbai stay more moderate in winter/summer than Nagpur far inland?',
      hint: 'Sea breezes cool hot summers and warm cool winters!',
      shape: { type: 'compare_card', leftTitle: 'Mumbai (Coast)', rightTitle: 'Nagpur (Inland)', left: 'Mild moderate', right: 'Extreme hot/cold' },
      steps: [
        { label: 'Ocean Effect', text: 'Seawater heats and cools slowly compared to land.' },
        { label: 'Breeze', text: 'Coastal breezes moderate Mumbai’s temperature year-round.' },
        { label: 'Final Answer', text: 'Proximity to the Arabian Sea gives Mumbai a mild coastal climate.' }
      ],
      distractors: [{ text: 'Nagpur is surrounded by three oceans.', why: 'Nagpur is landlocked inland, experiencing wider extremes.' }]
    },
    {
      id: 'ss2_l3_q8', level: 3, tag: 'North Pole vs South Pole',
      question: 'Compare the geographic setting of the North Pole and the South Pole.',
      hint: 'One is frozen ocean surrounded by land; the other is icy land surrounded by ocean!',
      shape: { type: 'compare_card', leftTitle: 'North Pole', rightTitle: 'South Pole', left: 'Arctic Ocean (ice)', right: 'Antarctica (land)' },
      steps: [
        { label: 'North Pole', text: 'Sits in the frozen Arctic Ocean, ringed by Asia, Europe, and N. America.' },
        { label: 'South Pole', text: 'Sits on the high icy continent of Antarctica, ringed by the Southern Ocean.' },
        { label: 'Final Answer', text: 'North Pole = frozen ocean; South Pole = ice-covered continent.' }
      ],
      distractors: [{ text: 'Both poles sit inside warm tropical oceans.', why: 'Both poles are freezing regions — one ocean, one continent.' }]
    },
    {
      id: 'ss2_l3_q9', level: 3, tag: 'Coral Reefs · Importance',
      question: 'Why are coral reefs called the "rainforests of the sea"?',
      hint: 'Rich shelter and food for thousands of marine species!',
      shape: { type: 'concept_chain', nodes: ['Coral Reef Structure', 'Shelter & Food', 'Huge Sea Biodiversity'] },
      steps: [
        { label: 'Biodiversity', text: 'Reefs support an astonishing variety of fish, turtles, and marine plants.' },
        { label: 'Protection', text: 'They also buffer coastal shores against strong waves.' },
        { label: 'Final Answer', text: 'Coral reefs host vast marine biodiversity, just like rainforests on land.' }
      ],
      distractors: [{ text: 'Reefs are made of dry desert sand dunes.', why: 'Coral reefs are living underwater ecosystems.' }]
    },
    {
      id: 'ss2_l3_q10', level: 3, tag: 'Synthesis · One Planet',
      question: 'Why does protecting oceans matter even for a student living in landlocked Delhi or Jaipur?',
      hint: 'Oceans supply oxygen, monsoon rains, and global climate balance!',
      shape: { type: 'cycle_ring', stages: ['Ocean Evaporates', 'Monsoon Clouds', 'Inland Rain & Crops', 'Clean Air (O₂)'] },
      steps: [
        { label: 'Rain', text: 'India’s monsoon rains come directly from moisture evaporated off the Indian Ocean.' },
        { label: 'Oxygen', text: 'Ocean algae replenish over half of Earth’s breathable oxygen.' },
        { label: 'Final Answer', text: 'Healthy oceans drive inland monsoons, agriculture, climate balance, and oxygen worldwide.' }
      ],
      distractors: [{ text: 'Landlocked cities have zero connection to oceans.', why: 'Every region depends on ocean-driven rain, oxygen, and climate.' }]
    }
  ]
};
