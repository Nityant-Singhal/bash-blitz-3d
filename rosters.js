// Official-inspired 2026-27 BBL|16 (Men's) & WBBL|12 (Women's) Franchise Colors & Squads
// Clean non-sponsored procedural kits matching authentic franchise palettes

export const BBL_TEAMS = [
  {
    id: 'scorchers', league: 'BBL', name: 'Perth Scorchers', short: 'Scorchers', code: 'SCO',
    primary: '#FF5E00', secondary: '#141519', accent: '#FFB703', pants: '#FF5E00', pad: '#FF5E00', style: 'flames', price: 0,
    squad: [
      { name: 'Mitchell Marsh',   surname: 'MARSH',      num: 8,  hand: 'RHB', role: 'All-Rounder • Power Hitter', bowlType: 'RFM', isSpin: false, bat: 95, bowl: 80, bio: 'Explosive opener who bullies pace bowlers cleanly down the ground.' },
      { name: 'Ashton Turner',    surname: 'TURNER',     num: 17, hand: 'RHB', role: 'Captain • Finisher',         bowlType: 'OB',  isSpin: true,  bat: 92, bowl: 72, bio: 'Clutch skipper renowned for fearless death-over chasing.' },
      { name: 'Cooper Connolly',  surname: 'CONNOLLY',   num: 7,  hand: 'LHB', role: 'All-Rounder • Left-Hander',  bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 82, bio: 'Dynamic southpaw with crisp lofted drives and flat left-arm spin.' },
      { name: 'Zak Crawley',      surname: 'CRAWLEY',    num: 11, hand: 'RHB', role: 'Top-Order • Stroke Maker',   bowlType: 'RM',  isSpin: false, bat: 89, bowl: 52, bio: 'Tall elegant opener piercing extra cover with long reach.' },
      { name: 'Aaron Hardie',     surname: 'HARDIE',     num: 20, hand: 'RHB', role: 'All-Rounder • Seam Option',  bowlType: 'RFM', isSpin: false, bat: 88, bowl: 85, bio: 'Reliable hitter and heavy-ball seamer thriving under lights.' },
      { name: 'Jhye Richardson',  surname: 'RICHARDSON', num: 15, hand: 'RHB', role: 'Strike Pacer • Outswing',    bowlType: 'RF',  isSpin: false, bat: 64, bowl: 94, bio: 'Skiddy 145 km/h quick swinging the new ball late off the pitch.' },
      { name: 'Lance Morris',     surname: 'MORRIS',     num: 28, hand: 'RHB', role: 'Express Pacer • Bouncers',   bowlType: 'RF',  isSpin: false, bat: 56, bowl: 93, bio: 'Raw 150 km/h thunderbolts hurrying batters off a hard length.' },
      { name: 'Ashton Agar',      surname: 'AGAR',       num: 18, hand: 'LHB', role: 'Spinner • Left-Arm Orth.',   bowlType: 'LAO', isSpin: true,  bat: 76, bowl: 91, bio: 'Tight arm-balls and sharp turners across the middle overs.' }
    ]
  },
  {
    id: 'sixers', league: 'BBL', name: 'Sydney Sixers', short: 'Sixers', code: 'SIX',
    primary: '#E4007C', secondary: '#111216', accent: '#FF7EC3', pants: '#121318', pad: '#14151A', style: 'shoulders', price: 0,
    squad: [
      { name: 'Josh Philippe',    surname: 'PHILIPPE',   num: 22, hand: 'RHB', role: 'WK-Batter • Opener',         bowlType: 'RM',  isSpin: false, bat: 93, bowl: 45, bio: 'Razor-fast hands attacking the Powerplay through point and mid-wicket.' },
      { name: 'Steve Smith',      surname: 'SMITH',      num: 49, hand: 'RHB', role: 'Star Batter • Masterclass',  bowlType: 'LS',  isSpin: true,  bat: 97, bowl: 68, bio: 'Unorthodox genius finding gaps across every inch of the oval.' },
      { name: 'Tim Seifert',      surname: 'SEIFERT',    num: 43, hand: 'RHB', role: 'Batter • Power Finisher',    bowlType: 'RM',  isSpin: false, bat: 90, bowl: 46, bio: 'Fearless clearing of straight boundaries off seam and spin.' },
      { name: 'Jack Edwards',     surname: 'EDWARDS',    num: 18, hand: 'RHB', role: 'Captain • All-Rounder',      bowlType: 'RFM', isSpin: false, bat: 88, bowl: 85, bio: 'Tall athletic skipper impacting with bat, ball, and sharp fielding.' },
      { name: 'Jordan Silk',      surname: 'SILK',       num: 14, hand: 'RHB', role: 'Batter • Middle Order',      bowlType: 'RM',  isSpin: false, bat: 86, bowl: 50, bio: 'Ice-cool finisher turning singles into last-over boundaries.' },
      { name: 'Sean Abbott',      surname: 'ABBOTT',     num: 77, hand: 'RHB', role: 'Strike Pacer • Hard Length', bowlType: 'RF',  isSpin: false, bat: 72, bowl: 92, bio: 'Relentless wicket-taker with lethal back-of-a-length seam.' },
      { name: 'Ben Dwarshuis',    surname: 'DWARSHUIS',  num: 27, hand: 'LHB', role: 'Left-Arm Pacer • Swing',     bowlType: 'LF',  isSpin: false, bat: 75, bowl: 93, bio: 'Hoops the white ball back sharply into right-handed batters.' },
      { name: 'Jafer Chohan',     surname: 'CHOHAN',     num: 55, hand: 'RHB', role: 'Spinner • Leg-Break',        bowlType: 'LS',  isSpin: true,  bat: 52, bowl: 90, bio: 'Flighted leg-spin and sharp googlies deceiving attacking shots.' }
    ]
  },
  {
    id: 'stars', league: 'BBL', name: 'Melbourne Stars', short: 'Stars', code: 'STA',
    primary: '#36D428', secondary: '#1B1E24', accent: '#A8F582', pants: '#36D428', pad: '#36D428', style: 'star', price: 0,
    squad: [
      { name: 'Finn Allen',       surname: 'ALLEN',      num: 16, hand: 'RHB', role: 'Opener • Blitzkrieg',        bowlType: 'RM',  isSpin: false, bat: 93, bowl: 42, bio: 'Zero-fear opener dispatching the first over deep into the stands.' },
      { name: 'Glenn Maxwell',    surname: 'MAXWELL',    num: 32, hand: 'RHB', role: 'All-Rounder • Showstopper',  bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 85, bio: '360-degree wizard with reverse sweeps and cunning off-breaks.' },
      { name: 'Marcus Stoinis',   surname: 'STOINIS',    num: 17, hand: 'RHB', role: 'Captain • Powerhouse',       bowlType: 'RFM', isSpin: false, bat: 94, bowl: 86, bio: 'Bulldozing skipper launching massive straight sixes on demand.' },
      { name: 'Hilton Cartwright',surname: 'CARTWRIGHT', num: 35, hand: 'RHB', role: 'Batter • Clean Striker',     bowlType: 'RFM', isSpin: false, bat: 88, bowl: 72, bio: 'Crisp straight bat clearing the longest boundaries with ease.' },
      { name: 'Campbell Kellaway',surname: 'KELLAWAY',   num: 24, hand: 'LHB', role: 'Top-Order • Anchor',         bowlType: 'OB',  isSpin: true,  bat: 85, bowl: 64, bio: 'Stylish left-hander timing crisp drives on both sides.' },
      { name: 'Jamie Overton',    surname: 'OVERTON',    num: 88, hand: 'RHB', role: 'All-Rounder • Express',      bowlType: 'RF',  isSpin: false, bat: 84, bowl: 91, bio: 'Towering pace bounce paired with ferocious lower-order hitting.' },
      { name: 'Mark Steketee',    surname: 'STEKETEE',   num: 9,  hand: 'RHB', role: 'Pacer • Seam & Bounce',      bowlType: 'RF',  isSpin: false, bat: 60, bowl: 91, bio: 'Skiddy hard-length quick rattling off stumps under lights.' },
      { name: 'Tom Rogers',       surname: 'ROGERS',     num: 4,  hand: 'RHB', role: 'Left-Arm Pacer • Swing',     bowlType: 'LF',  isSpin: false, bat: 58, bowl: 90, bio: 'Swings the new ball at pace and nails yorkers at the death.' }
    ]
  },
  {
    id: 'renegades', league: 'BBL', name: 'Melbourne Renegades', short: 'Renegades', code: 'REN',
    primary: '#E0182D', secondary: '#14151A', accent: '#FF6B78', pants: '#E0182D', pad: '#E0182D', style: 'panels', price: 0,
    squad: [
      { name: 'Jake Fraser-McGurk', surname: 'FRASER-MCGURK', num: 23, hand: 'RHB', role: 'Opener • Lightning Bat', bowlType: 'LS', isSpin: true, bat: 94, bowl: 48, bio: 'Blistering bat speed launching sixes from ball one.' },
      { name: 'Josh Brown',         surname: 'BROWN',         num: 2,  hand: 'RHB', role: 'Opener • Heavy Hitter',  bowlType: 'RM', isSpin: false, bat: 91, bowl: 44, bio: 'Towering flat-bat sixes sailing over mid-wicket every powerplay.' },
      { name: 'Jonny Bairstow',     surname: 'BAIRSTOW',      num: 51, hand: 'RHB', role: 'WK-Batter • Aggressor',  bowlType: 'RM', isSpin: false, bat: 92, bowl: 40, bio: 'Brutal pull-shot specialist punishing anything short of length.' },
      { name: 'Chris Lynn',         surname: 'LYNN',          num: 50, hand: 'RHB', role: 'Batter • Six Machine',   bowlType: 'LAO',isSpin: true,  bat: 93, bowl: 50, bio: 'Legendary big-hitter famous for 115m roof-scraping maximums.' },
      { name: 'Will Sutherland',    surname: 'SUTHERLAND',    num: 12, hand: 'RHB', role: 'Captain • All-Rounder',  bowlType: 'RF', isSpin: false, bat: 86, bowl: 91, bio: 'Relentless captain delivering heavy seam spells and late hits.' },
      { name: 'Michael Bracewell',  surname: 'BRACEWELL',     num: 4,  hand: 'LHB', role: 'Spinner • Off-Break',    bowlType: 'OB', isSpin: true,  bat: 87, bowl: 89, bio: 'Crafty off-spin and calm left-handed finishing under pressure.' },
      { name: 'Brendan Doggett',    surname: 'DOGGETT',       num: 19, hand: 'RHB', role: 'Express Pacer • Bounce', bowlType: 'RF', isSpin: false, bat: 56, bowl: 91, bio: 'Explosive run-up attacking the splice at 146 km/h.' },
      { name: 'Mustafizur Rahman',  surname: 'RAHMAN',        num: 90, hand: 'LHB', role: 'Left-Arm Pacer • Cutter',bowlType: 'LF', isSpin: false, bat: 48, bowl: 95, bio: 'Unreadable off-cutters and lethal death-over swing.' }
    ]
  },
  {
    id: 'heat', league: 'BBL', name: 'Brisbane Heat', short: 'Heat', code: 'HEA',
    primary: '#00B5E2', secondary: '#0A192C', accent: '#7AE2FF', pants: '#00B5E2', pad: '#00B5E2', style: 'slash', price: 0,
    squad: [
      { name: 'Usman Khawaja',    surname: 'KHAWAJA',    num: 1,  hand: 'LHB', role: 'Opener • Class Anchor',      bowlType: 'OB',  isSpin: true,  bat: 92, bowl: 50, bio: 'Effortless timing through the off-side with supreme composure.' },
      { name: 'Max Bryant',       surname: 'BRYANT',     num: 17, hand: 'RHB', role: 'Opener • Fearless Basher',   bowlType: 'RM',  isSpin: false, bat: 91, bowl: 45, bio: 'Attacks the very first ball with soaring square drives.' },
      { name: 'Marnus Labuschagne',surname:'LABUSCHAGNE',num: 33, hand: 'RHB', role: 'All-Rounder • Busy Batter',  bowlType: 'LS',  isSpin: true,  bat: 93, bowl: 80, bio: 'Sharp placement, quick singles, and tricky leg-breaks.' },
      { name: 'Nathan McSweeney', surname: 'MCSWEENEY',  num: 10, hand: 'RHB', role: 'Captain • Anchor',           bowlType: 'OB',  isSpin: true,  bat: 90, bowl: 74, bio: 'Calm leader anchoring huge chases with clean cricket shots.' },
      { name: 'Jimmy Peirson',    surname: 'PEIRSON',    num: 59, hand: 'RHB', role: 'WK-Batter • Finisher',       bowlType: 'RM',  isSpin: false, bat: 86, bowl: 40, bio: 'Crisp ramp shots and ice-cool glovework behind the stumps.' },
      { name: 'Michael Neser',    surname: 'NESER',      num: 20, hand: 'RHB', role: 'All-Rounder • Swing King',   bowlType: 'RFM', isSpin: false, bat: 82, bowl: 91, bio: 'Classic outswinger moving the ball prodigiously in the air.' },
      { name: 'Spencer Johnson',  surname: 'JOHNSON',    num: 45, hand: 'LHB', role: 'Express Left-Arm Pacer',     bowlType: 'LF',  isSpin: false, bat: 56, bowl: 94, bio: '148 km/h thunderous left-arm angle swinging back into off.' },
      { name: 'Matthew Kuhnemann',surname: 'KUHNEMANN',  num: 30, hand: 'LHB', role: 'Spinner • Left-Arm Orth.',   bowlType: 'LAO', isSpin: true,  bat: 52, bowl: 92, bio: 'Sharp drift and venomous bite turning away from right-handers.' }
    ]
  },
  {
    id: 'thunder', league: 'BBL', name: 'Sydney Thunder', short: 'Thunder', code: 'THU',
    primary: '#8CE600', secondary: '#121317', accent: '#D8FF8A', pants: '#121317', pad: '#181A20', style: 'bolt', price: 0,
    squad: [
      { name: 'David Warner',     surname: 'WARNER',     num: 31, hand: 'LHB', role: 'Captain • Explosive Opener', bowlType: 'LS',  isSpin: true,  bat: 96, bowl: 52, bio: 'Fierce switch-hits and ferocious pulls from ball one.' },
      { name: 'Sam Konstas',      surname: 'KONSTAS',    num: 7,  hand: 'RHB', role: 'Opener • Young Phenom',      bowlType: 'RM',  isSpin: false, bat: 90, bowl: 46, bio: 'Audacious ramps and crisp cover drives against express pace.' },
      { name: 'Cameron Bancroft', surname: 'BANCROFT',   num: 4,  hand: 'RHB', role: 'Top-Order • Steady Hand',    bowlType: 'RM',  isSpin: false, bat: 88, bowl: 42, bio: 'Dependable anchor punishing anything full or straight.' },
      { name: 'Sam Billings',     surname: 'BILLINGS',   num: 7,  hand: 'RHB', role: 'WK-Batter • Innovator',      bowlType: 'RM',  isSpin: false, bat: 89, bowl: 40, bio: 'Athletic scoop-and-flick specialist dominating death overs.' },
      { name: 'Daniel Sams',      surname: 'SAMS',       num: 95, hand: 'RHB', role: 'All-Rounder • Slower Balls', bowlType: 'LF',  isSpin: false, bat: 84, bowl: 90, bio: 'Big-hitting southpaw bowler mixing lethal cutters and swing.' },
      { name: 'Chris Green',      surname: 'GREEN',      num: 93, hand: 'RHB', role: 'Spinner • Powerplay Off',    bowlType: 'OB',  isSpin: true,  bat: 78, bowl: 91, bio: 'Darted off-breaks tying batters down with fierce drift.' },
      { name: 'Trent Boult',      surname: 'BOULT',      num: 18, hand: 'RHB', role: 'Left-Arm Pacer • Inswing',   bowlType: 'LF',  isSpin: false, bat: 56, bowl: 95, bio: 'Banana inswingers bending late under floodlights.' },
      { name: 'Tanveer Sangha',   surname: 'SANGHA',     num: 17, hand: 'RHB', role: 'Spinner • Leg-Break',        bowlType: 'LS',  isSpin: true,  bat: 54, bowl: 93, bio: 'Loops high and turns sharply with a deceptive googly.' }
    ]
  },
  {
    id: 'strikers', league: 'BBL', name: 'Adelaide Strikers', short: 'Strikers', code: 'STR',
    primary: '#0084D1', secondary: '#091A38', accent: '#6CC4FF', pants: '#0084D1', pad: '#0084D1', style: 'band', price: 0,
    squad: [
      { name: 'Matthew Short',    surname: 'SHORT',      num: 5,  hand: 'RHB', role: 'Captain • All-Rounder',      bowlType: 'OB',  isSpin: true,  bat: 95, bowl: 84, bio: 'Power-packed opener who also slides in cunning off-spin.' },
      { name: 'Alex Carey',       surname: 'CAREY',      num: 4,  hand: 'LHB', role: 'WK-Batter • Sweep Master',   bowlType: 'RM',  isSpin: false, bat: 93, bowl: 40, bio: 'Silky left-hander dominating spin with crisp sweeps.' },
      { name: 'Mark Chapman',     surname: 'CHAPMAN',    num: 80, hand: 'LHB', role: 'Batter • Middle Power',      bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 64, bio: 'Clean left-handed arc punishing anything slightly overpitched.' },
      { name: 'Jason Sangha',     surname: 'SANGHA',     num: 19, hand: 'RHB', role: 'Batter • Classical Touch',   bowlType: 'LS',  isSpin: true,  bat: 87, bowl: 62, bio: 'Crisp timing through mid-off and square of the wicket.' },
      { name: 'Liam Scott',       surname: 'SCOTT',      num: 21, hand: 'RHB', role: 'All-Rounder • Hitman',       bowlType: 'RFM', isSpin: false, bat: 84, bowl: 82, bio: 'Clears long straight boundaries with strong wrists.' },
      { name: 'Haris Rauf',       surname: 'RAUF',       num: 150,hand: 'RHB', role: 'Express Pacer • 150 km/h',   bowlType: 'RF',  isSpin: false, bat: 52, bowl: 95, bio: 'Blistering pace yorkers and sharp reverse swing at death.' },
      { name: 'Henry Thornton',   surname: 'THORNTON',   num: 28, hand: 'RHB', role: 'Pacer • Seam & Bounce',      bowlType: 'RF',  isSpin: false, bat: 54, bowl: 90, bio: 'Hits top-of-off relentlessly across the powerplay.' },
      { name: 'Lloyd Pope',       surname: 'POPE',       num: 39, hand: 'RHB', role: 'Spinner • Wrong-Un Artist',  bowlType: 'LS',  isSpin: true,  bat: 48, bowl: 92, bio: 'Massive ripping leg-breaks and lethal wrong-uns.' }
    ]
  },
  {
    id: 'hurricanes', league: 'BBL', name: 'Hobart Hurricanes', short: 'Hurricanes', code: 'HUR',
    primary: '#7226A8', secondary: '#14111F', accent: '#C68BFF', pants: '#7226A8', pad: '#7226A8', style: 'chevron', price: 0,
    squad: [
      { name: 'Tim David',        surname: 'DAVID',      num: 8,  hand: 'RHB', role: 'Star Finisher • Giant Arc',  bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 64, bio: 'Enormous levers clearing 110m down the ground effortlessly.' },
      { name: 'Ben McDermott',    surname: 'MCDERMOTT',  num: 28, hand: 'RHB', role: 'WK-Batter • Opener',         bowlType: 'RM',  isSpin: false, bat: 92, bowl: 42, bio: 'Brutal pull shots and composed pacing through big chases.' },
      { name: 'Shai Hope',        surname: 'HOPE',       num: 4,  hand: 'RHB', role: 'Batter • Silky Anchor',      bowlType: 'RM',  isSpin: false, bat: 91, bowl: 40, bio: 'Picture-perfect cover drives and ice-cool game sense.' },
      { name: 'Beau Webster',     surname: 'WEBSTER',    num: 20, hand: 'RHB', role: 'All-Rounder • Tower',        bowlType: 'RFM', isSpin: false, bat: 89, bowl: 87, bio: 'Huge reach for lofted sixes plus awkward high-bounce seam.' },
      { name: 'Mitchell Owen',    surname: 'OWEN',       num: 3,  hand: 'RHB', role: 'All-Rounder • Power Surge',  bowlType: 'RFM', isSpin: false, bat: 90, bowl: 82, bio: 'Fearless powerplay striker smashing fast opening blitzes.' },
      { name: 'Nathan Ellis',     surname: 'ELLIS',      num: 12, hand: 'RHB', role: 'Captain • Death Specialist', bowlType: 'RF',  isSpin: false, bat: 64, bowl: 94, bio: 'Master of knuckleballs, back-of-hand slower balls & yorkers.' },
      { name: 'Riley Meredith',   surname: 'MEREDITH',   num: 16, hand: 'RHB', role: 'Express Pacer • Heat',       bowlType: 'RF',  isSpin: false, bat: 52, bowl: 93, bio: 'Rapid 149 km/h outswing shattering stumps early.' },
      { name: 'Adam Zampa',       surname: 'ZAMPA',      num: 88, hand: 'RHB', role: 'Spinner • Leg-Break Ace',    bowlType: 'LS',  isSpin: true,  bat: 56, bowl: 96, bio: 'World-class quick leg-spin ripping sharply across the crease.' }
    ]
  }
];

