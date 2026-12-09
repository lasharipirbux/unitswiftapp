import { CONVERTERS, ConverterPageConfig } from './converters';

export type CategoryPageSlug =
  | 'land-converters'
  | 'gold-and-weight-converters'
  | 'length-converters'
  | 'temperature-converters'
  | 'volume-converters'
  | 'speed-converters'
  | 'data-converters'
  | 'pressure-converters'
  | 'time-converters';

export type CategoryPageIconKey =
  | 'land'
  | 'weight'
  | 'length'
  | 'temperature'
  | 'volume'
  | 'speed'
  | 'data'
  | 'pressure'
  | 'time';

export interface CategoryBenchmarkRow {
  label: string;
  equivalent: string;
  context: string;
}

export interface CategoryWorkedExample {
  title: string;
  formula: string;
  explanation: string;
}

export interface CategoryFaqItem {
  question: string;
  answer: string;
}

export interface CategoryReferenceList {
  title: string;
  note?: string;
  items: {
    label: string;
    detail: string;
  }[];
}

export interface CategoryPageConfig {
  slug: CategoryPageSlug;
  name: string;
  shortName: string;
  shortLabel: string;
  heading: string;
  iconKey: CategoryPageIconKey;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  guideDetails: string;
  benchmarks: CategoryBenchmarkRow[];
  workedExample?: CategoryWorkedExample;
  referenceList?: CategoryReferenceList;
  faqs?: CategoryFaqItem[];
  converterSlugs: string[];
}

