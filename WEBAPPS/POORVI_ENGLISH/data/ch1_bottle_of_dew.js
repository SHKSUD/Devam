window.ENG_STEP_SOLVER_DATA = window.ENG_STEP_SOLVER_DATA || {};
window.ENG_STEP_SOLVER_DATA['1'] = {
  title: 'Step-by-Step English · Ch 1 A Bottle of Dew',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'e1_l1_q1', level: 1, tag: 'Story Recall · Characters',
      question: 'Who was Rama Natha, and what did he inherit from his father?',
      hint: 'Recall the opening paragraph: father = rich landlord, son = inherited large tracts of land.',
      shape: { type: 'story_flow', nodes: ['Who: Rama Natha', 'Inherited: Land', 'Final 1-line Answer'] },
      steps: [
        { label: 'Find Clue', text: 'Rama Natha was the son of a rich landlord.' },
        { label: 'Link Fact', text: 'He inherited large tracts of fertile land from his father.' },
        { label: 'Final Answer', text: 'Rama Natha was a rich landlord’s son who inherited large tracts of land.' }
      ],
      distractors: [{ text: 'He was a poor farmer who bought a small shop.', why: 'Rama Natha inherited vast land from his rich father.' }]
    },
    {
      id: 'e1_l1_q2', level: 1, tag: 'Story Recall · Belief',
      question: 'What strange belief made Rama Natha waste his time and money?',
      hint: 'He believed in a magic potion that could turn any object into gold.',
      shape: { type: 'story_flow', nodes: ['Belief: Magic potion', 'Effect: Wasted wealth', 'Final Answer'] },
      steps: [
        { label: 'Find Clue', text: 'Rama Natha believed there was a magic potion.' },
        { label: 'State Power', text: 'He thought it could turn any object into gold.' },
        { label: 'Final Answer', text: 'He believed in a magic potion that could turn anything into gold, so he wasted his money looking for it.' }
      ],
      distractors: [{ text: 'He believed bananas could turn into silver overnight.', why: 'He believed in a magic potion, not magic bananas.' }]
    },
    {
      id: 'e1_l1_q3', level: 1, tag: 'Story Recall · Character',
      question: 'Who was Madhumati, and why was she worried?',
      hint: 'Madhumati was Rama Natha’s wife; she worried they would soon become penniless.',
      shape: { type: 'story_flow', nodes: ['Who: Madhumati', 'Worry: Spending', 'Final Answer'] },
      steps: [
        { label: 'Identify', text: 'Madhumati was Rama Natha’s wise wife.' },
        { label: 'Find Reason', text: 'People cheated him, and he kept spending money without working.' },
        { label: 'Final Answer', text: 'Madhumati was Rama Natha’s wife, worried that his foolish spending would leave them poor.' }
      ],
      distractors: [{ text: 'Madhumati was a sage who visited the village.', why: 'Mahipati was the sage; Madhumati was Rama Natha’s wife.' }]
    },
    {
      id: 'e1_l1_q4', level: 1, tag: 'Story Recall · Sage',
      question: 'Who was Mahipati, and why did Rama Natha go to him?',
      hint: 'Mahipati was a famous sage who had travelled in the Himalayas.',
      shape: { type: 'story_flow', nodes: ['Who: Sage Mahipati', 'Goal: Magic potion', 'Final Answer'] },
      steps: [
        { label: 'Identify', text: 'Mahipati was a famous sage visiting the town.' },
        { label: 'Purpose', text: 'Rama Natha hoped the sage knew how to make the magic potion.' },
        { label: 'Final Answer', text: 'Mahipati was a famous sage, and Rama Natha went to him to learn how to make the magic potion.' }
      ],
      distractors: [{ text: 'Mahipati was a merchant selling gold coins.', why: 'Mahipati was a wise sage, not a merchant.' }]
    },
    {
      id: 'e1_l1_q5', level: 1, tag: 'Story Recall · Task',
      question: 'What plant did the sage ask Rama Natha to grow, and how?',
      hint: 'He had to plant banana trees and tend them himself.',
      shape: { type: 'story_flow', nodes: ['Plant: Banana', 'Rule: Own hands', 'Final Answer'] },
      steps: [
        { label: 'Name Plant', text: 'The sage told him to plant a banana plant.' },
        { label: 'Key Rule', text: 'He had to water and care for it with his own hands.' },
        { label: 'Final Answer', text: 'The sage asked Rama Natha to plant banana trees and tend them regularly with his own hands.' }
      ],
      distractors: [{ text: 'He was asked to hire ten workers to grow mango trees.', why: 'He had to grow banana plants himself.' }]
    },
    {
      id: 'e1_l1_q6', level: 1, tag: 'Story Recall · Dew',
      question: 'How much morning dew did Rama Natha have to collect?',
      hint: 'Five litres of morning dew stored in a bottle.',
      shape: { type: 'story_flow', nodes: ['What: Morning dew', 'Amount: 5 litres', 'Final Answer'] },
      steps: [
        { label: 'Find Clue', text: 'During winter, morning dew collects on banana leaves.' },
        { label: 'Exact Quantity', text: 'The sage asked for five litres of dew.' },
        { label: 'Final Answer', text: 'Rama Natha had to collect five litres of morning dew from banana leaves.' }
      ],
      distractors: [{ text: 'He had to collect fifty litres of rainwater.', why: 'It was five litres of morning dew, not rainwater.' }]
    },
    {
      id: 'e1_l1_q7', level: 1, tag: 'Story Recall · Time',
      question: 'How many years did it take Rama Natha to collect the five litres of dew?',
      hint: 'It took him six years of patient, daily hard work.',
      shape: { type: 'story_flow', nodes: ['Work: Daily care', 'Time: 6 years', 'Final Answer'] },
      steps: [
        { label: 'Find Clue', text: 'Dew falls only in winter and in tiny drops.' },
        { label: 'State Duration', text: 'Rama Natha worked steadily for six years.' },
        { label: 'Final Answer', text: 'It took Rama Natha six years to collect five litres of morning dew.' }
      ],
      distractors: [{ text: 'He collected all the dew in one week.', why: 'It took six full years of hard work.' }]
    },
    {
      id: 'e1_l1_q8', level: 1, tag: 'Story Recall · Madhumati',
      question: 'What did Madhumati do with the bananas grown on the plantation?',
      hint: 'She gathered the banana crop and sold it in the market.',
      shape: { type: 'story_flow', nodes: ['Crop: Bananas', 'Action: Sold', 'Final Answer'] },
      steps: [
        { label: 'Find Clue', text: 'The large plantation produced a rich crop of bananas.' },
        { label: 'Her Action', text: 'Madhumati harvested and sold the bananas in the market.' },
        { label: 'Final Answer', text: 'Madhumati gathered the banana crop and sold it in the market to earn a good income.' }
      ],
      distractors: [{ text: 'She threw the bananas away because they were not gold.', why: 'She wisely sold them in the market.' }]
    },
    {
      id: 'e1_l1_q9', level: 1, tag: 'Vocabulary · Meaning',
      question: 'What does the word "tracts" mean in "large tracts of land"?',
      hint: 'Think of big stretches or areas of land.',
      shape: { type: 'vocab_card', word: 'tracts', meaning: 'large areas of land' },
      steps: [
        { label: 'Read Context', text: 'Phrase: "large tracts of land" inherited from his father.' },
        { label: 'Give Meaning', text: 'Tracts = large stretches or areas of land.' },
        { label: 'Final Answer', text: '"Tracts" means large areas or stretches of land.' }
      ],
      distractors: [{ text: '"Tracts" means railway tracks.', why: 'Tracks ≠ tracts; tracts are large areas of land.' }]
    },
    {
      id: 'e1_l1_q10', level: 1, tag: 'Vocabulary · Meaning',
      question: 'What does "muttered" mean when the sage chanted over the bottle?',
      hint: 'Spoke softly in a low, barely audible voice.',
      shape: { type: 'vocab_card', word: 'muttered', meaning: 'spoke in a low voice' },
      steps: [
        { label: 'Read Context', text: 'The sage "muttered" a magic chant over the bottle of dew.' },
        { label: 'Give Meaning', text: 'Muttered = spoke softly in a low voice.' },
        { label: 'Final Answer', text: '"Muttered" means spoke quietly in a low, barely heard voice.' }
      ],
      distractors: [{ text: '"Muttered" means shouted loudly.', why: 'Muttering is quiet, not loud.' }]
    },

    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'e1_l2_q1', level: 2, tag: 'Comprehension · Why',
      question: 'Why did Rama Natha not look after his inherited land at first?',
      hint: 'Connect his laziness/obsession with the magic potion to his neglected fields.',
      shape: { type: 'story_flow', nodes: ['Obsession: Potion', 'Result: Neglected land', 'Final Answer'] },
      steps: [
        { label: 'Identify Cause', text: 'Rama Natha was obsessed with finding a magic potion to make gold.' },
        { label: 'Show Effect', text: 'He spent all his time chasing cheats instead of farming.' },
        { label: 'Final Answer', text: 'He neglected his land because he wasted all his time searching for a magic potion to turn things into gold.' }
      ],
      distractors: [{ text: 'Because the land was rocky and nothing could grow there.', why: 'The land was fertile — bananas grew abundantly later!' }]
    },
    {
      id: 'e1_l2_q2', level: 2, tag: 'Comprehension · How',
      question: 'How did Rama Natha’s barren land turn into a huge banana plantation?',
      hint: 'Needed 5 litres of dew → planted more and more banana trees every year.',
      shape: { type: 'story_flow', nodes: ['Need: More dew', 'Action: More trees', 'Final Answer'] },
      steps: [
        { label: 'State Need', text: 'One plant gave very little dew, so he planted rows of banana trees.' },
        { label: 'Show Effort', text: 'He cleaned the fields, watered the plants, and tended them daily.' },
        { label: 'Final Answer', text: 'To collect five litres of dew, Rama Natha cleared his fields and planted hundreds of banana trees, turning the land into a huge plantation.' }
      ],
      distractors: [{ text: 'The sage used magic to grow the plantation overnight.', why: 'It grew through six years of Rama Natha’s own labour.' }]
    },
    {
      id: 'e1_l2_q3', level: 2, tag: 'Comprehension · Turning Point',
      question: 'What happened when Rama Natha sprinkled the "magic" dew on a copper vessel?',
      hint: 'Nothing changed! He felt cheated and angry.',
      shape: { type: 'story_flow', nodes: ['Action: Sprinkled dew', 'Result: Stayed copper', 'Final Answer'] },
      steps: [
        { label: 'Action', text: 'Rama Natha eagerly sprinkled a few drops of dew on a copper vessel.' },
        { label: 'Outcome', text: 'Nothing happened — the copper vessel did not turn into gold.' },
        { label: 'Final Answer', text: 'When he sprinkled the dew on a copper vessel, nothing happened; it remained copper, leaving him shocked and angry.' }
      ],
      distractors: [{ text: 'Half of the copper vessel turned into pure gold.', why: 'Nothing turned into gold; there was no magic potion.' }]
    },
    {
      id: 'e1_l2_q4', level: 2, tag: 'Comprehension · Reveal',
      question: 'What did Madhumati bring forward when the sage asked her to step up?',
      hint: 'A heavy box filled with shining gold coins earned from selling bananas.',
      shape: { type: 'story_flow', nodes: ['Cue: Sage called', 'Reveal: Box of gold', 'Final Answer'] },
      steps: [
        { label: 'Event', text: 'Sage Mahipati smiled and called Madhumati forward.' },
        { label: 'Reveal', text: 'She opened a box overflowing with glittering gold coins.' },
        { label: 'Final Answer', text: 'Madhumati brought forward a box full of gold coins that she had earned by selling their banana harvest.' }
      ],
      distractors: [{ text: 'She brought a second bottle of magic potion.', why: 'She brought gold coins earned from selling bananas.' }]
    },
    {
      id: 'e1_l2_q5', level: 2, tag: 'Homophones · Grammar',
      question: 'Choose the correct homophone and explain: "Morning ___ (dew / due) shines on the leaves."',
      hint: 'dew = tiny water drops; due = expected / owed.',
      shape: { type: 'vocab_card', word: 'dew vs due', meaning: 'water drops ≠ expected' },
      steps: [
        { label: 'Compare Meanings', text: '"Dew" = tiny drops of water; "Due" = owed or expected.' },
        { label: 'Match Sentence', text: 'Water drops shine on leaves in the morning.' },
        { label: 'Final Answer', text: 'Correct word: "dew" — Morning dew shines on the leaves.' }
      ],
      distractors: [{ text: 'Correct word: "due" because it is expected every morning.', why: '"Dew" is the noun for morning water drops.' }]
    },
    {
      id: 'e1_l2_q6', level: 2, tag: 'Homophones · Grammar',
      question: 'Fill in both blanks using (son / sun): "The landlord’s ___ worked under the warm ___."',
      hint: 'son = male child; sun = the star in the sky.',
      shape: { type: 'vocab_card', word: 'son / sun', meaning: 'child / star in sky' },
      steps: [
        { label: 'First Blank', text: 'Landlord’s male child → "son".' },
        { label: 'Second Blank', text: 'Warm star in the sky → "sun".' },
        { label: 'Final Answer', text: 'The landlord’s son worked under the warm sun.' }
      ],
      distractors: [{ text: 'The landlord’s sun worked under the warm son.', why: 'The two homophones are swapped!' }]
    },
    {
      id: 'e1_l2_q7', level: 2, tag: 'Grammar · Past Tense',
      question: 'Rewrite in Simple Past Tense: "Rama Natha plants banana trees and collects morning dew."',
      hint: 'Change both verbs: plants → planted, collects → collected.',
      shape: { type: 'vocab_card', word: 'Simple Past', meaning: 'planted · collected' },
      steps: [
        { label: 'Find Verbs', text: 'Present verbs: "plants" and "collects".' },
        { label: 'Convert to Past', text: 'plants → planted; collects → collected.' },
        { label: 'Final Answer', text: 'Rama Natha planted banana trees and collected morning dew.' }
      ],
      distractors: [{ text: 'Rama Natha planting banana trees and collecting dew.', why: 'That is missing a helping verb and is not Simple Past.' }]
    },
    {
      id: 'e1_l2_q8', level: 2, tag: 'Vocabulary · Opposites',
      question: 'Write antonyms from the story context for: (a) lazy, (b) poor.',
      hint: 'Rama Natha changed from lazy → hardworking, and avoided becoming poor → rich/wealthy.',
      shape: { type: 'vocab_card', word: 'Antonyms', meaning: 'hardworking · rich' },
      steps: [
        { label: 'Antonym of lazy', text: 'lazy ↔ hardworking / diligent.' },
        { label: 'Antonym of poor', text: 'poor ↔ rich / wealthy.' },
        { label: 'Final Answer', text: '(a) lazy → hardworking, (b) poor → rich (or wealthy).' }
      ],
      distractors: [{ text: '(a) lazy → sleepy, (b) poor → penniless.', why: 'Those are synonyms, not opposites (antonyms).' }]
    },
    {
      id: 'e1_l2_q9', level: 2, tag: 'Comprehension · Detail',
      question: 'Why did the sage insist that Rama Natha must tend the plants himself?',
      hint: 'Only by working with his own hands would Rama Natha learn the value of hard work.',
      shape: { type: 'story_flow', nodes: ['Rule: Self-work', 'Lesson: Discipline', 'Final Answer'] },
      steps: [
        { label: 'State Rule', text: 'The sage forbade hiring servants for the banana plants.' },
        { label: 'Explain Purpose', text: 'He wanted Rama Natha to develop the habit of honest labour.' },
        { label: 'Final Answer', text: 'The sage insisted on self-work so Rama Natha would give up laziness and learn that hard work creates real wealth.' }
      ],
      distractors: [{ text: 'Because servants were afraid of banana leaves.', why: 'The sage’s real goal was to cure Rama Natha’s laziness.' }]
    },
    {
      id: 'e1_l2_q10', level: 2, tag: 'Grammar · Articles',
      question: 'Fill in a / an / the: "___ wise sage gave him ___ idea about ___ bottle of dew."',
      hint: 'A wise sage (consonant sound), an idea (vowel sound), the bottle (specific).',
      shape: { type: 'vocab_card', word: 'a · an · the', meaning: 'consonant · vowel · specific' },
      steps: [
        { label: 'First & Second', text: '"A" before "wise" (consonant); "an" before "idea" (vowel sound).' },
        { label: 'Third Blank', text: '"The" before "bottle of dew" (specific bottle in the story).' },
        { label: 'Final Answer', text: 'A wise sage gave him an idea about the bottle of dew.' }
      ],
      distractors: [{ text: 'An wise sage gave him a idea about a bottle of dew.', why: 'Use "a" before consonant sounds and "an" before vowel sounds.' }]
    },

    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'e1_l3_q1', level: 3, tag: '3-Mark Exam · Moral',
      question: 'What is the central moral of "A Bottle of Dew"? Explain with one example from the story.',
      hint: 'Point (Hard work is the real magic) → Evidence (banana plantation → gold coins) → Conclusion.',
      shape: { type: 'story_flow', nodes: ['Point: Hard work', 'Proof: Plantation', 'Moral Summary'] },
      steps: [
        { label: 'Main Point', text: 'There is no shortcut to wealth; hard work is the true magic potion.' },
        { label: 'Story Evidence', text: 'Rama Natha’s six years of tending banana trees earned a box full of gold coins.' },
        { label: 'Final Answer', text: 'The story teaches that hard work, not magic, creates wealth. Rama Natha became rich only when he worked diligently on his banana plantation for six years.' }
      ],
      distractors: [{ text: 'The moral is that sages always carry secret potions.', why: 'The sage explicitly proved there is NO magic potion.' }]
    },
    {
      id: 'e1_l3_q2', level: 3, tag: 'Character Sketch · Mahipati',
      question: 'Why was Sage Mahipati’s trick wiser than simply scolding Rama Natha?',
      hint: 'Scolding wouldn’t change his belief; experiencing the reward of labour transformed him permanently.',
      shape: { type: 'story_flow', nodes: ['Why not scold', 'Trick: Experience', 'Final Answer'] },
      steps: [
        { label: 'Limit of Scolding', text: 'Rama Natha ignored advice and refused to believe hard work paid off.' },
        { label: 'Power of Action', text: 'The sage used his own desire for gold to make him work for six years.' },
        { label: 'Final Answer', text: 'Mahipati’s trick was wiser because Rama Natha learned the value of hard work through personal experience rather than empty lectures.' }
      ],
      distractors: [{ text: 'Because Mahipati wanted free bananas for himself.', why: 'Mahipati wanted to reform Rama Natha, not take his crop.' }]
    },
    {
      id: 'e1_l3_q3', level: 3, tag: 'Character Sketch · Madhumati',
      question: 'How did Madhumati play a silent yet vital role in Rama Natha’s success?',
      hint: 'She supported him patiently, harvested the bananas, sold them, and saved the gold coins.',
      shape: { type: 'story_flow', nodes: ['Patience & Care', 'Sold Bananas', 'Saved Gold'] },
      steps: [
        { label: 'Support', text: 'Madhumati did not mock him; she quietly supported his daily work.' },
        { label: 'Smart Action', text: 'She harvested the bananas and sold them in the market.' },
        { label: 'Final Answer', text: 'Madhumati played a vital role by patiently supporting her husband, selling the banana crop in the market, and safely saving the gold coins they earned.' }
      ],
      distractors: [{ text: 'She secretly bought gold from her father to trick Rama Natha.', why: 'The gold came from selling their own banana harvest.' }]
    },
    {
      id: 'e1_l3_q4', level: 3, tag: 'Character Growth · Contrast',
      question: 'Contrast Rama Natha’s attitude at the beginning and at the end of the story.',
      hint: 'Beginning: lazy, gullible, chasing shortcuts. End: hardworking, wise, proud of his plantation.',
      shape: { type: 'story_flow', nodes: ['Before: Lazy', 'After: Diligent', 'Contrast Answer'] },
      steps: [
        { label: 'Beginning', text: 'At first, Rama Natha was lazy, gullible, and wasted money on cheats.' },
        { label: 'End', text: 'By the end, he became disciplined, hardworking, and valued honest effort.' },
        { label: 'Final Answer', text: 'At the start, Rama Natha was idle and chased magic shortcuts; by the end, he transformed into a diligent farmer who valued hard work.' }
      ],
      distractors: [{ text: 'He remained lazy throughout the entire story.', why: 'He worked hard for six years and continued tending his plantation.' }]
    },
    {
      id: 'e1_l3_q5', level: 3, tag: 'Title Justification',
      question: 'Is "A Bottle of Dew" an appropriate title for the story? Give two reasons.',
      hint: '1. The whole plot revolves around collecting a bottle of dew. 2. It symbolizes patience and steady effort.',
      shape: { type: 'story_flow', nodes: ['Plot Driver', 'Symbol of Effort', 'Final Answer'] },
      steps: [
        { label: 'Reason 1 (Plot)', text: 'The entire six-year journey begins with the goal of filling a bottle of dew.' },
        { label: 'Reason 2 (Symbol)', text: 'Each tiny drop symbolizes steady daily effort that leads to real wealth.' },
        { label: 'Final Answer', text: 'Yes, the title is apt because collecting the bottle of dew drives the plot and symbolizes how small daily efforts build great success.' }
      ],
      distractors: [{ text: 'No, because dew is never mentioned in the story.', why: 'Collecting five litres of dew is the central task.' }]
    },
    {
      id: 'e1_l3_q6', level: 3, tag: 'Inference · Quote',
      question: '"There is no magic potion that can turn things into gold." Who said this, and what did he mean?',
      hint: 'Spoken by Sage Mahipati to reveal that hard work itself is the real "magic".',
      shape: { type: 'story_flow', nodes: ['Speaker: Mahipati', 'Hidden Meaning', 'Final Answer'] },
      steps: [
        { label: 'Identify Speaker', text: 'Sage Mahipati said these words to Rama Natha.' },
        { label: 'Explain Meaning', text: 'He meant that real wealth comes from honest labour, not magic tricks.' },
        { label: 'Final Answer', text: 'Sage Mahipati said this to help Rama Natha realize that no magic shortcut exists—only sincere hard work creates wealth.' }
      ],
      distractors: [{ text: 'Rama Natha’s father said this before leaving him the land.', why: 'Sage Mahipati spoke this line at the climax.' }]
    },
    {
      id: 'e1_l3_q7', level: 3, tag: 'Value-Based · Real Life',
      question: 'How can a Class VI student apply the lesson of "A Bottle of Dew" to exams?',
      hint: 'Daily revision (tiny drops of dew) beats last-night cramming (magic shortcut).',
      shape: { type: 'story_flow', nodes: ['No Shortcuts', 'Daily Study', 'Exam Success'] },
      steps: [
        { label: 'Connect Lesson', text: 'Just like there is no magic potion, there is no overnight shortcut to good marks.' },
        { label: 'Student Action', text: 'Studying a little every day builds strong understanding over time.' },
        { label: 'Final Answer', text: 'A student can apply this lesson by revising a little every day instead of looking for shortcuts, because consistent effort brings lasting success.' }
      ],
      distractors: [{ text: 'By waiting until the night before the exam for a miracle.', why: 'That is the exact shortcut mindset the story warns against.' }]
    },
    {
      id: 'e1_l3_q8', level: 3, tag: 'Cause & Effect',
      question: 'Why did Rama Natha feel cheated at first, and what changed his anger into joy?',
      hint: 'Angry when copper didn’t turn to gold → joyful when he saw the box of gold coins from his plantation.',
      shape: { type: 'story_flow', nodes: ['Anger: No gold', 'Reveal: Earned coins', 'Joy & Wisdom'] },
      steps: [
        { label: 'Cause of Anger', text: 'He felt cheated because the dew did not turn the copper vessel into gold.' },
        { label: 'Turning Point', text: 'Seeing the box of gold coins earned from his bananas opened his eyes.' },
        { label: 'Final Answer', text: 'He felt cheated when the copper stayed copper, but his anger turned to joy when he saw the gold coins earned through his own hard work.' }
      ],
      distractors: [{ text: 'He became joyful because the sage apologized and gave him a new potion.', why: 'He saw his own earned gold coins and understood the lesson.' }]
    },
    {
      id: 'e1_l3_q9', level: 3, tag: 'Grammar · Sentence Combining',
      question: 'Combine using "because": "Rama Natha became rich. He worked hard on his banana plantation."',
      hint: 'Result + because + Reason.',
      shape: { type: 'vocab_card', word: 'Conjunction: because', meaning: 'Result + because + Reason' },
      steps: [
        { label: 'Identify Result', text: 'Result: Rama Natha became rich.' },
        { label: 'Add Conjunction', text: 'Join with "because" + reason (lowercase "he").' },
        { label: 'Final Answer', text: 'Rama Natha became rich because he worked hard on his banana plantation.' }
      ],
      distractors: [{ text: 'Rama Natha worked hard because he became rich.', why: 'That reverses cause and effect!' }]
    },
    {
      id: 'e1_l3_q10', level: 3, tag: '3-Mark Exam · Summary',
      question: 'Summarize the turning point of "A Bottle of Dew" in 2–3 crisp sentences.',
      hint: '1. Rama Natha brings 5L dew. 2. Copper doesn’t turn to gold. 3. Mahipati & Madhumati reveal the gold earned from bananas.',
      shape: { type: 'story_flow', nodes: ['5L Dew Brought', 'Copper Unchanged', 'True Wealth Shown'] },
      steps: [
        { label: 'Climax', text: 'After six years, Rama Natha brought five litres of dew, but it failed to turn copper into gold.' },
        { label: 'Resolution', text: 'Sage Mahipati then showed him the box of gold coins Madhumati had earned by selling his bananas.' },
        { label: 'Final Answer', text: 'After six years of labour, Rama Natha’s dew failed to turn copper into gold. Sage Mahipati and Madhumati then revealed a box of gold coins earned from his banana crop, proving that hard work is the true magic.' }
      ],
      distractors: [{ text: 'Rama Natha sold his land and moved to the Himalayas.', why: 'He kept his land and worked on it happily.' }]
    }
  ]
};
