import { NarrativeNode } from "./types";

export const NARRATIVE_TREE_EN: Record<string, NarrativeNode> = {
  // STARTING SCENE
  start: {
    id: "start",
    chapter: "Chapter 1",
    title: "After School",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { text: "The rain is hammering down. Half of the classroom's lights are already off." },
      { text: "Sitting in the back row, you stare at your screen, reading a message:" },
      { speaker: "Mother", text: "“Solve dinner yourself tonight.”" },
      { text: "Your stomach aches with hunger." },
      { text: "At that moment, the classroom door is pushed open." },
      { speaker: "Akai", text: "He walks in, dropping his schoolbag on your desk. “Short on cash?”" },
      { speaker: "You", text: "“None of your business.”" },
      { speaker: "Akai", text: "Akai pulls a few bills from his pocket. “Come with me tonight, it's a ten-minute job.”" },
      { text: "Looking at the bills, you fall into silence. The sky outside is pitch black." }
    ],
    choices: [
      {
        text: "【1. Go with him】",
        nextNodeId: "node_go_with_him",
        statChanges: { moral: -5, relationships: +15, risk: +15, stress: +10 }
      },
      {
        text: "【3. Ask how he got the money】",
        nextNodeId: "node_ask_about_money",
        statChanges: { stress: +5 }
      }
    ]
  },

  // NODE: Ask about the money
  node_ask_about_money: {
    id: "node_ask_about_money",
    chapter: "Chapter 1",
    title: "Interrogating Details",
    bgAtmosphere: "rainy_light",
    rainIntensity: "heavy",
    lines: [
      { speaker: "Akai", text: "Akai smiles. “Why ask so much?”" },
      { speaker: "You", text: "“Did you steal it?”" },
      { speaker: "Akai", text: "Akai doesn't deny it. He just stuffs the cash back into his pocket. “Are you coming or not?”" },
      { text: "Thunder rumbles outside the window." },
      { text: "You look down at the worn-out toes of your shoes." },
      { text: "You really need the money. But you suddenly remember the student who was caught a few days ago, who was announced over the PA. The whole school was talking about him." },
      { text: "You remain silent for a long time." }
    ],
    choices: [
      {
        text: "【1. Go with him】",
        nextNodeId: "node_go_with_him",
        statChanges: { moral: -5, relationships: +15, risk: +20, stress: +15 }
      },
      {
        text: "【2. Refuse】",
        nextNodeId: "node_refuse_go",
        statChanges: { moral: +20, relationships: -10, risk: -10, stress: -10 }
      }
    ]
  },

  // NODE: Refused
  node_refuse_go: {
    id: "node_refuse_go",
    chapter: "Chapter 1",
    title: "Refusal",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "heavy",
    lines: [
      { speaker: "Akai", text: "The smile on Akai's face fades slightly. “Fine, keep acting high and mighty.”" },
      { text: "He turns and leaves. The classroom falls quiet again." },
      { text: "You sit there alone. Your stomach is still hungry." },
      { text: "But for some reason, the suffocating feeling in your chest feels slightly lighter." }
    ],
    nextBtnText: "Enter Chapter 2: The Notice",
    nextBotNodeId: "node_ch2_notice"
  },

  // GOOD PATH: Chapter 2
  node_ch2_notice: {
    id: "node_ch2_notice",
    chapter: "Chapter 2",
    title: "The Notice",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "The next day. The school office." },
      { text: "The homeroom teacher calls you in. Looking through your report card, her brows are tightly knit." },
      { speaker: "Teacher", text: "“You've been in a really bad state lately.”" },
      { speaker: "You", text: "You keep your head down and say nothing." },
      { speaker: "Teacher", text: "She sighs. “I know a bit about your situation at home.”" },
      { text: "You are startled for a moment." },
      { speaker: "Teacher", text: "She takes a piece of paper from her drawer. “The school has an assistantship job. Organizing library files, after school.”" },
      { speaker: "Teacher", text: "“The pay isn't high, but at least it's legal.”" },
      { speaker: "You", text: "You instinctively ask: “Why give this to me?”" },
      { speaker: "Teacher", text: "The teacher silent for a few seconds. “Because there is still someone who hopes you don't go astray.”" },
      { text: "The office suddenly goes quiet. You stare at the registration form, its edges slightly curled, as if it had been kept for a long time." }
    ],
    choices: [
      {
        text: "【2. Remain in the office】",
        nextNodeId: "node_ch2_stay_office",
        statChanges: { moral: +15, stress: -10, risk: -10 }
      },
      {
        text: "【1. Hesitate to leave】",
        nextNodeId: "node_ch2_leave_office_warning",
        statChanges: { stress: +10 }
      }
    ]
  },

  // NODE: Left Office warning
  node_ch2_leave_office_warning: {
    id: "node_ch2_leave_office_warning",
    chapter: "Chapter 2",
    title: "Hesitation",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "Your feet feel heavy. You originally wanted to turn around and walk out of the office, but the teacher looks at you with hope in her eyes." },
      { text: "You stand frozen at the doorway, recalling your cold, suffocating home and the pitifully small amount of cash in your pocket..." },
      { text: "In the end, you grit your teeth, retract your steps, and decide to stay and listen to her details." }
    ],
    nextBtnText: "Return to staying option",
    nextBotNodeId: "node_ch2_stay_office"
  },

  node_ch2_stay_office: {
    id: "node_ch2_stay_office",
    chapter: "Chapter 2",
    title: "Accepting Help",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "You slowly sit back down." },
      { speaker: "Teacher", text: "The teacher pushes the application form in front of you. “Think about it.”" },
      { text: "The sunlight outside is a bit blinding. You realize for the first time how large the windows in the school office actually are." }
    ],
    nextBtnText: "Clear mind, start working",
    nextBotNodeId: "node_ch3_library"
  },

  // GOOD PATH: Chapter 3
  node_ch3_library: {
    id: "node_ch3_library",
    chapter: "Chapter 3",
    title: "The Library",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "6:00 PM. The library is almost empty." },
      { text: "You sit in the corner organizing old books. The air smells of dust and aged paper." },
      { speaker: "Librarian", text: "The librarian hands you a bottle of water: “Thanks for the hard work.”" },
      { speaker: "You", text: "You are not used to people treating you nicely. You can only whisper: “Thank you.”" },
      { text: "Just then, your phone suddenly vibrates. It's a message from Akai." },
      { speaker: "Akai", text: "【SMS】“Got a job tonight. Coming? It pays way more than that trash part-time of yours.”" },
      { text: "You stare at the screen. After a long time, you slowly turn off the phone and slide another book onto the shelf." }
    ],
    nextBtnText: "Persist through the work",
    nextBotNodeId: "node_ch4_rooftop"
  },

  // GOOD PATH: Chapter 4
  node_ch4_rooftop: {
    id: "node_ch4_rooftop",
    chapter: "Chapter 4",
    title: "Rooftop",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "After evening self-study. Your English teacher stops you and hands you a registration form." },
      { speaker: "English Teacher", text: "“The city design competition.”" },
      { speaker: "You", text: "You frown. “I don't know how to draw.”" },
      { speaker: "English Teacher", text: "“You used to draw, didn't you? Sometimes it's not that people don't have a path, it's just that they've gotten used to thinking they aren't worthy.”" },
      { text: "The wind blows across the rooftop. You look down at the entry form, rustling gently in the breeze. It's been a long time since anyone talked to you so earnestly." }
    ],
    choices: [
      {
        text: "【2. Remain in the office】",
        nextNodeId: "node_ch4_stay_teacher",
        statChanges: { moral: +15, stress: -15, risk: -10 }
      },
      {
        text: "【1. Leave the office silently】",
        nextNodeId: "node_ch4_leave_warning",
        statChanges: { stress: +5 }
      }
    ]
  },

  node_ch4_leave_warning: {
    id: "node_ch4_leave_warning",
    chapter: "Chapter 4",
    title: "The Choice",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "You attempt to turn and walk away quickly, but the teacher's warm and gentle words stop you in your tracks." },
      { text: "You turn back around, standing in the high, spacious rooftop office, facing the sheet of paper that seems to represent a glimmer of light." }
    ],
    nextBtnText: "Stay and talk",
    nextBotNodeId: "node_ch4_stay_teacher"
  },

  node_ch4_stay_teacher: {
    id: "node_ch4_stay_teacher",
    chapter: "Chapter 4",
    title: "Reflecting on Future",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "You decide not to leave." },
      { speaker: "English Teacher", text: "The teacher leans on the railing and suddenly asks, “Where do you want to go in the future?”" },
      { speaker: "You", text: "You instinctively answer, “I don't know.”" },
      { speaker: "English Teacher", text: "The teacher smiles. “Then don't be in such a rush to destroy yourself.”" },
      { text: "That night, you begin to think seriously about the future for the first time." }
    ],
    nextBtnText: "Move forward, a few months later",
    nextBotNodeId: "node_ch5_leave_here"
  },

  // GOOD PATH: Chapter 5
  node_ch5_leave_here: {
    id: "node_ch5_leave_here",
    chapter: "Chapter 5",
    title: "Leaving This Place",
    bgAtmosphere: "sunshine",
    rainIntensity: "none",
    lines: [
      { text: "A few months later. You win the prize money. It's not a lot, but it is enough to extract yourself from your old environment." },
      { text: "Your mother sees you off at the station for the first time. Standing in the crowd, she looks much older than before." },
      { text: "Just as the bus is about to leave." },
      { speaker: "Mother", text: "She suddenly whispers, “I'm sorry.”" },
      { text: "You are stunned for a second, not knowing how to reply. The speakers begin prompting boardings." },
      { text: "You carry your luggage into the station. Sunlight streams through the glass roof, slightly blinding. But very warm." }
    ],
    nextBtnText: "Board the bus",
    nextBotNodeId: "node_ending_6am"
  },

  node_ending_6am: {
    id: "node_ending_6am",
    chapter: "Final",
    title: "【6:00 AM】",
    bgAtmosphere: "sunshine",
    rainIntensity: "none",
    endingCode: "6:00 AM",
    lines: [
      { text: "【Good Ending: 6:00 AM】" },
      { text: "The bus slowly rolls out of the old district. You sit in the very back row, soft music playing in your earphones." },
      { text: "The sky outside is gradually brightening. Your phone vibrates. It's a text from your mom:" },
      { speaker: "Mother", text: "【SMS】“Let me know when you arrive.”" },
      { text: "You look at the words. After a long while, you softly type back:" },
      { speaker: "You", text: "“Okay.”" },
      { text: "The bus heads to the other side of the city as the sun slowly rises." },
      { text: "—— Screen fades black ——" }
    ]
  },

  // SHARED GO WITH HIM SCENE
  node_go_with_him: {
    id: "node_go_with_him",
    chapter: "Chapter 1",
    title: "Convenience Store",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { speaker: "Akai", text: "Akai smiles. “I knew you wouldn't keep acting clean and high.”" },
      { text: "You don't reply, you just grab your bag. The rain outside is getting heavier." },
      { text: "You cut through the back alley, stopping next to a convenience store. Akai hands you a hat: “Help me block their view inside.”" },
      { text: "Your heart suddenly sinks. “What exactly are we doing?”" },
      { speaker: "Akai", text: "Akai glances at you. “Just grabbing a few things.”" },
      { text: "There is only one cashier in the convenience store, a man in his forties looking down at his phone." },
      { text: "Akai walks in first. You stand at the entrance, palms sweating. The surveillance camera on the shelf turns slowly. Suddenly you want to run away." },
      { text: "By this time, Akai has already stuffed several boxes of cigarettes into his bag. The cashier seems to notice something." },
      { speaker: "Cashier", text: "He looks up: “Hey! You guys—”" },
      { text: "Akai rushes towards the door. At the same time, he barks at you:" },
      { speaker: "Akai", text: "“What are you standing there for? Block him!”" }
    ],
    choices: [
      {
        text: "【1. Rush up to block cashier】",
        nextNodeId: "node_block_cashier",
        statChanges: { moral: -15, relationships: +15, risk: +20, stress: +25 }
      },
      {
        text: "【2. Turn around and run away】",
        nextNodeId: "node_run_away",
        statChanges: { moral: +10, relationships: -20, risk: -10, stress: +20 }
      }
    ]
  },

  // NORMAL PATH: RUN AWAY
  node_run_away: {
    id: "node_run_away",
    chapter: "Chapter 1",
    title: "In Panic",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { text: "You don't think about anything. You just dash directly into the pouring rain. Your ears are filled with the shouts of the cashier and Akai shouting curses at you." },
      { text: "You run as fast as you can, shoes splashing into puddles, ice-cold rainwater soaking your cuffs." },
      { text: "Only when you run into a silent dark alley do you finally stop." },
      { text: "Your breathing is wildly out of control. Leaning against a wall, your mind is completely blank, and your stomach hits you with waves of aching pain." },
      { text: "In the distance, you hear sirens. You realize you were just a hair's breadth away from being dragged under." }
    ],
    nextBtnText: "Enter Chapter 2: Silence",
    nextBotNodeId: "node_ch2_silence"
  },

  node_ch2_silence: {
    id: "node_ch2_silence",
    chapter: "Chapter 2",
    title: "Silence at School",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "light",
    lines: [
      { text: "The next day. Rumors of the convenience store theft are already spreading around the school." },
      { text: "Some say Akai was taken away; others say he just ran off. No one knows the truth." },
      { text: "You sit in the last row of the classroom, feeling as if everyone is whispering and staring at you." },
      { text: "Suddenly, footsteps echo from the doorway. Akai stands there, looking awful. He walks directly towards you, glaring." },
      { speaker: "Akai", text: "“You ran pretty fast yesterday, didn't you?”" },
      { text: "The classroom instantly falls dead silent. You look at the bruises on the corner of his lips, feeling a tightness in your chest." },
      { speaker: "Akai", text: "He steps closer, lowering his voice: “Did you always plan to leave me behind?”" }
    ],
    choices: [
      {
        text: "【3. Ask why he didn't help you】",
        nextNodeId: "node_ch2_ask_why",
        statChanges: { relationships: -15, stress: +10 }
      },
      {
        text: "【1. Keep silent】",
        nextNodeId: "node_ch2_silence_keep",
        statChanges: { stress: +5, relationships: -10 }
      }
    ]
  },

  node_ch2_silence_keep: {
    id: "node_ch2_silence_keep",
    chapter: "Chapter 2",
    title: "Silent Confrontation",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "You say nothing, lowering your head." },
      { speaker: "Akai", text: "Akai sneers, his eyes filled with contempt. “Coward.”" },
      { text: "He kicks your desk corner roughly and storms out of the classroom. The whispers around you instantly swell, piercing you like needles." }
    ],
    nextBtnText: "Time fades...",
    nextBotNodeId: "node_ch3_blank_time"
  },

  node_ch2_ask_why: {
    id: "node_ch2_ask_why",
    chapter: "Chapter 2",
    title: "The Question",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "light",
    lines: [
      { speaker: "You", text: "You look at him, clenching your fists. “Why didn't you think of me then? You didn't turn back to help me either!”" },
      { speaker: "Akai", text: "Akai is stunned for a second. Then he sneers. “Help you? Do you really think anyone has time for others in that kind of moment?”" },
      { text: "After he finishes speaking, the classroom remains quiet for a few seconds." },
      { text: "You suddenly don't know what to say, because you realize both of you are exactly the same. You just wanted to save yourselves first." },
      { text: "Akai glares at you for a long time. In the end, he says nothing and leaves. From then on, he rarely comes to school." }
    ],
    nextBtnText: "Enter Chapter 3: Blank Time",
    nextBotNodeId: "node_ch3_blank_time"
  },

  node_ch3_blank_time: {
    id: "node_ch3_blank_time",
    chapter: "Chapter 3",
    title: "Blank Time",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "The following months. You do not participate in any of those activities again." },
      { text: "But you don't make any actual change either. You continue living a heavy, exhausting, repetitive life—going to school, coming home." },
      { text: "Your mother is still rarely home, leaving the house cold and quiet. Your grades do not improve." },
      { text: "Sometimes, passing by that convenience store late at night, you still recall that night of pouring rain and the sound of your desperate running in the pitch-dark alley." },
      { text: "Occasionally, you receive text messages from unknown numbers—some are part-time job ads, others are group chats of Akai's old crew." },
      { text: "But you never tap on or reply to any of them. It's not because you suddenly became noble. You are just starting to feel tired." }
    ],
    nextBtnText: "Enter Chapter 4: Before Graduation",
    nextBotNodeId: "node_ch4_before_graduation"
  },

  node_ch4_before_graduation: {
    id: "node_ch4_before_graduation",
    chapter: "Chapter 4",
    title: "Before Graduation",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "The last day of senior year. The classroom is cluttered and noisy, with students busy signing each other's memory books." },
      { text: "You lean against the window alone, the bright, blinding sunlight illuminating the scratches on your desk." },
      { text: "The teacher slowly approaches and places your high school graduation certificate on the desk corner, looking at you:" },
      { speaker: "Teacher", text: "“Stay out of trouble in the future.”" },
      { speaker: "You", text: "Staring at the certificate, you remain silent for a long moment, then whisper: “Okay.”" },
      { text: "The teacher seems to want to say more, but looking at your empty, isolated seat, she sighs and walks away." },
      { text: "Outside, there is loud, carefree laughter, and students are taking photos in the bright hallway." },
      { text: "But you sit in the shadows, watching the clamor of youth end. Three years are over. You have no idea where you can go from here." }
    ],
    nextBtnText: "Walk into future's fading twilight",
    nextBotNodeId: "node_ending_no_news"
  },

  node_ending_no_news: {
    id: "node_ending_no_news",
    chapter: "Final",
    title: "【The Unheard One】",
    bgAtmosphere: "night_alley",
    rainIntensity: "light",
    endingCode: "没有消息的人",
    lines: [
      { text: "【Neutral Ending: The Unheard One】" },
      { text: "Years pass. The madness and conflicts of high school are eventually diluted by flat, mundane days." },
      { text: "Akai completely dropped out later. You heard from casual chats that he went out of town to hustle, or that he was locked up. No one knows the truth." },
      { text: "And now, you work as a night cashier in a run-of-the-mill convenience store, earning a meager wage, repeating a predictable cycle." },
      { text: "2:00 AM. The convenience store's automatic door slides open with a ding-dong chime, letting in the faint sound of continuous rain." },
      { text: "You look up from your habits, scanning the entrance, and your mind suddenly slips back to that stormy evening years ago." },
      { text: "At that time, if you had taken a step further to shield Akai, or if you had run away with more resolve..." },
      { text: "Would the coordinates of your life have shifted even slightly? But now, there will never be a chance to find out." },
      { text: "—— Screen fades black ——" }
    ]
  },

  // BAD PATH: CH1 BLOCK CASHIER
  node_block_cashier: {
    id: "node_block_cashier",
    chapter: "Chapter 1",
    title: "The Block",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { text: "On a sudden impulse, you rush forward, colliding right into the cashier who is trying to give chase." },
      { text: "The cashier is knocked backwards by your collision, stumbling back several steps." },
      { text: "The next second, Akai pushes through the door and vanishes into the blurry, heavy rain." },
      { text: "Outside, the wind howls and rain pours down. Before you can follow, the furious cashier grabs your collar: “Don't even think of running!”" },
      { text: "You struggle desperately to break free. Amid the violent, chaotic scuffle, you hear the sharp sound of fabric tearing." },
      { text: "Right after, the piercing wail of police sirens echoes through the storm, sounding almost right outside." },
      { text: "Akai is long gone, leaving you to be heavily and mercilessly pinned down to the cold floor of the convenience store." },
      { text: "Your cheek is pressed tightly against the hard white tile. Through the ringing in your ears, you can only make out two sentences:" },
      { speaker: "Officer A", text: "“Minor?”" },
      { speaker: "Officer B", text: "“Take him in first.”" },
      { text: "You close your eyes in utter despair, your mind a tangled mess, with only one freezing thought: 【It's over.】" }
    ],
    nextBtnText: "Enter Chapter 2: The Record",
    nextBotNodeId: "node_ch2_record"
  },

  node_ch2_record: {
    id: "node_ch2_record",
    chapter: "Chapter 2",
    title: "Records and Summons",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "The next day. The heavy, suffocating atmosphere of the dean's office." },
      { text: "The homeroom teacher, with a dark expression and deep disappointment, hands you a red disciplinary notice. After a long pause, she says:" },
      { speaker: "Teacher", text: "“Do you have any idea what this means for your future and school record?”" },
      { speaker: "You", text: "You are speechless, shrinking your hands. Looking out of the window, peers of your age are kicking a soccer ball. Their innocence seems incredibly distant." },
      { speaker: "Teacher", text: "Disappointment flickers in the teacher's eyes. “Since this is your first offence, the school will give you one more chance to retain your enrollment.”" },
      { speaker: "Teacher", text: "“But be warned: if you get another demerit, you will be expelled immediately.”" },
      { text: "The white paper and black ink of the notice feel like a heavy anchor pulling you down, making it hard to breathe." },
      { text: "Just then, casual chatter and footsteps come from the door—it's Akai." },
      { text: "He stands there, hands in his pockets, leaning lazily against the wooden doorframe, gesturing to you with a smirk:" },
      { speaker: "Akai", text: "“Hey, coming out?”" },
      { speaker: "Teacher", text: "The teacher's voice drops to an icy cold: “He's already ruined. I'm warning you, stay completely away from people like him!”" },
      { text: "Akai flies completely under the warning, staring right at you with a mocking and playful gaze: “Well, you coming?”" }
    ],
    choices: [
      {
        text: "【1. Leave with Akai】",
        nextNodeId: "node_leave_with_kai",
        statChanges: { moral: -15, relationships: +20, risk: +20, stress: +10 }
      },
      {
        text: "【2. Listen to the teacher】",
        nextNodeId: "node_record_stay_warning",
        statChanges: { stress: +5 }
      }
    ]
  },

  node_record_stay_warning: {
    id: "node_record_stay_warning",
    chapter: "Chapter 2",
    title: "Tangled Call",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "Your head is in a mess. You try to sit in the office and ignore him, but Akai's look becomes incredibly mocking:" },
      { speaker: "Akai", text: "“Oh, look at the good student. Turns out you're just a spineless coward. Go ahead and listen to your teacher, be a useless nobody forever.”" },
      { text: "Hearing “useless nobody” strikes your most vulnerable core. The long-suppressed resentment, urgent need for cash, and fear of being isolated overflow." },
      { text: "In the end, you grit your teeth, push your chair back, and stumble out of the office to catch up with Akai under the teacher's shocked and angry gaze." }
    ],
    nextBtnText: "Walk out of building",
    nextBotNodeId: "node_leave_with_kai"
  },

  node_leave_with_kai: {
    id: "node_leave_with_kai",
    chapter: "Chapter 2",
    title: "The Mire",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "Without looking back, you step out of the office, matching Akai's pace down to the main hall." },
      { speaker: "Teacher", text: "Behind you, the teacher's furious yell echoes: “Think clearly: don't regret this!”" },
      { text: "The rain outside has silently ceased. Akai leans against a pillar to pull out a cigarette, casually offering you one." },
      { speaker: "Akai", text: "“Relax. I've got a very easy, high-paying gig tonight. You're in.”" },
      { speaker: "You", text: "You take the cigarette, your lips hands shivering imperceptibly. “What exactly do we have to do?”" },
      { speaker: "Akai", text: "Akai curls his lip, dark and mysterious. “It's simple. Way less troublesome than stealing cigarettes last night.”" }
    ],
    nextBtnText: "Enter Chapter 3: First Hit",
    nextBotNodeId: "node_ch3_first_violent"
  },

  // BAD PATH: CH3 FIRST VIOLENT
  node_ch3_first_violent: {
    id: "node_ch3_first_violent",
    chapter: "Chapter 3",
    title: "First Strife",
    bgAtmosphere: "night_alley",
    rainIntensity: "none",
    lines: [
      { text: "1:00 AM. A dilapidated resettlement residential block alley." },
      { text: "Dim, yellow streetlights flicker. A rancid smell drifts from the dumpster." },
      { text: "Akai pulls you in front of three fierce-looking street thugs. One husky guy with dyed yellow hair gives you a contemptuous look:" },
      { speaker: "Yellow-haired Guy", text: "“Kid, this is the fresh meat you brought? Looks like a weak bookworm.”" },
      { text: "Akai bows and scrambles: “Yes, boss. This kid just fought a cashier for me yesterday. He's sharp.”" },
      { text: "The yellow-haired thug laughs. Out of nowhere, he drops a heavy, solid iron pipe onto the ground, making a loud metallic clang:" },
      { speaker: "You", text: "Your heart tightens instantly in terror. “What... are we doing with this?”" },
      { speaker: "Yellow-haired Guy", text: "His smirk widens. “An old geezer owes the boss interest and won't pay. Go loosen his bones and wake him up.”" },
      { text: "You peer into the darkness. A middle-aged man is slumped in the corner, already beaten bloody, squirming in the puddle and begging:" },
      { speaker: "Victim", text: "“Please... please, I'll definitely have the money by the day after tomorrow! Just give me a couple of days... please...”" },
      { text: "The yellow-haired man kicks the victim's shoulder ruthlessly. Then his sharp gaze locks onto you: “You take over. Make him bleed.”" },
      { text: "Your blood vessels throb violently, your palms soak with sweat, almost losing grip on the rusted heavy pipe." },
      { text: "Everyone's eyes are like blood-sucking leeches, waiting for your move. Akai leans in to whisper:" },
      { speaker: "Akai", text: "“Give it everything. At this moment, don't be a useless coward who gets stepped on forever.”" }
    ],
    choices: [
      {
        text: "【1. Do it】",
        nextNodeId: "node_attack_man",
        statChanges: { moral: -25, relationships: +15, risk: +30, stress: +25 },
        violenceAlert: true
      },
      {
        text: "【2. Hesitate to strike】",
        nextNodeId: "node_ch3_hesitate_warning",
        statChanges: { stress: +15 }
      }
    ]
  },

  node_ch3_hesitate_warning: {
    id: "node_ch3_hesitate_warning",
    chapter: "Chapter 3",
    title: "Coercion",
    bgAtmosphere: "night_alley",
    rainIntensity: "none",
    lines: [
      { text: "You tremble and step back, the iron pipe feeling burning hot: “I... I can't do this. This is going too far...”" },
      { speaker: "Yellow-haired Guy", text: "“Stupid waste. What are you playing pure for? When you pre-collected cash and stole cigarettes, why didn't you stay clean? Hit him, or I'll break you!”" },
      { text: "The slap leaves your head spinning, your mouth filling with the thick, metallic taste of blood." },
      { text: "Akai looks anxious, almost pleading, pushing the pipe back into your fingers:" },
      { speaker: "Akai", text: "“Just do what he says! Or neither of us leaves here tonight! Hit him!”" },
      { text: "Fear, suffocation, and your partner's desperate yells under overwhelming malice completely break your last line of defense—" }
    ],
    nextBtnText: "Strike down brutally",
    nextBotNodeId: "node_attack_man"
  },

  node_attack_man: {
    id: "node_attack_man",
    chapter: "Chapter 3",
    title: "Drawn Blood",
    bgAtmosphere: "night_alley",
    rainIntensity: "none",
    lines: [
      { text: "The heavy iron pipe sweeps through the dark with a sharp, screaming whistle, slamming down onto the shadow on the ground." },
      { text: "Only when a blood-curdling cry echoes do you snap out of it." },
      { text: "The split-second sickening crunch of breaking bones makes you want to heave. You stumble back several steps in sheer horror." },
      { text: "You stare blankly at the silent, twitching man on the ground spitting bloody foam, gasping for air." },
      { speaker: "Yellow-haired Guy", text: "“Haha, yes! Beautiful! Now you're one of us for real!”" },
      { text: "Akai wipes his sweat, his eyes filled with unprecedented recognition and a bizarre reverence." },
      { text: "For the first time, you actually feel 'recognized', 'needed', and a twisted sense of 'security' from these outlaws." },
      { text: "Your brain fires frantically, as if accepting this fate. At this moment—" },
      { text: "【System Notice: Your Violence Rate is skyrocketing】" }
    ],
    nextBtnText: "Enter Chapter 4: Real Trouble",
    nextBotNodeId: "node_ch4_real_trouble"
  },

  // BAD PATH: CH4 REAL TROUBLE
  node_ch4_real_trouble: {
    id: "node_ch4_real_trouble",
    chapter: "Chapter 4",
    title: "Real Trouble",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    lines: [
      { text: "A few weeks later. You've become a complete street thug. Skipping school eight days out of ten." },
      { text: "The school calls your mother repeatedly, but she is always out drinking or gambling, completely absent from your life." },
      { text: "You are thoroughly entangled with Akai, the loan sharks, and their illegal dealings." },
      { text: "Until that dark, quiet night when everything came crashing down. A deal went horribly wrong." },
      { text: "An empty factory parking lot. The buyers turned on you right after getting the goods. Switchblades instantly flashed." },
      { text: "Uncontrollable screaming and murderous chaos erupted. Someone yelled frantically: “Run! Someone is going to die!”" },
      { text: "Akai roars, locked in a brutal brawl with a heavily tattooed muscular guy. Blood splatters everywhere." },
      { text: "Panicking, you stumble backward, right onto a blood-stained spring knife on the ground. A hostile thug rushes at you with a heavy club." }
    ],
    choices: [
      {
        text: "【1. Pick up knife and fight back】",
        nextNodeId: "node_stab_back",
        statChanges: { moral: -30, relationships: +5, risk: +50, stress: +50 }
      },
      {
        text: "【2. Evade and retreat】",
        nextNodeId: "node_ch4_avoid_warning",
        statChanges: { stress: +25 }
      }
    ]
  },

  node_ch4_avoid_warning: {
    id: "node_ch4_avoid_warning",
    chapter: "Chapter 4",
    title: "Desperate Move",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    lines: [
      { text: "You instinctively try to roll under a rusted car, but the thug is ruthless, slamming his club down!" },
      { text: "You barely dodge it, your shoulder crunching with excruciating pain. His eyes are bloodshot, trying to drive his blade into your stomach." },
      { speaker: "Akai", text: "Nearby, Akai is being choked, his face purple, his fingers bloody, helpless to save you." },
      { text: "In this split second of life-or-death, the only thing nearby is the knife glinting in the blood puddle..." }
    ],
    nextBtnText: "Grab knife and fight!",
    nextBotNodeId: "node_stab_back"
  },

  node_stab_back: {
    id: "node_stab_back",
    chapter: "Chapter 4",
    title: "Crossing Line",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    lines: [
      { text: "In that second, you lose all humane thoughts. Pure instinct drives you to grip the metal handle and pierce forward—" },
      { text: "Once." },
      { text: "Twice." },
      { text: "A sickening squelch of tearing flesh... Only on the third plunge, with your right hand completely drenched in warm blood, does the thug halt." },
      { text: "The world seems to go entirely deaf." },
      { text: "Your face is splattered with thick hot blood. The thug gasps, falling straight to his knees, dark blood soaking into the sand." },
      { speaker: "Akai", text: "Akai stares in shock, his voice completely cracked: “You... you killed him... We're done for...”" },
      { text: "Very nearby, a chorus of high-pitched police sirens tears the night sky to shreds." },
      { text: "Slumped in a pool of blood, staring at your gory, trembling, lifeless hands, you finally realize:" },
      { text: "You have crossed a line from which there is absolutely no coming back." }
    ],
    nextBtnText: "Face trial and prison",
    nextBotNodeId: "node_ending_1724"
  },

  node_ending_1724: {
    id: "node_ending_1724",
    chapter: "Final",
    title: "【Number 1724】",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    endingCode: "1724",
    lines: [
      { text: "【Bad Ending: Number 1724】" },
      { text: "The colossal steel gate screeches shut with a heavy clang, sounding like the final nail in your coffin." },
      { text: "Silence in the cage. You sit in a dim concrete cell. All around you are grey mouldy walls and iron bars." },
      { speaker: "Officer", text: "“From today on, forget about your parents or your name. Your code is Number 1724.”" },
      { text: "From that day, your life and name are silently erased from this earth. No family, no past." },
      { text: "The shocking news of your arrest soon fades from school talks, becoming nothing more than gossip." },
      { text: "Akai, crippled and convicted, was sent to another correction facility, gone from your life." },
      { text: "You sit on the threadbare iron cot, letting regret and emptiness hollow out your soul." },
      { text: "Staring up at the small window, you suddenly recall that rainy afternoon, years ago." },
      { text: "If you hadn't nodded when Akai asked if you needed cash... If you hadn't crossed that store door..." },
      { text: "Could you still be walking under the warm summer sun, living a simple, honest life?" },
      { text: "—— Screen fades black ——" }
    ]
  }
};
