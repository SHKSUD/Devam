window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['4'] = {
  title: 'Step-by-Step Science · Ch 4 Exploring Magnets',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's4_l1_q1', level: 1, tag: 'Materials · Magnetic',
      question: 'Which three common metals are attracted by a magnet?',
      hint: 'Remember I–N–C (Iron, Nickel, Cobalt).',
      shape: { type: 'hierarchy_tree', root: 'Magnetic Materials', children: ['Iron', 'Nickel', 'Cobalt'] },
      steps: [
        { label: 'Core Trio', text: 'Iron (steel clips/nails), Nickel, and Cobalt.' },
        { label: 'Rule', text: 'Materials pulled by a magnet are called magnetic materials.' },
        { label: 'Final Answer', text: 'Iron, Nickel, and Cobalt are the three common magnetic metals.' }
      ],
      distractors: [{ text: 'Wood, plastic, and copper are strongly attracted to magnets.', why: 'They are non-magnetic materials.' }]
    },
    {
      id: 's4_l1_q2', level: 1, tag: 'Materials · Non-Magnetic',
      question: 'Sort these into magnetic vs non-magnetic: iron nail, rubber eraser, glass marble, steel spoon.',
      hint: 'Anything made of iron/steel sticks; rubber and glass do not.',
      shape: { type: 'compare_card', leftTitle: 'Magnetic', rightTitle: 'Non-Magnetic', left: 'Iron nail, steel', right: 'Eraser, glass' },
      steps: [
        { label: 'Magnetic', text: 'Iron nail and steel spoon contain iron → attracted.' },
        { label: 'Non-Magnetic', text: 'Rubber eraser and glass marble → not attracted.' },
        { label: 'Final Answer', text: 'Magnetic: iron nail, steel spoon. Non-magnetic: eraser, glass marble.' }
      ],
      distractors: [{ text: 'Rubber eraser and glass marble stick to magnets.', why: 'Only iron, nickel, and cobalt are magnetic.' }]
    },
    {
      id: 's4_l1_q3', level: 1, tag: 'Poles · Location',
      question: 'Where is the magnetic pull of a bar magnet the STRONGEST?',
      hint: 'Dip a bar magnet in iron filings — where do most filings clump?',
      shape: { type: 'compare_card', leftTitle: 'At the Ends (Poles)', rightTitle: 'At the Centre', left: 'Strongest pull', right: 'Weakest pull' },
      steps: [
        { label: 'Observe', text: 'Iron filings gather thickly at the two ends of a bar magnet.' },
        { label: 'Name Ends', text: 'These ends are called the North (N) and South (S) poles.' },
        { label: 'Final Answer', text: 'Magnetic force is strongest at the two poles (ends) of a magnet.' }
      ],
      distractors: [{ text: 'Magnetic force is strongest exactly in the middle.', why: 'Almost no iron filings cling to the middle of a bar magnet.' }]
    },
    {
      id: 's4_l1_q4', level: 1, tag: 'Poles · Law of Attraction',
      question: 'What happens when the North pole of one magnet meets the South pole of another?',
      hint: 'Opposite poles pull together!',
      shape: { type: 'concept_chain', nodes: ['N Pole + S Pole', 'Unlike Poles', 'ATTRACT (Pull)'] },
      steps: [
        { label: 'Identify Poles', text: 'North (N) and South (S) are opposite (unlike) poles.' },
        { label: 'Apply Law', text: 'Unlike poles always attract each other.' },
        { label: 'Final Answer', text: 'Opposite poles (N and S) attract each other.' }
      ],
      distractors: [{ text: 'North and South poles push each other away.', why: 'Only like poles (N–N or S–S) repel.' }]
    },
    {
      id: 's4_l1_q5', level: 1, tag: 'Poles · Law of Repulsion',
      question: 'What happens when two North poles (N and N) are brought close together?',
      hint: 'Same poles fight and push apart!',
      shape: { type: 'concept_chain', nodes: ['N Pole + N Pole', 'Like Poles', 'REPEL (Push)'] },
      steps: [
        { label: 'Identify Poles', text: 'Two North poles are like (similar) poles.' },
        { label: 'Apply Law', text: 'Like poles repel each other.' },
        { label: 'Final Answer', text: 'Two North poles repel (push away from) each other.' }
      ],
      distractors: [{ text: 'Two North poles snap tightly together.', why: 'Like poles always repel.' }]
    },
    {
      id: 's4_l1_q6', level: 1, tag: 'Direction · Compass',
      question: 'In which direction does a freely suspended bar magnet always come to rest?',
      hint: 'Think of how sailors find directions at sea!',
      shape: { type: 'concept_chain', nodes: ['Freely Suspended', 'Rotates Smoothly', 'Aligns North–South'] },
      steps: [
        { label: 'Observation', text: 'Tie a bar magnet by thread at its centre and let it settle.' },
        { label: 'Result', text: 'One end points North; the other points South every single time.' },
        { label: 'Final Answer', text: 'A freely suspended magnet always aligns along the North–South direction.' }
      ],
      distractors: [{ text: 'It always rests in the East–West direction.', why: 'Magnets align along Earth’s North–South axis.' }]
    },
    {
      id: 's4_l1_q7', level: 1, tag: 'Shapes · Magnets',
      question: 'Name three common shapes of man-made magnets.',
      hint: 'Bar, horseshoe (U-shape), ring, or cylindrical.',
      shape: { type: 'hierarchy_tree', root: 'Magnet Shapes', children: ['Bar Magnet', 'Horseshoe (U)', 'Ring / Disc'] },
      steps: [
        { label: 'Shape 1–2', text: 'Bar magnet (rectangular) and Horseshoe (U-shaped) magnet.' },
        { label: 'Shape 3', text: 'Ring magnet (used in speakers) or cylindrical magnet.' },
        { label: 'Final Answer', text: 'Bar, horseshoe, and ring magnets are common artificial magnet shapes.' }
      ],
      distractors: [{ text: 'Only round rocks can be magnets.', why: 'Artificial magnets are shaped into bars, rings, discs, and U-shapes.' }]
    },
    {
      id: 's4_l1_q8', level: 1, tag: 'Natural Magnet · Lodestone',
      question: 'What is the naturally occurring magnetic rock discovered in ancient times called?',
      hint: 'Known as magnetite or ______stone.',
      shape: { type: 'vocab_card', word: 'Lodestone', meaning: 'Natural magnet (magnetite)' },
      steps: [
        { label: 'Recall', text: 'Ancient people found rocks that attracted small iron pieces.' },
        { label: 'Name', text: 'This natural iron-ore magnet is called Lodestone (magnetite).' },
        { label: 'Final Answer', text: 'The natural magnet rock is called Lodestone (magnetite).' }
      ],
      distractors: [{ text: 'It is called chalkstone.', why: 'Chalk is non-magnetic; lodestone is natural magnetite.' }]
    },
    {
      id: 's4_l1_q9', level: 1, tag: 'Poles · Always Pairs',
      question: 'If you break a bar magnet in half, how many poles does each piece have?',
      hint: 'You can NEVER isolate a single North or South pole!',
      shape: { type: 'concept_chain', nodes: ['Break [N | S]', 'Two Smaller Bars', '[N | S] and [N | S]'] },
      steps: [
        { label: 'Misconception Check', text: 'People think N goes left and S goes right separately — wrong!' },
        { label: 'Real Physics', text: 'Every broken piece immediately becomes a full magnet with both N and S poles.' },
        { label: 'Final Answer', text: 'Each broken piece has 2 poles (one North and one South).' }
      ],
      distractors: [{ text: 'One half has only a North pole and the other only South.', why: 'Magnetic poles ALWAYS exist in North–South pairs.' }]
    },
    {
      id: 's4_l1_q10', level: 1, tag: 'Daily Uses · Magnets',
      question: 'Give two everyday devices that use magnets.',
      hint: 'Fridge doors, compasses, speakers, pencil box clasps.',
      shape: { type: 'hierarchy_tree', root: 'Uses of Magnets', children: ['Compass', 'Fridge Door', 'Speakers'] },
      steps: [
        { label: 'Use 1', text: 'Magnetic compass helps travellers and sailors find North.' },
        { label: 'Use 2', text: 'Refrigerator doors and pencil boxes use magnets to snap shut cleanly.' },
        { label: 'Final Answer', text: 'Compasses, fridge door seals, and speakers all use magnets.' }
      ],
      distractors: [{ text: 'Magnets are used inside wooden spoons to stir soup.', why: 'Wooden spoons do not contain magnets.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's4_l2_q1', level: 2, tag: 'Sure Test · Repulsion',
      question: 'Why is REPULSION (not attraction) called the sure test of magnetism?',
      hint: 'An unmagnetised iron bar can also be attracted by a magnet!',
      shape: { type: 'compare_card', leftTitle: 'Attraction', rightTitle: 'Repulsion', left: 'Iron OR magnet', right: 'ONLY two magnets' },
      steps: [
        { label: 'Attraction Trap', text: 'A magnet attracts both an opposite pole AND a plain iron piece.' },
        { label: 'Repulsion Proof', text: 'Only another magnet can push away (repel) a magnet’s pole.' },
        { label: 'Final Answer', text: 'Repulsion proves both objects are magnets, whereas attraction happens with plain iron too.' }
      ],
      distractors: [{ text: 'Because magnets never attract iron.', why: 'Magnets strongly attract iron, which is why attraction alone cannot distinguish iron from a magnet.' }]
    },
    {
      id: 's4_l2_q2', level: 2, tag: 'Lab ID · 3 Bars',
      question: 'You have two identical-looking grey bars: one is a magnet, one is plain iron. Find which is which without any other tool.',
      hint: 'Touch one bar’s END to the other bar’s MIDDLE!',
      shape: { type: 'concept_chain', nodes: ['Touch End to Middle', 'Strong Pull = Magnet Bar', 'Weak Pull = Iron Bar'] },
      steps: [
        { label: 'Key Fact', text: 'A magnet is strong at its ends and very weak in its middle.' },
        { label: 'Test', text: 'Touch Bar A’s end to Bar B’s middle.' },
        { label: 'Decide', text: 'Strong pull → A is the magnet. No/weak pull → B is the magnet!' },
        { label: 'Final Answer', text: 'If Bar A’s end pulls strongly at Bar B’s middle, A is the magnet; if not, B is the magnet.' }
      ],
      distractors: [{ text: 'Colour the bars red and blue.', why: 'Painting does not test which bar is magnetic.' }]
    },
    {
      id: 's4_l2_q3', level: 2, tag: 'Compass · How It Works',
      question: 'Why is the needle of a magnetic compass kept inside a glass box with a non-magnetic (brass/plastic) case?',
      hint: 'An iron case would disturb and attract the needle!',
      shape: { type: 'concept_chain', nodes: ['Tiny Magnetic Needle', 'Brass/Plastic Case', 'Points True North'] },
      steps: [
        { label: 'Problem', text: 'Nearby iron attracts the compass needle away from true North.' },
        { label: 'Design', text: 'A brass or plastic case prevents magnetic interference; glass lets us read it.' },
        { label: 'Final Answer', text: 'A non-magnetic case stops the dial from pulling the needle off North–South.' }
      ],
      distractors: [{ text: 'To make the compass heavier like a brick.', why: 'It prevents magnetic interference with the needle.' }]
    },
    {
      id: 's4_l2_q4', level: 2, tag: 'Care · Losing Magnetism',
      question: 'Name THREE actions that can make a magnet lose its magnetic strength.',
      hint: 'Think Heat, Hammer, Drop (H–H–D).',
      shape: { type: 'hierarchy_tree', root: 'Magnet Loses Power', children: ['Heating', 'Hammering', 'Dropping'] },
      steps: [
        { label: 'Action 1', text: 'Heating a magnet strongly destroys its internal alignment.' },
        { label: 'Action 2–3', text: 'Hammering or repeatedly dropping it from a height weakens it.' },
        { label: 'Final Answer', text: 'Heating, hammering, and dropping repeatedly cause a magnet to lose strength.' }
      ],
      distractors: [{ text: 'Wrapping a magnet in dry cotton cloth weakens it.', why: 'Dry cloth does not demagnetise a magnet.' }]
    },
    {
      id: 's4_l2_q5', level: 2, tag: 'Storage · Keepers',
      question: 'How should two bar magnets be stored safely to keep their magnetism strong?',
      hint: 'Opposite poles side by side, wooden spacer between, iron keepers at ends.',
      shape: { type: 'compare_card', leftTitle: 'Pair Orientation', rightTitle: 'End Protectors', left: 'N–S opposite sides', right: 'Soft iron keepers' },
      steps: [
        { label: 'Pairing', text: 'Place bar magnets in pairs with unlike poles (N beside S) on the same side.' },
        { label: 'Keepers', text: 'Separate them with a strip of wood and place soft iron keepers across both ends.' },
        { label: 'Final Answer', text: 'Store in pairs with unlike poles opposite, separated by wood, with soft iron keepers on ends.' }
      ],
      distractors: [{ text: 'Drop them loosely in a hot box beside mobile phones.', why: 'Heat and loose banging weaken magnets and can harm electronics.' }]
    },
    {
      id: 's4_l2_q6', level: 2, tag: 'Making a Magnet',
      question: 'Outline the stroke method to turn an iron needle into a temporary magnet.',
      hint: 'Stroke with ONE pole of a magnet in ONE direction only — 30–40 times.',
      shape: { type: 'cycle_ring', stages: ['Place Needle Flat', 'Stroke 1 Way', 'Lift & Return', 'Repeat 30×'] },
      steps: [
        { label: 'Position', text: 'Keep the iron needle flat on a wooden table.' },
        { label: 'Stroke Rule', text: 'Rub one pole of a bar magnet from one end to the other, LIFT, and return.' },
        { label: 'Repeat', text: 'Repeat 30–40 times in the SAME direction, then test with pins.' },
        { label: 'Final Answer', text: 'Stroke the needle 30–40 times with one pole in a single direction, lifting on the return.' }
      ],
      distractors: [{ text: 'Rub back and forth randomly like brushing teeth.', why: 'Rubbing both ways cancels out the magnetic alignment.' }]
    },
    {
      id: 's4_l2_q7', level: 2, tag: 'Separation · Practical Use',
      question: 'A carpenter accidentally drops iron nails into a bucket of sawdust. How can she recover them quickly?',
      hint: 'Pass a strong magnet through the mixture!',
      shape: { type: 'concept_chain', nodes: ['Nails + Sawdust', 'Move Magnet Over', 'Iron Nails Stick!'] },
      steps: [
        { label: 'Property', text: 'Iron nails are magnetic; sawdust is non-magnetic.' },
        { label: 'Action', text: 'Move a strong bar magnet across the sawdust mixture.' },
        { label: 'Final Answer', text: 'The magnet attracts all iron nails cleanly out of the sawdust.' }
      ],
      distractors: [{ text: 'Add water and boil the sawdust.', why: 'Magnetic separation is fast, clean, and dry.' }]
    },
    {
      id: 's4_l2_q8', level: 2, tag: 'Pass Through · Non-Magnetic',
      question: 'Will a magnet still attract a steel paperclip through a sheet of cardboard or glass?',
      hint: 'Yes! Magnetic force passes right through thin non-magnetic barriers.',
      shape: { type: 'concept_chain', nodes: ['Magnet Below', 'Cardboard / Glass', 'Clip Still Moves!'] },
      steps: [
        { label: 'Test', text: 'Hold a paperclip on top of cardboard and move a magnet underneath.' },
        { label: 'Observe', text: 'The clip follows the magnet smoothly — magnetic field passes through.' },
        { label: 'Final Answer', text: 'Yes, magnetic force acts through thin non-magnetic materials like paper, cardboard, and glass.' }
      ],
      distractors: [{ text: 'Paper completely blocks all magnetic force.', why: 'Thin non-magnetic barriers do not stop magnetism.' }]
    },
    {
      id: 's4_l2_q9', level: 2, tag: 'Direction Deduction',
      question: 'You are facing the North end of a compass needle. Which direction is directly to your RIGHT?',
      hint: 'Stand facing North: East is on your right, West on your left!',
      shape: { type: 'hierarchy_tree', root: 'Facing North', children: ['Left = West', 'Back = South', 'Right = East'] },
      steps: [
        { label: 'Anchor', text: 'Compass needle points North straight ahead.' },
        { label: 'Map Turn', text: 'Clockwise 90° from North brings you to East.' },
        { label: 'Final Answer', text: 'East is directly to your right (West is left, South is behind).' }
      ],
      distractors: [{ text: 'West is to your right when facing North.', why: 'Facing North: West is on your left, East on your right.' }]
    },
    {
      id: 's4_l2_q10', level: 2, tag: 'Electronics Safety',
      question: 'Why should strong magnets be kept away from ATM cards, laptops, and TVs?',
      hint: 'Strong magnetic fields can erase magnetic strips and interfere with electronics.',
      shape: { type: 'concept_chain', nodes: ['Strong Magnet Near', 'Magnetic Strip / Circuit', 'Data / Screen Damaged'] },
      steps: [
        { label: 'Cause', text: 'ATM cards and some drives store information magnetically.' },
        { label: 'Precaution', text: 'Keep bar magnets stored away from electronic gadgets.' },
        { label: 'Final Answer', text: 'Strong magnets can erase magnetic-strip data and damage electronic components.' }
      ],
      distractors: [{ text: 'Magnets recharge laptop batteries faster.', why: 'Loose strong magnets can damage cards and screens.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's4_l3_q1', level: 3, tag: 'Floating Ring Magnet',
      question: 'Two ring magnets are stacked on a wooden stick and the top one FLOATS in mid-air. Why?',
      hint: 'Only one magnetic force can push upward against gravity!',
      shape: { type: 'concept_chain', nodes: ['Same Poles Face', 'Repulsion Pushes Up', 'Balances Gravity → Float'] },
      steps: [
        { label: 'Force Down', text: 'Gravity pulls the upper ring magnet downward.' },
        { label: 'Force Up', text: 'Since like poles face each other (N–N or S–S), magnetic repulsion pushes upward.' },
        { label: 'Balance', text: 'When upward repulsion equals downward weight, the ring floats!' },
        { label: 'Final Answer', text: 'Like poles face each other, creating upward repulsion that balances gravity.' }
      ],
      distractors: [{ text: 'Opposite poles face each other and push apart.', why: 'Opposite poles attract and would stick together.' }]
    },
    {
      id: 's4_l3_q2', level: 3, tag: 'Unmarked Magnet · Deduction',
      question: 'Bar X has unmarked poles. Its end A repels the North pole of a known magnet. Identify poles A and B.',
      hint: 'Repels North → must also be North!',
      shape: { type: 'compare_card', leftTitle: 'End A', rightTitle: 'End B', left: 'Repels N → North', right: 'Opposite → South' },
      steps: [
        { label: 'Apply Law', text: 'Like poles repel; end A repels a known North pole.' },
        { label: 'Deduce A', text: 'Therefore, end A MUST be a North pole.' },
        { label: 'Deduce B', text: 'Every magnet has one N and one S → end B MUST be South.' },
        { label: 'Final Answer', text: 'End A is North (N) and End B is South (S).' }
      ],
      distractors: [{ text: 'End A is South and End B is North.', why: 'If A were South, it would attract North, not repel it.' }]
    },
    {
      id: 's4_l3_q3', level: 3, tag: 'Toy Car Puzzle',
      question: 'A toy car has a hidden magnet inside. Bringing the S pole near the front makes it roll AWAY. Which pole is in front?',
      hint: 'Rolling away = repulsion = SAME pole!',
      shape: { type: 'concept_chain', nodes: ['S Pole Approached', 'Car Rolls Away (Repel)', 'Front Pole = South'] },
      steps: [
        { label: 'Observe', text: 'The car moves away, proving repulsion occurred.' },
        { label: 'Deduce', text: 'Since a South pole caused repulsion, the car’s front must also be South.' },
        { label: 'Final Answer', text: 'The front of the toy car holds a South (S) pole.' }
      ],
      distractors: [{ text: 'The front pole must be North.', why: 'A North pole would be attracted toward South, not repelled.' }]
    },
    {
      id: 's4_l3_q4', level: 3, tag: 'Zero-Gravity / Earth Clue',
      question: 'Why does the North end of a compass point toward Earth’s geographic North?',
      hint: 'Earth itself behaves like a giant weak magnet!',
      shape: { type: 'concept_chain', nodes: ['Earth = Giant Magnet', 'Magnetic S Near Geo N', 'Attracts Compass N'] },
      steps: [
        { label: 'Earth’s Field', text: 'Earth acts like a massive bar magnet tilted along its axis.' },
        { label: 'Attraction', text: 'The Earth’s magnetic South pole lies near geographic North, attracting the compass North tip.' },
        { label: 'Final Answer', text: 'Earth’s magnetic field pulls the compass’s North-seeking pole toward geographic North.' }
      ],
      distractors: [{ text: 'Because gravity pulls metal straight north.', why: 'Gravity pulls downward toward Earth’s centre, not northward.' }]
    },
    {
      id: 's4_l3_q5', level: 3, tag: 'Steel Cup Trick',
      question: 'A paperclip hangs in mid-air inside a paper cup with a magnet taped to the bottom. What happens if you lower a thick iron plate between them?',
      hint: 'Iron redirects magnetic field lines instead of letting them pass freely.',
      shape: { type: 'concept_chain', nodes: ['Iron Plate Inserted', 'Shields Magnetic Pull', 'Paperclip Drops'] },
      steps: [
        { label: 'Compare Barriers', text: 'Cardboard/plastic let magnetic force pass; thick iron absorbs/redirects it.' },
        { label: 'Effect', text: 'Pull on the paperclip drops sharply, so gravity pulls it down.' },
        { label: 'Final Answer', text: 'The thick iron plate shields the field, and the paperclip falls.' }
      ],
      distractors: [{ text: 'The paperclip jumps twice as high.', why: 'An iron sheet shields/redirects the magnetic field away from the clip.' }]
    },
    {
      id: 's4_l3_q6', level: 3, tag: 'Sorting Challenge',
      question: 'Separate a mix of iron filings, sand, and salt using magnetism FIRST — why in that order?',
      hint: 'Iron comes out cleanly dry before dissolving salt in water!',
      shape: { type: 'concept_chain', nodes: ['1. Magnet → Iron', '2. Water + Filter → Sand', '3. Evaporate → Salt'] },
      steps: [
        { label: 'Step 1', text: 'Use a magnet to pull out all iron filings while the mix is dry.' },
        { label: 'Step 2', text: 'Add water to dissolve salt, then filter out insoluble sand.' },
        { label: 'Step 3', text: 'Evaporate the filtrate water to recover pure salt crystals.' },
        { label: 'Final Answer', text: 'Magnet first (iron), then filter (sand), then evaporate (salt).' }
      ],
      distractors: [{ text: 'Dissolve everything first so the magnet gets rusty.', why: 'Removing iron dry first prevents rust and keeps separation clean.' }]
    },
    {
      id: 's4_l3_q7', level: 3, tag: 'Three Identical Bars',
      question: 'You have 2 magnets (A, B) and 1 iron bar (C). Bar A attracts B AND C; Bar B repels A at one end. Identify C.',
      hint: 'Repulsion between A and B proves both A and B are magnets!',
      shape: { type: 'compare_card', leftTitle: 'A & B', rightTitle: 'Bar C', left: 'Repel → Both magnets', right: 'Never repels → Iron' },
      steps: [
        { label: 'Repulsion Clue', text: 'A repels B → BOTH A and B must be real magnets.' },
        { label: 'Elimination', text: 'Only one bar remains unmarked: Bar C.' },
        { label: 'Final Answer', text: 'Bar C is the plain iron bar; A and B are magnets.' }
      ],
      distractors: [{ text: 'Bar B is plain iron.', why: 'Plain iron can never repel a magnet.' }]
    },
    {
      id: 's4_l3_q8', level: 3, tag: 'Horseshoe Design',
      question: 'Why is a horseshoe magnet bent into a U-shape?',
      hint: 'Bringing N and S poles closer doubles the combined lifting pull!',
      shape: { type: 'concept_chain', nodes: ['Bend Bar → U-Shape', 'N & S Close Together', 'Stronger Lifting Pull'] },
      steps: [
        { label: 'Geometry', text: 'Bending puts BOTH strong poles side by side.' },
        { label: 'Advantage', text: 'Both poles pull the same iron object together, boosting strength.' },
        { label: 'Final Answer', text: 'Both poles act together on an object, making the pull much stronger than one pole alone.' }
      ],
      distractors: [{ text: 'So it fits inside a small coin slot.', why: 'Its U-shape concentrates both poles for stronger lifting force.' }]
    },
    {
      id: 's4_l3_q9', level: 3, tag: 'Compass Disturbance',
      question: 'A student places a compass right beside a steel pencil box and gets the WRONG North reading. Why?',
      hint: 'Steel contains iron, which pulls the needle off Earth’s field.',
      shape: { type: 'concept_chain', nodes: ['Steel Box Nearby', 'Pulls Compass Needle', 'False Direction'] },
      steps: [
        { label: 'Identify Material', text: 'Steel contains iron (magnetic) — sometimes even a magnetic clasp.' },
        { label: 'Fix', text: 'Move the compass far from iron/steel objects and other magnets.' },
        { label: 'Final Answer', text: 'The nearby steel/magnet deflects the needle; read the compass in an open area.' }
      ],
      distractors: [{ text: 'The Earth stopped spinning.', why: 'Local magnetic interference bends the compass needle.' }]
    },
    {
      id: 's4_l3_q10', level: 3, tag: 'Synthesis · Magnetic Train',
      question: 'How do Maglev (magnetic levitation) trains travel super fast with almost no track friction?',
      hint: 'Like poles repel to lift the train slightly above the rails!',
      shape: { type: 'concept_chain', nodes: ['Strong Repulsion', 'Train Lifts Slightly', 'Near-Zero Friction'] },
      steps: [
        { label: 'Lift', text: 'Like magnetic poles between train and track repel, floating the train.' },
        { label: 'Benefit', text: 'Without wheel-on-rail contact, sliding friction drops dramatically.' },
        { label: 'Final Answer', text: 'Magnetic repulsion levitates the train, removing track friction for ultra-high speeds.' }
      ],
      distractors: [{ text: 'They use wooden wheels glued to the track.', why: 'Maglev trains float using magnetic repulsion.' }]
    }
  ]
};
