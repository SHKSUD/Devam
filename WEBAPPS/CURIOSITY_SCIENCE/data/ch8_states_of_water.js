window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['8'] = {
  title: 'Step-by-Step Science · Ch 8 States of Water',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's8_l1_q1', level: 1, tag: 'States · Three Forms',
      question: 'Name the three physical states of water found in nature.',
      hint: 'Ice, drinking water, and steam/water vapour.',
      shape: { type: 'hierarchy_tree', root: 'States of Water', children: ['Solid (Ice)', 'Liquid (Water)', 'Gas (Vapour)'] },
      steps: [
        { label: 'Solid', text: 'Ice, snow, and hail are solid water.' },
        { label: 'Liquid', text: 'Rivers, rain, and oceans are liquid water.' },
        { label: 'Gas', text: 'Water vapour / steam in air is gaseous water.' },
        { label: 'Final Answer', text: 'Water exists as Solid (ice), Liquid (water), and Gas (water vapour).' }
      ],
      distractors: [{ text: 'Water exists only as a liquid.', why: 'Water shifts between solid, liquid, and gas depending on temperature.' }]
    },
    {
      id: 's8_l1_q2', level: 1, tag: 'Process · Evaporation',
      question: 'What is the process of liquid water turning slowly into water vapour called?',
      hint: 'Why do wet puddles dry up after rain?',
      shape: { type: 'vocab_card', word: 'Evaporation', meaning: 'Liquid → Gas (vapour)' },
      steps: [
        { label: 'Observe', text: 'Wet clothes dry even without boiling.' },
        { label: 'Define', text: 'Slow change of liquid water into vapour at any temperature is evaporation.' },
        { label: 'Final Answer', text: 'Evaporation is the conversion of liquid water into water vapour.' }
      ],
      distractors: [{ text: 'Evaporation means ice turning into rock.', why: 'Evaporation is liquid → gas (vapour).' }]
    },
    {
      id: 's8_l1_q3', level: 1, tag: 'Process · Condensation',
      question: 'Why do tiny water droplets appear on the OUTSIDE of an ice-cold glass tumbler?',
      hint: 'Water vapour in air cools down when it touches the cold glass!',
      shape: { type: 'concept_chain', nodes: ['Warm Air Vapour', 'Hits Cold Glass', 'Condenses → Droplets'] },
      steps: [
        { label: 'Source', text: 'Air around us contains invisible water vapour.' },
        { label: 'Change', text: 'Touching the cold glass cools the vapour back into liquid drops (condensation).' },
        { label: 'Final Answer', text: 'Water vapour from the air condenses into droplets on the cold outer surface.' }
      ],
      distractors: [{ text: 'Water leaks directly through solid glass.', why: 'Glass is waterproof; droplets come from air condensing outside.' }]
    },
    {
      id: 's8_l1_q4', level: 1, tag: 'Process · Melting',
      question: 'What is melting?',
      hint: 'An ice cube left on a warm table turns into liquid water.',
      shape: { type: 'concept_chain', nodes: ['Solid (Ice)', '+ Heat', 'Liquid (Water)'] },
      steps: [
        { label: 'State Shift', text: 'Solid turns into liquid on gaining heat.' },
        { label: 'Name', text: 'This process is called melting (ice melts at 0 °C).' },
        { label: 'Final Answer', text: 'Melting is the change of a solid into a liquid on heating.' }
      ],
      distractors: [{ text: 'Melting is gas turning into ice.', why: 'Gas → liquid is condensation; solid → liquid is melting.' }]
    },
    {
      id: 's8_l1_q5', level: 1, tag: 'Process · Freezing',
      question: 'What happens when liquid water is cooled to 0 °C inside a freezer?',
      hint: 'It hardens into solid ice!',
      shape: { type: 'concept_chain', nodes: ['Liquid (Water)', 'Cool to 0 °C', 'Solid (Ice) — Freeze'] },
      steps: [
        { label: 'Cooling', text: 'Removing heat slows down water particles until they lock together.' },
        { label: 'Name', text: 'Liquid → solid is called freezing.' },
        { label: 'Final Answer', text: 'At 0 °C, liquid water freezes into solid ice.' }
      ],
      distractors: [{ text: 'It turns into boiling steam.', why: 'Cooling causes freezing, not boiling.' }]
    },
    {
      id: 's8_l1_q6', level: 1, tag: 'Properties · Solid vs Liquid',
      question: 'How does the shape of an ice cube differ from the shape of liquid water?',
      hint: 'Pour water from a cup into a plate — does it keep a cube shape?',
      shape: { type: 'compare_card', leftTitle: 'Solid (Ice)', rightTitle: 'Liquid (Water)', left: 'Fixed shape', right: 'Takes vessel shape' },
      steps: [
        { label: 'Solid', text: 'Ice keeps its own definite shape.' },
        { label: 'Liquid', text: 'Water flows and takes the shape of whatever container holds it.' },
        { label: 'Final Answer', text: 'Ice has a fixed shape; liquid water takes the shape of its container.' }
      ],
      distractors: [{ text: 'Ice always flows flat like water.', why: 'Solids hold a definite shape.' }]
    },
    {
      id: 's8_l1_q7', level: 1, tag: 'Cooling Effect · Evaporation',
      question: 'Why does rubbing sanitiser or water on your hand make it feel COOL?',
      hint: 'Evaporating liquid pulls heat away from your skin!',
      shape: { type: 'concept_chain', nodes: ['Liquid on Skin', 'Absorbs Skin Heat', 'Evaporates → Feels Cool'] },
      steps: [
        { label: 'Energy Need', text: 'Evaporation needs heat energy.' },
        { label: 'Source', text: 'The liquid absorbs heat from your skin, cooling it down.' },
        { label: 'Final Answer', text: 'Evaporation absorbs heat from your skin, creating a cooling effect.' }
      ],
      distractors: [{ text: 'Sanitiser creates ice cubes immediately.', why: 'Evaporation cools by absorbing heat, not freezing.' }]
    },
    {
      id: 's8_l1_q8', level: 1, tag: 'Water Cycle · Overview',
      question: 'Name the 4 main stages of the Water Cycle in order.',
      hint: 'Up (evap) → clouds (cond) → rain (precip) → rivers (collect).',
      shape: { type: 'cycle_ring', stages: ['Evaporation', 'Condensation', 'Precipitation', 'Collection'] },
      steps: [
        { label: '1. Upward', text: 'Sun heats seas/rivers → Evaporation sends vapour up.' },
        { label: '2. Clouds', text: 'Cool air turns vapour into tiny drops → Condensation forms clouds.' },
        { label: '3–4. Return', text: 'Heavy drops fall as rain/snow (Precipitation) and collect in rivers/ground.' },
        { label: 'Final Answer', text: 'Evaporation → Condensation → Precipitation → Collection.' }
      ],
      distractors: [{ text: 'Precipitation happens before any evaporation.', why: 'Water must evaporate and condense before falling as rain.' }]
    },
    {
      id: 's8_l1_q9', level: 1, tag: 'Cloud Formation',
      question: 'What are clouds actually made of?',
      hint: 'Tiny liquid water droplets (or ice crystals) floating high up!',
      shape: { type: 'vocab_card', word: 'Clouds', meaning: 'Tiny condensed water drops' },
      steps: [
        { label: 'Rising Air', text: 'Warm moist air rises and cools at high altitudes.' },
        { label: 'Condensation', text: 'Vapour condenses around tiny dust specks into millions of droplets.' },
        { label: 'Final Answer', text: 'Clouds are collections of tiny condensed water droplets floating in the sky.' }
      ],
      distractors: [{ text: 'Clouds are giant blocks of white cotton candy.', why: 'They are condensed water droplets and ice crystals.' }]
    },
    {
      id: 's8_l1_q10', level: 1, tag: 'Earthen Pot · Matka',
      question: 'Why does water stay naturally COOL inside a clay earthen pot (matka) in summer?',
      hint: 'Tiny pores let a little water seep out and evaporate!',
      shape: { type: 'concept_chain', nodes: ['Water Seeps Pores', 'Evaporates Outside', 'Pulls Heat → Stays Cool'] },
      steps: [
        { label: 'Seepage', text: 'Clay walls have tiny pores where small amounts of water seep out.' },
        { label: 'Cooling', text: 'As that outer film evaporates, it absorbs heat from the pot and water inside.' },
        { label: 'Final Answer', text: 'Evaporation through the matka’s tiny pores cools the stored water naturally.' }
      ],
      distractors: [{ text: 'Clay generates electricity inside like a fridge.', why: 'Natural evaporative cooling keeps matka water cool.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's8_l2_q1', level: 2, tag: 'Evaporation · Surface Area',
      question: 'Why does tea cool faster in a wide saucer than in a narrow tall cup?',
      hint: 'More exposed surface → faster evaporation!',
      shape: { type: 'compare_card', leftTitle: 'Wide Saucer', rightTitle: 'Narrow Cup', left: 'Large surface area', right: 'Small surface area' },
      steps: [
        { label: 'Compare Area', text: 'A saucer exposes a much larger surface area of hot tea to air.' },
        { label: 'Effect', text: 'Faster evaporation carries heat away more quickly.' },
        { label: 'Final Answer', text: 'Greater surface area speeds up evaporation, cooling the tea faster.' }
      ],
      distractors: [{ text: 'Narrow cups always evaporate faster.', why: 'Smaller surface area slows evaporation.' }]
    },
    {
      id: 's8_l2_q2', level: 2, tag: 'Evaporation · Wind Speed',
      question: 'Why do wet clothes dry MUCH faster on a windy day than on a calm day?',
      hint: 'Wind sweeps away humid air right above the cloth!',
      shape: { type: 'concept_chain', nodes: ['Wind Blows', 'Carries Vapour Away', 'Faster Evaporation'] },
      steps: [
        { label: 'Without Wind', text: 'Moist vapour lingers near the wet cloth, slowing evaporation.' },
        { label: 'With Wind', text: 'Moving air blows that damp vapour away so drier air takes its place.' },
        { label: 'Final Answer', text: 'Wind removes humid air around the cloth, speeding up evaporation.' }
      ],
      distractors: [{ text: 'Wind pushes liquid water deeper into the cotton.', why: 'Wind speeds up vapour removal and drying.' }]
    },
    {
      id: 's8_l2_q3', level: 2, tag: 'Evaporation · Humidity',
      question: 'Why do clothes take LONGER to dry during the rainy monsoon season?',
      hint: 'The air is ALREADY packed with water vapour (high humidity)!',
      shape: { type: 'concept_chain', nodes: ['High Humidity', 'Air Nearly Full', 'Slow Evaporation'] },
      steps: [
        { label: 'Air State', text: 'Monsoon air already holds a lot of moisture (high humidity).' },
        { label: 'Effect', text: 'Air cannot easily take in more vapour, slowing evaporation.' },
        { label: 'Final Answer', text: 'High humidity slows evaporation, so wet clothes dry slowly in monsoon.' }
      ],
      distractors: [{ text: 'Rainy air is too dry to dry clothes.', why: 'Monsoon air is humid (moist), not dry.' }]
    },
    {
      id: 's8_l2_q4', level: 2, tag: 'Evaporation · Temperature',
      question: 'State the FOUR factors that speed up or slow down evaporation.',
      hint: 'Area, Temperature, Wind, and Humidity!',
      shape: { type: 'hierarchy_tree', root: 'Evaporation Rate', children: ['Area + Temp (↑)', 'Wind Speed (↑)', 'Humidity (↓)'] },
      steps: [
        { label: 'Speed Up', text: 'Higher temperature, larger surface area, and faster wind.' },
        { label: 'Slow Down', text: 'Higher humidity (already damp air).' },
        { label: 'Final Answer', text: 'Temperature, surface area, wind speed (increase), and humidity (decrease).' }
      ],
      distractors: [{ text: 'Only the colour of the bowl matters.', why: 'Area, temperature, wind, and humidity govern evaporation.' }]
    },
    {
      id: 's8_l2_q5', level: 2, tag: 'Fogging · Spectacles',
      question: 'Why do a person’s eyeglasses fog up when stepping out of an AC room into humid outdoor air?',
      hint: 'Same physics as the cold glass tumbler!',
      shape: { type: 'concept_chain', nodes: ['Cold AC Lenses', 'Meet Humid Air', 'Vapour Condenses → Fog'] },
      steps: [
        { label: 'Lens Temp', text: 'Glass lenses stay cold right after leaving an AC room.' },
        { label: 'Condensation', text: 'Warm humid air outside hits the cold lens and condenses into mist.' },
        { label: 'Final Answer', text: 'Outdoor water vapour condenses on the cold spectacle lenses, causing fog.' }
      ],
      distractors: [{ text: 'Lenses melt inside warm air.', why: 'It is harmless condensation from humid air.' }]
    },
    {
      id: 's8_l2_q6', level: 2, tag: 'Process · Evaporation vs Boiling',
      question: 'Give TWO differences between evaporation and boiling.',
      hint: 'Temperature (any vs fixed 100 °C) and speed/bubbles!',
      shape: { type: 'compare_card', leftTitle: 'Evaporation', rightTitle: 'Boiling', left: 'Any temp · slow', right: '100 °C · fast bubbles' },
      steps: [
        { label: 'Temperature', text: 'Evaporation happens at any temp; boiling only at 100 °C (for pure water).' },
        { label: 'Where It Occurs', text: 'Evaporation happens only at the surface; boiling bubbles throughout the liquid.' },
        { label: 'Final Answer', text: 'Evaporation is slow, surface-only at any temp; boiling is fast throughout at 100 °C.' }
      ],
      distractors: [{ text: 'Puddles boil with loud bubbles to dry up.', why: 'Puddles evaporate gently below 100 °C.' }]
    },
    {
      id: 's8_l2_q7', level: 2, tag: 'Dew Drops · Morning',
      question: 'Where do morning dew drops on grass leaves come from when it did not rain?',
      hint: 'Grass cools overnight → air vapour condenses directly on the leaves!',
      shape: { type: 'concept_chain', nodes: ['Cool Night Air', 'Cold Grass Leaves', 'Vapour → Dew Drops'] },
      steps: [
        { label: 'Cooling', text: 'Overnight, grass blades lose heat and turn cold.' },
        { label: 'Condense', text: 'Water vapour in cool morning air condenses on the leaf surfaces.' },
        { label: 'Final Answer', text: 'Morning dew forms by condensation of water vapour onto cool leaves.' }
      ],
      distractors: [{ text: 'Dew shoots up from rocks deep underground.', why: 'Dew condenses from moisture in the surrounding air.' }]
    },
    {
      id: 's8_l2_q8', level: 2, tag: 'Conservation · Freshwater',
      question: 'If over 70% of Earth is covered in water, why do we still need to save water?',
      hint: 'Most of it is SALTY ocean water — only a tiny fraction is drinkable freshwater!',
      shape: { type: 'compare_card', leftTitle: 'Oceans (~97%)', rightTitle: 'Freshwater (~3%)', left: 'Salty — not drinkable', right: 'Mostly ice & tiny rivers' },
      steps: [
        { label: 'Ocean Salt', text: 'Most Earth water is salty seawater unsuitable for drinking or crops.' },
        { label: 'Tiny Share', text: 'Only a tiny fraction is accessible freshwater in rivers, lakes, and groundwater.' },
        { label: 'Final Answer', text: 'Usable freshwater is very limited, so conserving it is vital for life.' }
      ],
      distractors: [{ text: 'We can freely drink seawater without treatment.', why: 'High salt content makes seawater unsafe to drink.' }]
    },
    {
      id: 's8_l2_q9', level: 2, tag: 'Steam · Invisible?',
      question: 'Is true water vapour (gas) visible or invisible?',
      hint: 'The white mist above a kettle spout is already tiny condensed droplets!',
      shape: { type: 'compare_card', leftTitle: 'Water Vapour (Gas)', rightTitle: 'White Mist Puff', left: 'Completely invisible', right: 'Condensed droplets' },
      steps: [
        { label: 'Gas State', text: 'Pure water vapour in air is completely invisible.' },
        { label: 'Kettle Clue', text: 'The white cloud you see cools slightly into tiny liquid droplets.' },
        { label: 'Final Answer', text: 'True water vapour is invisible; white "steam" puffs are tiny condensed droplets.' }
      ],
      distractors: [{ text: 'Pure water vapour is bright blue smoke.', why: 'Water vapour is an invisible gas.' }]
    },
    {
      id: 's8_l2_q10', level: 2, tag: 'Precipitation · Forms',
      question: 'Name three forms of precipitation returning water from clouds to Earth.',
      hint: 'Liquid, frozen flakes, and icy pellets!',
      shape: { type: 'hierarchy_tree', root: 'Precipitation', children: ['Rain', 'Snow', 'Hail'] },
      steps: [
        { label: 'Liquid', text: 'Rain falls when temperatures are above freezing.' },
        { label: 'Solid', text: 'Snowflakes and hailstones fall in colder air.' },
        { label: 'Final Answer', text: 'Rain, snow, and hail are the main forms of precipitation.' }
      ],
      distractors: [{ text: 'Evaporation is a form of rainfall.', why: 'Evaporation sends water UP; precipitation brings it DOWN.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's8_l3_q1', level: 3, tag: 'Glass Lid · Condensation Proof',
      question: 'A student puts a cold lid over hot water and sees drops underneath. Another puts ice in a glass and sees drops OUTSIDE. Compare the vapour sources!',
      hint: 'Where did the warm moist air live in each case?',
      shape: { type: 'compare_card', leftTitle: 'Hot Pot Lid (Inside)', rightTitle: 'Iced Glass (Outside)', left: 'From hot water below', right: 'From room air outside' },
      steps: [
        { label: 'Pot Lid', text: 'Hot water evaporates upward → condenses on the COOL underside of the lid.' },
        { label: 'Iced Glass', text: 'Room air vapour hits the COLD outer glass wall → condenses outside.' },
        { label: 'Final Answer', text: 'Pot lid droplets come from the pot’s vapour; iced glass droplets come from room air.' }
      ],
      distractors: [{ text: 'Both sets of drops came from ice leaking out.', why: 'Condensation always forms on the side facing warmer moist air.' }]
    },
    {
      id: 's8_l3_q2', level: 3, tag: 'Fair Test · Evaporation',
      question: 'Design a fair test to prove that WIND increases evaporation.',
      hint: 'Same wet cloth/water dish — one under a fan, one in still air!',
      shape: { type: 'compare_card', leftTitle: 'Setup A (Control)', rightTitle: 'Setup B (Test)', left: 'Still air', right: 'Under moving fan' },
      steps: [
        { label: 'Control', text: 'Keep dish size, water volume, and sunlight/temperature identical.' },
        { label: 'Variable', text: 'Place Dish A in still air and Dish B under a fan.' },
        { label: 'Measure', text: 'Record which dish dries completely first (Dish B!).' },
        { label: 'Final Answer', text: 'Compare identical dishes in still air vs under a fan — fan dries faster.' }
      ],
      distractors: [{ text: 'Put Dish A in a dark fridge and Dish B in hot sun under a fan.', why: 'Changing temperature too ruins the fair test.' }]
    },
    {
      id: 's8_l3_q3', level: 3, tag: 'Desert Cooler · Science',
      question: 'Why does a desert air cooler work GREAT in dry Delhi May heat, but poorly during humid July monsoon?',
      hint: 'Evaporation works fast in dry air and stalls in humid air!',
      shape: { type: 'compare_card', leftTitle: 'Dry May Air', rightTitle: 'Humid July Air', left: 'Fast evap → COOL', right: 'Slow evap → Muggy' },
      steps: [
        { label: 'Mechanism', text: 'Desert coolers cool air by evaporating water off wet straw pads.' },
        { label: 'Dry vs Humid', text: 'Dry air evaporates water fast (strong cooling); humid air slows it sharply.' },
        { label: 'Final Answer', text: 'High monsoon humidity blocks evaporation, stopping the cooler from chilling effectively.' }
      ],
      distractors: [{ text: 'July air has no oxygen.', why: 'It has too much water vapour (high humidity).' }]
    },
    {
      id: 's8_l3_q4', level: 3, tag: 'Mass Conservation',
      question: 'An ice cube of mass 20 g melts completely inside a sealed cup. What is the mass of the liquid water?',
      hint: 'Changing state does NOT create or destroy matter!',
      shape: { type: 'number_box', top: '20 g ice → 20 g water', bottom: 'Mass stays conserved' },
      steps: [
        { label: 'State Change', text: 'Ice turns into liquid water, sealed so nothing escapes.' },
        { label: 'Principle', text: 'Mass stays unchanged during melting.' },
        { label: 'Final Answer', text: 'The liquid water still has a mass of 20 g.' }
      ],
      distractors: [{ text: 'It becomes 40 g because liquid spreads out.', why: 'Shape changes, but mass remains exactly 20 g.' }]
    },
    {
      id: 's8_l3_q5', level: 3, tag: 'Steel vs Clay Pot',
      question: 'Why does water stay cool in a porous clay matka, but stays warm in a sealed steel bottle?',
      hint: 'Can water seep out and evaporate from solid steel?',
      shape: { type: 'compare_card', leftTitle: 'Clay Matka', rightTitle: 'Steel Bottle', left: 'Porous → evaporates', right: 'Non-porous → no evap' },
      steps: [
        { label: 'Clay', text: 'Microscopic pores allow slow seepage → evaporation steals heat.' },
        { label: 'Steel', text: 'Solid steel has zero pores → no evaporative cooling.' },
        { label: 'Final Answer', text: 'Clay cools via evaporation through pores; non-porous steel cannot.' }
      ],
      distractors: [{ text: 'Steel pulls cold air out of the matka.', why: 'Porosity enabling evaporation is the key difference.' }]
    },
    {
      id: 's8_l3_q6', level: 3, tag: 'Drought & Flood · Cycle',
      question: 'How does the same water cycle cause BOTH floods and droughts in different regions?',
      hint: 'Uneven precipitation timing and amount!',
      shape: { type: 'compare_card', leftTitle: 'Too Much Rain', rightTitle: 'No Rain Long Time', left: 'Floods', right: 'Droughts' },
      steps: [
        { label: 'Excess', text: 'Very heavy rainfall in a short time overflows rivers → floods.' },
        { label: 'Deficit', text: 'Prolonged lack of rainfall dries soil and wells → drought.' },
        { label: 'Final Answer', text: 'Uneven distribution of precipitation causes floods when excessive and droughts when scarce.' }
      ],
      distractors: [{ text: 'Droughts happen because water stops existing on Earth.', why: 'Total water stays constant; its local distribution shifts.' }]
    },
    {
      id: 's8_l3_q7', level: 3, tag: 'Mirror in Bathroom',
      question: 'Why does a bathroom mirror turn cloudy after a hot shower, and clear up when a dry fan blows?',
      hint: 'Condensation fogs it; evaporation clears it!',
      shape: { type: 'cycle_ring', stages: ['Hot Steam', 'Condenses on Mirror', 'Fan Blows Air', 'Evaporates Clear'] },
      steps: [
        { label: 'Fogging', text: 'Hot water vapour hits the cooler mirror and condenses into tiny droplets.' },
        { label: 'Clearing', text: 'Dry moving air evaporates those droplets right back into vapour.' },
        { label: 'Final Answer', text: 'Condensation clouds the mirror; evaporation under moving air clears it.' }
      ],
      distractors: [{ text: 'Soap permanently melts the mirror surface.', why: 'It is temporary condensation that evaporates away.' }]
    },
    {
      id: 's8_l3_q8', level: 3, tag: 'Rainwater Harvesting',
      question: 'Give one practical benefit of collecting rooftop rainwater into an underground pit.',
      hint: 'Recharges groundwater and reduces local flooding!',
      shape: { type: 'concept_chain', nodes: ['Rooftop Rain', 'Filter → Recharge Pit', 'Refills Groundwater'] },
      steps: [
        { label: 'Capture', text: 'Instead of running into drains, clean rainwater flows through a filter.' },
        { label: 'Benefit', text: 'It slowly seeps into soil, recharging wells and groundwater.' },
        { label: 'Final Answer', text: 'Rainwater harvesting saves clean freshwater and refills underground water tables.' }
      ],
      distractors: [{ text: 'It turns fresh rainwater salty.', why: 'Rainwater is fresh and boosts groundwater supply.' }]
    },
    {
      id: 's8_l3_q9', level: 3, tag: 'Salt Pan · Solar Evap',
      question: 'How is common table salt recovered from salty seawater on coastal pans?',
      hint: 'Shallow wide ponds + hot sunlight → water evaporates, salt stays!',
      shape: { type: 'concept_chain', nodes: ['Shallow Seawater Pan', 'Sun Evaporates Water', 'Salt Crystals Stay'] },
      steps: [
        { label: 'Setup', text: 'Seawater is trapped in wide shallow pits (huge surface area).' },
        { label: 'Process', text: 'Sunlight evaporates the water over days, leaving solid salt behind.' },
        { label: 'Final Answer', text: 'Large surface area + solar heat evaporate water, leaving behind pure salt.' }
      ],
      distractors: [{ text: 'Salt evaporates into clouds and rains back down.', why: 'Only water evaporates; dissolved salt stays behind.' }]
    },
    {
      id: 's8_l3_q10', level: 3, tag: 'Synthesis · Complete Loop',
      question: 'Trace a single drop of ocean water all the way back to the ocean through 4 state-change steps.',
      hint: 'Liquid ocean → vapour → cloud droplets → rain/river → ocean!',
      shape: { type: 'cycle_ring', stages: ['Ocean (Liquid)', 'Vapour (Gas)', 'Cloud (Drops)', 'Rain → River'] },
      steps: [
        { label: 'Step 1', text: 'Ocean water evaporates under sunlight into invisible gas.' },
        { label: 'Step 2', text: 'Rising vapour cools and condenses into tiny cloud droplets.' },
        { label: 'Step 3', text: 'Droplets merge and fall as rain onto land.' },
        { label: 'Final Answer', text: 'Streams and rivers carry the raindrop back into the ocean — completing the cycle.' }
      ],
      distractors: [{ text: 'Water leaves Earth forever after turning to vapour.', why: 'Gravity and condensation keep Earth’s water recycling continuously.' }]
    }
  ]
};
