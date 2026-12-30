// Official-inspired 2026-27 BBL|16 (Men's) & WBBL|12 (Women's) Franchise Colors & Full Playing XIs
// Clean non-sponsored procedural kits matching authentic franchise palettes

export const BBL_TEAMS = [
  {
    id: 'scorchers', league: 'BBL', name: 'Perth Scorchers', short: 'Scorchers', code: 'SCO',
    primary: '#FF5E00', secondary: '#141519', accent: '#FFB703', pants: '#FF5E00', pad: '#FF5E00', style: 'flames', price: 0,
    squad: [
      { name: 'Cameron Bancroft', surname: 'BANCROFT',   num: 4,  hand: 'RHB', role: 'Opener • Anchor',           roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 88, bowl: 42, bio: 'Composed opener piercing the infield with crisp off-side drives.' },
      { name: 'Josh Inglis',      surname: 'INGLIS',     num: 48, hand: 'RHB', role: 'WK-Batter • Opener',        roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 92, bowl: 40, bio: 'Razor-sharp 360-degree stroke maker and agile glovework behind stumps.' },
      { name: 'Cooper Connolly',  surname: 'CONNOLLY',   num: 7,  hand: 'LHB', role: 'All-Rounder • Left-Hander', roleTag: 'AR',   bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 82, bio: 'Dynamic southpaw with crisp lofted drives and flat left-arm spin.' },
      { name: 'Aaron Hardie',     surname: 'HARDIE',     num: 20, hand: 'RHB', role: 'All-Rounder • Seam Option', roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 88, bowl: 85, bio: 'Reliable hitter and heavy-ball seamer thriving under lights.' },
      { name: 'Ashton Turner',    surname: 'TURNER',     num: 17, hand: 'RHB', role: 'Captain • Finisher',        roleTag: 'C',    bowlType: 'OB',  isSpin: true,  bat: 92, bowl: 72, bio: 'Clutch skipper renowned for fearless death-over chasing.' },
      { name: 'D\'Arcy Short',    surname: 'SHORT',      num: 11, hand: 'LHB', role: 'All-Rounder • Power Hit',   roleTag: 'AR',   bowlType: 'LS',  isSpin: true,  bat: 87, bowl: 76, bio: 'Explosive left-hander offering brisk wrist spin through middle overs.' },
      { name: 'Sam Fanning',      surname: 'FANNING',    num: 24, hand: 'LHB', role: 'Batter • Middle Order',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 84, bowl: 45, bio: 'Fearless young left-hander accelerating late innings smoothly.' },
      { name: 'Ashton Agar',      surname: 'AGAR',       num: 18, hand: 'LHB', role: 'Spinner • Left-Arm Orth.',  roleTag: 'SPIN', bowlType: 'LAO', isSpin: true,  bat: 76, bowl: 91, bio: 'Tight arm-balls and sharp turners across the middle overs.' },
      { name: 'Jhye Richardson',  surname: 'RICHARDSON', num: 15, hand: 'RHB', role: 'Strike Pacer • Outswing',   roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 64, bowl: 94, bio: 'Skiddy 145 km/h quick swinging the new ball late off the pitch.' },
      { name: 'Jason Behrendorff',surname: 'BEHRENDORFF',num: 5,  hand: 'LHB', role: 'Left-Arm Pacer • Swing',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 56, bowl: 93, bio: 'Prolific powerplay left-armer hooping the ball late under lights.' },
      { name: 'Matthew Kelly',    surname: 'KELLY',      num: 3,  hand: 'RHB', role: 'Death Pacer • Seam',        roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 54, bowl: 90, bio: 'Disciplined back-of-a-length seam and clinical death yorkers.' }
    ]
  },
  {
    id: 'sixers', league: 'BBL', name: 'Sydney Sixers', short: 'Sixers', code: 'SIX',
    primary: '#E4007C', secondary: '#111216', accent: '#FF7EC3', pants: '#121318', pad: '#14151A', style: 'shoulders', price: 0,
    squad: [
      { name: 'Tim Seifert',      surname: 'SEIFERT',    num: 43, hand: 'RHB', role: 'WK-Batter • Opener',        roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 90, bowl: 46, bio: 'Fearless clearing of straight boundaries off seam and spin.' },
      { name: 'Steve Smith',      surname: 'SMITH',      num: 49, hand: 'RHB', role: 'Star Batter • Masterclass', roleTag: 'BAT',  bowlType: 'LS',  isSpin: true,  bat: 97, bowl: 68, bio: 'Unorthodox genius finding gaps across every inch of the oval.' },
      { name: 'James Vince',      surname: 'VINCE',      num: 14, hand: 'RHB', role: 'Top-Order • Classical',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 91, bowl: 52, bio: 'Silky cover drives piercing the extra-cover gap effortlessly.' },
      { name: 'Moises Henriques', surname: 'HENRIQUES',  num: 21, hand: 'RHB', role: 'Captain • All-Rounder',     roleTag: 'C',    bowlType: 'RFM', isSpin: false, bat: 89, bowl: 84, bio: 'Composed leader steering chases and delivering smart seam overs.' },
      { name: 'Kurtis Patterson', surname: 'PATTERSON',  num: 17, hand: 'LHB', role: 'Batter • Left-Hand Anchor', roleTag: 'BAT',  bowlType: 'OB',  isSpin: true,  bat: 86, bowl: 48, bio: 'Stylish southpaw punishing anything overpitched on the pads.' },
      { name: 'Jordan Silk',      surname: 'SILK',       num: 14, hand: 'RHB', role: 'Batter • Middle Order',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 87, bowl: 50, bio: 'Ice-cool finisher turning singles into last-over boundaries.' },
      { name: 'Jack Edwards',     surname: 'EDWARDS',    num: 18, hand: 'RHB', role: 'All-Rounder • Seam & Power',roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 86, bowl: 85, bio: 'Tall athletic cricketer impacting with bat, ball, and sharp fielding.' },
      { name: 'Hayden Kerr',      surname: 'KERR',       num: 50, hand: 'RHB', role: 'All-Rounder • Left-Arm',    roleTag: 'AR',   bowlType: 'LF',  isSpin: false, bat: 78, bowl: 89, bio: 'Clutch left-arm swing bowler capable of crucial late hits.' },
      { name: 'Sean Abbott',      surname: 'ABBOTT',     num: 77, hand: 'RHB', role: 'Strike Pacer • Hard Length',roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 72, bowl: 92, bio: 'Relentless wicket-taker with lethal back-of-a-length seam.' },
      { name: 'Ben Dwarshuis',    surname: 'DWARSHUIS',  num: 27, hand: 'LHB', role: 'Left-Arm Pacer • Swing',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 75, bowl: 93, bio: 'Hoops the white ball back sharply into right-handed batters.' },
      { name: 'Mitchell Starc',   surname: 'STARC',      num: 56, hand: 'LHB', role: 'Express Left-Arm • Swing',  roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 68, bowl: 96, bio: '150 km/h left-arm spearhead crushing toes with banana swing.' }
    ]
  },
  {
    id: 'stars', league: 'BBL', name: 'Melbourne Stars', short: 'Stars', code: 'STA',
    primary: '#36D428', secondary: '#1B1E24', accent: '#A8F582', pants: '#36D428', pad: '#36D428', style: 'star', price: 0,
    squad: [
      { name: 'Finn Allen',       surname: 'ALLEN',      num: 16, hand: 'RHB', role: 'Opener • Blitzkrieg',       roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 93, bowl: 42, bio: 'Zero-fear opener dispatching the first over deep into the stands.' },
      { name: 'Campbell Kellaway',surname: 'KELLAWAY',   num: 24, hand: 'LHB', role: 'Top-Order • Left-Hander',   roleTag: 'OPN',  bowlType: 'OB',  isSpin: true,  bat: 85, bowl: 64, bio: 'Stylish left-hander timing crisp drives on both sides.' },
      { name: 'Marcus Stoinis',   surname: 'STOINIS',    num: 17, hand: 'RHB', role: 'Captain • Powerhouse',      roleTag: 'C',    bowlType: 'RFM', isSpin: false, bat: 94, bowl: 86, bio: 'Bulldozing skipper launching massive straight sixes on demand.' },
      { name: 'Glenn Maxwell',    surname: 'MAXWELL',    num: 32, hand: 'RHB', role: 'All-Rounder • Showstopper', roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 85, bio: '360-degree wizard with reverse sweeps and cunning off-breaks.' },
      { name: 'Hilton Cartwright',surname: 'CARTWRIGHT', num: 35, hand: 'RHB', role: 'Batter • Clean Striker',    roleTag: 'BAT',  bowlType: 'RFM', isSpin: false, bat: 88, bowl: 72, bio: 'Crisp straight bat clearing the longest boundaries with ease.' },
      { name: 'Liam Blackford',   surname: 'BLACKFORD',  num: 13, hand: 'LHB', role: 'WK-Batter • Finisher',      roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 83, bowl: 40, bio: 'Agile keeper-batter sweeping spin cleanly behind square.' },
      { name: 'Jamie Overton',    surname: 'OVERTON',    num: 88, hand: 'RHB', role: 'All-Rounder • Express',     roleTag: 'AR',   bowlType: 'RF',  isSpin: false, bat: 84, bowl: 91, bio: 'Towering pace bounce paired with ferocious lower-order hitting.' },
      { name: 'Craig Overton',    surname: 'C. OVERTON', num: 22, hand: 'RHB', role: 'Pacer • Seam & Swing',      roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 72, bowl: 89, bio: 'Relentless steep bounce extracting movement off any pitch.' },
      { name: 'Tom Rogers',       surname: 'ROGERS',     num: 4,  hand: 'RHB', role: 'Left-Arm Pacer • Swing',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 58, bowl: 90, bio: 'Swings the new ball at pace and nails yorkers at the death.' },
      { name: 'Todd Murphy',      surname: 'MURPHY',     num: 36, hand: 'LHB', role: 'Spinner • Off-Break',       roleTag: 'SPIN', bowlType: 'OB',  isSpin: true,  bat: 56, bowl: 91, bio: 'High overspin creating steep drop and sharp inward bite.' },
      { name: 'Usama Mir',        surname: 'MIR',        num: 29, hand: 'RHB', role: 'Spinner • Leg-Break',       roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 62, bowl: 92, bio: 'Tall wrist-spinner generating big rip and sudden bounce.' }
    ]
  },
  {
    id: 'renegades', league: 'BBL', name: 'Melbourne Renegades', short: 'Renegades', code: 'REN',
    primary: '#E0182D', secondary: '#14151A', accent: '#FF6B78', pants: '#E0182D', pad: '#E0182D', style: 'panels', price: 0,
    squad: [
      { name: 'Jake Fraser-McGurk', surname: 'FRASER-MCGURK', num: 23, hand: 'RHB', role: 'Opener • Lightning Bat', roleTag: 'OPN',  bowlType: 'LS',  isSpin: true,  bat: 94, bowl: 48, bio: 'Blistering bat speed launching sixes from ball one.' },
      { name: 'Josh Brown',         surname: 'BROWN',         num: 2,  hand: 'RHB', role: 'Opener • Heavy Hitter',  roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 91, bowl: 44, bio: 'Towering flat-bat sixes sailing over mid-wicket every powerplay.' },
      { name: 'Chris Lynn',         surname: 'LYNN',          num: 50, hand: 'RHB', role: 'Batter • Six Machine',   roleTag: 'BAT',  bowlType: 'LAO', isSpin: true,  bat: 93, bowl: 50, bio: 'All-time leading BBL run-scorer hitting roof-scraping maximums.' },
      { name: 'Aaron Finch',        surname: 'FINCH',         num: 5,  hand: 'RHB', role: 'Batter • Icon Striker',  roleTag: 'BAT',  bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 56, bio: 'Veteran power-hitter clearing long-on with effortless balance.' },
      { name: 'Jon Wells',          surname: 'WELLS',         num: 3,  hand: 'RHB', role: 'Batter • Finisher',      roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 86, bowl: 44, bio: 'Calm finisher turning tight run-chases into routine wins.' },
      { name: 'Jonny Bairstow',     surname: 'BAIRSTOW',      num: 51, hand: 'RHB', role: 'WK-Batter • Aggressor',  roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 92, bowl: 40, bio: 'Brutal pull-shot specialist punishing anything short of length.' },
      { name: 'Will Sutherland',    surname: 'SUTHERLAND',    num: 12, hand: 'RHB', role: 'Captain • All-Rounder',  roleTag: 'C',    bowlType: 'RF',  isSpin: false, bat: 86, bowl: 91, bio: 'Relentless captain delivering heavy seam spells and late hits.' },
      { name: 'Sam Elliott',        surname: 'ELLIOTT',       num: 14, hand: 'RHB', role: 'All-Rounder • Seam',     roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 76, bowl: 87, bio: 'Athletic all-rounder rushing batters off a disciplined length.' },
      { name: 'Fergus O\'Neill',    surname: 'O\'NEILL',      num: 19, hand: 'RHB', role: 'Pacer • Nip & Seam',     roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 60, bowl: 90, bio: 'Classical nibbler swinging the new ball back into the stumps.' },
      { name: 'Kane Richardson',    surname: 'RICHARDSON',    num: 55, hand: 'RHB', role: 'Strike Pacer • Cutters', roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 56, bowl: 92, bio: 'Crafty slower balls and pinpoint death-over variations.' },
      { name: 'Callum Stow',        surname: 'STOW',          num: 41, hand: 'LHB', role: 'Spinner • Left-Arm',     roleTag: 'SPIN', bowlType: 'LAO', isSpin: true,  bat: 50, bowl: 88, bio: 'Teasing flight and big grip off worn surfaces.' }
    ]
  },
  {
    id: 'heat', league: 'BBL', name: 'Brisbane Heat', short: 'Heat', code: 'HEA',
    primary: '#00B5E2', secondary: '#0A192C', accent: '#7AE2FF', pants: '#00B5E2', pad: '#00B5E2', style: 'slash', price: 0,
    squad: [
      { name: 'Usman Khawaja',    surname: 'KHAWAJA',    num: 1,  hand: 'LHB', role: 'Opener • Class Anchor',     roleTag: 'OPN',  bowlType: 'OB',  isSpin: true,  bat: 92, bowl: 50, bio: 'Effortless timing through the off-side with supreme composure.' },
      { name: 'Max Bryant',       surname: 'BRYANT',     num: 17, hand: 'RHB', role: 'Opener • Fearless Basher',  roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 91, bowl: 45, bio: 'Attacks the very first ball with soaring square drives.' },
      { name: 'Marnus Labuschagne',surname:'LABUSCHAGNE',num: 33, hand: 'RHB', role: 'All-Rounder • Busy Batter', roleTag: 'AR',   bowlType: 'LS',  isSpin: true,  bat: 93, bowl: 80, bio: 'Sharp placement, quick singles, and tricky leg-breaks.' },
      { name: 'Nathan McSweeney', surname: 'MCSWEENEY',  num: 10, hand: 'RHB', role: 'Captain • Anchor',          roleTag: 'C',    bowlType: 'OB',  isSpin: true,  bat: 90, bowl: 74, bio: 'Calm leader anchoring huge chases with clean cricket shots.' },
      { name: 'Bevon Jacobs',     surname: 'JACOBS',     num: 22, hand: 'RHB', role: 'Batter • Big Finisher',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 88, bowl: 52, bio: 'Powerful young striker blasting towering straight maximums.' },
      { name: 'Jimmy Peirson',    surname: 'PEIRSON',    num: 59, hand: 'RHB', role: 'WK-Batter • Finisher',      roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 86, bowl: 40, bio: 'Crisp ramp shots and ice-cool glovework behind the stumps.' },
      { name: 'Michael Neser',    surname: 'NESER',      num: 20, hand: 'RHB', role: 'All-Rounder • Swing King',  roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 82, bowl: 91, bio: 'Classic outswinger moving the ball prodigiously in the air.' },
      { name: 'Tom Curran',       surname: 'CURRAN',     num: 58, hand: 'RHB', role: 'All-Rounder • Slower Ball', roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 78, bowl: 91, bio: 'Crafty back-of-the-hand slower balls and tough lower-order runs.' },
      { name: 'Xavier Bartlett',  surname: 'BARTLETT',   num: 19, hand: 'RHB', role: 'Strike Pacer • Outswing',   roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 66, bowl: 94, bio: 'Laser outswing tearing through top orders in the Powerplay.' },
      { name: 'Spencer Johnson',  surname: 'JOHNSON',    num: 45, hand: 'LHB', role: 'Express Left-Arm Pacer',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 56, bowl: 94, bio: '148 km/h thunderous left-arm angle swinging back into off.' },
      { name: 'Matthew Kuhnemann',surname: 'KUHNEMANN',  num: 30, hand: 'LHB', role: 'Spinner • Left-Arm Orth.',  roleTag: 'SPIN', bowlType: 'LAO', isSpin: true,  bat: 52, bowl: 92, bio: 'Sharp drift and venomous bite turning away from right-handers.' }
    ]
  },
  {
    id: 'thunder', league: 'BBL', name: 'Sydney Thunder', short: 'Thunder', code: 'THU',
    primary: '#8CE600', secondary: '#121317', accent: '#D8FF8A', pants: '#121317', pad: '#181A20', style: 'bolt', price: 0,
    squad: [
      { name: 'David Warner',     surname: 'WARNER',     num: 31, hand: 'LHB', role: 'Opener • Explosive Legend', roleTag: 'OPN',  bowlType: 'LS',  isSpin: true,  bat: 96, bowl: 52, bio: 'Fierce switch-hits and ferocious pulls from ball one.' },
      { name: 'Nic Maddinson',    surname: 'MADDINSON',  num: 53, hand: 'LHB', role: 'Opener • Power Left-Hand',  roleTag: 'OPN',  bowlType: 'LAO', isSpin: true,  bat: 88, bowl: 62, bio: 'Crisp attacking left-hander dominating straight boundaries.' },
      { name: 'Matthew Gilkes',   surname: 'GILKES',     num: 22, hand: 'LHB', role: 'Top-Order • Dasher',        roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 87, bowl: 40, bio: 'Quick left-hand pulls and ramps off hard new-ball pace.' },
      { name: 'Oliver Davies',    surname: 'DAVIES',     num: 9,  hand: 'RHB', role: 'Batter • 360° Power',       roleTag: 'BAT',  bowlType: 'OB',  isSpin: true,  bat: 89, bowl: 60, bio: 'Audacious stroke play shredding defensive rings at the death.' },
      { name: 'Sam Billings',     surname: 'BILLINGS',   num: 7,  hand: 'RHB', role: 'WK-Batter • Innovator',     roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 90, bowl: 40, bio: 'Athletic scoop-and-flick specialist dominating death overs.' },
      { name: 'James Bazley',     surname: 'BAZLEY',     num: 28, hand: 'RHB', role: 'All-Rounder • Power & Seam',roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 80, bowl: 87, bio: 'Heavy-ball seamer who launches clean straight sixes.' },
      { name: 'Will Salzmann',    surname: 'SALZMANN',   num: 14, hand: 'RHB', role: 'All-Rounder • Energy',      roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 78, bowl: 85, bio: 'Sharp outfielder adding bounce with ball and brisk scoring.' },
      { name: 'Chris Green',      surname: 'GREEN',      num: 93, hand: 'RHB', role: 'Captain • Off-Spin Ace',    roleTag: 'C',    bowlType: 'OB',  isSpin: true,  bat: 78, bowl: 91, bio: 'Darted off-breaks tying batters down with fierce drift.' },
      { name: 'Liam Hatcher',     surname: 'HATCHER',    num: 44, hand: 'RHB', role: 'Pacer • Hit The Deck',      roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 89, bio: 'Hard lengths rushing top-order batters under bright lights.' },
      { name: 'Lockie Ferguson',  surname: 'FERGUSON',   num: 69, hand: 'RHB', role: 'Express Pacer • 152 km/h',  roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 95, bio: 'Blistering thunderbolts and searing yorkers at extreme pace.' },
      { name: 'Tanveer Sangha',   surname: 'SANGHA',     num: 17, hand: 'RHB', role: 'Spinner • Leg-Break',       roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 54, bowl: 93, bio: 'Loops high and turns sharply with a deceptive googly.' }
    ]
  },
  {
    id: 'strikers', league: 'BBL', name: 'Adelaide Strikers', short: 'Strikers', code: 'STR',
    primary: '#0084D1', secondary: '#091A38', accent: '#6CC4FF', pants: '#0084D1', pad: '#0084D1', style: 'band', price: 0,
    squad: [
      { name: 'Matthew Short',    surname: 'SHORT',      num: 5,  hand: 'RHB', role: 'Captain • All-Rounder',     roleTag: 'C',    bowlType: 'OB',  isSpin: true,  bat: 95, bowl: 84, bio: 'Power-packed opener who also slides in cunning off-spin.' },
      { name: 'Mackenzie Harvey', surname: 'HARVEY',     num: 20, hand: 'LHB', role: 'Opener • Aggressive LHB',   roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 86, bowl: 45, bio: 'Fearless left-hander attacking pace through extra cover.' },
      { name: 'Mark Chapman',     surname: 'CHAPMAN',    num: 80, hand: 'LHB', role: 'Batter • Middle Power',     roleTag: 'BAT',  bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 64, bio: 'Clean left-handed arc punishing anything slightly overpitched.' },
      { name: 'Ben Stokes',       surname: 'STOKES',     num: 55, hand: 'LHB', role: 'Star All-Rounder • Icon',   roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 94, bowl: 91, bio: 'Match-winning left-hander and fiery big-occasion seamer.' },
      { name: 'Jason Sangha',     surname: 'SANGHA',     num: 19, hand: 'RHB', role: 'Batter • Classical Touch',  roleTag: 'BAT',  bowlType: 'LS',  isSpin: true,  bat: 87, bowl: 62, bio: 'Crisp timing through mid-off and square of the wicket.' },
      { name: 'Harry Nielsen',    surname: 'NIELSEN',    num: 34, hand: 'LHB', role: 'WK-Batter • Busy Finisher', roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 84, bowl: 40, bio: 'Tidy glovework and cheeky sweeps behind square leg.' },
      { name: 'Liam Scott',       surname: 'SCOTT',      num: 21, hand: 'RHB', role: 'All-Rounder • Hitman',      roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 84, bowl: 82, bio: 'Clears long straight boundaries with strong wrists.' },
      { name: 'Nathan McAndrew',  surname: 'MCANDREW',   num: 4,  hand: 'RHB', role: 'All-Rounder • Seam',        roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 76, bowl: 90, bio: 'Heavy bounce and late hitting in tight death overs.' },
      { name: 'Henry Thornton',   surname: 'THORNTON',   num: 28, hand: 'RHB', role: 'Pacer • Seam & Bounce',     roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 54, bowl: 90, bio: 'Hits top-of-off relentlessly across the powerplay.' },
      { name: 'Haris Rauf',       surname: 'RAUF',       num: 150,hand: 'RHB', role: 'Express Pacer • 150 km/h',  roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 95, bio: 'Blistering pace yorkers and sharp reverse swing at death.' },
      { name: 'Lloyd Pope',       surname: 'POPE',       num: 39, hand: 'RHB', role: 'Spinner • Wrong-Un Artist', roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 48, bowl: 92, bio: 'Massive ripping leg-breaks and lethal wrong-uns.' }
    ]
  },
  {
    id: 'hurricanes', league: 'BBL', name: 'Hobart Hurricanes', short: 'Hurricanes', code: 'HUR',
    primary: '#7226A8', secondary: '#14111F', accent: '#C68BFF', pants: '#7226A8', pad: '#7226A8', style: 'chevron', price: 0,
    squad: [
      { name: 'Caleb Jewell',     surname: 'JEWELL',     num: 15, hand: 'LHB', role: 'Opener • Crisp Left-Hand',  roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 88, bowl: 42, bio: 'Fearless left-hand slashes over point inside the powerplay.' },
      { name: 'Ben McDermott',    surname: 'MCDERMOTT',  num: 28, hand: 'RHB', role: 'WK-Batter • Opener',        roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 92, bowl: 42, bio: 'Brutal pull shots and composed pacing through big chases.' },
      { name: 'Tim Ward',         surname: 'WARD',       num: 21, hand: 'LHB', role: 'Top-Order • Left-Hander',   roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 85, bowl: 44, bio: 'Composed left-handed drives punishing anything wide or full.' },
      { name: 'Mac Wright',       surname: 'WRIGHT',     num: 36, hand: 'RHB', role: 'Batter • Stroke Maker',     roleTag: 'BAT',  bowlType: 'LS',  isSpin: true,  bat: 87, bowl: 62, bio: 'Fluent middle-order timing through covers and mid-wicket.' },
      { name: 'Tim David',        surname: 'DAVID',      num: 8,  hand: 'RHB', role: 'Star Finisher • Giant Arc', roleTag: 'BAT',  bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 64, bio: 'Enormous levers clearing 110m down the ground effortlessly.' },
      { name: 'Beau Webster',     surname: 'WEBSTER',    num: 20, hand: 'RHB', role: 'All-Rounder • Tower',       roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 89, bowl: 87, bio: 'Huge reach for lofted sixes plus awkward high-bounce seam.' },
      { name: 'Nathan Ellis',     surname: 'ELLIS',      num: 12, hand: 'RHB', role: 'Captain • Death Specialist',roleTag: 'C',    bowlType: 'RF',  isSpin: false, bat: 64, bowl: 94, bio: 'Master of knuckleballs, back-of-hand slower balls & yorkers.' },
      { name: 'Cameron Gannon',   surname: 'GANNON',     num: 18, hand: 'RHB', role: 'Pacer • Tall Seam',         roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 58, bowl: 88, bio: 'Extracts awkward bounce attacking the splice consistently.' },
      { name: 'Billy Stanlake',   surname: 'STANLAKE',   num: 31, hand: 'LHB', role: 'Express Pacer • Big Bounce',roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 48, bowl: 91, bio: 'Steep towering bouncers and rapid seam movement.' },
      { name: 'Riley Meredith',   surname: 'MEREDITH',   num: 16, hand: 'RHB', role: 'Express Pacer • Heat',      roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 93, bio: 'Rapid 149 km/h outswing shattering stumps early.' },
      { name: 'Adam Zampa',       surname: 'ZAMPA',      num: 88, hand: 'RHB', role: 'Spinner • Leg-Break Ace',   roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 56, bowl: 96, bio: 'World-class quick leg-spin ripping sharply across the crease.' }
    ]
  }
];

