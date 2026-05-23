const QUESTIONS = {
  anime: {
    easy: [
      { q: "Who is the protagonist of Naruto?", o: ["Sasuke Uchiha", "Naruto Uzumaki", "Rock Lee", "Kakashi Hatake"], a: 1 },
      { q: "Which transformation did Goku first achieve in Dragon Ball Z?", o: ["Super Saiyan 2", "Ultra Instinct", "Super Saiyan", "Super Saiyan God"], a: 2 },
      { q: "Who is the main character in Attack on Titan?", o: ["Levi Ackerman", "Armin Arlert", "Mikasa Ackerman", "Eren Yeager"], a: 3 },
      { q: "Who is the captain of the Straw Hat Pirates in One Piece?", o: ["Roronoa Zoro", "Sanji", "Nami", "Monkey D. Luffy"], a: 3 },
      { q: "What is the name of the hero school in My Hero Academia?", o: ["Ketsubutsu Academy", "Shiketsu High", "Seiai Academy", "U.A. High School"], a: 3 },
      { q: "What shinigami drops the Death Note to Light Yagami?", o: ["Rem", "Gelus", "Sidoh", "Ryuk"], a: 3 },
      { q: "In Demon Slayer, what is the main combat system called?", o: ["Aura Technique", "Sword Art", "Ki Style", "Breathing Style"], a: 3 },
      { q: "What is Pikachu's type in Pokémon?", o: ["Fire", "Water", "Grass", "Electric"], a: 3 },
    ],
    medium: [
      { q: "What is Tanjiro's first Breathing Style in Demon Slayer?", o: ["Flame Breathing", "Thunder Breathing", "Wind Breathing", "Water Breathing"], a: 3 },
      { q: "In Fullmetal Alchemist, Edward Elric's prosthetic limbs are made of what?", o: ["Steel", "Carbon Fiber", "Alchemy Construct", "Automail"], a: 3 },
      { q: "What is the name of the ability system in Hunter x Hunter?", o: ["Ki", "Chakra", "Aura", "Nen"], a: 3 },
      { q: "Naruto's signature jutsu is the:", o: ["Rasengan", "Wind Rasen Shuriken", "Summoning Jutsu", "Shadow Clone Jutsu"], a: 3 },
      { q: "In One Piece, how many types of Haki exist?", o: ["2", "4", "5", "3"], a: 3 },
      { q: "Who is the final antagonist in Death Note?", o: ["L", "Mello", "Light Yagami", "Near"], a: 3 },
      { q: "What organization does Levi Ackerman belong to in Attack on Titan?", o: ["Military Police", "Garrison", "Training Corps", "Survey Corps"], a: 3 },
      { q: "In Dragon Ball Z, which planet is Goku originally from?", o: ["Planet Namek", "Earth", "Planet Frieza", "Planet Vegeta"], a: 3 },
    ],
    hard: [
      { q: "In Steins;Gate, what is the divergence number of the Steins;Gate worldline?", o: ["0.571024", "1.130205", "0.999999", "1.048596"], a: 3 },
      { q: "What is Gon Freecss's Nen type in Hunter x Hunter?", o: ["Emission", "Transmutation", "Manipulation", "Enhancement"], a: 3 },
      { q: "In Neon Genesis Evangelion, NERV's motto comes from which author?", o: ["Shakespeare", "Dostoyevsky", "Nietzsche", "Robert Browning"], a: 3 },
      { q: "What forbidden technique did Minato Namikaze use to seal the Nine-Tails?", o: ["Flying Thunder God", "Eight Gates", "Reaper Death Seal", "Dead Demon Consuming Seal"], a: 3 },
      { q: "In Attack on Titan, which year does the main arc take place?", o: ["Year 850", "Year 845", "Year 857", "Year 854"], a: 3 },
      { q: "What is the name of the highest form of Ichigo's Bankai in Bleach?", o: ["Tensa Zangetsu", "Mugetsu", "Getsuga Tensho", "True Shikai"], a: 1 },
    ],
  },

  cricket: {
    easy: [
      { q: "Who holds the record for most Test centuries?", o: ["Brian Lara", "Ricky Ponting", "Jacques Kallis", "Sachin Tendulkar"], a: 3 },
      { q: "How many players are on a cricket team?", o: ["9", "10", "12", "11"], a: 3 },
      { q: "Which country won the first ICC Cricket World Cup in 1975?", o: ["Australia", "England", "India", "West Indies"], a: 3 },
      { q: "What is scoring zero runs in cricket called?", o: ["Goose", "Blob", "Zero", "Duck"], a: 3 },
      { q: "How many balls are in a standard over?", o: ["5", "7", "8", "6"], a: 3 },
      { q: "What year did India win its first Cricket World Cup?", o: ["1975", "1979", "1987", "1983"], a: 3 },
      { q: "What does 'LBW' stand for in cricket?", o: ["Left Bat Wide", "Last Ball Win", "Left Before Wicket", "Leg Before Wicket"], a: 3 },
      { q: "What is the maximum number of runs scored off a single ball?", o: ["4", "5", "7", "6"], a: 3 },
    ],
    medium: [
      { q: "Who was the first bowler to take 800 Test wickets?", o: ["Shane Warne", "Anil Kumble", "James Anderson", "Muttiah Muralitharan"], a: 3 },
      { q: "Who scored the first double century (200*) in ODI cricket?", o: ["Rohit Sharma", "Martin Guptill", "Chris Gayle", "Sachin Tendulkar"], a: 3 },
      { q: "Three wickets in three consecutive balls is called?", o: ["Triple play", "Perfect over", "Golden duck triple", "Hat-trick"], a: 3 },
      { q: "What is Brian Lara's highest Test score?", o: ["375*", "390*", "412*", "400*"], a: 3 },
      { q: "Who has the most wickets in IPL history?", o: ["Amit Mishra", "Dwayne Bravo", "Bhuvneshwar Kumar", "Lasith Malinga"], a: 3 },
      { q: "What is the Duckworth-Lewis method used for?", o: ["Calculating ratings", "Deciding toss", "Determining follow-on", "Revised targets in rain-affected matches"], a: 3 },
      { q: "Which team won the 2011 ICC Cricket World Cup?", o: ["Australia", "Sri Lanka", "Pakistan", "India"], a: 3 },
      { q: "Who holds the highest individual Test score?", o: ["Don Bradman (334)", "Hanif Mohammad (337)", "Gary Sobers (365*)", "Brian Lara (400*)"], a: 3 },
    ],
    hard: [
      { q: "How many runs did Bradman need in his final Test innings to average 100?", o: ["0", "2", "6", "4"], a: 3 },
      { q: "Which bowler took all 10 wickets in a single Test innings?", o: ["Shane Warne", "Muttiah Muralitharan", "Anil Kumble", "Jim Laker"], a: 3 },
      { q: "What is the highest team score in ODI history?", o: ["443/9 Sri Lanka", "458/5 South Africa", "472/3 India", "481/6 England"], a: 3 },
      { q: "In which year did the first official Test match take place?", o: ["1857", "1895", "1900", "1877"], a: 3 },
      { q: "Who was the first player to score 10,000 ODI runs?", o: ["Ricky Ponting", "Sanath Jayasuriya", "Brian Lara", "Sachin Tendulkar"], a: 3 },
      { q: "What is the record for the fastest ODI century in terms of balls?", o: ["35 balls", "31 balls", "28 balls", "30 balls"], a: 3 },
    ],
  },

  geography: {
    easy: [
      { q: "What is the capital of France?", o: ["Lyon", "Marseille", "Bordeaux", "Paris"], a: 3 },
      { q: "What is the largest ocean on Earth?", o: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 },
      { q: "On which continent is the Sahara Desert?", o: ["Asia", "Australia", "South America", "Africa"], a: 3 },
      { q: "What is the tallest mountain in the world?", o: ["K2", "Mont Blanc", "Kilimanjaro", "Mount Everest"], a: 3 },
      { q: "Which country has the largest population as of 2024?", o: ["USA", "China", "Indonesia", "India"], a: 3 },
      { q: "What is the longest river in the world?", o: ["Amazon", "Yangtze", "Mississippi", "Nile"], a: 3 },
      { q: "What is the capital of Japan?", o: ["Kyoto", "Osaka", "Hiroshima", "Tokyo"], a: 3 },
      { q: "What is the smallest continent?", o: ["Europe", "Antarctica", "South America", "Australia"], a: 3 },
    ],
    medium: [
      { q: "What is the capital of Australia?", o: ["Sydney", "Melbourne", "Brisbane", "Canberra"], a: 3 },
      { q: "What is the deepest lake in the world?", o: ["Lake Superior", "Caspian Sea", "Lake Tanganyika", "Lake Baikal"], a: 3 },
      { q: "Which country has the most natural lakes?", o: ["Russia", "USA", "Finland", "Canada"], a: 3 },
      { q: "What is the smallest country in the world?", o: ["Monaco", "San Marino", "Liechtenstein", "Vatican City"], a: 3 },
      { q: "Which country is the largest by land area?", o: ["Canada", "China", "USA", "Russia"], a: 3 },
      { q: "Which is the highest plateau in the world?", o: ["Colorado Plateau", "Deccan Plateau", "Bolivian Plateau", "Tibetan Plateau"], a: 3 },
      { q: "What is the capital of Canada?", o: ["Toronto", "Vancouver", "Montreal", "Ottawa"], a: 3 },
      { q: "Which ocean lies between Africa and Australia?", o: ["Atlantic", "Pacific", "Southern", "Indian"], a: 3 },
    ],
    hard: [
      { q: "Which country has the most time zones in the world?", o: ["Russia", "USA", "UK", "France"], a: 3 },
      { q: "Which African country has the largest population?", o: ["Ethiopia", "Egypt", "DR Congo", "Nigeria"], a: 3 },
      { q: "What is the deepest point on Earth called?", o: ["Tonga Trench", "Java Trench", "Puerto Rico Trench", "Challenger Deep"], a: 3 },
      { q: "What is the current capital of Kazakhstan?", o: ["Almaty", "Shymkent", "Karaganda", "Astana"], a: 3 },
      { q: "Which strait separates Europe from Africa?", o: ["Bosphorus", "Hormuz", "Malacca", "Gibraltar"], a: 3 },
      { q: "What is the name of the world's largest hot desert?", o: ["Arabian Desert", "Gobi Desert", "Kalahari", "Sahara"], a: 3 },
    ],
  },

  indian_history: {
    easy: [
      { q: "Who was India's first Prime Minister?", o: ["Mahatma Gandhi", "Sardar Patel", "B.R. Ambedkar", "Jawaharlal Nehru"], a: 3 },
      { q: "In what year did India gain independence?", o: ["1945", "1946", "1948", "1947"], a: 3 },
      { q: "Who is known as the 'Father of the Nation' in India?", o: ["Nehru", "Ambedkar", "Bhagat Singh", "Mahatma Gandhi"], a: 3 },
      { q: "Who wrote India's national anthem 'Jana Gana Mana'?", o: ["Bankim Chatterjee", "Sarojini Naidu", "Subramanya Bharati", "Rabindranath Tagore"], a: 3 },
      { q: "What march did Gandhi lead against the salt tax in 1930?", o: ["Quit India March", "Non-Cooperation March", "Swadeshi March", "Salt March (Dandi)"], a: 3 },
      { q: "Who was the founder of the Mughal Empire?", o: ["Akbar", "Humayun", "Shah Jahan", "Babur"], a: 3 },
      { q: "In which year was the Indian Constitution adopted?", o: ["1947", "1948", "1952", "1950"], a: 3 },
      { q: "What is the name of India's first satellite?", o: ["Rohini", "Bhaskar", "APPLE", "Aryabhata"], a: 3 },
    ],
    medium: [
      { q: "In what year did the Battle of Plassey take place?", o: ["1750", "1764", "1780", "1757"], a: 3 },
      { q: "Who was the last Viceroy of India?", o: ["Lord Curzon", "Lord Wavell", "Lord Irwin", "Lord Mountbatten"], a: 3 },
      { q: "The Indian National Army (INA) was also known as?", o: ["Bharatiya Sena", "Swatantra Sainya", "Indian Liberation Front", "Azad Hind Fauj"], a: 3 },
      { q: "Who was the first woman President of the Indian National Congress?", o: ["Sarojini Naidu", "Aruna Asaf Ali", "Vijaya Lakshmi", "Annie Besant"], a: 3 },
      { q: "Who was Chandragupta Maurya's chief advisor?", o: ["Vishakhadatta", "Bindusara", "Ashoka", "Chanakya"], a: 3 },
      { q: "In which year did the Sepoy Mutiny begin?", o: ["1842", "1865", "1870", "1857"], a: 3 },
      { q: "Who established the Maratha Empire?", o: ["Peshwa Baji Rao", "Nana Sahib", "Sambhaji", "Chhatrapati Shivaji"], a: 3 },
      { q: "'Satyameva Jayate' means:", o: ["May Truth Prevail", "Victory to the Nation", "Truth is God", "Truth Alone Triumphs"], a: 3 },
    ],
    hard: [
      { q: "Who built the Red Fort in Delhi?", o: ["Akbar", "Jahangir", "Aurangzeb", "Shah Jahan"], a: 3 },
      { q: "Which treaty ended the First Anglo-Maratha War?", o: ["Treaty of Purandar", "Treaty of Bassein", "Treaty of Deogaon", "Treaty of Salbai"], a: 3 },
      { q: "What was Chanakya's real birth name?", o: ["Chandragupta", "Arthakara", "Kautilya the Elder", "Vishnugupta"], a: 3 },
      { q: "Who was the first Indian to win a Nobel Prize?", o: ["C.V. Raman", "Amartya Sen", "Mother Teresa", "Rabindranath Tagore"], a: 3 },
      { q: "In which year was the Indian National Congress founded?", o: ["1875", "1880", "1895", "1885"], a: 3 },
      { q: "What was Mumbai's official colonial name under British rule?", o: ["Bom Baim", "Mumba", "Mahim", "Bombay"], a: 3 },
    ],
  },

  science: {
    easy: [
      { q: "What is the chemical symbol for Gold?", o: ["Go", "Ag", "Gd", "Au"], a: 3 },
      { q: "How many planets are in our solar system?", o: ["7", "9", "10", "8"], a: 3 },
      { q: "What gas do plants absorb during photosynthesis?", o: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"], a: 3 },
      { q: "What is the largest organ in the human body?", o: ["Liver", "Brain", "Lungs", "Skin"], a: 3 },
      { q: "What is the powerhouse of the cell?", o: ["Nucleus", "Ribosome", "Golgi apparatus", "Mitochondria"], a: 3 },
      { q: "Who developed the theory of relativity?", o: ["Isaac Newton", "Nikola Tesla", "Stephen Hawking", "Albert Einstein"], a: 3 },
      { q: "What is the chemical formula for water?", o: ["H2O2", "HO2", "H3O", "H2O"], a: 3 },
      { q: "Which planet is known as the Red Planet?", o: ["Venus", "Jupiter", "Mercury", "Mars"], a: 3 },
    ],
    medium: [
      { q: "What is the atomic number of Carbon?", o: ["4", "8", "12", "6"], a: 3 },
      { q: "Approximately, what is the speed of light in a vacuum?", o: ["3×10⁶ m/s", "3×10¹⁰ m/s", "3×10¹² m/s", "3×10⁸ m/s"], a: 3 },
      { q: "Who discovered penicillin?", o: ["Louis Pasteur", "Marie Curie", "Joseph Lister", "Alexander Fleming"], a: 3 },
      { q: "What is the most abundant gas in Earth's atmosphere?", o: ["Oxygen", "CO₂", "Argon", "Nitrogen"], a: 3 },
      { q: "What does DNA stand for?", o: ["Double Nucleic Acid", "Dual Nitrogen Adenine", "Deoxyribose Natural Acid", "Deoxyribonucleic acid"], a: 3 },
      { q: "What is the approximate half-life of Carbon-14?", o: ["1,000 years", "10,000 years", "50,000 years", "5,730 years"], a: 3 },
      { q: "What type of wave is visible light?", o: ["Sound wave", "Mechanical wave", "Transverse sound wave", "Electromagnetic wave"], a: 3 },
      { q: "What is the chemical symbol for Iron?", o: ["Ir", "In", "Io", "Fe"], a: 3 },
    ],
    hard: [
      { q: "What does the Heisenberg Uncertainty Principle state?", o: ["Energy is conserved", "Electrons orbit in fixed paths", "Wave-particle duality is universal", "Position and momentum can't both be precisely known"], a: 3 },
      { q: "Which particle carries the strong nuclear force?", o: ["Photon", "W boson", "Z boson", "Gluon"], a: 3 },
      { q: "The Chandrasekhar limit is approximately:", o: ["0.5 solar masses", "3 solar masses", "5 solar masses", "1.4 solar masses"], a: 3 },
      { q: "In what year was the Higgs Boson confirmed at CERN?", o: ["2008", "2010", "2015", "2012"], a: 3 },
      { q: "What quantum phenomenon allows particles to affect each other instantly?", o: ["Superposition", "Quantum tunneling", "Wave function collapse", "Quantum entanglement"], a: 3 },
      { q: "What is the pH of pure water at 25°C?", o: ["5", "6", "8", "7"], a: 3 },
    ],
  },
};

function buildQuestionPool() {
  const pool = { easy: [], medium: [], hard: [] };
  const categoryNames = {
    anime: "🎌 Anime", cricket: "🏏 Cricket",
    geography: "🌍 Geography", indian_history: "🏛️ Indian History", science: "🔬 Science"
  };
  for (const [cat, levels] of Object.entries(QUESTIONS)) {
    for (const [diff, qs] of Object.entries(levels)) {
      for (const q of qs) {
        pool[diff].push({ ...q, category: cat, categoryLabel: categoryNames[cat], difficulty: diff });
      }
    }
  }
  for (const diff of ['easy', 'medium', 'hard']) shuffle(pool[diff]);
  return pool;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