export const WBBL_TEAMS = [
  {
    id: 'w_scorchers', league: 'WBBL', name: 'Perth Scorchers (W)', short: 'Scorchers', code: 'SCO',
    primary: '#FF5E00', secondary: '#141519', accent: '#FFB703', pants: '#FF5E00', pad: '#FF5E00', style: 'flames', price: 0,
    squad: [
      { name: 'Beth Mooney',      surname: 'MOONEY',     num: 6,  hand: 'LHB', role: 'Captain • WK-Opener',        bowlType: 'RM',  isSpin: false, bat: 97, bowl: 42, bio: 'Clinical left-hander dominating every corner of the ground.' },
      { name: 'Sophie Devine',    surname: 'DEVINE',     num: 77, hand: 'RHB', role: 'All-Rounder • Powerhouse',   bowlType: 'RFM', isSpin: false, bat: 96, bowl: 88, bio: 'Towering six-hitter and heavy-ball outswing seamer.' },
      { name: 'Katie Mack',       surname: 'MACK',       num: 28, hand: 'RHB', role: 'Opener • Crisp Timing',      bowlType: 'RM',  isSpin: false, bat: 88, bowl: 44, bio: 'Busy top-order runner piercing gaps inside the ring.' },
      { name: 'Chloe Piparo',     surname: 'PIPARO',     num: 12, hand: 'RHB', role: 'Batter • Anchor',            bowlType: 'RM',  isSpin: false, bat: 86, bowl: 48, bio: 'Calm middle-order hitter punishing full deliveries.' },
      { name: 'Freya Kemp',       surname: 'KEMP',       num: 25, hand: 'LHB', role: 'All-Rounder • Left-Arm',     bowlType: 'LF',  isSpin: false, bat: 85, bowl: 85, bio: 'Big left-handed levers paired with crisp swing bowling.' },
      { name: 'Fatima Sana',      surname: 'SANA',       num: 14, hand: 'RHB', role: 'Strike Pacer • Inswing',     bowlType: 'RF',  isSpin: false, bat: 74, bowl: 92, bio: 'Fiery run-up bending the new ball sharply back in.' },
      { name: 'Chloe Ainsworth',  surname: 'AINSWORTH',  num: 4,  hand: 'RHB', role: 'Pacer • Bounce & Seam',      bowlType: 'RF',  isSpin: false, bat: 60, bowl: 90, bio: 'Tall young quick hitting sharp off-stump lines.' },
      { name: 'Amy Edgar',        surname: 'EDGAR',      num: 19, hand: 'RHB', role: 'Spinner • Off-Break',        bowlType: 'OB',  isSpin: true,  bat: 72, bowl: 89, bio: 'Tosses the ball up and spins it hard across right-handers.' }
    ]
  },
  {
    id: 'w_sixers', league: 'WBBL', name: 'Sydney Sixers (W)', short: 'Sixers', code: 'SIX',
    primary: '#E4007C', secondary: '#111216', accent: '#FF7EC3', pants: '#121318', pad: '#14151A', style: 'shoulders', price: 0,
    squad: [
      { name: 'Ellyse Perry',     surname: 'PERRY',      num: 8,  hand: 'RHB', role: 'Icon • All-Rounder',         bowlType: 'RF',  isSpin: false, bat: 97, bowl: 92, bio: 'Graceful power down the ground and lethal away swing.' },
      { name: 'Ashleigh Gardner', surname: 'GARDNER',    num: 63, hand: 'RHB', role: 'Captain • Spin & Power',     bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 94, bio: 'Massive straight sixes plus sharp ripping off-breaks.' },
      { name: 'Sophia Dunkley',   surname: 'DUNKLEY',    num: 47, hand: 'RHB', role: 'Batter • Aggressor',         bowlType: 'LS',  isSpin: true,  bat: 90, bowl: 56, bio: 'Fearless stroke maker punching pace through the covers.' },
      { name: 'Alice Capsey',     surname: 'CAPSEY',     num: 64, hand: 'RHB', role: 'All-Rounder • Dynamic',      bowlType: 'OB',  isSpin: true,  bat: 89, bowl: 84, bio: 'Electric sweep shots and tight powerplay off-spin.' },
      { name: 'Amelia Kerr',      surname: 'KERR',       num: 48, hand: 'RHB', role: 'All-Rounder • Leg-Spin',     bowlType: 'LS',  isSpin: true,  bat: 92, bowl: 96, bio: 'Silky batting combined with deceptive spinning wrong-uns.' },
      { name: 'Erin Burns',       surname: 'BURNS',      num: 29, hand: 'RHB', role: 'All-Rounder • Finisher',     bowlType: 'OB',  isSpin: true,  bat: 86, bowl: 84, bio: 'Clutch late boundaries and clever off-spin drift.' },
      { name: 'Maddy Darke',      surname: 'DARKE',      num: 13, hand: 'RHB', role: 'WK-Batter • Top-Order',      bowlType: 'RM',  isSpin: false, bat: 84, bowl: 40, bio: 'Sharp glovework and quick scoring off the hips.' },
      { name: 'Maitlan Brown',    surname: 'BROWN',      num: 26, hand: 'RHB', role: 'Strike Pacer • Outswing',    bowlType: 'RF',  isSpin: false, bat: 68, bowl: 91, bio: 'Clean seam position swinging the ball early and late.' }
    ]
  },
  {
    id: 'w_stars', league: 'WBBL', name: 'Melbourne Stars (W)', short: 'Stars', code: 'STA',
    primary: '#36D428', secondary: '#1B1E24', accent: '#A8F582', pants: '#36D428', pad: '#36D428', style: 'star', price: 0,
    squad: [
      { name: 'Meg Lanning',      surname: 'LANNING',    num: 17, hand: 'RHB', role: 'Captain • Batting Legend',   bowlType: 'RM',  isSpin: false, bat: 97, bowl: 46, bio: 'Precision cuts and drives dissecting any defensive field.' },
      { name: 'Annabel Sutherland',surname:'SUTHERLAND', num: 14, hand: 'RHB', role: 'All-Rounder • Star',         bowlType: 'RF',  isSpin: false, bat: 94, bowl: 94, bio: 'Towering cover drives paired with hostile bounce and seam.' },
      { name: 'Amy Jones',        surname: 'JONES',      num: 40, hand: 'RHB', role: 'WK-Batter • Finisher',       bowlType: 'RM',  isSpin: false, bat: 90, bowl: 40, bio: 'Inventive scoops and crisp punches over extra cover.' },
      { name: 'Dani Gibson',      surname: 'GIBSON',     num: 53, hand: 'RHB', role: 'All-Rounder • Hard Hitter',  bowlType: 'RFM', isSpin: false, bat: 87, bowl: 85, bio: 'Aggressive opener swinging hard through the line.' },
      { name: 'Naomi Stalenberg', surname: 'STALENBERG', num: 9,  hand: 'RHB', role: 'Batter • Middle Order',      bowlType: 'RM',  isSpin: false, bat: 85, bowl: 45, bio: 'Reliable boundary finder in crunch chases.' },
      { name: 'Kim Garth',        surname: 'GARTH',      num: 24, hand: 'RHB', role: 'Strike Pacer • Swing',       bowlType: 'RFM', isSpin: false, bat: 76, bowl: 92, bio: 'Pinpoint outswingers moving both ways off the seam.' },
      { name: 'Charlie Dean',     surname: 'DEAN',       num: 24, hand: 'RHB', role: 'Spinner • Off-Break',        bowlType: 'OB',  isSpin: true,  bat: 78, bowl: 93, bio: 'Classic loop and sharp inward turn beating the bat.' },
      { name: 'Sophie Day',       surname: 'DAY',        num: 27, hand: 'LHB', role: 'Spinner • Left-Arm Orth.',   bowlType: 'LAO', isSpin: true,  bat: 56, bowl: 91, bio: 'High release generating steep bounce and big turn.' }
    ]
  },
  {
    id: 'w_renegades', league: 'WBBL', name: 'Melbourne Renegades (W)', short: 'Renegades', code: 'REN',
    primary: '#E0182D', secondary: '#14151A', accent: '#FF6B78', pants: '#E0182D', pad: '#E0182D', style: 'panels', price: 0,
    squad: [
      { name: 'Hayley Matthews',  surname: 'MATTHEWS',   num: 50, hand: 'RHB', role: 'All-Rounder • Powerhouse',   bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 93, bio: 'Explosive opener who dominates powerplays with bat and off-spin.' },
      { name: 'Deandra Dottin',   surname: 'DOTTIN',     num: 5,  hand: 'RHB', role: 'All-Rounder • Six Hitter',   bowlType: 'RF',  isSpin: false, bat: 93, bowl: 88, bio: 'Raw power down the ground and brisk seamers.' },
      { name: 'Sophie Molineux',  surname: 'MOLINEUX',   num: 23, hand: 'LHB', role: 'Captain • Left-Arm Spin',    bowlType: 'LAO', isSpin: true,  bat: 87, bowl: 94, bio: 'Deadly drift and crisp turn leading from the front.' },
      { name: 'Chloe Tryon',      surname: 'TRYON',      num: 25, hand: 'RHB', role: 'All-Rounder • Finisher',     bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 82, bio: 'Fearless slog-sweeps clearing the longest ropes.' },
      { name: 'Courtney Webb',    surname: 'WEBB',       num: 12, hand: 'RHB', role: 'Batter • Anchor',            bowlType: 'RM',  isSpin: false, bat: 86, bowl: 54, bio: 'Smart tempo builder driving cleanly straight.' },
      { name: 'Nicole Faltum',    surname: 'FALTUM',     num: 14, hand: 'RHB', role: 'WK-Batter • Tactician',      bowlType: 'RM',  isSpin: false, bat: 82, bowl: 40, bio: 'Sharp behind stumps and creative with late ramps.' },
      { name: 'Tess Flintoff',    surname: 'FLINTOFF',   num: 2,  hand: 'RHB', role: 'Pacer • Swing & Bounce',     bowlType: 'RF',  isSpin: false, bat: 78, bowl: 89, bio: 'Skiddy quick rushing batters with sharp away movement.' },
      { name: 'Georgia Wareham',  surname: 'WAREHAM',    num: 32, hand: 'RHB', role: 'Spinner • Leg-Break Ace',    bowlType: 'LS',  isSpin: true,  bat: 76, bowl: 95, bio: 'Electric energy and massive ripping leg-spinners.' }
    ]
  },
  {
    id: 'w_heat', league: 'WBBL', name: 'Brisbane Heat (W)', short: 'Heat', code: 'HEA',
    primary: '#00B5E2', secondary: '#0A192C', accent: '#7AE2FF', pants: '#00B5E2', pad: '#00B5E2', style: 'slash', price: 0,
    squad: [
      { name: 'Grace Harris',     surname: 'HARRIS',     num: 17, hand: 'RHB', role: 'All-Rounder • Superstar',    bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 86, bio: 'Unmatched clubbing power launching massive towering sixes.' },
      { name: 'Georgia Redmayne', surname: 'REDMAYNE',   num: 10, hand: 'LHB', role: 'Captain • WK-Opener',        bowlType: 'RM',  isSpin: false, bat: 91, bowl: 40, bio: 'Silky left-handed cover drives and razor keeping.' },
      { name: 'Charli Knott',     surname: 'KNOTT',      num: 19, hand: 'RHB', role: 'All-Rounder • Off-Spin',     bowlType: 'OB',  isSpin: true,  bat: 88, bowl: 87, bio: 'Clean striker down the ground with crafty drift.' },
      { name: 'Orla Prendergast', surname: 'PRENDERGAST',num: 16, hand: 'RHB', role: 'All-Rounder • Seam',         bowlType: 'RFM', isSpin: false, bat: 88, bowl: 89, bio: 'Smooth athlete booming lofted straight drives and swing.' },
      { name: 'Sianna Ginger',    surname: 'GINGER',     num: 22, hand: 'RHB', role: 'All-Rounder • Energy',       bowlType: 'RFM', isSpin: false, bat: 84, bowl: 82, bio: 'Fearless strokeplay and sharp movement off the pitch.' },
      { name: 'Lucy Hamilton',    surname: 'HAMILTON',   num: 37, hand: 'LHB', role: 'Left-Arm Pacer • Swing',     bowlType: 'LF',  isSpin: false, bat: 58, bowl: 90, bio: 'Tall left-armer generating steep bounce and late curve.' },
      { name: 'Sarah Glenn',      surname: 'GLENN',      num: 3,  hand: 'RHB', role: 'Spinner • Leg-Break',        bowlType: 'LS',  isSpin: true,  bat: 62, bowl: 93, bio: 'Zippy wrist spin attacking the stumps with googlies.' },
      { name: 'Grace Parsons',    surname: 'PARSONS',    num: 15, hand: 'RHB', role: 'Spinner • Flighted Leg',     bowlType: 'LS',  isSpin: true,  bat: 54, bowl: 90, bio: 'High teasing loop pulling batters out of the crease.' }
    ]
  },
  {
    id: 'w_thunder', league: 'WBBL', name: 'Sydney Thunder (W)', short: 'Thunder', code: 'THU',
    primary: '#8CE600', secondary: '#121317', accent: '#D8FF8A', pants: '#121317', pad: '#181A20', style: 'bolt', price: 0,
    squad: [
      { name: 'Phoebe Litchfield',surname: 'LITCHFIELD', num: 18, hand: 'LHB', role: 'Captain • 360° Phenom',      bowlType: 'RM',  isSpin: false, bat: 96, bowl: 48, bio: 'Switch-hits, reverse sweeps, and effortless left-hand timing.' },
      { name: 'Georgia Voll',     surname: 'VOLL',       num: 30, hand: 'RHB', role: 'Opener • Power Timing',      bowlType: 'OB',  isSpin: true,  bat: 92, bowl: 64, bio: 'Dominant straight bat launching crisp opening boundaries.' },
      { name: 'Heather Knight',   surname: 'KNIGHT',     num: 5,  hand: 'RHB', role: 'Batter • Anchor & Spin',     bowlType: 'OB',  isSpin: true,  bat: 91, bowl: 78, bio: 'Composed leader mastering tough chases and middle-over tempo.' },
      { name: 'Laura Harris',     surname: 'HARRIS',     num: 19, hand: 'RHB', role: 'Batter • Finisher',          bowlType: 'RM',  isSpin: false, bat: 91, bowl: 42, bio: 'Blistering strike-rate turning tight overs into six fests.' },
      { name: 'Nadine de Klerk',  surname: 'DE KLERK',   num: 32, hand: 'RHB', role: 'All-Rounder • Clutch Seam',  bowlType: 'RFM', isSpin: false, bat: 88, bowl: 90, bio: 'Ice-cool under pressure with heavy seamers and crisp lofts.' },
      { name: 'Hannah Darlington',surname: 'DARLINGTON', num: 9,  hand: 'RHB', role: 'Pacer • Slower Balls',       bowlType: 'RFM', isSpin: false, bat: 74, bowl: 89, bio: 'Smart death bowler mixing cutters and wide yorkers.' },
      { name: 'Lauren Bell',      surname: 'BELL',       num: 63, hand: 'RHB', role: 'Express Pacer • Inswing',    bowlType: 'RF',  isSpin: false, bat: 52, bowl: 95, bio: 'Towering Shard swinging the new ball dramatically inward.' },
      { name: 'Jemma Barsby',     surname: 'BARSBY',     num: 14, hand: 'LHB', role: 'Spinner • Off-Break',        bowlType: 'OB',  isSpin: true,  bat: 64, bowl: 89, bio: 'Wily flight and subtle turn frustrating aggressive hitters.' }
    ]
  },
  {
    id: 'w_strikers', league: 'WBBL', name: 'Adelaide Strikers (W)', short: 'Strikers', code: 'STR',
    primary: '#0084D1', secondary: '#091A38', accent: '#6CC4FF', pants: '#0084D1', pad: '#0084D1', style: 'band', price: 0,
    squad: [
      { name: 'Laura Wolvaardt',  surname: 'WOLVAARDT',  num: 14, hand: 'RHB', role: 'Opener • Pure Class',        bowlType: 'RM',  isSpin: false, bat: 96, bowl: 40, bio: 'Textbook golden cover drives slicing through any ring.' },
      { name: 'Tahlia McGrath',   surname: 'MCGRATH',    num: 9,  hand: 'RHB', role: 'Captain • All-Rounder',      bowlType: 'RFM', isSpin: false, bat: 94, bowl: 88, bio: 'Dominant straight striker swinging heavy seam spells.' },
      { name: 'Maia Bouchier',    surname: 'BOUCHIER',   num: 27, hand: 'RHB', role: 'Batter • Rapid Scorer',      bowlType: 'RM',  isSpin: false, bat: 90, bowl: 46, bio: 'Crisp powerplay hitting across both sides of the wicket.' },
      { name: 'Bridget Patterson',surname: 'PATTERSON',  num: 10, hand: 'RHB', role: 'WK-Batter • Strike Force',   bowlType: 'RM',  isSpin: false, bat: 88, bowl: 40, bio: 'Fearless pulls and sweeping shots against pace and spin.' },
      { name: 'Maddie Penna',     surname: 'PENNA',      num: 17, hand: 'RHB', role: 'All-Rounder • Leg-Spin',     bowlType: 'LS',  isSpin: true,  bat: 87, bowl: 88, bio: 'Sharp middle-order power plus big turning wrist spin.' },
      { name: 'Maggie Clark',     surname: 'CLARK',      num: 19, hand: 'RHB', role: 'Pacer • Seam Movement',      bowlType: 'RF',  isSpin: false, bat: 56, bowl: 89, bio: 'Exciting pace attacking the stumps with natural curve.' },
      { name: 'Eleanor Larosa',   surname: 'LAROSA',     num: 3,  hand: 'LHB', role: 'Left-Arm Pacer • Swing',     bowlType: 'LF',  isSpin: false, bat: 66, bowl: 88, bio: 'Crisp left-arm angle curving the ball back sharply.' },
      { name: 'Sophie Ecclestone',surname: 'ECCLESTONE', num: 19, hand: 'RHB', role: 'Spinner • World No. 1',      bowlType: 'LAO', isSpin: true,  bat: 62, bowl: 97, bio: 'Relentless height, pace, drift, and venomous spin.' }
    ]
  },
  {
    id: 'w_hurricanes', league: 'WBBL', name: 'Hobart Hurricanes (W)', short: 'Hurricanes', code: 'HUR',
    primary: '#7226A8', secondary: '#14111F', accent: '#C68BFF', pants: '#7226A8', pad: '#7226A8', style: 'chevron', price: 0,
    squad: [
      { name: 'Lizelle Lee',       surname: 'LEE',        num: 67, hand: 'RHB', role: 'WK-Opener • Bulldozer',     bowlType: 'RM',  isSpin: false, bat: 95, bowl: 40, bio: 'Huge powerplay sixes crushing full lengths effortlessly.' },
      { name: 'Chamari Athapaththu',surname:'ATHAPATHTHU',num: 58, hand: 'LHB', role: 'All-Rounder • Powerhouse',  bowlType: 'OB',  isSpin: true,  bat: 94, bowl: 85, bio: 'Ferocious left-hand sweeps plus cunning off-breaks.' },
      { name: 'Nicola Carey',      surname: 'CAREY',      num: 13, hand: 'LHB', role: 'Captain • All-Rounder',     bowlType: 'RFM', isSpin: false, bat: 91, bowl: 91, bio: 'Unflappable leader excelling with crisp drives and seam.' },
      { name: 'Heather Graham',    surname: 'GRAHAM',     num: 34, hand: 'RHB', role: 'All-Rounder • Finisher',    bowlType: 'RFM', isSpin: false, bat: 88, bowl: 89, bio: 'Big-match competitor swinging sharply at the death.' },
      { name: 'Chinelle Henry',    surname: 'HENRY',      num: 17, hand: 'RHB', role: 'All-Rounder • Pace & Hit',  bowlType: 'RF',  isSpin: false, bat: 87, bowl: 88, bio: 'Explosive lower-order sixes and skiddy hard-length seam.' },
      { name: 'Hayley Silver-Holmes',surname:'SILVER-HOLMES',num:11,hand:'RHB', role: 'Pacer • Outswing',          bowlType: 'RF',  isSpin: false, bat: 62, bowl: 89, bio: 'Attacks off-stump with lively away swing and pace.' },
      { name: 'Molly Strano',      surname: 'STRANO',     num: 23, hand: 'RHB', role: 'Spinner • Off-Break Vet',   bowlType: 'OB',  isSpin: true,  bat: 58, bowl: 93, bio: 'Smart loop, tight lines, and sharp turn in crunch overs.' },
      { name: 'Amy Smith',         surname: 'SMITH',      num: 22, hand: 'RHB', role: 'Spinner • Leg-Break',       bowlType: 'LS',  isSpin: true,  bat: 54, bowl: 90, bio: 'Quick zippy leg-breaks rushing batters on the crease.' }
    ]
  }
];

