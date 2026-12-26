window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['12'] = {
  title: 'Step-by-Step Science · Ch 12 Beyond Earth',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's12_l1_q1', level: 1, tag: 'Stars · Definition',
      question: 'What is a star, and which star is closest to Earth?',
      hint: 'A giant glowing ball of hot gases — shines right in our daytime sky!',
      shape: { type: 'vocab_card', word: 'The Sun', meaning: 'Earth’s closest star' },
      steps: [
        { label: 'Define', text: 'A star is a huge glowing ball of hot gas that produces its own light.' },
        { label: 'Closest One', text: 'The Sun is our nearest star (about 150 million km away).' },
        { label: 'Final Answer', text: 'A star produces its own light; the Sun is the closest star to Earth.' }
      ],
      distractors: [{ text: 'The Moon is a star producing its own heat.', why: 'The Moon reflects sunlight; it is Earth’s natural satellite.' }]
    },
    {
      id: 's12_l1_q2', level: 1, tag: 'Constellations · Meaning',
      question: 'What is a constellation? Name two famous constellations seen from India.',
      hint: 'Star patterns like Saptarishi (Big Dipper) and Orion (Hunter)!',
      shape: { type: 'hierarchy_tree', root: 'Constellations', children: ['Saptarishi (7)', 'Orion (Hunter)', 'Cassiopeia'] },
      steps: [
        { label: 'Define', text: 'A group of stars forming a recognisable pattern in the night sky.' },
        { label: 'Examples', text: 'Saptarishi (Big Dipper / Ursa Major) and Orion.' },
        { label: 'Final Answer', text: 'Recognisable star patterns — e.g., Saptarishi and Orion.' }
      ],
      distractors: [{ text: 'A constellation is a group of clouds during rain.', why: 'Constellations are patterns of distant stars.' }]
    },
    {
      id: 's12_l1_q3', level: 1, tag: 'Pole Star · Dhruva Tara',
      question: 'Which star appears nearly fixed in the North sky and helped travellers navigate?',
      hint: 'Known in India as Dhruva Tara!',
      shape: { type: 'concept_chain', nodes: ['Saptarishi Pointer Stars', 'Follow Straight North', 'Pole Star (Dhruva)'] },
      steps: [
        { label: 'Identify', text: 'The Pole Star (Polaris / Dhruva Tara) lies above Earth’s North Pole axis.' },
        { label: 'Use', text: 'It always marks the North direction in the Northern Hemisphere.' },
        { label: 'Final Answer', text: 'The Pole Star (Dhruva Tara) stays fixed in the North and guides navigation.' }
      ],
      distractors: [{ text: 'The Pole Star rises in the South every minute.', why: 'It appears nearly stationary directly North.' }]
    },
    {
      id: 's12_l1_q4', level: 1, tag: 'Solar System · 8 Planets',
      question: 'List the 8 planets of our Solar System in order from the Sun.',
      hint: 'My Very Educated Mother Just Served Us Noodles!',
      shape: { type: 'timeline_bar', events: [{ year: '1–4', label: 'Inner Rocky' }, { year: 'Belt', label: 'Asteroids' }, { year: '5–8', label: 'Gas/Ice Giants' }], caption: '8 Planets' },
      steps: [
        { label: 'Inner 4 (Rocky)', text: 'Mercury, Venus, Earth, Mars.' },
        { label: 'Outer 4 (Giants)', text: 'Jupiter, Saturn, Uranus, Neptune.' },
        { label: 'Final Answer', text: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' }
      ],
      distractors: [{ text: 'Jupiter is the closest planet to the Sun.', why: 'Mercury is closest; Jupiter is 5th.' }]
    },
    {
      id: 's12_l1_q5', level: 1, tag: 'Planet · Earth',
      question: 'Why is Earth nicknamed the "Blue Planet"?',
      hint: 'What covers over 70% of Earth’s surface?',
      shape: { type: 'vocab_card', word: 'Blue Planet', meaning: '~71% covered in water' },
      steps: [
        { label: 'View from Space', text: 'Vast liquid oceans cover most of Earth’s surface.' },
        { label: 'Colour Clue', text: 'Water reflects blue light, giving Earth its vivid blue glow.' },
        { label: 'Final Answer', text: 'Earth is called the Blue Planet because most of its surface is covered with water.' }
      ],
      distractors: [{ text: 'Because Earth is made of blue ice cream.', why: 'Its vast liquid oceans make it appear blue from space.' }]
    },
    {
      id: 's12_l1_q6', level: 1, tag: 'Planet · Mars',
      question: 'Why is Mars called the "Red Planet"?',
      hint: 'Iron-rich rusty soil covers its surface!',
      shape: { type: 'vocab_card', word: 'Mars', meaning: 'Reddish iron-rich soil' },
      steps: [
        { label: 'Surface', text: 'Mars’s soil contains reddish iron oxide (rust).' },
        { label: 'Appearance', text: 'That dust gives Mars a distinct reddish glow in the night sky.' },
        { label: 'Final Answer', text: 'Reddish soil makes Mars appear red — earning the nickname Red Planet.' }
      ],
      distractors: [{ text: 'Mars is completely covered in fire.', why: 'Mars is actually very cold; its rusty soil looks red.' }]
    },
    {
      id: 's12_l1_q7', level: 1, tag: 'Natural Satellite · Moon',
      question: 'What is Earth’s only natural satellite, and why does it shine?',
      hint: 'The Moon reflects sunlight — it produces NO light of its own!',
      shape: { type: 'concept_chain', nodes: ['Sun Sends Light', 'Reflects Off Moon', 'Shines in Night Sky'] },
      steps: [
        { label: 'Define', text: 'A natural satellite orbits a planet — the Moon orbits Earth.' },
        { label: 'Light Source', text: 'The Moon has no light of its own; it reflects sunlight toward us.' },
        { label: 'Final Answer', text: 'The Moon is Earth’s natural satellite; it shines by reflecting sunlight.' }
      ],
      distractors: [{ text: 'The Moon generates light by nuclear fire like a star.', why: 'Only stars produce their own light; the Moon reflects sunlight.' }]
    },
    {
      id: 's12_l1_q8', level: 1, tag: 'Galaxy · Milky Way',
      question: 'What is the name of the galaxy that contains our Solar System?',
      hint: 'Known as Akash Ganga in India!',
      shape: { type: 'vocab_card', word: 'Milky Way', meaning: 'Akash Ganga · our galaxy' },
      steps: [
        { label: 'Scale', text: 'A galaxy holds billions of stars held together by gravity.' },
        { label: 'Name', text: 'Our Solar System lives inside the Milky Way Galaxy (Akash Ganga).' },
        { label: 'Final Answer', text: 'Our Solar System belongs to the Milky Way Galaxy (Akash Ganga).' }
      ],
      distractors: [{ text: 'We live inside the asteroid belt galaxy.', why: 'Our home galaxy is the Milky Way.' }]
    },
    {
      id: 's12_l1_q9', level: 1, tag: 'Smallest & Largest Planets',
      question: 'Name the SMALLEST and the LARGEST planets in our Solar System.',
      hint: 'Closest inner rock vs. giant 5th planet!',
      shape: { type: 'compare_card', leftTitle: 'Smallest', rightTitle: 'Largest', left: 'Mercury', right: 'Jupiter' },
      steps: [
        { label: 'Smallest', text: 'Mercury is the smallest planet (and closest to the Sun).' },
        { label: 'Largest', text: 'Jupiter is the largest planet — a huge gas giant.' },
        { label: 'Final Answer', text: 'Smallest: Mercury · Largest: Jupiter.' }
      ],
      distractors: [{ text: 'Smallest: Saturn · Largest: Earth.', why: 'Mercury is smallest; Jupiter is largest.' }]
    },
    {
      id: 's12_l1_q10', level: 1, tag: 'Asteroids · Belt',
      question: 'Between which two planets does the main Asteroid Belt lie?',
      hint: 'Right between the rocky inner planets and giant outer planets!',
      shape: { type: 'concept_chain', nodes: ['Mars (4th)', 'Asteroid Belt (Rocks)', 'Jupiter (5th)'] },
      steps: [
        { label: 'What', text: 'Asteroids are small rocky objects orbiting the Sun.' },
        { label: 'Where', text: 'Most orbit in the Asteroid Belt between Mars and Jupiter.' },
        { label: 'Final Answer', text: 'The Asteroid Belt lies between Mars and Jupiter.' }
      ],
      distractors: [{ text: 'Between Earth and the Moon.', why: 'The main belt lies between Mars and Jupiter.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's12_l2_q1', level: 2, tag: 'Star vs Planet',
      question: 'Give TWO clear differences between a star and a planet in the night sky.',
      hint: 'Twinkling + own light vs steady glow + reflected sunlight!',
      shape: { type: 'compare_card', leftTitle: 'Star', rightTitle: 'Planet', left: 'Own light · twinkles', right: 'Reflects · steady' },
      steps: [
        { label: 'Light', text: 'Stars make their own light; planets only reflect sunlight.' },
        { label: 'Sky View', text: 'Stars twinkle due to air turbulence; planets shine steadily and shift position.' },
        { label: 'Final Answer', text: 'Stars emit light and twinkle; planets reflect sunlight and shine steadily.' }
      ],
      distractors: [{ text: 'Planets produce brighter light than the Sun.', why: 'Planets only reflect sunlight.' }]
    },
    {
      id: 's12_l2_q2', level: 2, tag: 'Hottest Planet · Venus Trap',
      question: 'Mercury is closest to the Sun, yet VENUS is hotter. Why?',
      hint: 'Venus has a super thick CO₂ atmosphere trapping heat!',
      shape: { type: 'concept_chain', nodes: ['Thick CO₂ Blanket', 'Traps Solar Heat', 'Venus = Hottest Planet!'] },
      steps: [
        { label: 'Compare', text: 'Mercury has almost no atmosphere, so heat escapes quickly.' },
        { label: 'Greenhouse Trap', text: 'Venus’s thick CO₂ atmosphere traps heat tightly like a blanket.' },
        { label: 'Final Answer', text: 'Venus’s dense heat-trapping atmosphere makes it hotter than Mercury.' }
      ],
      distractors: [{ text: 'Venus is closer to the Sun than Mercury.', why: 'Mercury is closer, but Venus traps much more heat.' }]
    },
    {
      id: 's12_l2_q3', level: 2, tag: 'Comets · Tail',
      question: 'What is a comet made of, and why does it grow a glowing tail near the Sun?',
      hint: 'Icy snowball + dust — solar heat turns ice into glowing gas tail!',
      shape: { type: 'concept_chain', nodes: ['Ice + Rock + Dust', 'Approaches Hot Sun', 'Glowing Tail Streams!'] },
      steps: [
        { label: 'Composition', text: 'Comets are frozen balls of ice, dust, and rock orbiting the Sun.' },
        { label: 'Near Sun', text: 'Sun’s heat evaporates ice into a bright glowing gas tail pointing away from the Sun.' },
        { label: 'Final Answer', text: 'Solar heat vaporises a comet’s ice near the Sun, forming its long glowing tail.' }
      ],
      distractors: [{ text: 'Comets are burning electric rockets.', why: 'They are icy bodies glowing when heated by the Sun.' }]
    },
    {
      id: 's12_l2_q4', level: 2, tag: 'Finding Pole Star',
      question: 'How can you spot the Pole Star (Dhruva Tara) at night using Saptarishi (Big Dipper)?',
      hint: 'Extend a straight line through the two front "pointer" stars!',
      shape: { type: 'concept_chain', nodes: ['Spot Saptarishi', 'Two Front Stars', 'Extend 5× → Pole Star'] },
      steps: [
        { label: 'Step 1', text: 'Locate the 7 bright stars of Saptarishi (scoop/kite shape).' },
        { label: 'Step 2', text: 'Draw an imaginary line through the two outer "pointer" stars northward.' },
        { label: 'Step 3', text: 'Extend it ~5× their gap to land right on the Pole Star.' },
        { label: 'Final Answer', text: 'Follow the line through Saptarishi’s two pointer stars straight North to Dhruva Tara.' }
      ],
      distractors: [{ text: 'Look straight down at the ground near your shoes.', why: 'Saptarishi’s pointer stars line directly up with the Pole Star.' }]
    },
    {
      id: 's12_l2_q5', level: 2, tag: 'Sun Size Illusion',
      question: 'Many stars are much BIGGER than the Sun. Why does our Sun look huge and bright while they look like tiny dots?',
      hint: 'Think of distance — a nearby lamp vs. a distant bonfire!',
      shape: { type: 'compare_card', leftTitle: 'The Sun', rightTitle: 'Other Stars', left: 'Very close (150M km)', right: 'Trillions of km away' },
      steps: [
        { label: 'Distance Fact', text: 'The Sun is our closest star; other stars are unimaginably farther away.' },
        { label: 'Perspective', text: 'Faraway objects look tiny and faint even if physically huge.' },
        { label: 'Final Answer', text: 'Other stars look like tiny points strictly because they are extremely far away.' }
      ],
      distractors: [{ text: 'Every other star is smaller than a football.', why: 'Many distant stars are vastly larger than our Sun.' }]
    },
    {
      id: 's12_l2_q6', level: 2, tag: 'Saturn · Rings',
      question: 'Which famous planet is encircled by bright, wide icy rings?',
      hint: '6th planet from the Sun — ring planet!',
      shape: { type: 'vocab_card', word: 'Saturn', meaning: 'Famous icy ring system' },
      steps: [
        { label: 'Identify', text: 'Saturn is the 6th planet and second-largest gas giant.' },
        { label: 'Ring Detail', text: 'Its dazzling rings are made of countless pieces of ice and rock.' },
        { label: 'Final Answer', text: 'Saturn is famous for its bright rings of ice and rock.' }
      ],
      distractors: [{ text: 'Mercury has the biggest rings in the Solar System.', why: 'Saturn’s icy rings are the brightest and widest.' }]
    },
    {
      id: 's12_l2_q7', level: 2, tag: 'Moon Time · Orbit',
      question: 'About how many days does the Moon take to complete one orbit around Earth?',
      hint: 'Just under 1 month — ~27 days!',
      shape: { type: 'number_box', top: '~27 days', bottom: '1 Moon orbit' },
      steps: [
        { label: 'Recall', text: 'The Moon revolves around Earth roughly once every 27 days.' },
        { label: 'Link', text: 'That steady cycle inspired lunar months and calendars.' },
        { label: 'Final Answer', text: 'The Moon takes about 27 days to orbit Earth once.' }
      ],
      distractors: [{ text: 'It takes 365 days like Earth around the Sun.', why: 'Earth orbits the Sun in 365 days; the Moon orbits Earth in ~27 days.' }]
    },
    {
      id: 's12_l2_q8', level: 2, tag: 'Inner vs Outer Planets',
      question: 'Compare the 4 inner planets (Mercury–Mars) with the 4 outer planets (Jupiter–Neptune).',
      hint: 'Small & rocky vs. giant & gaseous/icy!',
      shape: { type: 'compare_card', leftTitle: 'Inner (1–4)', rightTitle: 'Outer (5–8)', left: 'Small & rocky', right: 'Huge gas/ice giants' },
      steps: [
        { label: 'Inner 4', text: 'Mercury, Venus, Earth, Mars — smaller, dense, rocky surfaces.' },
        { label: 'Outer 4', text: 'Jupiter, Saturn, Uranus, Neptune — giant, mostly gases/ices with rings.' },
        { label: 'Final Answer', text: 'Inner planets are small & rocky; outer planets are huge gas/ice giants.' }
      ],
      distractors: [{ text: 'Inner planets are made entirely of frozen gas.', why: 'The inner 4 are rocky terrestrial planets.' }]
    },
    {
      id: 's12_l2_q9', level: 2, tag: 'Light Pollution',
      question: 'Why can you see far MORE stars from a dark village terrace than from a bright city street?',
      hint: 'City streetlights wash out faint starlight (light pollution)!',
      shape: { type: 'concept_chain', nodes: ['Bright City Lights', 'Glow Masks Faint Stars', 'Dark Sky Shows All!'] },
      steps: [
        { label: 'City Issue', text: 'Artificial streetlights and smog scatter glare across the night sky.' },
        { label: 'Village View', text: 'Dark, clean skies let faint constellations and the Milky Way stand out.' },
        { label: 'Final Answer', text: 'Light pollution and haze in cities hide faint stars seen clearly in dark villages.' }
      ],
      distractors: [{ text: 'Stars turn themselves off above cities.', why: 'City glare simply hides faint starlight from our eyes.' }]
    },
    {
      id: 's12_l2_q10', level: 2, tag: 'Chandrayaan · India',
      question: 'What did India’s Chandrayaan-3 mission achieve on the Moon in 2023?',
      hint: 'Historic soft landing near the Moon’s South Pole!',
      shape: { type: 'concept_chain', nodes: ['Chandrayaan-3', 'Soft Landing', 'Moon’s South Pole!'] },
      steps: [
        { label: 'Mission', text: 'ISRO launched Chandrayaan-3 (Vikram lander + Pragyan rover).' },
        { label: 'Milestone', text: 'India became the first nation to soft-land near the lunar South Pole.' },
        { label: 'Final Answer', text: 'Chandrayaan-3 safely landed near the Moon’s South Pole to study lunar soil and ice clues.' }
      ],
      distractors: [{ text: 'It landed directly on the surface of the Sun.', why: 'Chandrayaan-3 explored the Moon’s South Pole region.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's12_l3_q1', level: 3, tag: 'Scale Hierarchy',
      question: 'Arrange from SMALLEST to LARGEST: Solar System, Earth, Milky Way Galaxy, Universe.',
      hint: 'Planet → Star System → Galaxy → Everything!',
      shape: { type: 'timeline_bar', events: [{ year: '1', label: 'Earth' }, { year: '2', label: 'Solar Sys' }, { year: '3', label: 'Milky Way' }], caption: '→ Universe (largest)' },
      steps: [
        { label: 'Smallest', text: 'Earth (one planet).' },
        { label: 'Next', text: 'Solar System (Sun + 8 planets).' },
        { label: 'Huge', text: 'Milky Way Galaxy (billions of stars).' },
        { label: 'Largest', text: 'Universe (billions of galaxies).' }
      ],
      distractors: [{ text: 'Milky Way < Solar System < Earth.', why: 'A planet sits inside a solar system inside a galaxy inside the universe.' }]
    },
    {
      id: 's12_l3_q2', level: 3, tag: 'Why Life on Earth?',
      question: 'State THREE conditions that make Earth uniquely suited for life compared to Mars or Mercury.',
      hint: 'Right distance (liquid water), breathable air/atmosphere, protective ozone!',
      shape: { type: 'hierarchy_tree', root: 'Life on Earth', children: ['Liquid Water', 'Mild Temp', 'O₂ Atmosphere'] },
      steps: [
        { label: 'Distance', text: 'Right distance from the Sun keeps temperatures mild for liquid water.' },
        { label: 'Air & Shield', text: 'Atmosphere supplies oxygen and shields us from harmful radiation/meteoroids.' },
        { label: 'Final Answer', text: 'Liquid water + right temperature + oxygen-rich protective atmosphere sustain life.' }
      ],
      distractors: [{ text: 'Earth has zero atmosphere and stays at 500 °C.', why: 'Those harsh conditions describe barren planets, not Earth.' }]
    },
    {
      id: 's12_l3_q3', level: 3, tag: 'Daytime Stars Puzzle',
      question: 'Where do all the night-sky stars go during the daytime?',
      hint: 'They stay right there — the bright Sun scatters sunlight in our sky!',
      shape: { type: 'concept_chain', nodes: ['Stars Stay in Sky', 'Sun Glare Overpowers', 'Visible Again at Dusk'] },
      steps: [
        { label: 'Fact', text: 'Stars remain in the sky both day and night.' },
        { label: 'Reason Hidden', text: 'Scattered blue sunlight makes the daytime sky too bright to spot faint stars.' },
        { label: 'Final Answer', text: 'Stars are still there during the day; bright sunlight simply hides them from view.' }
      ],
      distractors: [{ text: 'Stars hide behind mountains every morning.', why: 'They shine continuously — just masked by daylight glare.' }]
    },
    {
      id: 's12_l3_q4', level: 3, tag: 'Distance Unit · Light Year',
      question: 'Why do astronomers talk about space distances in huge units instead of metres or cm?',
      hint: 'Even our closest star (Sun) is ~150 million km away!',
      shape: { type: 'concept_chain', nodes: ['Vast Cosmic Gaps', 'km Numbers Too Giant', 'Use Astronomical Units'] },
      steps: [
        { label: 'Scale Issue', text: 'Distances to stars need trillions of kilometres — clumsy to write in metres.' },
        { label: 'Solution', text: 'Astronomers use Astronomical Units (AU) and Light-Years for giant cosmic gaps.' },
        { label: 'Final Answer', text: 'Cosmic distances are enormous, so giant units like AU and light-years keep numbers readable.' }
      ],
      distractors: [{ text: 'Because stars are only 5 metres above rooftops.', why: 'Space distances span millions to trillions of kilometres.' }]
    },
    {
      id: 's12_l3_q5', level: 3, tag: 'Morning & Evening Star',
      question: 'Why is Venus called the "Morning Star" or "Evening Star" even though it is a PLANET?',
      hint: 'It shines very brightly near sunrise/sunset right before stars appear!',
      shape: { type: 'concept_chain', nodes: ['Thick Reflective Clouds', 'Shines Bright at Dusk/Dawn', 'Actually a Planet!'] },
      steps: [
        { label: 'Appearance', text: 'Venus’s thick clouds reflect huge sunlight, making it the brightest night object after the Moon.' },
        { label: 'Nickname', text: 'Spotted near the horizon at dawn or dusk, people called it the Morning/Evening Star.' },
        { label: 'Final Answer', text: 'Venus reflects sunlight brightly at dawn/dusk, earning a nickname even though it is a planet.' }
      ],
      distractors: [{ text: 'Venus explodes into a new star every sunset.', why: 'Venus is a rocky planet reflecting sunlight.' }]
    },
    {
      id: 's12_l3_q6', level: 3, tag: 'Pole Star · Southern Sky',
      question: 'Why can travellers in Australia (Southern Hemisphere) NOT see our Pole Star (Dhruva Tara)?',
      hint: 'The solid body of Earth blocks the view straight North!',
      shape: { type: 'concept_chain', nodes: ['Pole Star Above N Pole', 'Australia in South', 'Earth Curves in Between'] },
      steps: [
        { label: 'Position', text: 'Polaris sits directly above Earth’s North Pole.' },
        { label: 'Line of Sight', text: 'Earth’s spherical shape blocks Polaris below the horizon for southern observers.' },
        { label: 'Final Answer', text: 'Earth’s curvature hides the North Pole Star from the Southern Hemisphere.' }
      ],
      distractors: [{ text: 'The Pole Star flies away only over Australia.', why: 'Line of sight from Earth’s curved sphere hides Polaris southward.' }]
    },
    {
      id: 's12_l3_q7', level: 3, tag: 'Orion → Sirius Link',
      question: 'Which brightest star in the entire night sky can you locate using Orion’s 3-star belt?',
      hint: 'Starts with S — the Dog Star!',
      shape: { type: 'concept_chain', nodes: ['Orion’s 3 Belt Stars', 'Follow Line Down-Left', 'Sirius (Brightest Star)'] },
      steps: [
        { label: 'Anchor', text: 'Spot the three bright straight stars forming Orion’s belt.' },
        { label: 'Trace', text: 'Extend that line straight eastward to reach the dazzling star Sirius.' },
        { label: 'Final Answer', text: 'Sirius — the brightest star in the night sky — lies along Orion’s belt line.' }
      ],
      distractors: [{ text: 'Extending Orion’s belt lands on Jupiter every night.', why: 'Planets move; Sirius is a fixed bright star aligned with Orion’s belt.' }]
    },
    {
      id: 's12_l3_q8', level: 3, tag: 'Pluto Classification',
      question: 'Why is Pluto now classified as a "dwarf planet" rather than one of the 8 major planets?',
      hint: 'It is very small and shares its orbital zone with other icy objects.',
      shape: { type: 'compare_card', leftTitle: 'Major Planet (8)', rightTitle: 'Dwarf Planet', left: 'Cleared its orbit', right: 'Shares orbit zone' },
      steps: [
        { label: '2006 Rule', text: 'The IAU defined planets as spherical bodies orbiting the Sun that clear their orbital path.' },
        { label: 'Pluto', text: 'Pluto is spherical and orbits the Sun, but shares its icy region with similar bodies.' },
        { label: 'Final Answer', text: 'Pluto is a dwarf planet because it has not cleared other icy bodies from its orbit.' }
      ],
      distractors: [{ text: 'Pluto vanished completely from the Solar System.', why: 'Pluto still orbits the Sun far beyond Neptune.' }]
    },
    {
      id: 's12_l3_q9', level: 3, tag: 'Artificial vs Natural Satellite',
      question: 'Compare Earth’s Moon with an ISRO weather/communication satellite.',
      hint: 'One formed naturally; the other was built and launched by humans!',
      shape: { type: 'compare_card', leftTitle: 'Natural (Moon)', rightTitle: 'Artificial (INSAT)', left: 'Formed by nature', right: 'Built by humans' },
      steps: [
        { label: 'Natural', text: 'The Moon naturally orbits Earth and drives ocean tides.' },
        { label: 'Artificial', text: 'Human-made satellites orbit Earth for weather, GPS, TV, and communication.' },
        { label: 'Final Answer', text: 'Moon = natural satellite; INSAT/GPS = artificial satellites built by humans.' }
      ],
      distractors: [{ text: 'The Moon was launched by a rocket last year.', why: 'The Moon is a natural satellite billions of years old.' }]
    },
    {
      id: 's12_l3_q10', level: 3, tag: 'Synthesis · Big Picture',
      question: 'How does studying "Beyond Earth" help everyday life right here on our planet?',
      hint: 'Weather forecasts, cyclone warnings, maps/GPS, and protecting our fragile home!',
      shape: { type: 'hierarchy_tree', root: 'Space Helps Earth', children: ['Cyclone Alerts', 'GPS & Maps', 'Protect Our Home'] },
      steps: [
        { label: 'Satellites', text: 'Weather satellites warn coastlines early before cyclones strike.' },
        { label: 'Navigation', text: 'Space signals power GPS, phones, TV, and rescue missions.' },
        { label: 'Final Answer', text: 'Space science powers weather safety, communication, and teaches us to cherish Earth.' }
      ],
      distractors: [{ text: 'Space research has zero benefit to people on Earth.', why: 'Satellites, GPS, and storm warnings save lives every day.' }]
    }
  ]
};
