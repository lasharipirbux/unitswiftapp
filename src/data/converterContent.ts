export interface ContentFaqItem {
  question: string;
  answer: string;
}

export interface ConverterContentEntry {
  unitA: string;
  unitB: string;
  formula: string;
  explanation: string;
  exampleValue?: number | string;
  example: string;
  faqs: ContentFaqItem[];
}

// 15 priority converter entries populated with unique guides.
// Note: 'sqyard-to-sqft' is the closest match on the site for "Gaz to Sq Ft" (1 sq gaz / sq yard = 9 sq ft).
export const CONVERTER_CONTENT: Record<string, ConverterContentEntry> = {
  'marla-to-sqft': {
    unitA: 'Marla',
    unitB: 'Sq Ft',
    formula: 'sq ft = marla × 272.25',
    explanation:
      'In Pakistan, a marla is the standard unit for house plots and residential property in cities like Lahore, Islamabad, and Rawalpindi. Under official revenue rules, one standard marla equals 272.25 square feet. To convert marla to square feet, simply multiply your total plot size in marla by 272.25. This simple calculation helps buyers and builders verify land sizes before buying property.',
    example:
      'Step 1: Start with a 5 marla plot. Step 2: Multiply 5 by 272.25. Step 3: Result is 1,361.25 sq ft.',
    faqs: [
      {
        question: 'How many sq ft in 1 marla?',
        answer: 'One standard Pakistani marla equals 272.25 sq ft.',
      },
      {
        question: 'What is a 10 marla plot size?',
        answer: 'A 10 marla house plot is 2,722.5 sq ft.',
      },
      {
        question: 'Is marla size always 272.25?',
        answer: 'No, some societies use 225 sq ft.',
      },
    ],
  },
  'kanal-to-marla': {
    unitA: 'Kanal',
    unitB: 'Marla',
    formula: 'marla = kanal × 20',
    explanation:
      'Housing societies across Punjab, Islamabad, and Khyber Pakhtunkhwa sell large residential plots and society files in kanal. Every kanal always holds 20 marla under both traditional patwari records and modern town planning bylaws. When property dealers split a big family estate into smaller 10-marla or 5-marla plots, multiplying the kanal figure by 20 gives the exact marla count for registry documents.',
    exampleValue: 2,
    example:
      'Step 1: Take a 2 kanal society file. Step 2: Multiply 2 by 20. Step 3: 2 kanal equals 40 marla.',
    faqs: [
      {
        question: 'How many marla make half a kanal?',
        answer: 'Half a kanal (0.5 kanal) equals 10 marla.',
      },
      {
        question: 'Does a 225 sq ft marla change kanal-to-marla?',
        answer: 'No, 1 kanal still contains 20 marla everywhere.',
      },
      {
        question: 'How many 5-marla plots fit inside 1 kanal?',
        answer: 'Four 5-marla plots fit inside 1 kanal.',
      },
    ],
  },
  'kanal-to-sqft': {
    unitA: 'Kanal',
    unitB: 'Sq Ft',
    formula: 'sq ft = kanal × 5,445',
    explanation:
      'Architects and home builders in Pakistan need exact square footage when drafting bungalow maps, boundary walls, and covered-area budgets for kanal plots. Because 1 kanal holds 20 standard marla and each marla covers 272.25 square feet, one full kanal equals 5,445 square feet. Multiplying your kanal land area by 5,445 lets you estimate tiles, grey-structure bricks, and lawn space accurately.',
    exampleValue: 3,
    example:
      'Step 1: Take a 3 kanal plot. Step 2: Multiply 3 by 5,445. Step 3: Area equals 16,335 sq ft.',
    faqs: [
      {
        question: 'How many sq ft in 1 kanal?',
        answer: 'One standard Pakistani kanal equals 5,445 sq ft.',
      },
      {
        question: 'Typical dimensions of 1 kanal plot?',
        answer: 'Usually 50 feet wide by 90 feet deep.',
      },
      {
        question: 'How many sq ft in 2 kanal?',
        answer: 'Two standard kanal equal 10,890 sq ft.',
      },
    ],
  },
  'sqyard-to-sqft': {
    unitA: 'Gaz',
    unitB: 'Sq Ft',
    formula: 'sq ft = gaz × 9',
    explanation:
      'In Karachi, Hyderabad, and parts of Sindh, residential houses and commercial plots are sold in square gaz, also written as square yards. Since one linear gaz measures 3 feet long, a square gaz measures 3 feet by 3 feet, giving 9 square feet. Builders multiply a plot size in gaz by 9 to check room dimensions, flooring tiles, and construction cost per square foot.',
    exampleValue: 120,
    example:
      'Step 1: Take a 120 gaz Karachi plot. Step 2: Multiply 120 by 9. Step 3: Result is 1,080 sq ft.',
    faqs: [
      {
        question: 'Size of 80 gaz plot?',
        answer: 'An 80 gaz plot measures 720 sq ft.',
      },
      {
        question: 'What is 240 gaz in sq ft?',
        answer: 'A 240 gaz plot equals 2,160 sq ft.',
      },
      {
        question: 'Is square gaz equal to square yard?',
        answer: 'Yes, both measure 9 sq ft.',
      },
    ],
  },
  'acre-to-kanal': {
    unitA: 'Acre',
    unitB: 'Kanal',
    formula: 'kanal = acre × 8',
    explanation:
      'Across agricultural districts of Punjab and Sindh, farmers, land inspectors, and agro-investors measure crop fields and orchards in acres, locally called killa. Each standard acre contains 8 kanal, making land division straightforward during farm sales, tubewell planning, or lease agreements. Simply multiply the total acreage on your fard or revenue record by 8 to find how many kanal of farmland you own.',
    exampleValue: 4,
    example:
      'Step 1: Start with 4 acres farmland. Step 2: Multiply 4 by 8. Step 3: Land equals 32 kanal.',
    faqs: [
      {
        question: 'How many marla in 1 acre?',
        answer: 'One acre equals 8 kanal, or 160 marla.',
      },
      {
        question: 'Is 1 killa equal to 1 acre?',
        answer: 'Yes, both equal 8 kanal in Punjab.',
      },
      {
        question: 'How many kanal in 0.5 acre?',
        answer: 'Half an acre equals 4 kanal.',
      },
    ],
  },
  'tola-to-gram': {
    unitA: 'Tola',
    unitB: 'Grams',
    formula: 'grams = tola × 11.66',
    explanation:
      'Jewellers and Sarafa markets across Lahore, Karachi, and Peshawar quote 24-karat gold bullion and bridal sets in tola. Under standard South Asian bullion trade practice, one tola weighs 11.66 grams (11.6638 grams exact). When comparing local goldsmith bills with international gram-based gold rates or checking hallmark weight slips, multiply the tola weight by 11.66 to get the accurate gram weight.',
    exampleValue: 6,
    example:
      'Step 1: Weigh a 6 tola bridal gold set. Step 2: Multiply 6 by 11.66. Step 3: Total weight is 69.96 grams.',
    faqs: [
      {
        question: 'How many masha make 1 tola of gold?',
        answer: 'Twelve masha make 1 standard tola (11.66 grams).',
      },
      {
        question: 'How many grams equal half a tola?',
        answer: 'Half a tola (0.5 tola) weighs 5.83 grams.',
      },
      {
        question: 'Why do jewellers multiply by 11.66?',
        answer: '11.66 grams is the standard Sarafa rate factor per tola.',
      },
    ],
  },
  'masha-to-gram': {
    unitA: 'Masha',
    unitB: 'Grams',
    formula: 'grams = masha × 0.972',
    explanation:
      'Goldsmiths across Pakistan use masha when weighing rings, earrings, and delicate gold bangles that weigh less than one full tola. Because 1 tola contains 12 masha and 96 ratti, each masha equals exactly 0.972 grams. Checking masha weights on a digital gram scale helps smart jewellery shoppers verify making charges, stone deductions, and fair gold rates before paying at local jewellery counters.',
    exampleValue: 8,
    example:
      'Step 1: Weigh an 8 masha gold bangle. Step 2: Multiply 8 by 0.972. Step 3: Total is 7.776 grams.',
    faqs: [
      {
        question: 'How many masha equal 1 tola?',
        answer: 'Twelve masha make 1 tola (11.66 grams).',
      },
      {
        question: 'How many ratti in 1 masha?',
        answer: 'Each masha equals exactly 8 ratti.',
      },
      {
        question: 'What is 6 masha in grams?',
        answer: 'Six masha (half tola) weigh 5.832 grams.',
      },
    ],
  },
  'ratti-to-gram': {
    unitA: 'Ratti',
    unitB: 'Grams',
    formula: 'grams = ratti × 0.1215',
    explanation:
      'In Pakistani jewellery shops and gemstone markets, ratti measures tiny gold weights like nose pins, ear studs, and precious natural gemstones such as emeralds, sapphires, or rubies. One standard ratti equals 0.1215 grams, while 96 ratti equal 1 tola (12 masha). Converting ratti into grams helps careful buyers compare traditional Sarafa paper receipts against modern digital laboratory scales without costly rounding mistakes.',
    exampleValue: 12,
    example:
      'Step 1: Take a 12 ratti gold ring. Step 2: Multiply 12 by 0.1215. Step 3: Weight equals 1.458 grams.',
    faqs: [
      {
        question: 'How many ratti make 1 tola?',
        answer: 'Ninety-six ratti equal 1 full tola.',
      },
      {
        question: 'How many grams in 8 ratti?',
        answer: 'Eight ratti (1 masha) weigh 0.972 grams.',
      },
      {
        question: 'Why are gemstones priced per ratti?',
        answer: 'Ratti offers fine precision for small stones.',
      },
    ],
  },
  'kg-to-pounds': {
    unitA: 'Kg',
    unitB: 'Pounds',
    formula: 'pounds = kg × 2.20462',
    explanation:
      'Whether shipping an international courier parcel, checking airport checked-baggage rules, or tracking gym lifting goals, switching kilograms into pounds prevents costly extra airline fees. One kilogram equals 2.20462 pounds. Online stores in the US and UK list dumbbell sets, pet food, and grocery packs in pounds, so multiplying your metric kilogram weight by 2.20462 checks whether any package meets carrier limits.',
    exampleValue: 23,
    example:
      'Step 1: Weigh a 23 kg suitcase. Step 2: Multiply 23 by 2.20462. Step 3: Weight equals 50.71 pounds.',
    faqs: [
      {
        question: 'How many pounds in 1 kg?',
        answer: 'One kilogram equals 2.20462 pounds.',
      },
      {
        question: 'How heavy is a 10 kg parcel?',
        answer: 'A 10 kg box weighs 22.05 pounds.',
      },
      {
        question: 'Which is heavier, 1 kg or 2 pounds?',
        answer: 'One kg is heavier by 0.2046 pounds.',
      },
    ],
  },
  'pounds-to-kg': {
    unitA: 'Pounds',
    unitB: 'Kg',
    formula: 'kg = pounds × 0.453592',
    explanation:
      'Imported fitness protein tubs, American workout plans, and overseas courier shipping labels often display weights in pounds while local Pakistani shops always use standard kilograms. Since 1 pound equals 0.453592 kg, multiplying any pound value by 0.453592 converts it accurately. Athletes, international travellers, and online shoppers rely on this factor to load metric gym plates safely and estimate parcel delivery charges.',
    exampleValue: 50,
    example:
      'Step 1: Check a 50 lb dumbbell. Step 2: Multiply 50 by 0.453592. Step 3: Mass equals 22.68 kg.',
    faqs: [
      {
        question: 'How many kg in 1 pound?',
        answer: 'One pound equals 0.453592 kilograms.',
      },
      {
        question: 'How much is 100 pounds in kg?',
        answer: 'One hundred pounds equal 45.36 kilograms.',
      },
      {
        question: 'What is a 45 lb barbell in kg?',
        answer: 'A 45 lb Olympic bar weighs 20.41 kg.',
      },
    ],
  },
  'maund-to-kg': {
    unitA: 'Maund',
    unitB: 'Kg',
    formula: 'kg = maund × 40',
    explanation:
      'Wholesale grain mandis across Punjab and Sindh trade wheat, basmati rice, raw cotton, and sugarcane by the maund (mann). Today, Pakistan officially uses the standard metric maund of 40 kg, whereas the old imperial system set 1 maund at 37.3242 kg. Multiplying your crop quantity in maunds by 40 gives exact kilograms for truck loading, flour mills, and fair mandi payments.',
    exampleValue: 10,
    example:
      'Step 1: Count 10 maunds of wheat. Step 2: Multiply 10 by 40. Step 3: Total equals 400 kg.',
    faqs: [
      {
        question: 'How many kg in 1 Pakistani maund?',
        answer: 'Standard metric maund equals 40 kg today.',
      },
      {
        question: 'What was the old maund weight?',
        answer: 'The old imperial maund weighed 37.3242 kg.',
      },
      {
        question: 'How many kg in 5 maunds rice?',
        answer: 'Five metric maunds equal 200 kg.',
      },
    ],
  },
  'feet-to-meter': {
    unitA: 'Feet',
    unitB: 'Meters',
    formula: 'meters = feet × 0.3048',
    explanation:
      'Masons, civil engineers, and homeowners frequently switch feet into meters when reviewing house ceiling heights, room dimensions, steel beams, construction blueprints, boundary walls, and short road travel distances. Because 1 international foot equals exactly 0.3048 meters, multiplying your length measurement in feet by 0.3048 converts tape-measure readings straight into accurate metric site specifications without needing any manual guesswork or rough tables.',
    exampleValue: 14,
    example:
      'Step 1: Measure a 14-foot room wall. Step 2: Multiply 14 by 0.3048. Step 3: Length equals 4.267 meters.',
    faqs: [
      {
        question: 'How many meters in 1 foot?',
        answer: 'One foot equals exactly 0.3048 meters.',
      },
      {
        question: 'How tall is a 10-foot ceiling?',
        answer: 'A 10-foot ceiling height equals 3.048 meters.',
      },
      {
        question: 'How many meters equal 100 feet?',
        answer: 'One hundred feet equal 30.48 meters.',
      },
    ],
  },
  'inch-to-cm': {
    unitA: 'Inches',
    unitB: 'CM',
    formula: 'cm = inches × 2.54',
    explanation:
      'LED television boxes, laptop screens, tailor measuring tapes, and clothing waist sizes are commonly printed in inches, whereas school geometry notebooks, passport photos, medical height boards, and personal body charts often require centimeters. Every standard inch measures exactly 2.54 cm by international statute. Multiplying any inch reading by 2.54 ensures shirts fit cleanly and bulky furniture clears doorway openings safely.',
    exampleValue: 55,
    example:
      'Step 1: Check a 55-inch LED TV. Step 2: Multiply 55 by 2.54. Step 3: Screen equals 139.7 cm.',
    faqs: [
      {
        question: 'How many cm equal 1 inch?',
        answer: 'One international inch equals exactly 2.54 cm.',
      },
      {
        question: 'How many cm is 32-inch waist?',
        answer: 'A 32-inch trouser waist measures 81.28 cm.',
      },
      {
        question: 'What is 60 inches in cm?',
        answer: 'Sixty inches (5 feet) equal 152.4 cm.',
      },
    ],
  },
  'celsius-to-fahrenheit': {
    unitA: 'Celsius',
    unitB: 'Fahrenheit',
    formula: '°F = (°C × 9/5) + 32',
    explanation:
      'Daily weather forecasts across Pakistan report summer heatwaves and winter lows in Celsius, while home fever thermometers, paediatric clinics, and American baking oven recipes regularly use Fahrenheit. To convert temperatures accurately, multiply the Celsius reading by 9/5 (or 1.8) and add 32. Knowing this quick conversion rule helps parents monitor mild fevers on digital thermometers and preheat kitchen ovens reliably.',
    exampleValue: 38,
    example:
      'Step 1: Read 38°C body temperature. Step 2: Multiply 38 by 1.8, add 32. Step 3: Fever reads 100.4°F.',
    faqs: [
      {
        question: 'What is 37°C body temperature in °F?',
        answer: 'Normal 37°C temperature equals 98.6°F.',
      },
      {
        question: 'What is 180°C baking temperature in °F?',
        answer: 'A 180°C oven setting equals 356°F.',
      },
      {
        question: 'What is 0°C freezing point in °F?',
        answer: 'Zero degrees Celsius equals 32°F.',
      },
    ],
  },
  'sqft-to-sqm': {
    unitA: 'Sq Ft',
    unitB: 'Sq Meter',
    formula: 'sq m = sq ft × 0.092903',
    explanation:
      'Real estate listings for urban apartment flats, commercial plaza shops, and official municipal property deed papers frequently mix square feet and square meters. Because 1 square meter contains 10.7639 sq ft, each square foot equals exactly 0.092903 sq meters. Multiplying your covered flat area in square feet by 0.092903 produces clean metric figures for international lease contracts and tile flooring orders.',
    exampleValue: 950,
    example:
      'Step 1: Measure 950 sq ft flat. Step 2: Multiply by 0.092903. Step 3: Area is 88.26 sq m.',
    faqs: [
      {
        question: 'Sq ft in 1 sq meter?',
        answer: 'One square meter equals 10.7639 sq ft.',
      },
      {
        question: 'Sq meters in 500 sq ft?',
        answer: 'A 500 sq ft shop equals 46.45 sq m.',
      },
      {
        question: 'What is 1,000 sq ft in sq m?',
        answer: 'One thousand sq ft equal 92.90 sq m.',
      },
    ],
  },
};
