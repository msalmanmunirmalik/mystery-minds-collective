export type Category = 'crime' | 'science' | 'history' | 'logic';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Clue {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'evidence' | 'witness' | 'timeline';
}

export interface Mystery {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  scenario: string;
  clues: Clue[];
  options: string[];
  correctAnswer: number;
  solution: string;
  learning: string;
  timeLimit: number; // in seconds
}

export const mysteries: Mystery[] = [
  {
    id: 'missing-painting',
    title: 'The Missing Masterpiece',
    category: 'crime',
    difficulty: 'easy',
    scenario: 'A valuable painting has vanished from the Riverside Gallery. The security guard claims he never left his post, but the painting disappeared between 2 PM and 3 PM. Three people were in the gallery during this time.',
    clues: [
      {
        id: 'c1',
        title: 'Security Footage',
        content: 'The camera shows the guard leaving for exactly 8 minutes at 2:15 PM to use the restroom.',
        type: 'evidence'
      },
      {
        id: 'c2',
        title: 'Visitor Log',
        content: 'Alice (art student) entered at 1:45 PM, Bob (tourist with large backpack) at 2:10 PM, Carol (art critic) at 2:30 PM.',
        type: 'text'
      },
      {
        id: 'c3',
        title: 'Guard\'s Statement',
        content: '"I swear I was there the whole time! Well, except for a quick bathroom break, but that was only a few minutes."',
        type: 'witness'
      },
      {
        id: 'c4',
        title: 'Backpack Policy',
        content: 'Gallery rules require all bags larger than 12 inches to be checked at the front desk. Bob\'s backpack was never checked.',
        type: 'evidence'
      }
    ],
    options: [
      'Alice the art student',
      'Bob the tourist',
      'Carol the art critic',
      'The security guard'
    ],
    correctAnswer: 1,
    solution: 'Bob the tourist is the thief! He entered at 2:10 PM with a large backpack that wasn\'t checked (violating gallery policy). The guard left at 2:15 PM for 8 minutes - giving Bob the perfect window. Carol arrived at 2:30 PM, after the theft window, and Alice was there before Bob, making her a witness, not the thief.',
    learning: 'This mystery teaches the importance of timeline analysis and spotting policy violations. In real investigations, small procedural oversights often provide crucial evidence.',
    timeLimit: 300
  },
  {
    id: 'lab-sabotage',
    title: 'The Sabotaged Experiment',
    category: 'science',
    difficulty: 'medium',
    scenario: 'Dr. Chen\'s groundbreaking chemistry experiment was ruined overnight. Someone added a reactive substance to her carefully prepared solution. Four lab assistants had access to the lab that night.',
    clues: [
      {
        id: 'c1',
        title: 'Chemical Analysis',
        content: 'The contaminant was sodium hydroxide (NaOH), a strong base. Dr. Chen\'s original solution was acidic.',
        type: 'evidence'
      },
      {
        id: 'c2',
        title: 'Lab Access Log',
        content: 'Marcus (9 PM - 10 PM), Linda (10 PM - 11 PM), James (11 PM - 12 AM), Sara (12 AM - 1 AM)',
        type: 'timeline'
      },
      {
        id: 'c3',
        title: 'Project Notes',
        content: 'Marcus is working on acid-base reactions. Linda studies organic compounds. James works with metals. Sara researches polymers.',
        type: 'text'
      },
      {
        id: 'c4',
        title: 'Equipment Check',
        content: 'The NaOH storage cabinet shows it was accessed at 9:47 PM according to the electronic lock.',
        type: 'evidence'
      },
      {
        id: 'c5',
        title: 'Motive Investigation',
        content: 'Marcus was recently passed over for a promotion that went to Dr. Chen. He complained to colleagues about it.',
        type: 'witness'
      }
    ],
    options: [
      'Marcus - works with acid-base reactions',
      'Linda - studies organic compounds',
      'James - works with metals',
      'Sara - researches polymers'
    ],
    correctAnswer: 0,
    solution: 'Marcus is the saboteur! The NaOH cabinet was accessed at 9:47 PM, which falls within Marcus\'s access window (9-10 PM). He\'s the only one who works with acid-base reactions, so he would know exactly how NaOH would ruin an acidic solution. Plus, he had a clear motive - resentment over being passed for promotion.',
    learning: 'This mystery demonstrates how scientific knowledge can be both a tool and a clue. Understanding chemical reactions (acids neutralize with bases) combined with timeline analysis reveals the culprit.',
    timeLimit: 300
  },
  {
    id: 'royal-heir',
    title: 'The True Royal Heir',
    category: 'history',
    difficulty: 'medium',
    scenario: 'In the kingdom of Valdoria, the old king has died without declaring an heir. Three people claim the throne, each with documents proving their lineage. Only one is legitimate.',
    clues: [
      {
        id: 'c1',
        title: 'Royal Decree of 1847',
        content: 'The king declared that succession passes through the eldest child, regardless of gender, but only to those born within the castle walls.',
        type: 'text'
      },
      {
        id: 'c2',
        title: 'Lord Edmund\'s Claim',
        content: 'Edmund, 45, is the king\'s nephew. His birth certificate shows he was born in the Royal Castle. His mother was the king\'s sister.',
        type: 'evidence'
      },
      {
        id: 'c3',
        title: 'Princess Margot\'s Claim',
        content: 'Margot, 38, is the king\'s daughter. Her birth certificate shows she was born during a royal visit to the Summer Palace, not the castle.',
        type: 'evidence'
      },
      {
        id: 'c4',
        title: 'Duke Henrik\'s Claim',
        content: 'Henrik, 42, is the king\'s son. His birth certificate shows he was born in the Royal Castle. However, records show his mother was not officially married to the king until Henrik was 2 years old.',
        type: 'evidence'
      },
      {
        id: 'c5',
        title: 'Marriage Law of 1820',
        content: 'Royal succession requires legitimate birth - children must be born after their parents\' official marriage.',
        type: 'text'
      }
    ],
    options: [
      'Lord Edmund - the king\'s nephew',
      'Princess Margot - the king\'s daughter',
      'Duke Henrik - the king\'s son',
      'None of them qualify'
    ],
    correctAnswer: 3,
    solution: 'None of them qualify! Edmund was born in the castle but is only a nephew, not a direct descendant. Margot is the king\'s daughter but was born at the Summer Palace, not within castle walls as required. Henrik was born in the castle but before his parents were married, making him illegitimate under the 1820 law. The throne remains unclaimed.',
    learning: 'Historical succession laws were incredibly complex and specific. This mystery shows how legal technicalities shaped history and why many royal families had succession crises.',
    timeLimit: 300
  },
  {
    id: 'logic-grid',
    title: 'The Detective\'s Dinner',
    category: 'logic',
    difficulty: 'easy',
    scenario: 'Four detectives - Holmes, Poirot, Marple, and Columbo - are having dinner. Each ordered a different dish: steak, fish, pasta, or salad. Can you figure out who ordered what?',
    clues: [
      {
        id: 'c1',
        title: 'Clue 1',
        content: 'Holmes is allergic to seafood and never orders fish.',
        type: 'text'
      },
      {
        id: 'c2',
        title: 'Clue 2',
        content: 'Marple always orders something vegetarian. She chose either pasta or salad.',
        type: 'text'
      },
      {
        id: 'c3',
        title: 'Clue 3',
        content: 'Columbo said: "I wanted to order what Marple got, but she took the last salad."',
        type: 'witness'
      },
      {
        id: 'c4',
        title: 'Clue 4',
        content: 'Poirot commented: "This fish is excellent! Much better than that overcooked steak Holmes ordered."',
        type: 'witness'
      }
    ],
    options: [
      'Holmes: Steak, Poirot: Fish, Marple: Salad, Columbo: Pasta',
      'Holmes: Pasta, Poirot: Fish, Marple: Salad, Columbo: Steak',
      'Holmes: Steak, Poirot: Pasta, Marple: Salad, Columbo: Fish',
      'Holmes: Fish, Poirot: Steak, Marple: Pasta, Columbo: Salad'
    ],
    correctAnswer: 0,
    solution: 'The answer is: Holmes: Steak, Poirot: Fish, Marple: Salad, Columbo: Pasta. From Clue 4, we know Poirot has fish and Holmes has steak. From Clue 3, Marple has salad (since Columbo wanted it but she took the last one). This leaves pasta for Columbo. This matches all clues: Holmes doesn\'t have fish (Clue 1), Marple has something vegetarian (Clue 2).',
    learning: 'Logic grid puzzles teach systematic deduction. By eliminating impossibilities and connecting clues, you can solve complex problems step by step.',
    timeLimit: 300
  },
  {
    id: 'impossible-alibi',
    title: 'The Impossible Alibi',
    category: 'crime',
    difficulty: 'hard',
    scenario: 'A diamond was stolen from a jewelry store at exactly 3:00 PM. The thief left no fingerprints but was caught on a blurry security camera. Three suspects all claim to have alibis.',
    clues: [
      {
        id: 'c1',
        title: 'Suspect 1: David',
        content: 'David claims he was at the movies. He has a ticket stub for a 2:30 PM showing. The theater is 25 minutes from the jewelry store.',
        type: 'witness'
      },
      {
        id: 'c2',
        title: 'Suspect 2: Emma',
        content: 'Emma says she was video calling her mother from 2:45 PM to 3:15 PM. Phone records confirm this. The call was made from her home, 40 minutes from the store.',
        type: 'evidence'
      },
      {
        id: 'c3',
        title: 'Suspect 3: Frank',
        content: 'Frank claims he was at a coffee shop. The barista remembers him ordering at "around 3 PM" and staying for 30 minutes.',
        type: 'witness'
      },
      {
        id: 'c4',
        title: 'Security Footage Detail',
        content: 'The blurry figure appears to be wearing a distinctive red jacket. David owns a red jacket. Emma was seen in a red jacket yesterday. Frank never wears red.',
        type: 'evidence'
      },
      {
        id: 'c5',
        title: 'Movie Verification',
        content: 'The movie David claimed to see was 2 hours long. Theater staff don\'t recall seeing him, and the theater has a strict no-reentry policy.',
        type: 'evidence'
      },
      {
        id: 'c6',
        title: 'Coffee Shop Location',
        content: 'The coffee shop where Frank was seen is only 5 minutes from the jewelry store.',
        type: 'text'
      }
    ],
    options: [
      'David - his movie alibi is suspicious',
      'Emma - the video call could be faked',
      'Frank - he was nearby and has no solid alibi',
      'Cannot be determined from these clues'
    ],
    correctAnswer: 0,
    solution: 'David is the thief! His alibi falls apart under scrutiny. While he has a ticket stub for 2:30 PM, no one saw him at the theater. The no-reentry policy means he could have bought a ticket but never attended. At 25 minutes away, he could easily reach the jewelry store by 3 PM, commit the theft, and return. Emma has a verified video call with records. Frank was at a nearby coffee shop, but the barista confirms he was there "around 3 PM" - likely just after the theft occurred, making him a witness, not the thief.',
    learning: 'This mystery shows that alibis must be verified, not just accepted. Physical evidence (ticket stubs) means nothing without witness confirmation. Always look for gaps in the timeline!',
    timeLimit: 300
  }
];

export const getCategoryLabel = (category: Category): string => {
  const labels: Record<Category, string> = {
    crime: '🔍 Crime',
    science: '🔬 Science',
    history: '📜 History',
    logic: '🧩 Logic'
  };
  return labels[category];
};

export const getDifficultyLabel = (difficulty: Difficulty): string => {
  const labels: Record<Difficulty, string> = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard'
  };
  return labels[difficulty];
};

export const getMysteryById = (id: string): Mystery | undefined => {
  return mysteries.find(m => m.id === id);
};

export const getMysteriesByCategory = (category: Category): Mystery[] => {
  return mysteries.filter(m => m.category === category);
};

export const getMysteriesByDifficulty = (difficulty: Difficulty): Mystery[] => {
  return mysteries.filter(m => m.difficulty === difficulty);
};