export const CATEGORY_PAGES: CategoryPageConfig[] = [
  {
    slug: 'land-converters',
    name: 'Land Converters',
    shortName: 'Land',
    shortLabel: 'Marla, Kanal, Gaz, Acre, Sq Ft, Sq Meter',
    heading: 'Land Converters',
    iconKey: 'land',
    seoTitle: 'Land Converters - Marla, Kanal, Gaz - UnitSwift',
    seoDescription:
      'Convert Pakistani land units like Marla, Kanal, Gaz, Acre, Sq Ft, and Sq Meter instantly. Free property plot calculators with exact formulas and tables.',
    intro:
      'Area units measure two-dimensional surface space across property plots, home blueprints, and farmland deeds. International contracts typically quote square feet, square meters, acres, or hectares, whereas Pakistani real estate relies on marla, kanal, and square gaz. Urban housing schemes in Lahore and Islamabad sell 5-marla, 10-marla, and 1-kanal residential plots, Karachi neighborhoods price homes in square gaz, and rural districts measure agricultural land in acres and hectares.',
    guideDetails:
      'Under the standard Punjab and federal revenue system, 1 marla equals 272.25 square feet and 20 marla form 1 kanal (5,445 sq ft). In Karachi and Sindh urban neighborhoods, residential plots are commonly quoted in square gaz (1 square gaz = 1 square yard = 9 sq ft). Some private housing authorities use a smaller 225 sq ft or 250 sq ft marla, so always match your registry deed against the corresponding benchmark below.',
    benchmarks: [
      { label: '1 Standard Marla', equivalent: '272.25 sq ft (25.29 sq m)', context: 'Revenue standard across Punjab & Islamabad' },
      { label: '5 Marla Plot', equivalent: '1,361.25 sq ft (151.25 sq yd)', context: 'Popular urban starter home plot size' },
      { label: '1 Kanal (20 Marla)', equivalent: '5,445 sq ft (605 sq yd)', context: 'Standard large residential bungalow plot' },
      { label: '120 Square Gaz', equivalent: '1,080 sq ft (120 sq yd)', context: 'Common Karachi residential plot measurement' },
      { label: '1 Acre (Killa)', equivalent: '8 Kanal / 160 Marla (43,560 sq ft)', context: 'Standard agricultural farmland unit' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 5 Marla to Square Feet',
      formula: 'Square Feet = Marla × 272.25',
      explanation:
        'Under the standard revenue factor, 1 Marla = 272.25 sq ft, so 5 Marla = 1,361.25 sq ft (5 × 272.25 = 1,361.25 sq ft, or 151.25 square yards).',
    },
    referenceList: {
      title: 'Quick Land & Area Reference List',
      items: [
        { label: '1 Kanal = 20 Marla', detail: '5,445 sq ft (605 sq yards) at revenue standard' },
        { label: '1 Acre = 8 Kanal (4,840 sq yards)', detail: 'Equals 160 Marla (locally called 1 Killa)' },
        { label: '1 Acre = 43,560 sq ft', detail: 'Approximately 4,046.86 sq meters or 0.4047 Hectare' },
      ],
    },
    faqs: [
      {
        question: 'How many square feet in 1 Marla?',
        answer:
          'Under Pakistan’s federal and provincial revenue standard, 1 Marla measures exactly 272.25 square feet (30.25 square yards or 25.29 square meters). Many private housing societies adopt a rounded 250 sq ft or 225 sq ft Marla instead, so always verify the deed convention before finalizing a price.',
      },
      {
        question: 'How many Marla in 1 Kanal?',
        answer:
          'Every Kanal equals exactly 20 Marla regardless of city or housing scheme. Using the 272.25 sq ft revenue Marla, 1 Kanal spans 5,445 square feet (605 square yards), whereas in a 225 sq ft society layout, 20 Marla equals 4,500 square feet.',
      },
      {
        question: 'How many Kanal in 1 Acre?',
        answer:
          'One Acre (locally known as a Killa in Punjab) equals exactly 8 Kanal, or 160 Marla. In imperial area units, 1 Acre covers 43,560 square feet (4,840 square yards), and roughly 2.471 Acres equal 1 metric Hectare (10,000 square meters).',
      },
      {
        question: 'Is Marla the same size everywhere in Pakistan?',
        answer:
          'No—official land registries (fard) across Punjab, Islamabad, and Khyber Pakhtunkhwa use 272.25 sq ft per Marla, while older urban blocks in Lahore and several private housing developments define a Marla as 225 or 250 sq ft. Meanwhile, Karachi residential plots are commonly quoted in square gaz (1 sq gaz = 9 sq ft) rather than Marla.',
      },
    ],
    converterSlugs: [
      'marla-to-sqft',
      'sqft-to-marla',
      'kanal-to-marla',
      'marla-to-kanal',
      'kanal-to-sqft',
      'sqft-to-kanal',
      'sqft-to-sqm',
      'sqm-to-sqft',
      'acre-to-kanal',
      'kanal-to-acre',
      'acre-to-sqft',
      'sqft-to-acre',
      'acre-to-sqm',
      'sqm-to-acre',
      'sqyard-to-sqft',
      'sqft-to-sqyard',
      'square-yards-to-marla',
      'marla-to-square-yards',
      'marla-to-square-meter',
      'square-meter-to-marla',
      'kanal-to-square-meter',
      'gaz-to-feet',
      'feet-to-gaz',
      'gaz-to-meter',
      'meter-to-gaz',
      'hectare-to-acre',
      'acre-to-hectare',
      'marla-to-cents',
      'cents-to-marla',
      'kanal-to-cents',
      'cents-to-kanal',
      'acre-to-cents',
      'cents-to-acre',
    ],
  },
  {
    slug: 'gold-and-weight-converters',
    name: 'Gold and Weight Converters',
    shortName: 'Gold & Weight',
    shortLabel: 'Tola, Masha, Ratti, Grams, Kg, Pounds, Maund',
    heading: 'Gold and Weight Converters',
    iconKey: 'weight',
    seoTitle: 'Gold & Weight Converters - Tola, Kg, Maund - UnitSwift',
    seoDescription:
      'Convert gold and everyday weight units including Tola, Masha, Ratti, Grams, Kg, Pounds, and Maund. Accurate Pakistani Sarafa and mandi calculators.',
    intro:
      'Weight units measure mass across precious bullion, everyday shopping, and bulk farm trade. International scales use grams, kilograms, and pounds, while Pakistan pairs them with traditional South Asian measures. Sarafa jewelers weigh gold bars and bridal jewellery in tola, masha, and ratti, whereas wholesale mandis trade wheat, rice, and seasonal grains in seer and maund. Comparing local units alongside metric scales prevents costly rounding errors on purchases.',
    guideDetails:
      'Traditional South Asian bullion weight divides 1 tola (11.6638 grams, commonly rounded to 11.66 g in jewelry shops) into 12 masha or 96 ratti. For agricultural crops and wholesale food commodities in Pakistan, 1 metric maund equals 40 kilograms (40 modern metric seers), while international aviation, fitness, and e-commerce shipping labels rely on avoirdupois pounds (1 kg = 2.20462 lb) and ounces.',
    benchmarks: [
      { label: '1 Tola (Gold)', equivalent: '11.6638 g (12 Masha / 96 Ratti)', context: 'Pakistani Sarafa bullion & bridal jewelry standard' },
      { label: '1 Masha', equivalent: '0.972 g (8 Ratti)', context: 'Used for rings, earrings, and small gold pieces' },
      { label: '1 Ratti', equivalent: '0.1215 g (0.6075 Carat)', context: 'Fine gemstone and tiny bullion weight unit' },
      { label: '1 Kilogram (kg)', equivalent: '2.20462 lb (1,000 g)', context: 'Everyday grocery, parcel, and baggage weight' },
      { label: '1 Metric Maund', equivalent: '40 kg (40 Seer / 88.18 lb)', context: 'Pakistani wheat, rice, and mandi crop trade' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 5 Tola to Grams',
      formula: 'Grams = Tola × 11.664',
      explanation:
        'Using the Pakistani jewellery standard of 1 Tola = 11.664 grams, multiply 5 by 11.664: 5 × 11.664 = 58.32 grams (or 58.319 grams using the unrounded 11.6638 g constant).',
    },
    referenceList: {
      title: 'Quick Gold & Jewellery Weight Reference List',
      items: [
        { label: '1 Tola = 12 Masha', detail: 'Equals 11.664 grams total bullion weight' },
        { label: '1 Masha = 8 Ratti', detail: 'Used for rings, studs, and delicate jewellery' },
        { label: '1 Tola = 96 Ratti', detail: '12 Masha × 8 Ratti per Tola' },
        { label: '1 Masha = 0.972 gram', detail: 'Calculated as 11.664 g ÷ 12 Masha' },
        { label: '1 Ratti = 0.1215 gram', detail: 'Calculated as 11.664 g ÷ 96 Ratti (0.6075 ct)' },
      ],
    },
    faqs: [
      {
        question: 'How many grams in 1 Tola?',
        answer:
          'In Pakistan’s Sarafa bullion trade, 1 Tola equals 11.664 grams (11.6638 g exact). Jewellery buyers and gold dealers multiply any Tola reading by 11.664 to verify weights on electronic gram balances.',
      },
      {
        question: 'How many Masha in 1 Tola?',
        answer:
          'There are 12 Masha in 1 Tola. Each Masha weighs 0.972 gram, meaning half a Tola (6 Masha) weighs 5.832 grams—useful when pricing bangles, lockets, and custom bridal sets.',
      },
      {
        question: 'How many Ratti in 1 Masha?',
        answer:
          'One Masha is divided into 8 Ratti, and each traditional Ratti weighs 0.1215 gram. Across a full Tola, that adds up to 96 Ratti (12 Masha × 8 Ratti), allowing precise adjustments for gemstones and goldsmith work.',
      },
      {
        question: 'Is a Tola the same for gold and silver?',
        answer:
          'Yes—by weight, 1 Tola is always 11.664 grams (12 Masha) whether you are weighing gold, silver, or platinum bullion. Only the market price per Tola differs between metals, though older wholesale silver bars sometimes trade in kilograms as well.',
      },
    ],
    converterSlugs: [
      'tola-to-gram',
      'gram-to-tola',
      'masha-to-gram',
      'gram-to-masha',
      'ratti-to-gram',
      'gram-to-ratti',
      'tola-to-kg',
      'kg-to-tola',
      'tola-to-carat',
      'carat-to-tola',
      'tola-to-mg',
      'carat-to-gram',
      'gram-to-carat',
      'kg-to-pounds',
      'pounds-to-kg',
      'maund-to-kg',
      'kg-to-maund',
      'maund-to-pounds',
      'pounds-to-maund',
      'seer-to-kg',
      'kg-to-seer',
      'seer-to-grams',
      'grams-to-seer',
      'seer-to-pounds',
      'pounds-to-seer',
      'kg-to-gram',
      'gram-to-kg',
      'gram-to-ounce',
      'ounce-to-gram',
      'kg-to-ounce',
      'ounce-to-kg',
      'pounds-to-ounce',
      'ounce-to-pounds',
      'pounds-to-grams',
      'gram-to-pounds',
      'ton-to-kg',
      'kg-to-ton',
      'ton-to-pounds',
      'stone-to-kg',
      'kg-to-stone',
      'stone-to-pounds',
      'pounds-to-stone',
      'mg-to-gram',
      'gram-to-mg',
      'mg-to-kg',
      'kg-to-mg',
    ],
  },
  {
    slug: 'length-converters',
    name: 'Length Converters',
    shortName: 'Length',
    shortLabel: 'Feet, Meters, Inches, CM, Miles, Yards',
    heading: 'Length Converters',
    iconKey: 'length',
    seoTitle: 'Length Converters - Feet, Meters, Inches, CM - UnitSwift',
    seoDescription:
      'Convert Feet, Meters, Inches, CM, Yards, Miles, and Kilometers instantly. Fast Pakistani construction, tailoring, and height calculators with formulas.',
    intro:
      'Length units measure one-dimensional distance across tailoring, construction, and daily travel. Metric units scale in tens from millimeters (mm) and centimeters (cm) to meters (m) and kilometers (km) for science, blueprints, and highways. Imperial units (inch, foot, yard, and mile) remain common for room heights, display screens, and personal height. In Pakistan, tailors and cloth markets also rely on the traditional gaz when cutting fabric and suiting.',
    guideDetails:
      'Every international imperial length unit maps cleanly to SI metric standards: 1 inch equals exactly 2.54 cm, 1 foot equals 12 inches (0.3048 meters), and 1 yard—as well as 1 standard Pakistani fabric gaz—equals 3 feet (36 inches or 0.9144 meters). For highway trips and running distances, 1 mile equals 1.60934 kilometers (5,280 feet).',
    benchmarks: [
      { label: '1 Inch', equivalent: '2.54 cm (25.4 mm)', context: 'TV screens, trouser waists, pipe fittings' },
      { label: '1 Foot', equivalent: '12 inches (30.48 cm / 0.3048 m)', context: 'Room heights, personal height, construction' },
      { label: '1 Yard / 1 Gaz', equivalent: '3 feet / 36 inches (0.9144 m)', context: 'Suit fabric lengths and cricket pitches' },
      { label: '1 Meter', equivalent: '100 cm (3.28084 ft / 39.37 in)', context: 'Engineering blueprints & athletic tracks' },
      { label: '1 Mile', equivalent: '1.60934 km (5,280 ft)', context: 'Road distances and vehicle odometers' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 10 Feet to Meters',
      formula: 'Meters = Feet × 0.3048',
      explanation:
        'Because 1 foot = 0.3048 meters, multiply 10 by 0.3048: 10 × 0.3048 = 3.048 meters (about 304.8 cm, or roughly the ceiling height of a typical ground-floor room).',
    },
    referenceList: {
      title: 'Quick Length Reference List',
      note: 'Note: Gaz (linear) is commonly taken as 1 yard (3 feet / 36 inches) in Pakistan for fabric, rope, and straight measurements.',
      items: [
        { label: '1 inch = 2.54 cm', detail: 'Exact 1959 international standard (25.4 mm)' },
        { label: '1 foot = 12 inches', detail: 'Equals 30.48 cm or 0.3048 m' },
        { label: '1 yard = 3 feet = 0.9144 m', detail: 'Equals 36 inches (matches 1 linear Gaz)' },
        { label: '1 mile = 1.609344 km', detail: 'Equals 5,280 feet or 1,760 yards' },
        { label: '1 km = 1,000 m', detail: 'Equals 100,000 cm (~0.6214 miles)' },
      ],
    },
    faqs: [
      {
        question: 'How many cm in 1 inch?',
        answer:
          'One international inch measures exactly 2.54 centimeters (25.4 millimeters). Multiply any inch reading by 2.54 to get centimeters cleanly without rounding error.',
      },
      {
        question: 'How many feet in 1 meter?',
        answer:
          'One meter equals approximately 3.28084 feet—just over 3 feet and 3.37 inches. Dividing meters by 0.3048 gives the exact decimal foot equivalent for room layouts or personal height.',
      },
      {
        question: 'Is Gaz the same as a yard?',
        answer:
          'In modern Pakistani tailoring and cloth markets, yes: 1 linear Gaz equals 1 yard (3 feet or 36 inches, which is 0.9144 meters). Older historical regional Gaz standards varied slightly, so modern shops follow the 36-inch yard.',
      },
      {
        question: 'What is the difference between linear Gaz and square Gaz?',
        answer:
          'Linear Gaz measures straight length along one line (1 Gaz = 3 feet = 1 yard), used for suit fabric or wall borders. Square Gaz (murabba gaz) measures two-dimensional land area—a 3 ft × 3 ft square equal to 9 square feet (1 square yard), widely used for Karachi residential plots.',
      },
    ],
    converterSlugs: [
      'feet-to-meter',
      'meter-to-feet',
      'inch-to-cm',
      'cm-to-inch',
      'feet-to-cm',
      'cm-to-feet',
      'feet-to-inch',
      'inch-to-feet',
      'meter-to-cm',
      'cm-to-meter',
      'inch-to-mm',
      'mm-to-inch',
      'cm-to-mm',
      'mm-to-cm',
      'miles-to-km',
      'km-to-miles',
      'km-to-meter',
      'meter-to-km',
      'km-to-feet',
      'feet-to-km',
      'miles-to-feet',
      'feet-to-miles',
      'miles-to-meter',
      'inch-to-meter',
      'meter-to-inch',
      'yard-to-meter',
      'meter-to-yard',
      'yard-to-feet',
      'feet-to-yard',
      'yard-to-cm',
      'cm-to-yard',
      'yard-to-inch',
      'gaz-to-inches',
      'inches-to-gaz',
      'gaz-to-yards',
      'yards-to-gaz',
    ],
  },
  {
    slug: 'temperature-converters',
    name: 'Temperature Converters',
    shortName: 'Temperature',
    shortLabel: 'Celsius, Fahrenheit, Kelvin',
    heading: 'Temperature Converters',
    iconKey: 'temperature',
    seoTitle: 'Temperature Converters - Celsius & Fahrenheit - UnitSwift',
    seoDescription:
      'Convert Celsius, Fahrenheit, and Kelvin temperatures instantly. Helpful for checking Pakistan weather forecasts, body fever, baking ovens, and science.',
    intro:
      'Temperature scales measure thermal energy across three primary systems: Celsius (°C), Fahrenheit (°F), and Kelvin (K). Daily weather bulletins across Pakistan and most of the world report outdoor heat in Celsius. In contrast, the United States, many clinical thermometers, and international baking or oven recipes still rely on Fahrenheit. Meanwhile, chemistry labs, physics equations, and engineering research require Kelvin, which begins at absolute zero so scientific calculations avoid negative temperatures.',
    guideDetails:
      'Unlike length or weight units that only multiply by a single factor, temperature scales have different zero points. To convert Celsius to Fahrenheit, multiply °C by 1.8 (or 9/5) and add 32; to convert Fahrenheit back to Celsius, subtract 32 first and multiply by 5/9. For scientific work in Kelvin, simply add 273.15 to the Celsius value—note that temperature differences of 1°C and 1 K have identical step sizes.',
    benchmarks: [
      { label: '0 °C (Freezing Point)', equivalent: '32 °F / 273.15 K', context: 'Water freezes; winter frost in northern valleys' },
      { label: '37 °C (Normal Body Temp)', equivalent: '98.6 °F / 310.15 K', context: 'Standard healthy adult body temperature' },
      { label: '38 °C (Mild Fever)', equivalent: '100.4 °F / 311.15 K', context: 'Common fever threshold on home thermometers' },
      { label: '45 °C (Summer Heatwave)', equivalent: '113 °F / 318.15 K', context: 'Peak summer afternoon heat in Punjab & Sindh' },
      { label: '100 °C (Boiling Point)', equivalent: '212 °F / 373.15 K', context: 'Water boils at standard sea-level pressure' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 37 °C to Fahrenheit',
      formula: 'Fahrenheit = (Celsius × 9/5) + 32',
      explanation:
        'To convert normal human body temperature (37 °C) to Fahrenheit, first multiply 37 by 9/5 (1.8) to get 66.6, then add 32: (37 × 9/5) + 32 = 66.6 + 32 = 98.6 °F.',
    },
    referenceList: {
      title: 'Quick Temperature Reference List',
      items: [
        { label: '0 °C = 32 °F', detail: 'Freezing point of pure water at sea level' },
        { label: '100 °C = 212 °F', detail: 'Standard boiling point of water' },
        { label: '0 °C = 273.15 K', detail: 'Add 273.15 to convert Celsius to Kelvin' },
        { label: 'Normal body temp: 37 °C = 98.6 °F', detail: 'Baseline healthy reading on clinical thermometers' },
        { label: 'Celsius = (Fahrenheit − 32) × 5/9', detail: 'Reverse formula to convert °F back to °C' },
      ],
    },
    faqs: [
      {
        question: 'How do I convert Celsius to Fahrenheit?',
        answer:
          'Multiply your Celsius reading by 9/5 (or 1.8) and add 32. For quick mental checks, doubling °C and adding 30 gives a rough estimate—for instance, 20 °C becomes (20 × 1.8) + 32 = 68 °F exact.',
      },
      {
        question: 'What is 100 Fahrenheit in Celsius?',
        answer:
          '100 °F equals 37.78 °C (37.7778 °C). On a medical thermometer, 100 °F marks a slight elevation just above normal 98.6 °F (37 °C) body temperature, and 100.4 °F equals exactly 38 °C.',
      },
      {
        question: 'At what temperature are Celsius and Fahrenheit equal?',
        answer:
          'Both scales meet at −40 degrees (−40 °C = −40 °F). You can verify this with the formula: (−40 × 9/5) + 32 = −72 + 32 = −40, making −40 the only shared numeric reading.',
      },
      {
        question: 'What is absolute zero?',
        answer:
          'Absolute zero is 0 Kelvin (−273.15 °C or −459.67 °F), the theoretical lowest possible temperature in physics where atomic thermal motion reaches its minimum. Scientists use Kelvin as an absolute scale starting from this zero point.',
      },
    ],
    converterSlugs: [
      'celsius-to-fahrenheit',
      'fahrenheit-to-celsius',
      'celsius-to-kelvin',
      'kelvin-to-celsius',
      'fahrenheit-to-kelvin',
    ],
  },
  {
    slug: 'volume-converters',
    name: 'Volume & Liquid Converters',
    shortName: 'Volume',
    shortLabel: 'Liters, Gallons, Milliliters, Cups, Pints',
    heading: 'Volume & Liquid Converters',
    iconKey: 'volume',
    seoTitle: 'Volume Converters - Liters, Gallons, Cups - UnitSwift',
    seoDescription:
      'Convert liters, gallons, milliliters, cups, pints, tablespoons, and teaspoons instantly. Accurate cooking and liquid calculators with exact formulas.',
    intro:
      'Volume units measure three-dimensional liquid and tank space across metric, US/imperial, and kitchen systems. Metric milliliters (mL), liters, and cubic meters gauge medicine doses, drinking water bottles, petrol pump fills, and overhead storage tanks. US and imperial fluid ounces, cups, pints, quarts, and gallons size dairy cartons, fuel containers, and imported appliance reservoirs. Everyday cooking recipes also rely on standardized teaspoons and tablespoons to portion oils, syrups, and liquid flavorings accurately.',
    guideDetails:
      'UnitSwift uses the standard US customary liquid definitions for gallons (1 US gallon = 3.78541 liters = 3,785.41 mL), pints (1 US pint = 473.176 mL), and kitchen measures (1 US cup = 236.588 mL, 1 tablespoon = 14.7868 mL, 1 teaspoon = 4.9289 mL). Every liter contains exactly 1,000 milliliters, and 1 tablespoon always equals 3 teaspoons.',
    benchmarks: [
      { label: '1 Liter (L)', equivalent: '1,000 mL (0.26417 US gal)', context: 'Milk packs, bottled water, engine oil, fuel' },
      { label: '1 US Gallon', equivalent: '3.78541 L (3,785.41 mL)', context: 'Paint buckets, water dispensers, US fuel economy' },
      { label: '1 US Cup', equivalent: '236.59 mL (16 tbsp)', context: 'Standard baking and cooking recipe measure' },
      { label: '1 US Pint', equivalent: '473.18 mL (2 cups)', context: 'Beverages, dairy, and sauce containers' },
      { label: '1 Tablespoon (tbsp)', equivalent: '14.79 mL (3 teaspoons)', context: 'Liquid syrups, spices, and cooking oil doses' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 5 US Gallons to Liters',
      formula: 'Liters = US Gallons × 3.78541',
      explanation:
        'Because 1 US gallon = 3.78541 liters, multiply 5 by 3.78541: 5 × 3.78541 = 18.92705 liters (commonly rounded to 18.927 liters—matching a standard 19-liter commercial water dispenser bottle).',
    },
    referenceList: {
      title: 'Quick Volume Reference List',
      items: [
        { label: '1 liter = 1,000 ml', detail: 'Base metric ratio for beverages, fuel, and syrups' },
        { label: '1 cubic meter = 1,000 liters', detail: 'Used for rooftop water tanks and municipal billing' },
        { label: '1 US cup = 236.588 ml', detail: 'Equals 8 US fluid ounces or 16 tablespoons' },
        { label: '1 tablespoon = 3 teaspoons', detail: 'Equals 14.7868 ml in US standard spoons' },
        { label: '1 US fluid ounce = 29.5735 ml', detail: '1/128th of a US gallon (1/8th of a US cup)' },
        { label: '1 UK gallon = 4.54609 liters', detail: 'Roughly 20% larger than the 3.78541 L US gallon' },
      ],
    },
    faqs: [
      {
        question: 'How many ml in 1 liter?',
        answer:
          'One metric liter contains exactly 1,000 milliliters (mL). Every metric step scales by powers of ten—meaning half a liter equals 500 mL, a quarter liter equals 250 mL, and 1,000 liters fill one cubic meter.',
      },
      {
        question: 'How many liters in 1 US gallon?',
        answer:
          'One US liquid gallon equals 3.78541 liters (3,785.41 mL), which is divided into 4 US quarts, 8 US pints, or 128 US fluid ounces. For rough kitchen or garage estimates, people often treat 1 US gallon as slightly under 3.8 liters.',
      },
      {
        question: 'Is a US gallon the same as a UK gallon?',
        answer:
          'No—the UK (imperial) gallon holds 4.54609 liters (160 imperial fluid ounces), making it about 20% larger than the 3.78541-liter US gallon. Fuel efficiency figures in MPG and bulk container labels differ significantly unless both match the same standard.',
      },
      {
        question: 'How many teaspoons in 1 tablespoon?',
        answer:
          'One standard tablespoon equals exactly 3 teaspoons. In US culinary standards, a teaspoon holds roughly 4.93 mL and a tablespoon holds 14.79 mL (or a flat 5 mL and 15 mL on metric dosing spoons).',
      },
    ],
    converterSlugs: [
      'liter-to-gallon',
      'gallon-to-liter',
      'ml-to-liter',
      'liter-to-ml',
      'gallon-to-ml',
      'cup-to-ml',
      'ml-to-cup',
      'tbsp-to-ml',
      'tsp-to-ml',
      'pint-to-ml',
      'ml-to-pint',
      'pint-to-liters',
      'liters-to-pint',
      'tbsp-to-tsp',
      'tsp-to-tbsp',
    ],
  },
  {
    slug: 'speed-converters',
    name: 'Speed Converters',
    shortName: 'Speed',
    shortLabel: 'MPH, KM/H, M/S, Knots',
    heading: 'Speed Converters',
    iconKey: 'speed',
    seoTitle: 'Speed Converters - MPH, KMH, Knots, M/S - UnitSwift',
    seoDescription:
      'Convert miles per hour, kilometers per hour, meters per second, and nautical knots instantly. Free velocity calculators with exact formulas and tables.',
    intro:
      'Speed units measure how quickly an object covers distance over time across four main standards: kilometers per hour (km/h), miles per hour (mph), meters per second (m/s), and knots. Road signs and vehicle speedometers in Pakistan follow km/h, while highways in the USA and UK display mph. Meanwhile, physics classrooms and lab sensors rely on m/s, and maritime ships, aircraft pilots, and coastal weather trackers measure velocity in nautical knots.',
    guideDetails:
      'Because 1 international mile equals 1.609344 kilometers, multiplying mph by 1.60934 gives km/h. To convert km/h into meters per second (m/s) for physics kinematics, divide by 3.6 (since 1,000 meters ÷ 3,600 seconds = 1 ÷ 3.6). One nautical knot equals 1 nautical mile per hour, which is 1.852 km/h or approximately 0.51444 m/s.',
    benchmarks: [
      { label: '60 mph', equivalent: '96.56 km/h (26.82 m/s)', context: 'Typical highway cruising speed' },
      { label: '120 km/h', equivalent: '74.56 mph (33.33 m/s)', context: 'Standard Pakistani motorway car speed limit' },
      { label: '10 m/s', equivalent: '36 km/h (22.37 mph)', context: 'World-class 100 m sprint running pace' },
      { label: '100 knots', equivalent: '185.2 km/h (51.44 m/s)', context: 'Light aircraft approach and wind speed unit' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 60 mph to km/h',
      formula: 'km/h = mph × 1.609344',
      explanation:
        'Because 1 international mph equals 1.609344 km/h, multiply 60 by 1.609344: 60 × 1.609344 = 96.56064 km/h (commonly rounded to 96.56 km/h, a standard cruising speed on open roads).',
    },
    referenceList: {
      title: 'Quick Speed Reference List',
      items: [
        { label: '1 m/s = 3.6 km/h', detail: 'Multiply m/s by 3.6 to get highway km/h' },
        { label: '1 km/h = 0.27778 m/s', detail: 'Divide km/h by 3.6 for physics kinematics' },
        { label: '1 mph = 0.44704 m/s', detail: 'Exact SI metric speed equivalent of 1 mile/hour' },
        { label: '1 knot = 1.852 km/h', detail: 'Defined as 1 international nautical mile per hour' },
        { label: '100 km/h = 62.14 mph', detail: 'Common reference point (62.1371 mph exact)' },
      ],
    },
    faqs: [
      {
        question: 'How many km/h in 1 mph?',
        answer:
          'One mile per hour equals exactly 1.609344 kilometers per hour. Because a statute mile is roughly 1.61 kilometers, multiplying any mph dashboard reading by 1.609344 gives the exact km/h speed.',
      },
      {
        question: 'How do I convert km/h to m/s?',
        answer:
          'Divide your km/h value by 3.6 (or multiply by 0.27778). That divisor comes directly from unit definitions: 1 kilometer has 1,000 meters and 1 hour contains 3,600 seconds, so 1,000 ÷ 3,600 simplifies to 1 ÷ 3.6.',
      },
      {
        question: 'What is a knot and who uses it?',
        answer:
          'A knot equals 1 nautical mile per hour—exactly 1.852 km/h or about 1.1508 mph. Ship navigators, airline pilots, air traffic controllers, and marine cyclone forecasters use knots because nautical miles tie directly to degrees of latitude on Earth charts.',
      },
      {
        question: 'How fast is 120 km/h in mph?',
        answer:
          'A motorway speed of 120 km/h equals 74.56 mph (74.5645 mph exact). Dividing 120 by 1.609344 shows that Pakistan’s highway car limit sits right around 75 mph on US or UK speedometers.',
      },
    ],
    converterSlugs: [
      'mph-to-kmh',
      'kmh-to-mph',
      'kmh-to-ms',
      'ms-to-kmh',
      'knots-to-kmh',
      'ms-to-knots',
    ],
  },
  {
    slug: 'data-converters',
    name: 'Digital Data Converters',
    shortName: 'Data',
    shortLabel: 'KB, MB, GB, TB Storage',
    heading: 'Digital Data Converters',
    iconKey: 'data',
    seoTitle: 'Data Storage Converters - KB, MB, GB, TB - UnitSwift',
    seoDescription:
      'Convert kilobytes, megabytes, gigabytes, and terabytes using exact 1024-based binary math. Fast file size and storage calculators with formulas and tables.',
    intro:
      'Digital data units quantify electronic information from a single binary bit and eight-bit byte up through kilobytes (KB), megabytes (MB), gigabytes (GB), and terabytes (TB). Text documents and web icons measure in kilobytes, while photos, MP3 tracks, and email attachment limits use megabytes. Telecom mobile data packages and smartphone apps commonly track consumption in gigabytes, whereas laptop SSDs, external hard drives, and phone storage tiers scale across tens of gigabytes into multi-terabyte capacities.',
    guideDetails:
      'Operating systems such as Windows and memory modules measure storage in binary multiples of 1,024 (where 1 KB = 1,024 bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB, and 1 TB = 1,024 GB). UnitSwift uses this 1,024 binary standard so file sizes match what you see in File Explorer and mobile storage settings, while noting decimal (1,000-based) drive labels where helpful.',
    benchmarks: [
      { label: '1 MB', equivalent: '1,024 KB', context: 'High-resolution web photo or PDF document' },
      { label: '1 GB', equivalent: '1,024 MB (1,048,576 KB)', context: 'Standard mobile data bundle or short HD video' },
      { label: '1 TB', equivalent: '1,024 GB (1,048,576 MB)', context: 'Laptop SSD or external backup hard drive' },
      { label: '500 MB', equivalent: '0.4883 GB', context: 'Common app installer or software update package' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 2 GB to MB (1,024 Binary Standard)',
      formula: 'MB = GB × 1,024',
      explanation:
        'Using the 1,024 binary standard where 1 GB = 1,024 MB, multiply 2 by 1,024: 2 × 1,024 = 2,048 MB (helpful when comparing a 2 GB mobile internet allowance against app downloads listed in megabytes).',
    },
    referenceList: {
      title: 'Quick Digital Data Reference List',
      items: [
        { label: '1 byte = 8 bits', detail: 'Smallest addressable unit storing one standard ASCII character' },
        { label: '1 KB = 1,024 bytes', detail: '2¹⁰ bytes; typical plain-text note or small config file' },
        { label: '1 MB = 1,024 KB', detail: '1,048,576 bytes; standard compressed photo or short PDF' },
        { label: '1 GB = 1,024 MB', detail: '1,048,576 KB; HD movie clips and mobile data bundles' },
        { label: '1 TB = 1,024 GB', detail: '1,048,576 MB; external backup drives and laptop SSDs' },
      ],
    },
    faqs: [
      {
        question: 'How many MB in 1 GB?',
        answer:
          'Under the binary 1,024 standard used by operating systems and UnitSwift, 1 GB equals 1,024 MB. Under decimal SI marketing labels sometimes used by disk manufacturers, 1 GB is treated as 1,000 MB.',
      },
      {
        question: 'How many KB in 1 MB?',
        answer:
          'Using binary memory math, 1 MB equals 1,024 KB (1,048,576 bytes). If a portal enforces a 2 MB document upload cap, files up to 2,048 KB fit cleanly within that limit.',
      },
      {
        question: 'Why does a 128 GB phone show less storage than advertised?',
        answer:
          'Two factors shrink usable space: hardware makers define 1 GB as 1,000³ bytes (making 128 billion bytes look like ~119.2 binary GB inside your OS), and the pre-installed operating system and system partitions reserve another 10–15 GB.',
      },
      {
        question: 'What is the difference between MB and Mb (megabyte and megabit)?',
        answer:
          'Uppercase MB means megabyte (used for file sizes and storage), whereas lowercase Mb means megabit (used by ISPs for broadband and 4G/5G speeds). Because 1 byte equals 8 bits, an 80 Mbps connection downloads at roughly 10 MB per second.',
      },
    ],
    converterSlugs: [
      'mb-to-gb',
      'kb-to-mb',
      'gb-to-mb',
      'mb-to-kb',
      'gb-to-tb',
      'tb-to-gb',
      'tb-to-mb',
      'kb-to-gb',
    ],
  },
  {
    slug: 'pressure-converters',
    name: 'Pressure Converters',
    shortName: 'Pressure',
    shortLabel: 'PSI and Bar',
    heading: 'Pressure Converters',
    iconKey: 'pressure',
    seoTitle: 'Pressure Converters - PSI to Bar & Bar to PSI - UnitSwift',
    seoDescription:
      'Convert PSI and bar tire, air compressor, and hydraulic pressure units instantly. Free engineering pressure calculators with exact conversion formulas.',
    intro:
      'Pressure units measure how much physical force pushes evenly against a surface area, typically inside compressed air, gas, or liquid systems. Everyday tools express pressure in pounds per square inch (PSI) or metric bar. Drivers and workshop technicians rely on these readings when inflating car and motorbike tires, calibrating workshop air compressors, filling CNG fuel cylinders, monitoring home water booster pumps, setting espresso machine boilers, and checking industrial hydraulic lines safely.',
    guideDetails:
      'One bar is defined as exactly 100,000 pascals (roughly equal to sea-level atmospheric pressure, 14.5038 PSI). Conversely, 1 PSI equals 0.0689476 bar. Knowing these exact factors ensures safe car and motorbike tire inflation without over- or under-pressurizing sidewalls.',
    benchmarks: [
      { label: '30 PSI', equivalent: '2.068 bar', context: 'Common front tire pressure for compact sedans' },
      { label: '32 PSI', equivalent: '2.206 bar', context: 'Typical passenger car recommended tire pressure' },
      { label: '2.2 bar', equivalent: '31.91 PSI', context: 'Standard European hatchback tire sticker spec' },
      { label: '2.5 bar', equivalent: '36.26 PSI', context: 'Loaded SUV or highway rear tire pressure' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 1 Bar to PSI',
      formula: 'PSI = bar × 14.50377',
      explanation:
        'To convert 1 bar into pounds per square inch, multiply 1 by 14.50377: 1 × 14.50377 = 14.50377 PSI (rounded to 14.50 PSI on digital gauges). Using the same formula for a European tire sticker reading 2.2 bar gives 2.2 × 14.50377 = 31.91 PSI, matching a typical 32 PSI petrol-station inflator setting.',
    },
    faqs: [
      {
        question: 'What is the difference between PSI and bar pressure units?',
        answer:
          'PSI (pounds per square inch) belongs to the imperial and US customary systems, whereas bar is a metric-scale unit fixed at 100,000 pascals (100 kPa). Because 1 bar equals roughly 14.5038 PSI, bar values look numerically smaller than PSI readings for the exact same physical pressure.',
      },
      {
        question: 'Which pressure unit is standard on car tire gauges and door stickers?',
        answer:
          'Most US, Asian, and Pakistani petrol-station air inflators display PSI, with passenger sedans typically requiring 30 to 35 PSI cold. European automakers often print bar or kilopascals (such as 2.1 to 2.4 bar) on the driver-side door jamb placard, so converting first prevents under- or over-inflation.',
      },
      {
        question: 'How do bar and PSI relate to the SI unit pascal (Pa)?',
        answer:
          'The pascal (N/m²) is the official International System (SI) unit of pressure, though it is tiny for everyday gauges. Exactly 1 bar equals 100,000 pascals (100 kPa), while 1 PSI equals approximately 6,894.76 pascals (6.895 kPa), making bar and PSI practical shortcuts for tires and machinery.',
      },
      {
        question: 'What is gauge pressure (PSIG) versus absolute pressure (PSIA)?',
        answer:
          'Gauge pressure (PSIG) measures pressure relative to surrounding outside air, so a deflated tire reads 0 PSI even though sea-level atmosphere already exerts about 14.7 PSI (1.013 bar). Absolute pressure (PSIA) starts from a complete vacuum and adds ambient atmospheric pressure to the gauge reading.',
      },
    ],
    converterSlugs: ['psi-to-bar', 'bar-to-psi'],
  },
  {
    slug: 'time-converters',
    name: 'Time Converters',
    shortName: 'Time',
    shortLabel: 'Seconds, Minutes, Hours, Days',
    heading: 'Time Converters',
    iconKey: 'time',
    seoTitle: 'Time Converters - Hours, Minutes, Days - UnitSwift',
    seoDescription:
      'Convert seconds, minutes, hours, and days instantly for timesheets, schedules, and school problems. Free time calculators with exact formulas and tables.',
    intro:
      'Time units organize durations from a single second, minute, and hour to a full day, week, month, and year. Payroll teams and freelancers rely on minutes and hours for work hours and salary calculation, whereas drivers and airlines track travel time in hours and minutes. Longer calendar spans across days, weeks, months, and years anchor construction timelines, software project planning, billing cycles, and annual budgets.',
    guideDetails:
      'Standard civil time fixes 1 minute at 60 seconds, 1 hour at 60 minutes (3,600 seconds), and 1 solar day at 24 hours (1,440 minutes or 86,400 seconds). Decimal outputs (for example, 90 minutes = 1.5 hours or 36 hours = 1.5 days) help freelancers, payroll teams, and students enter accurate figures into spreadsheets.',
    benchmarks: [
      { label: '1 Minute', equivalent: '60 seconds (0.01667 hr)', context: 'Short intervals, heart rates, video clips' },
      { label: '1 Hour', equivalent: '60 minutes (3,600 sec)', context: 'Standard work billing, class periods, travel' },
      { label: '8 Hours', equivalent: '480 minutes (0.3333 day)', context: 'Standard full-time workday shift' },
      { label: '1 Day', equivalent: '24 hours (1,440 min)', context: 'Calendar day, uptime, and multi-day projects' },
    ],
    workedExample: {
      title: 'Worked Example: Converting 3 Hours to Minutes',
      formula: 'Minutes = Hours × 60',
      explanation:
        'Because 1 hour = 60 minutes, multiply 3 by 60: 3 × 60 = 180 minutes (ideal for totaling a three-hour lecture, workshop shift, or motorway trip into minutes).',
    },
    referenceList: {
      title: 'Quick Time Reference List',
      items: [
        { label: '1 minute = 60 seconds', detail: 'Base sexagesimal step used on clocks and stopwatches' },
        { label: '1 hour = 3,600 seconds', detail: 'Calculated as 60 minutes × 60 seconds' },
        { label: '1 day = 24 hours = 1,440 minutes = 86,400 seconds', detail: 'One complete civil calendar day' },
        { label: '1 week = 7 days = 168 hours', detail: 'Used for weekly payroll sprints and shift rotas' },
        { label: '1 year = 365 days (366 in a leap year)', detail: 'Standard Gregorian year (8,760 or 8,784 hours)' },
        { label: '1 month is about 30.44 days on average', detail: '365.2425 days ÷ 12 months (28 to 31 calendar days)' },
      ],
    },
    faqs: [
      {
        question: 'How many seconds in 1 hour?',
        answer:
          'There are exactly 3,600 seconds in 1 hour. Because 1 hour has 60 minutes and each minute contains 60 seconds, multiplying 60 × 60 gives 3,600 seconds total.',
      },
      {
        question: 'How many minutes in 1 day?',
        answer:
          'One standard 24-hour calendar day holds 1,440 minutes (24 × 60 = 1,440), which equals 86,400 seconds—a key constant for server uptime logs and daily production quotas.',
      },
      {
        question: 'How many hours in 1 week?',
        answer:
          'One full week of 7 days contains 168 hours (7 × 24 = 168), or 10,080 minutes. Subtracting a standard 40-hour workweek leaves 128 off-shift hours for rest, commuting, and personal life.',
      },
      {
        question: 'How many days in 1 year, and what is a leap year?',
        answer:
          'A regular calendar year has 365 days, while a leap year adds February 29 to total 366 days. Leap years occur every 4 years (except century years not divisible by 400) to keep civil calendars aligned with Earth’s ~365.2425-day orbit around the Sun.',
      },
    ],
    converterSlugs: [
      'hours-to-minutes',
      'minutes-to-hours',
      'days-to-hours',
      'hours-to-days',
      'seconds-to-minutes',
      'minutes-to-seconds',
    ],
  },
];

export function findCategoryPageBySlug(slug: string): CategoryPageConfig | undefined {
  return CATEGORY_PAGES.find((cat) => cat.slug === slug);
}

export function getCategoryPageForConverter(
  converterOrSlug: ConverterPageConfig | string
): CategoryPageConfig | undefined {
  const slug = typeof converterOrSlug === 'string' ? converterOrSlug : converterOrSlug.slug;
  return CATEGORY_PAGES.find((cat) => cat.converterSlugs.includes(slug));
}

export function getConvertersForCategoryPage(categoryPage: CategoryPageConfig): ConverterPageConfig[] {
  const bySlug = new Map(CONVERTERS.map((c) => [c.slug, c]));
  return categoryPage.converterSlugs
    .map((slug) => bySlug.get(slug))
    .filter((c): c is ConverterPageConfig => Boolean(c));
}
