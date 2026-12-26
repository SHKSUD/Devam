window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['11'] = {
  title: "Step-by-Step Science · Ch 11 Nature's Treasures",
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's11_l1_q1', level: 1, tag: 'Air · Composition',
      question: 'Which two gases make up almost 99% of Earth’s atmosphere?',
      hint: 'Nitrogen (~78%) and Oxygen (~21%)!',
      shape: { type: 'bar_chart', labels: ['N₂', 'O₂', 'Others'], values: [78, 21, 1] },
      steps: [
        { label: 'Largest Gas', text: 'Nitrogen makes up about 78% of air.' },
        { label: 'Second Gas', text: 'Oxygen makes up about 21% of air (total ≈ 99%).' },
        { label: 'Final Answer', text: 'Nitrogen (78%) and Oxygen (21%) make up ~99% of air.' }
      ],
      distractors: [{ text: 'Carbon dioxide makes up 78% of air.', why: 'CO₂ and other trace gases together are under 1%.' }]
    },
    {
      id: 's11_l1_q2', level: 1, tag: 'Resources · Renewable',
      question: 'What is a "renewable natural resource"? Give two examples.',
      hint: 'Replenishes naturally within a short human timescale!',
      shape: { type: 'hierarchy_tree', root: 'Renewable', children: ['Sunlight', 'Wind', 'Water / Forests'] },
      steps: [
        { label: 'Define', text: 'Resources that naturally renew or replenish within a short time.' },
        { label: 'Examples', text: 'Sunlight, wind, flowing water, and responsibly managed forests.' },
        { label: 'Final Answer', text: 'Renewable resources replenish naturally (e.g., sunlight, wind, water).' }
      ],
      distractors: [{ text: 'Coal and petrol refill overnight.', why: 'Coal and petrol are non-renewable fossil fuels.' }]
    },
    {
      id: 's11_l1_q3', level: 1, tag: 'Resources · Non-Renewable',
      question: 'Name two non-renewable natural resources.',
      hint: 'Take millions of years to form underground!',
      shape: { type: 'hierarchy_tree', root: 'Non-Renewable', children: ['Coal', 'Petroleum', 'Natural Gas'] },
      steps: [
        { label: 'Define', text: 'Finite resources that take millions of years to form and run out once used.' },
        { label: 'Examples', text: 'Coal, petroleum (petrol/diesel), natural gas, and minerals.' },
        { label: 'Final Answer', text: 'Coal and petroleum (also natural gas) are non-renewable resources.' }
      ],
      distractors: [{ text: 'Sunlight and wind are non-renewable.', why: 'Sunlight and wind renew continuously.' }]
    },
    {
      id: 's11_l1_q4', level: 1, tag: 'Wind · Moving Air',
      question: 'What is moving air called, and how do windmills use it?',
      hint: 'Moving air = wind; turns blades to pump water or make electricity!',
      shape: { type: 'concept_chain', nodes: ['Moving Air (Wind)', 'Spins Blades', 'Clean Electricity'] },
      steps: [
        { label: 'Define', text: 'Moving air is called wind.' },
        { label: 'Use', text: 'Wind energy spins turbine blades to generate clean electricity or pump water.' },
        { label: 'Final Answer', text: 'Wind is moving air; windmills convert its motion into clean power.' }
      ],
      distractors: [{ text: 'Windmills burn coal inside the blades.', why: 'Wind turbines generate pollution-free energy from wind.' }]
    },
    {
      id: 's11_l1_q5', level: 1, tag: 'Sun · Ultimate Energy',
      question: 'Why is the Sun called the primary source of energy on Earth?',
      hint: 'Plants need sunlight to make food, which feeds everyone!',
      shape: { type: 'concept_chain', nodes: ['Sun Energy', 'Plants Make Food', 'Powers Life & Weather'] },
      steps: [
        { label: 'Food Chain', text: 'Green plants use sunlight for photosynthesis — feeding all animals.' },
        { label: 'Climate', text: 'Sunlight drives evaporation, rain, winds, and warmth across Earth.' },
        { label: 'Final Answer', text: 'Sunlight powers photosynthesis, weather, water cycle, and solar technology.' }
      ],
      distractors: [{ text: 'The Sun only lights up lamps during night.', why: 'The Sun fuels virtually all natural energy on Earth.' }]
    },
    {
      id: 's11_l1_q6', level: 1, tag: 'Soil · Formation',
      question: 'How is soil naturally formed from rocks over thousands of years?',
      hint: 'Sun heat, wind, water, and plant roots slowly crack rocks into fine soil!',
      shape: { type: 'concept_chain', nodes: ['Large Rocks', 'Sun + Wind + Rain', 'Fine Fertile Soil'] },
      steps: [
        { label: 'Weathering', text: 'Heating/cooling, rain, wind, and roots slowly break big rocks down.' },
        { label: 'Humus', text: 'Decaying leaves and organisms mix in to make fertile soil.' },
        { label: 'Final Answer', text: 'Soil forms slowly by weathering of rocks mixed with organic matter (humus).' }
      ],
      distractors: [{ text: 'Soil is manufactured in plastic factories overnight.', why: 'Soil takes thousands of years to form naturally.' }]
    },
    {
      id: 's11_l1_q7', level: 1, tag: 'Forests · Benefits',
      question: 'Give two vital treasures we get from healthy forests.',
      hint: 'Oxygen, wood, fruits, medicine, and homes for wildlife!',
      shape: { type: 'hierarchy_tree', root: 'Forests Give Us', children: ['Oxygen & Rain', 'Food & Medicine', 'Wildlife Homes'] },
      steps: [
        { label: 'Air & Water', text: 'Trees release oxygen, hold soil firmly, and prevent floods.' },
        { label: 'Goods', text: 'Forests supply fruits, medicines, honey, timber, and shelter for animals.' },
        { label: 'Final Answer', text: 'Forests provide oxygen, soil protection, food/medicines, and wildlife habitats.' }
      ],
      distractors: [{ text: 'Forests destroy all oxygen in air.', why: 'Green trees replenish oxygen through photosynthesis.' }]
    },
    {
      id: 's11_l1_q8', level: 1, tag: 'Fossil Fuels · Definition',
      question: 'Why are coal and petroleum called "fossil fuels"?',
      hint: 'Formed from ancient dead plants and animals buried underground!',
      shape: { type: 'timeline_bar', events: [{ year: 'Millions yrs', label: 'Buried Remains' }, { year: 'Heat+Press', label: 'Slow Change' }, { year: 'Today', label: 'Coal / Oil' }], caption: 'Fossil fuels' },
      steps: [
        { label: 'Origin', text: 'Buried remains of ancient plants and sea creatures.' },
        { label: 'Time & Pressure', text: 'Over millions of years, heat and pressure turned them into coal and oil.' },
        { label: 'Final Answer', text: 'They formed from ancient buried plant/animal remains over millions of years.' }
      ],
      distractors: [{ text: 'They grow on mango trees every summer.', why: 'They are ancient geological deposits — non-renewable.' }]
    },
    {
      id: 's11_l1_q9', level: 1, tag: 'Water · Freshwater',
      question: 'Name two natural sources of freshwater on land.',
      hint: 'Rivers, lakes, ponds, glaciers, and groundwater!',
      shape: { type: 'hierarchy_tree', root: 'Freshwater', children: ['Rivers & Lakes', 'Groundwater', 'Glaciers / Rain'] },
      steps: [
        { label: 'Surface', text: 'Rivers, lakes, ponds, and melting mountain glaciers.' },
        { label: 'Underground', text: 'Groundwater stored in soil and porous rocks (wells/handpumps).' },
        { label: 'Final Answer', text: 'Rivers, lakes, glaciers, and groundwater are freshwater sources.' }
      ],
      distractors: [{ text: 'Salty ocean water is directly drinkable freshwater.', why: 'Seawater has too much salt for drinking or irrigation.' }]
    },
    {
      id: 's11_l1_q10', level: 1, tag: 'Oxygen · Survival',
      question: 'Which gas in air do humans and animals need to breathe in to survive?',
      hint: '21% of the atmosphere — O₂.',
      shape: { type: 'vocab_card', word: 'Oxygen (O₂)', meaning: '21% of air · vital for life' },
      steps: [
        { label: 'Identify', text: 'We inhale air containing about 21% oxygen.' },
        { label: 'Need', text: 'Our body uses oxygen to release energy from food.' },
        { label: 'Final Answer', text: 'Oxygen (O₂) is essential for breathing and survival.' }
      ],
      distractors: [{ text: 'Humans survive by breathing pure nitrogen only.', why: 'We require oxygen from the air.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's11_l2_q1', level: 2, tag: 'Fossil Fuels · Two Problems',
      question: 'Give TWO reasons why we should reduce our use of coal, petrol, and diesel.',
      hint: 'Limited supply + air pollution!',
      shape: { type: 'compare_card', leftTitle: 'Supply Risk', rightTitle: 'Air Impact', left: 'Will run out', right: 'Smoke & pollution' },
      steps: [
        { label: 'Reason 1', text: 'They are non-renewable and take millions of years to form.' },
        { label: 'Reason 2', text: 'Burning them releases smoke and harmful gases causing air pollution.' },
        { label: 'Final Answer', text: 'Fossil fuels are limited (will run out) and burning them pollutes our air.' }
      ],
      distractors: [{ text: 'Burning petrol cleans the air and grows trees.', why: 'Exhaust fumes degrade air quality.' }]
    },
    {
      id: 's11_l2_q2', level: 2, tag: 'Solar Energy · Uses',
      question: 'Name two everyday ways solar panels and sunlight save fossil fuels.',
      hint: 'Solar water heaters, rooftop electricity, drying clothes/grains!',
      shape: { type: 'hierarchy_tree', root: 'Solar Power', children: ['Solar Panels', 'Water Heaters', 'Drying Grains'] },
      steps: [
        { label: 'Electricity', text: 'Solar panels convert sunlight directly into clean electricity.' },
        { label: 'Heat', text: 'Solar cookers and water heaters warm food/water without burning gas.' },
        { label: 'Final Answer', text: 'Solar panels (electricity) and solar heaters/cookers cut fossil fuel use.' }
      ],
      distractors: [{ text: 'Solar panels burn wood at night.', why: 'They harvest sunlight cleanly without fuel.' }]
    },
    {
      id: 's11_l2_q3', level: 2, tag: 'Soil Erosion · Roots',
      question: 'How do tree roots help prevent soil erosion during heavy rain?',
      hint: 'Roots act like a net gripping soil tightly!',
      shape: { type: 'concept_chain', nodes: ['Tree Roots Spread', 'Grip Topsoil Firmly', 'Prevents Washing Away'] },
      steps: [
        { label: 'Problem', text: 'Fast rainwater washes away loose bare topsoil.' },
        { label: 'Role of Trees', text: 'Roots bind soil particles together and slow down water runoff.' },
        { label: 'Final Answer', text: 'Tree roots anchor topsoil, stopping rain and wind from washing it away.' }
      ],
      distractors: [{ text: 'Cutting down forests prevents soil erosion.', why: 'Deforestation leaves soil bare and speeds up erosion.' }]
    },
    {
      id: 's11_l2_q4', level: 2, tag: 'Stepwells · Bawris',
      question: 'How did traditional Indian stepwells (Bawris / Baolis) help conserve water?',
      hint: 'Deep stepped pits captured seasonal rainwater for dry months!',
      shape: { type: 'concept_chain', nodes: ['Monsoon Rain', 'Stored in Deep Stepwell', 'Used All Dry Season'] },
      steps: [
        { label: 'Design', text: 'Deep stone-lined stepwells collected rainwater and ground seepage.' },
        { label: 'Benefit', text: 'Communities had reliable water even through scorching summers.' },
        { label: 'Final Answer', text: 'Stepwells (Bawris) harvested and stored rainwater for year-round community use.' }
      ],
      distractors: [{ text: 'Stepwells were built to drain rivers into the sea.', why: 'They conserved rainwater locally.' }]
    },
    {
      id: 's11_l2_q5', level: 2, tag: 'Van Mahotsav',
      question: 'What is the main goal of celebrating Van Mahotsav in India?',
      hint: 'Community tree-planting festival for greener forests!',
      shape: { type: 'concept_chain', nodes: ['Plant Saplings', 'Grow Forest Cover', 'Cleaner Air & Soil'] },
      steps: [
        { label: 'Tradition', text: 'Van Mahotsav encourages schools and communities to plant trees.' },
        { label: 'Impact', text: 'Boosts green cover, oxygen, shade, and biodiversity.' },
        { label: 'Final Answer', text: 'Van Mahotsav promotes planting and caring for trees to restore green cover.' }
      ],
      distractors: [{ text: 'It encourages cutting down old park trees.', why: 'Van Mahotsav celebrates planting and protecting trees.' }]
    },
    {
      id: 's11_l2_q6', level: 2, tag: 'Rocks & Minerals',
      question: 'Give TWO everyday things around your home that come from rocks and minerals.',
      hint: 'Granite floor, marble, iron nails, copper wires, glass (sand)!',
      shape: { type: 'hierarchy_tree', root: 'From Rocks/Minerals', children: ['Granite / Marble', 'Iron / Copper', 'Sand → Glass'] },
      steps: [
        { label: 'Building', text: 'Granite, marble, and limestone build floors and walls.' },
        { label: 'Metals', text: 'Iron, copper, and aluminium ores give wires, vessels, and tools.' },
        { label: 'Final Answer', text: 'Building stones (marble/granite) and metals (copper/iron) come from rocks/minerals.' }
      ],
      distractors: [{ text: 'Cotton shirts are mined from deep granite rocks.', why: 'Cotton grows on plants; rocks supply stones and metals.' }]
    },
    {
      id: 's11_l2_q7', level: 2, tag: 'Chipko Movement',
      question: 'Why did villagers hug trees during the famous Chipko Movement?',
      hint: 'To stop loggers from cutting down vital local forests!',
      shape: { type: 'concept_chain', nodes: ['Logging Threat', 'Villagers Hug Trees', 'Forests Protected!'] },
      steps: [
        { label: 'Action', text: '"Chipko" means to cling/hug — villagers stood embracing trees.' },
        { label: 'Message', text: 'Forests protect soil, water springs, and livelihoods.' },
        { label: 'Final Answer', text: 'The Chipko Movement peacefully protected trees from deforestation.' }
      ],
      distractors: [{ text: 'To measure tree heights for furniture.', why: 'It was a peaceful conservation movement to save forests.' }]
    },
    {
      id: 's11_l2_q8', level: 2, tag: 'Natural vs Human-Made',
      question: 'Classify: sunlight, plastic chair, river water, concrete bridge, coal.',
      hint: 'Made by nature = natural; built by people = human-made.',
      shape: { type: 'compare_card', leftTitle: 'Natural', rightTitle: 'Human-Made', left: 'Sun, water, coal', right: 'Plastic, bridge' },
      steps: [
        { label: 'Natural', text: 'Sunlight, river water, and coal come directly from nature.' },
        { label: 'Human-Made', text: 'Plastic chair and concrete bridge are crafted by humans.' },
        { label: 'Final Answer', text: 'Natural: sunlight, river water, coal. Human-made: plastic chair, bridge.' }
      ],
      distractors: [{ text: 'Plastic chairs grow naturally in forests.', why: 'Plastic is manufactured by humans.' }]
    },
    {
      id: 's11_l2_q9', level: 2, tag: 'Groundwater Recharge',
      question: 'Why does paving an entire city in concrete hurt underground water levels?',
      hint: 'Rainwater slides off into drains instead of soaking into soil!',
      shape: { type: 'concept_chain', nodes: ['Concrete Cover', 'Blocks Seepage', 'Water Table Drops!'] },
      steps: [
        { label: 'Soil Role', text: 'Open soil absorbs rainwater like a sponge to refill groundwater.' },
        { label: 'Concrete Trap', text: 'Sealed concrete forces rain into storm drains, starving wells.' },
        { label: 'Final Answer', text: 'Concrete stops rainwater seepage, preventing natural groundwater recharge.' }
      ],
      distractors: [{ text: 'Concrete creates extra freshwater underground.', why: 'Only permeable soil and recharge pits let rain seep down.' }]
    },
    {
      id: 's11_l2_q10', level: 2, tag: 'Windmill Sites',
      question: 'Why are big wind farms placed in open coastal areas or hills rather than crowded narrow lanes?',
      hint: 'Strong, steady, unobstructed wind is needed!',
      shape: { type: 'concept_chain', nodes: ['Open Coast / Hills', 'Strong Steady Wind', 'High Clean Power'] },
      steps: [
        { label: 'Requirement', text: 'Wind turbines need steady, fast airflow.' },
        { label: 'Obstruction', text: 'Tall buildings in narrow lanes block and slow down the wind.' },
        { label: 'Final Answer', text: 'Coasts and open hills receive strong, unobstructed wind for efficient power.' }
      ],
      distractors: [{ text: 'Because turbines dislike sunshine.', why: 'They simply need strong, steady wind flow.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's11_l3_q1', level: 3, tag: 'Sustainability Check',
      question: 'Even though trees are renewable, why can cutting a forest down TOO fast turn it unsustainable?',
      hint: 'Cutting speed > regrowth speed!',
      shape: { type: 'compare_card', leftTitle: 'Balanced Use', rightTitle: 'Over-Cutting', left: 'Replant ≥ Cut ✓', right: 'Cut >> Regrow ✗' },
      steps: [
        { label: 'Rate Rule', text: 'Renewable works only when harvest rate stays below regrowth rate.' },
        { label: 'Danger', text: 'Decades-old trees vanish in days — soil erodes and species lose homes.' },
        { label: 'Final Answer', text: 'If consumed faster than nature regrows them, even renewable resources get depleted.' }
      ],
      distractors: [{ text: 'Renewable means you can never ever run short no matter how fast you cut.', why: 'Over-exploitation depletes forests and groundwater too.' }]
    },
    {
      id: 's11_l3_q2', level: 3, tag: 'Transport · Fuel Choice',
      question: 'Compare cycling / electric bus vs. solo petrol car for air quality and fossil fuels.',
      hint: 'Zero tailpipe smoke + lower fuel use per person!',
      shape: { type: 'compare_card', leftTitle: 'Cycle / Shared EV', rightTitle: 'Solo Petrol Car', left: 'Low/zero smoke', right: 'High fuel + smoke' },
      steps: [
        { label: 'Petrol Car', text: 'Burns non-renewable petrol for one person, releasing exhaust pollution.' },
        { label: 'Shared / Cycle', text: 'Cycling uses zero fuel; shared/electric transit cuts fuel and smoke sharply.' },
        { label: 'Final Answer', text: 'Cycling and public/electric transit save fossil fuels and keep city air cleaner.' }
      ],
      distractors: [{ text: 'Solo petrol cars reduce air pollution best.', why: 'They consume the most fuel per passenger.' }]
    },
    {
      id: 's11_l3_q3', level: 3, tag: 'Save 3 Treasures · Plan',
      question: 'Write one concrete daily action a Class VI student can take to save (a) Water, (b) Energy, (c) Soil/Trees.',
      hint: 'Close tap, switch off fan/lights, avoid wasting paper!',
      shape: { type: 'hierarchy_tree', root: 'My Daily Action', children: ['Water: Close Tap', 'Power: Lights Off', 'Trees: Reuse Paper'] },
      steps: [
        { label: 'Water', text: 'Close the tap while brushing; fix dripping taps promptly.' },
        { label: 'Energy', text: 'Switch off fans/lights when leaving a room; use daylight.' },
        { label: 'Trees', text: 'Use both sides of notebook paper to save trees.' },
        { label: 'Final Answer', text: 'Close taps + switch off unused lights + reuse both sides of paper.' }
      ],
      distractors: [{ text: 'Leave lights on all day to test electricity.', why: 'Small daily habits save huge resources together.' }]
    },
    {
      id: 's11_l3_q4', level: 3, tag: 'Air Balance · O₂ & CO₂',
      question: 'How do green plants and animals keep oxygen (O₂) and carbon dioxide (CO₂) balanced in air?',
      hint: 'Plants release O₂ & take CO₂; animals take O₂ & release CO₂!',
      shape: { type: 'cycle_ring', stages: ['Plants Absorb CO₂', 'Release O₂', 'Animals Breathe O₂', 'Release CO₂'] },
      steps: [
        { label: 'Plants', text: 'During photosynthesis, plants use CO₂ and release fresh O₂.' },
        { label: 'Animals', text: 'During respiration, animals inhale O₂ and exhale CO₂.' },
        { label: 'Final Answer', text: 'Photosynthesis and respiration form a balanced loop keeping air gases steady.' }
      ],
      distractors: [{ text: 'Only animals supply all the oxygen in Earth’s air.', why: 'Green plants and algae replenish atmospheric oxygen.' }]
    },
    {
      id: 's11_l3_q5', level: 3, tag: 'Clean Fuels · CNG vs Coal',
      question: 'Why do city buses often use CNG instead of coal or dirty diesel?',
      hint: 'CNG burns much cleaner with far less smoke and soot!',
      shape: { type: 'compare_card', leftTitle: 'CNG', rightTitle: 'Coal / Heavy Diesel', left: 'Much less smoke', right: 'Heavy soot & fumes' },
      steps: [
        { label: 'Compare Emissions', text: 'CNG (Compressed Natural Gas) leaves very little soot compared to diesel/coal.' },
        { label: 'Benefit', text: 'Cleaner urban air reduces breathing problems for citizens.' },
        { label: 'Final Answer', text: 'CNG burns cleaner with far less smoke, though it is still a fossil fuel to use wisely.' }
      ],
      distractors: [{ text: 'CNG is a tree-grown fruit juice.', why: 'CNG is a cleaner-burning natural gas fossil fuel.' }]
    },
    {
      id: 's11_l3_q6', level: 3, tag: 'Soil Layer · Humus',
      question: 'Why is topsoil rich in dark humus MUCH more fertile than deep rocky subsoil?',
      hint: 'Humus stores nutrients, water, and feeds soil organisms!',
      shape: { type: 'compare_card', leftTitle: 'Topsoil (Humus)', rightTitle: 'Deep Rocky Layer', left: 'Nutrients + water', right: 'Hard, poor growth' },
      steps: [
        { label: 'Humus Role', text: 'Decayed leaves/remains add rich nutrients and loosen soil for air/water.' },
        { label: 'Result', text: 'Plant roots grow vigorously in topsoil, making it vital to protect.' },
        { label: 'Final Answer', text: 'Humus supplies nutrients, holds moisture, and keeps topsoil fertile for crops.' }
      ],
      distractors: [{ text: 'Solid dry rock grows wheat faster than humus.', why: 'Fertile topsoil takes centuries to form and drives agriculture.' }]
    },
    {
      id: 's11_l3_q7', level: 3, tag: 'Data Check · Air Pie',
      question: 'If Nitrogen is 78% and Oxygen is 21% of air, what percentage is left for Argon, CO₂, and other gases combined?',
      hint: '100% − (78% + 21%).',
      shape: { type: 'number_box', top: '100 − 99 = 1%', bottom: 'CO₂ + Argon + trace' },
      steps: [
        { label: 'Add Main Gases', text: '78% + 21% = 99%.' },
        { label: 'Subtract from 100%', text: '100% − 99% = 1%.' },
        { label: 'Final Answer', text: 'All remaining gases (Argon, CO₂, vapour, dust) make up ~1%.' }
      ],
      distractors: [{ text: '100% − 78% = 22% is pure CO₂.', why: '21% is Oxygen; only ~1% covers all other gases combined.' }]
    },
    {
      id: 's11_l3_q8', level: 3, tag: 'Solar Night Storage',
      question: 'If solar panels only catch sunlight during the day, how can a solar home light a bulb at night?',
      hint: 'Batteries store extra daytime electrical energy!',
      shape: { type: 'concept_chain', nodes: ['Daytime Sun', 'Charges Battery', 'Powers Bulb at Night'] },
      steps: [
        { label: 'Day', text: 'Solar panels generate electricity and charge rechargeable batteries.' },
        { label: 'Night', text: 'Stored battery power keeps LED bulbs and fans running after sunset.' },
        { label: 'Final Answer', text: 'Daytime solar energy is stored in batteries to power devices at night.' }
      ],
      distractors: [{ text: 'Solar panels shine brightly even in total darkness.', why: 'They require batteries to supply power after sunset.' }]
    },
    {
      id: 's11_l3_q9', level: 3, tag: 'Water Footprint · Habit',
      question: 'A leaky tap drips 10 mL every minute. How much water is wasted in 1 hour (60 min)?',
      hint: '10 × 60 = 600 mL (more than half a litre!).',
      shape: { type: 'number_box', top: '10 × 60 = 600 mL', bottom: '1 hr = 60 min' },
      steps: [
        { label: 'Rate', text: '10 mL wasted per minute.' },
        { label: 'Multiply', text: '10 × 60 = 600 mL (= 0.6 L) every single hour.' },
        { label: 'Final Answer', text: '600 mL wasted per hour (14.4 L every day!).' }
      ],
      distractors: [{ text: 'Only 10 mL is wasted per hour.', why: 'Multiply by 60 minutes in an hour.' }]
    },
    {
      id: 's11_l3_q10', level: 3, tag: 'Synthesis · Stewardship',
      question: 'Summarise the chapter’s core lesson linking Nature’s Treasures to future generations.',
      hint: 'Use wisely, reduce waste, prefer renewables, and protect forests & water!',
      shape: { type: 'cycle_ring', stages: ['Respect Nature', 'Use Renewables', 'Stop Waste', 'Safe Future'] },
      steps: [
        { label: 'Finite Gifts', text: 'Freshwater, soil, forests, and fossil fuels are precious.' },
        { label: 'Smart Shift', text: 'Switching to solar/wind, harvesting rain, and replanting trees protects tomorrow.' },
        { label: 'Final Answer', text: 'Conserving resources and choosing renewables preserves Earth’s treasures for future generations.' }
      ],
      distractors: [{ text: 'Use everything up today because nature never runs short.', why: 'Sustainable care protects life for everyone ahead.' }]
    }
  ]
};