export const MATCH_FORMATS = [
  { id: '2ov',    name: '2 Overs',    overs: 2,  balls: 12,  wickets: 4,  isHundred: false, isTest: false, redBall: false, whiteKit: false, daySky: false, desc: 'Fast 12-ball power blitz each side.' },
  { id: '5ov',    name: '5 Overs',    overs: 5,  balls: 30,  wickets: 6,  isHundred: false, isTest: false, redBall: false, whiteKit: false, daySky: false, desc: 'High-octane 5-over shootout + Surge.' },
  { id: '10ov',   name: '10 Overs',   overs: 10, balls: 60,  wickets: 10, isHundred: false, isTest: false, redBall: false, whiteKit: false, daySky: false, desc: 'Full 10-wicket T10 night thriller.' },
  { id: '100b',   name: '100 Balls',  overs: 20, balls: 100, wickets: 10, isHundred: true,  isTest: false, redBall: false, whiteKit: false, daySky: false, desc: '20 sets of 5 balls — pure countdown drama.' },
  { id: '20ov',   name: '20 Overs',   overs: 20, balls: 120, wickets: 10, isHundred: false, isTest: false, redBall: false, whiteKit: false, daySky: false, desc: 'Full BBL / WBBL T20 match under lights.' },
  { id: '50ov',   name: '50 Overs',   overs: 50, balls: 300, wickets: 10, isHundred: false, isTest: false, redBall: false, whiteKit: false, daySky: true,  desc: 'Classic One-Day 50-over marathon.' },
  { id: 'test',   name: 'Test Match', overs: 90, balls: 540, wickets: 10, isHundred: false, isTest: true,  redBall: true,  whiteKit: true,  daySky: true,  desc: '2 innings each, red ball, white kits & Declare!' }
];