export const WBBL_TEAMS = [
  {
    id: 'w_scorchers', league: 'WBBL', name: 'Perth Scorchers (W)', short: 'Scorchers', code: 'SCO',
    primary: '#FF5E00', secondary: '#141519', accent: '#FFB703', pants: '#FF5E00', pad: '#FF5E00', style: 'flames', price: 0,
    squad: [
      { name: 'Beth Mooney',      surname: 'MOONEY',     num: 6,  hand: 'LHB', role: 'Captain • WK-Opener',       roleTag: 'C',    bowlType: 'RM',  isSpin: false, bat: 97, bowl: 42, bio: 'Clinical left-hander dominating every corner of the ground.' },
      { name: 'Katie Mack',       surname: 'MACK',       num: 28, hand: 'RHB', role: 'Opener • Crisp Timing',     roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 88, bowl: 44, bio: 'Busy top-order runner piercing gaps inside the ring.' },
      { name: 'Sophie Devine',    surname: 'DEVINE',     num: 77, hand: 'RHB', role: 'All-Rounder • Powerhouse',  roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 96, bowl: 88, bio: 'Towering six-hitter and heavy-ball outswing seamer.' },
      { name: 'Chloe Piparo',     surname: 'PIPARO',     num: 12, hand: 'RHB', role: 'Batter • Anchor',           roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 86, bowl: 48, bio: 'Calm middle-order hitter punishing full deliveries.' },
      { name: 'Freya Kemp',       surname: 'KEMP',       num: 25, hand: 'LHB', role: 'All-Rounder • Left-Arm',    roleTag: 'AR',   bowlType: 'LF',  isSpin: false, bat: 85, bowl: 85, bio: 'Big left-handed levers paired with crisp swing bowling.' },
      { name: 'Mikayla Hinkley',  surname: 'HINKLEY',    num: 17, hand: 'RHB', role: 'Batter • Finisher',         roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 83, bowl: 48, bio: 'Athletic boundary runner striking cleanly down the ground.' },
      { name: 'Ruby Strange',     surname: 'STRANGE',    num: 10, hand: 'RHB', role: 'Pacer • Seam & Bounce',     roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 68, bowl: 88, bio: 'Disciplined seam bowler hitting uncomfortable hard lengths.' },
      { name: 'Amy Edgar',        surname: 'EDGAR',      num: 19, hand: 'RHB', role: 'Spinner • Off-Break',       roleTag: 'SPIN', bowlType: 'OB',  isSpin: true,  bat: 72, bowl: 89, bio: 'Tosses the ball up and spins it hard across right-handers.' },
      { name: 'Alana King',       surname: 'KING',       num: 23, hand: 'RHB', role: 'Spinner • Leg-Break Ace',   roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 70, bowl: 95, bio: 'Fiery leg-spin drifting late and turning sharply off good length.' },
      { name: 'Fatima Sana',      surname: 'SANA',       num: 14, hand: 'RHB', role: 'Strike Pacer • Inswing',    roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 74, bowl: 92, bio: 'Fiery run-up bending the new ball sharply back in.' },
      { name: 'Chloe Ainsworth',  surname: 'AINSWORTH',  num: 4,  hand: 'RHB', role: 'Pacer • Bounce & Seam',     roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 60, bowl: 90, bio: 'Tall young quick hitting sharp off-stump lines.' }
    ]
  },
  {
    id: 'w_sixers', league: 'WBBL', name: 'Sydney Sixers (W)', short: 'Sixers', code: 'SIX',
    primary: '#E4007C', secondary: '#111216', accent: '#FF7EC3', pants: '#121318', pad: '#14151A', style: 'shoulders', price: 0,
    squad: [
      { name: 'Ellyse Perry',     surname: 'PERRY',      num: 8,  hand: 'RHB', role: 'Icon • All-Rounder',        roleTag: 'AR',   bowlType: 'RF',  isSpin: false, bat: 97, bowl: 92, bio: 'Graceful power down the ground and lethal away swing.' },
      { name: 'Sophia Dunkley',   surname: 'DUNKLEY',    num: 47, hand: 'RHB', role: 'Opener • Aggressor',        roleTag: 'OPN',  bowlType: 'LS',  isSpin: true,  bat: 90, bowl: 56, bio: 'Fearless stroke maker punching pace through the covers.' },
      { name: 'Ashleigh Gardner', surname: 'GARDNER',    num: 63, hand: 'RHB', role: 'Captain • Spin & Power',    roleTag: 'C',    bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 95, bio: 'Massive straight sixes plus sharp ripping off-breaks.' },
      { name: 'Amelia Kerr',      surname: 'KERR',       num: 48, hand: 'RHB', role: 'All-Rounder • Leg-Spin',    roleTag: 'AR',   bowlType: 'LS',  isSpin: true,  bat: 92, bowl: 96, bio: 'Silky batting combined with deceptive spinning wrong-uns.' },
      { name: 'Alice Capsey',     surname: 'CAPSEY',     num: 64, hand: 'RHB', role: 'All-Rounder • Dynamic',     roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 89, bowl: 84, bio: 'Electric sweep shots and tight powerplay off-spin.' },
      { name: 'Erin Burns',       surname: 'BURNS',      num: 29, hand: 'RHB', role: 'All-Rounder • Finisher',    roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 86, bowl: 84, bio: 'Clutch late boundaries and clever off-spin drift.' },
      { name: 'Elsa Hunter',      surname: 'HUNTER',     num: 19, hand: 'RHB', role: 'Batter • Middle Order',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 82, bowl: 48, bio: 'Crisp timing finding gaps smoothly under pressure.' },
      { name: 'Maddy Darke',      surname: 'DARKE',      num: 13, hand: 'RHB', role: 'WK-Batter • Top-Order',     roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 84, bowl: 40, bio: 'Sharp glovework and quick scoring off the hips.' },
      { name: 'Maitlan Brown',    surname: 'BROWN',      num: 26, hand: 'RHB', role: 'Strike Pacer • Outswing',   roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 68, bowl: 91, bio: 'Clean seam position swinging the ball early and late.' },
      { name: 'Lauren Cheatle',   surname: 'CHEATLE',    num: 5,  hand: 'LHB', role: 'Left-Arm Pacer • Swing',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 56, bowl: 92, bio: 'Steep left-arm bounce curving back sharply into right-handers.' },
      { name: 'Kate Pelle',       surname: 'PELLE',      num: 21, hand: 'RHB', role: 'Pacer • Seam Option',       roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 64, bowl: 86, bio: 'Steady lines building dot-ball pressure across middle overs.' }
    ]
  },
  {
    id: 'w_stars', league: 'WBBL', name: 'Melbourne Stars (W)', short: 'Stars', code: 'STA',
    primary: '#36D428', secondary: '#1B1E24', accent: '#A8F582', pants: '#36D428', pad: '#36D428', style: 'star', price: 0,
    squad: [
      { name: 'Meg Lanning',      surname: 'LANNING',    num: 17, hand: 'RHB', role: 'Captain • Batting Legend',  roleTag: 'C',    bowlType: 'RM',  isSpin: false, bat: 97, bowl: 46, bio: 'Precision cuts and drives dissecting any defensive field.' },
      { name: 'Amy Jones',        surname: 'JONES',      num: 40, hand: 'RHB', role: 'WK-Batter • Opener',        roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 90, bowl: 40, bio: 'Inventive scoops and crisp punches over extra cover.' },
      { name: 'Annabel Sutherland',surname:'SUTHERLAND', num: 14, hand: 'RHB', role: 'All-Rounder • Star',        roleTag: 'AR',   bowlType: 'RF',  isSpin: false, bat: 94, bowl: 94, bio: 'Towering cover drives paired with hostile bounce and seam.' },
      { name: 'Dani Gibson',      surname: 'GIBSON',     num: 53, hand: 'RHB', role: 'All-Rounder • Hard Hitter', roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 87, bowl: 85, bio: 'Aggressive opener swinging hard through the line.' },
      { name: 'Sophie Reid',      surname: 'REID',       num: 12, hand: 'LHB', role: 'Batter • Left-Hand Power',  roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 84, bowl: 44, bio: 'Strong southpaw punishing anything short or outside off.' },
      { name: 'Naomi Stalenberg', surname: 'STALENBERG', num: 9,  hand: 'RHB', role: 'Batter • Middle Order',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 85, bowl: 45, bio: 'Reliable boundary finder in crunch chases.' },
      { name: 'Sasha Moloney',    surname: 'MOLONEY',    num: 22, hand: 'RHB', role: 'All-Rounder • Off-Spin',    roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 78, bowl: 85, bio: 'Smart off-spin drift paired with calm late-order runs.' },
      { name: 'Kim Garth',        surname: 'GARTH',      num: 24, hand: 'RHB', role: 'Strike Pacer • Swing',      roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 76, bowl: 92, bio: 'Pinpoint outswingers moving both ways off the seam.' },
      { name: 'Charlie Dean',     surname: 'DEAN',       num: 24, hand: 'RHB', role: 'Spinner • Off-Break',       roleTag: 'SPIN', bowlType: 'OB',  isSpin: true,  bat: 78, bowl: 93, bio: 'Classic loop and sharp inward turn beating the bat.' },
      { name: 'Sophie Day',       surname: 'DAY',        num: 27, hand: 'LHB', role: 'Spinner • Left-Arm Orth.',  roleTag: 'SPIN', bowlType: 'LAO', isSpin: true,  bat: 56, bowl: 91, bio: 'High release generating steep bounce and big turn.' },
      { name: 'Rhys McKenna',     surname: 'MCKENNA',    num: 18, hand: 'RHB', role: 'Pacer • Bounce & Pace',     roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 60, bowl: 87, bio: 'Lively new-ball bounce testing front-foot batters.' }
    ]
  },
  {
    id: 'w_renegades', league: 'WBBL', name: 'Melbourne Renegades (W)', short: 'Renegades', code: 'REN',
    primary: '#E0182D', secondary: '#14151A', accent: '#FF6B78', pants: '#E0182D', pad: '#E0182D', style: 'panels', price: 0,
    squad: [
      { name: 'Hayley Matthews',  surname: 'MATTHEWS',   num: 50, hand: 'RHB', role: 'All-Rounder • Powerhouse',  roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 93, bio: 'Explosive opener who dominates powerplays with bat and off-spin.' },
      { name: 'Courtney Webb',    surname: 'WEBB',       num: 12, hand: 'RHB', role: 'Batter • Anchor',           roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 86, bowl: 54, bio: 'Smart tempo builder driving cleanly straight.' },
      { name: 'Deandra Dottin',   surname: 'DOTTIN',     num: 5,  hand: 'RHB', role: 'All-Rounder • Six Hitter',  roleTag: 'AR',   bowlType: 'RF',  isSpin: false, bat: 93, bowl: 88, bio: 'Raw power down the ground and brisk seamers.' },
      { name: 'Chloe Tryon',      surname: 'TRYON',      num: 25, hand: 'RHB', role: 'All-Rounder • Finisher',    roleTag: 'AR',   bowlType: 'LAO', isSpin: true,  bat: 90, bowl: 82, bio: 'Fearless slog-sweeps clearing the longest ropes.' },
      { name: 'Sophie Molineux',  surname: 'MOLINEUX',   num: 23, hand: 'LHB', role: 'Captain • Left-Arm Spin',   roleTag: 'C',    bowlType: 'LAO', isSpin: true,  bat: 87, bowl: 94, bio: 'Deadly drift and crisp turn leading from the front.' },
      { name: 'Nicole Faltum',    surname: 'FALTUM',     num: 14, hand: 'RHB', role: 'WK-Batter • Tactician',     roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 82, bowl: 40, bio: 'Sharp behind stumps and creative with late ramps.' },
      { name: 'Tess Flintoff',    surname: 'FLINTOFF',   num: 2,  hand: 'RHB', role: 'All-Rounder • Swing',       roleTag: 'AR',   bowlType: 'RF',  isSpin: false, bat: 78, bowl: 89, bio: 'Skiddy quick rushing batters with sharp away movement.' },
      { name: 'Georgia Wareham',  surname: 'WAREHAM',    num: 32, hand: 'RHB', role: 'Spinner • Leg-Break Ace',   roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 76, bowl: 95, bio: 'Electric energy and massive ripping leg-spinners.' },
      { name: 'Sarah Coyte',      surname: 'COYTE',      num: 20, hand: 'RHB', role: 'Pacer • Death Specialist',  roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 66, bowl: 90, bio: 'Crafty cutters and pinpoint yorkers under pressure.' },
      { name: 'Tayla Vlaeminck',  surname: 'VLAEMINCK',  num: 19, hand: 'RHB', role: 'Express Pacer • 130+ km/h', roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 94, bio: 'Raw blistering pace hurrying every top-order batter.' },
      { name: 'Milly Illingworth',surname: 'ILLINGWORTH',num: 8,  hand: 'RHB', role: 'Pacer • Outswing',          roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 54, bowl: 88, bio: 'Skiddy whippy pace attacking the stumps early.' }
    ]
  },
  {
    id: 'w_heat', league: 'WBBL', name: 'Brisbane Heat (W)', short: 'Heat', code: 'HEA',
    primary: '#00B5E2', secondary: '#0A192C', accent: '#7AE2FF', pants: '#00B5E2', pad: '#00B5E2', style: 'slash', price: 0,
    squad: [
      { name: 'Grace Harris',     surname: 'HARRIS',     num: 17, hand: 'RHB', role: 'All-Rounder • Superstar',   roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 96, bowl: 86, bio: 'Unmatched clubbing power launching massive towering sixes.' },
      { name: 'Georgia Redmayne', surname: 'REDMAYNE',   num: 10, hand: 'LHB', role: 'Captain • WK-Opener',       roleTag: 'C',    bowlType: 'RM',  isSpin: false, bat: 91, bowl: 40, bio: 'Silky left-handed cover drives and razor keeping.' },
      { name: 'Charli Knott',     surname: 'KNOTT',      num: 19, hand: 'RHB', role: 'All-Rounder • Off-Spin',    roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 88, bowl: 87, bio: 'Clean striker down the ground with crafty drift.' },
      { name: 'Orla Prendergast', surname: 'PRENDERGAST',num: 16, hand: 'RHB', role: 'All-Rounder • Seam',        roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 88, bowl: 89, bio: 'Smooth athlete booming lofted straight drives and swing.' },
      { name: 'Jess Jonassen',    surname: 'JONASSEN',   num: 21, hand: 'LHB', role: 'All-Rounder • Left-Arm',    roleTag: 'AR',   bowlType: 'LAO', isSpin: true,  bat: 84, bowl: 94, bio: 'Clutch left-arm orthodox spinner darting pinpoint lines.' },
      { name: 'Annie O\'Neil',    surname: 'O\'NEIL',    num: 11, hand: 'RHB', role: 'Batter • Middle Order',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 83, bowl: 44, bio: 'Confident runner piercing gaps cleanly through mid-wicket.' },
      { name: 'Sianna Ginger',    surname: 'GINGER',     num: 22, hand: 'RHB', role: 'All-Rounder • Energy',      roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 84, bowl: 82, bio: 'Fearless strokeplay and sharp movement off the pitch.' },
      { name: 'Lucinda Bourke',   surname: 'BOURKE',     num: 31, hand: 'RHB', role: 'Batter • WK Cover',         roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 78, bowl: 40, bio: 'Quick reflexes behind stumps and clever late scoops.' },
      { name: 'Lucy Hamilton',    surname: 'HAMILTON',   num: 37, hand: 'LHB', role: 'Left-Arm Pacer • Swing',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 58, bowl: 90, bio: 'Tall left-armer generating steep bounce and late curve.' },
      { name: 'Sarah Glenn',      surname: 'GLENN',      num: 3,  hand: 'RHB', role: 'Spinner • Leg-Break',       roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 62, bowl: 93, bio: 'Zippy wrist spin attacking the stumps with googlies.' },
      { name: 'Grace Parsons',    surname: 'PARSONS',    num: 15, hand: 'RHB', role: 'Spinner • Flighted Leg',    roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 54, bowl: 90, bio: 'High teasing loop pulling batters out of the crease.' }
    ]
  },
  {
    id: 'w_thunder', league: 'WBBL', name: 'Sydney Thunder (W)', short: 'Thunder', code: 'THU',
    primary: '#8CE600', secondary: '#121317', accent: '#D8FF8A', pants: '#121317', pad: '#181A20', style: 'bolt', price: 0,
    squad: [
      { name: 'Phoebe Litchfield',surname: 'LITCHFIELD', num: 18, hand: 'LHB', role: 'Captain • 360° Phenom',     roleTag: 'C',    bowlType: 'RM',  isSpin: false, bat: 96, bowl: 48, bio: 'Switch-hits, reverse sweeps, and effortless left-hand timing.' },
      { name: 'Chamari Athapaththu',surname:'ATHAPATHTHU',num: 58, hand: 'LHB', role: 'All-Rounder • Powerhouse', roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 94, bowl: 85, bio: 'Ferocious left-hand sweeps plus cunning off-breaks.' },
      { name: 'Georgia Voll',     surname: 'VOLL',       num: 30, hand: 'RHB', role: 'Opener • Power Timing',     roleTag: 'OPN',  bowlType: 'OB',  isSpin: true,  bat: 92, bowl: 64, bio: 'Dominant straight bat launching crisp opening boundaries.' },
      { name: 'Heather Knight',   surname: 'KNIGHT',     num: 5,  hand: 'RHB', role: 'Batter • Anchor & Spin',    roleTag: 'BAT',  bowlType: 'OB',  isSpin: true,  bat: 91, bowl: 78, bio: 'Composed leader mastering tough chases and middle-over tempo.' },
      { name: 'Anika Learoyd',    surname: 'LEAROYD',    num: 22, hand: 'RHB', role: 'Batter • Clean Striker',    roleTag: 'BAT',  bowlType: 'LS',  isSpin: true,  bat: 84, bowl: 60, bio: 'Confident middle-order hitter clearing straight boundaries.' },
      { name: 'Tahlia Wilson',    surname: 'WILSON',     num: 13, hand: 'RHB', role: 'WK-Batter • Finisher',      roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 85, bowl: 40, bio: 'Sharp glovework and smart strike rotation under lights.' },
      { name: 'Hannah Darlington',surname: 'DARLINGTON', num: 9,  hand: 'RHB', role: 'Pacer • Slower Balls',      roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 74, bowl: 89, bio: 'Smart death bowler mixing cutters and wide yorkers.' },
      { name: 'Taneale Peschel',  surname: 'PESCHEL',    num: 17, hand: 'RHB', role: 'Pacer • Swing & Seam',      roleTag: 'PACE', bowlType: 'RFM', isSpin: false, bat: 62, bowl: 88, bio: 'Disciplined new-ball swing attacking outside off.' },
      { name: 'Lauren Smith',     surname: 'SMITH',      num: 11, hand: 'RHB', role: 'Spinner • Off-Break',       roleTag: 'SPIN', bowlType: 'OB',  isSpin: true,  bat: 58, bowl: 89, bio: 'Tosses the ball high and drags batters down the pitch.' },
      { name: 'Lauren Bell',      surname: 'BELL',       num: 63, hand: 'RHB', role: 'Express Pacer • Inswing',   roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 95, bio: 'Towering quick swinging the new ball dramatically inward.' },
      { name: 'Lucy Finn',        surname: 'FINN',       num: 25, hand: 'RHB', role: 'All-Rounder • Seam',        roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 72, bowl: 84, bio: 'Energetic seam bowling and fearless late runs.' }
    ]
  },
  {
    id: 'w_strikers', league: 'WBBL', name: 'Adelaide Strikers (W)', short: 'Strikers', code: 'STR',
    primary: '#0084D1', secondary: '#091A38', accent: '#6CC4FF', pants: '#0084D1', pad: '#0084D1', style: 'band', price: 0,
    squad: [
      { name: 'Laura Wolvaardt',  surname: 'WOLVAARDT',  num: 14, hand: 'RHB', role: 'Opener • Pure Class',       roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 96, bowl: 40, bio: 'Textbook golden cover drives slicing through any ring.' },
      { name: 'Maia Bouchier',    surname: 'BOUCHIER',   num: 27, hand: 'RHB', role: 'Opener • Rapid Scorer',     roleTag: 'OPN',  bowlType: 'RM',  isSpin: false, bat: 90, bowl: 46, bio: 'Crisp powerplay hitting across both sides of the wicket.' },
      { name: 'Tahlia McGrath',   surname: 'MCGRATH',    num: 9,  hand: 'RHB', role: 'Captain • All-Rounder',     roleTag: 'C',    bowlType: 'RFM', isSpin: false, bat: 94, bowl: 88, bio: 'Dominant straight striker swinging heavy seam spells.' },
      { name: 'Emma de Broughe',  surname: 'DE BROUGHE', num: 18, hand: 'RHB', role: 'Batter • Middle Order',     roleTag: 'BAT',  bowlType: 'RM',  isSpin: false, bat: 84, bowl: 48, bio: 'Clean straight bat rotating strike under tight pressure.' },
      { name: 'Bridget Patterson',surname: 'PATTERSON',  num: 10, hand: 'RHB', role: 'WK-Batter • Strike Force',  roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 88, bowl: 40, bio: 'Fearless pulls and sweeping shots against pace and spin.' },
      { name: 'Maddie Penna',     surname: 'PENNA',      num: 17, hand: 'RHB', role: 'All-Rounder • Leg-Spin',    roleTag: 'AR',   bowlType: 'LS',  isSpin: true,  bat: 87, bowl: 88, bio: 'Sharp middle-order power plus big turning wrist spin.' },
      { name: 'Amanda-Jade Wellington', surname: 'WELLINGTON', num: 24, hand: 'RHB', role: 'Spinner • Leg-Break Ace', roleTag: 'SPIN', bowlType: 'LS', isSpin: true, bat: 64, bowl: 93, bio: 'Clever flight and sharp ripping leg-breaks across every phase.' },
      { name: 'Darcie Brown',     surname: 'BROWN',      num: 16, hand: 'RHB', role: 'Express Pacer • 130+ km/h', roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 52, bowl: 94, bio: 'Blistering natural pace hurrying every opener off the deck.' },
      { name: 'Maggie Clark',     surname: 'CLARK',      num: 19, hand: 'RHB', role: 'Pacer • Seam Movement',     roleTag: 'PACE', bowlType: 'RF',  isSpin: false, bat: 56, bowl: 89, bio: 'Exciting pace attacking the stumps with natural curve.' },
      { name: 'Eleanor Larosa',   surname: 'LAROSA',     num: 3,  hand: 'LHB', role: 'Left-Arm Pacer • Swing',    roleTag: 'PACE', bowlType: 'LF',  isSpin: false, bat: 66, bowl: 88, bio: 'Crisp left-arm angle curving the ball back sharply.' },
      { name: 'Sophie Ecclestone',surname: 'ECCLESTONE', num: 19, hand: 'RHB', role: 'Spinner • World No. 1',     roleTag: 'SPIN', bowlType: 'LAO', isSpin: true,  bat: 62, bowl: 97, bio: 'Relentless height, pace, drift, and venomous spin.' }
    ]
  },
  {
    id: 'w_hurricanes', league: 'WBBL', name: 'Hobart Hurricanes (W)', short: 'Hurricanes', code: 'HUR',
    primary: '#7226A8', secondary: '#14111F', accent: '#C68BFF', pants: '#7226A8', pad: '#7226A8', style: 'chevron', price: 0,
    squad: [
      { name: 'Lizelle Lee',       surname: 'LEE',         num: 67, hand: 'RHB', role: 'WK-Opener • Bulldozer',    roleTag: 'WK',   bowlType: 'RM',  isSpin: false, bat: 95, bowl: 40, bio: 'Huge powerplay sixes crushing full lengths effortlessly.' },
      { name: 'Danni Wyatt-Hodge', surname: 'WYATT-HODGE', num: 28, hand: 'RHB', role: 'Opener • Lightning Bat',   roleTag: 'OPN',  bowlType: 'OB',  isSpin: true,  bat: 93, bowl: 56, bio: 'Fearless powerplay striker punishing anything wide.' },
      { name: 'Elyse Villani',     surname: 'VILLANI',     num: 1,  hand: 'RHB', role: 'Captain • Class Batter',   roleTag: 'C',    bowlType: 'RM',  isSpin: false, bat: 91, bowl: 44, bio: 'Calm veteran guiding big chases with sweeping fours.' },
      { name: 'Nicola Carey',      surname: 'CAREY',       num: 13, hand: 'LHB', role: 'All-Rounder • Left-Hand',  roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 91, bowl: 91, bio: 'Unflappable leader excelling with crisp drives and seam.' },
      { name: 'Heather Graham',    surname: 'GRAHAM',      num: 34, hand: 'RHB', role: 'All-Rounder • Finisher',   roleTag: 'AR',   bowlType: 'RFM', isSpin: false, bat: 88, bowl: 89, bio: 'Big-match competitor swinging sharply at the death.' },
      { name: 'Rachel Trenaman',   surname: 'TRENAMAN',    num: 16, hand: 'RHB', role: 'Batter • Anchor',          roleTag: 'BAT',  bowlType: 'LS',  isSpin: true,  bat: 83, bowl: 64, bio: 'Smooth timing through cover and handy leg-spin overs.' },
      { name: 'Ella Hayward',      surname: 'HAYWARD',     num: 24, hand: 'RHB', role: 'All-Rounder • Off-Spin',   roleTag: 'AR',   bowlType: 'OB',  isSpin: true,  bat: 78, bowl: 88, bio: 'Tight off-break overs turning sharply on dry tracks.' },
      { name: 'Molly Strano',      surname: 'STRANO',      num: 23, hand: 'RHB', role: 'Spinner • Off-Break Vet',  roleTag: 'SPIN', bowlType: 'OB',  isSpin: true,  bat: 58, bowl: 93, bio: 'Smart loop, tight lines, and sharp turn in crunch overs.' },
      { name: 'Linsey Smith',      surname: 'SMITH',       num: 50, hand: 'LHB', role: 'Spinner • Left-Arm Orth.', roleTag: 'SPIN', bowlType: 'LAO', isSpin: true,  bat: 60, bowl: 92, bio: 'Clever changes of pace with fierce drift across right-handers.' },
      { name: 'Hayley Silver-Holmes', surname: 'SILVER-HOLMES', num: 11, hand: 'RHB', role: 'Pacer • Outswing', roleTag: 'PACE', bowlType: 'RF', isSpin: false, bat: 62, bowl: 89, bio: 'Attacks off-stump with lively away swing and pace.' },
      { name: 'Amy Smith',         surname: 'A. SMITH',    num: 22, hand: 'RHB', role: 'Spinner • Leg-Break',      roleTag: 'SPIN', bowlType: 'LS',  isSpin: true,  bat: 54, bowl: 90, bio: 'Quick zippy leg-breaks rushing batters on the crease.' }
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
