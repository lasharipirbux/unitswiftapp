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
      'Buying or selling property in Pakistan means switching between local plot sizes like marla, kanal, and square gaz and official metric or imperial units. Whether you are checking a housing society file in Lahore or Islamabad, a 120-gaz plot in Karachi, or agricultural acres in Punjab, these land converters help you verify square feet, square meters, and plot areas accurately before signing registry documents.',
    guideDetails:
      'Under the standard Punjab and federal revenue system, 1 marla equals 272.25 square feet and 20 marla form 1 kanal (5,445 sq ft). In Karachi and Sindh urban neighborhoods, residential plots are commonly quoted in square gaz (1 square gaz = 1 square yard = 9 sq ft). Some private housing authorities use a smaller 225 sq ft or 250 sq ft marla, so always match your registry deed against the corresponding benchmark below.',
    benchmarks: [
      { label: '1 Standard Marla', equivalent: '272.25 sq ft (25.29 sq m)', context: 'Revenue standard across Punjab & Islamabad' },
      { label: '5 Marla Plot', equivalent: '1,361.25 sq ft (151.25 sq yd)', context: 'Popular urban starter home plot size' },
      { label: '1 Kanal (20 Marla)', equivalent: '5,445 sq ft (605 sq yd)', context: 'Standard large residential bungalow plot' },
      { label: '120 Square Gaz', equivalent: '1,080 sq ft (120 sq yd)', context: 'Common Karachi residential plot measurement' },
      { label: '1 Acre (Killa)', equivalent: '8 Kanal / 160 Marla (43,560 sq ft)', context: 'Standard agricultural farmland unit' },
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
      'In Pakistan, gold markets and local mandis use traditional weights alongside modern metric scales. Jewellers weigh bridal sets and coins in tola, masha, and ratti, while grain traders measure wheat and rice in maund and seer. Meanwhile, courier parcels, groceries, and gym equipment use kilograms, grams, and pounds. Use these weight converters to compare Sarafa rates, mandi prices, and shipping weights quickly.',
    guideDetails:
      'Traditional South Asian bullion weight divides 1 tola (11.6638 grams, commonly rounded to 11.66 g in jewelry shops) into 12 masha or 96 ratti. For agricultural crops and wholesale food commodities in Pakistan, 1 metric maund equals 40 kilograms (40 modern metric seers), while international aviation, fitness, and e-commerce shipping labels rely on avoirdupois pounds (1 kg = 2.20462 lb) and ounces.',
    benchmarks: [
      { label: '1 Tola (Gold)', equivalent: '11.6638 g (12 Masha / 96 Ratti)', context: 'Pakistani Sarafa bullion & bridal jewelry standard' },
      { label: '1 Masha', equivalent: '0.972 g (8 Ratti)', context: 'Used for rings, earrings, and small gold pieces' },
      { label: '1 Ratti', equivalent: '0.1215 g (0.6075 Carat)', context: 'Fine gemstone and tiny bullion weight unit' },
      { label: '1 Kilogram (kg)', equivalent: '2.20462 lb (1,000 g)', context: 'Everyday grocery, parcel, and baggage weight' },
      { label: '1 Metric Maund', equivalent: '40 kg (40 Seer / 88.18 lb)', context: 'Pakistani wheat, rice, and mandi crop trade' },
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
      'Builders, tailors, and students across Pakistan use both feet and inches alongside metric meters and centimeters every day. House room sizes, ceiling heights, and cloth lengths are commonly measured in feet or inches, while school geometry, passport rules, and engineering drawings often require centimeters or meters. Pick any length converter below to switch between metric, imperial, and local measurement units accurately.',
    guideDetails:
      'Every international imperial length unit maps cleanly to SI metric standards: 1 inch equals exactly 2.54 cm, 1 foot equals 12 inches (0.3048 meters), and 1 yard—as well as 1 standard Pakistani fabric gaz—equals 3 feet (36 inches or 0.9144 meters). For highway trips and running distances, 1 mile equals 1.60934 kilometers (5,280 feet).',
    benchmarks: [
      { label: '1 Inch', equivalent: '2.54 cm (25.4 mm)', context: 'TV screens, trouser waists, pipe fittings' },
      { label: '1 Foot', equivalent: '12 inches (30.48 cm / 0.3048 m)', context: 'Room heights, personal height, construction' },
      { label: '1 Yard / 1 Gaz', equivalent: '3 feet / 36 inches (0.9144 m)', context: 'Suit fabric lengths and cricket pitches' },
      { label: '1 Meter', equivalent: '100 cm (3.28084 ft / 39.37 in)', context: 'Engineering blueprints & athletic tracks' },
      { label: '1 Mile', equivalent: '1.60934 km (5,280 ft)', context: 'Road distances and vehicle odometers' },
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
      'Pakistan experiences intense summer heatwaves and cool northern winters, making temperature checks a daily routine. Local weather forecasts report temperatures in Celsius, yet home fever thermometers, medical clinics, and baking recipes frequently use Fahrenheit. Students and laboratory workers also need Kelvin for science calculations. Use our temperature converters below to switch between Celsius, Fahrenheit, and Kelvin scales quickly and without confusion.',
    guideDetails:
      'Unlike length or weight units that only multiply by a single factor, temperature scales have different zero points. To convert Celsius to Fahrenheit, multiply °C by 1.8 (or 9/5) and add 32; to convert Fahrenheit back to Celsius, subtract 32 first and multiply by 5/9. For scientific work in Kelvin, simply add 273.15 to the Celsius value—note that temperature differences of 1°C and 1 K have identical step sizes.',
    benchmarks: [
      { label: '0 °C (Freezing Point)', equivalent: '32 °F / 273.15 K', context: 'Water freezes; winter frost in northern valleys' },
      { label: '37 °C (Normal Body Temp)', equivalent: '98.6 °F / 310.15 K', context: 'Standard healthy adult body temperature' },
      { label: '38 °C (Mild Fever)', equivalent: '100.4 °F / 311.15 K', context: 'Common fever threshold on home thermometers' },
      { label: '45 °C (Summer Heatwave)', equivalent: '113 °F / 318.15 K', context: 'Peak summer afternoon heat in Punjab & Sindh' },
      { label: '100 °C (Boiling Point)', equivalent: '212 °F / 373.15 K', context: 'Water boils at standard sea-level pressure' },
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
      'Liquid and cooking measurements vary widely between metric bottles, US kitchen recipes, and fuel or water tank capacities. Supermarkets and petrol pumps in Pakistan measure liquids in liters and milliliters, whereas international recipes and imported appliances quote cups, US gallons, tablespoons, teaspoons, and pints. Choose any volume converter below for instant kitchen, automotive, and lab results.',
    guideDetails:
      'UnitSwift uses the standard US customary liquid definitions for gallons (1 US gallon = 3.78541 liters = 3,785.41 mL), pints (1 US pint = 473.176 mL), and kitchen measures (1 US cup = 236.588 mL, 1 tablespoon = 14.7868 mL, 1 teaspoon = 4.9289 mL). Every liter contains exactly 1,000 milliliters, and 1 tablespoon always equals 3 teaspoons.',
    benchmarks: [
      { label: '1 Liter (L)', equivalent: '1,000 mL (0.26417 US gal)', context: 'Milk packs, bottled water, engine oil, fuel' },
      { label: '1 US Gallon', equivalent: '3.78541 L (3,785.41 mL)', context: 'Paint buckets, water dispensers, US fuel economy' },
      { label: '1 US Cup', equivalent: '236.59 mL (16 tbsp)', context: 'Standard baking and cooking recipe measure' },
      { label: '1 US Pint', equivalent: '473.18 mL (2 cups)', context: 'Beverages, dairy, and sauce containers' },
      { label: '1 Tablespoon (tbsp)', equivalent: '14.79 mL (3 teaspoons)', context: 'Liquid syrups, spices, and cooking oil doses' },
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
      'Road speed limits and car dashboards in Pakistan, Europe, and Asia display kilometers per hour (km/h), while American and UK vehicles use miles per hour (mph). Physics textbooks rely on meters per second (m/s), and maritime shipping or weather wind reports use knots. Select a speed converter below to translate velocities accurately across road, science, and aviation metrics.',
    guideDetails:
      'Because 1 international mile equals 1.609344 kilometers, multiplying mph by 1.60934 gives km/h. To convert km/h into meters per second (m/s) for physics kinematics, divide by 3.6 (since 1,000 meters ÷ 3,600 seconds = 1 ÷ 3.6). One nautical knot equals 1 nautical mile per hour, which is 1.852 km/h or approximately 0.51444 m/s.',
    benchmarks: [
      { label: '60 mph', equivalent: '96.56 km/h (26.82 m/s)', context: 'Typical highway cruising speed' },
      { label: '120 km/h', equivalent: '74.56 mph (33.33 m/s)', context: 'Standard Pakistani motorway car speed limit' },
      { label: '10 m/s', equivalent: '36 km/h (22.37 mph)', context: 'World-class 100 m sprint running pace' },
      { label: '100 knots', equivalent: '185.2 km/h (51.44 m/s)', context: 'Light aircraft approach and wind speed unit' },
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
      'Whether checking mobile internet packages, estimating SSD and USB drive capacities, or verifying email attachment size limits, understanding kilobytes (KB), megabytes (MB), gigabytes (GB), and terabytes (TB) prevents upload errors and storage surprises. Use these digital data converters to switch cleanly between file size units.',
    guideDetails:
      'Operating systems such as Windows and memory modules measure storage in binary multiples of 1,024 (where 1 KB = 1,024 bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB, and 1 TB = 1,024 GB). UnitSwift uses this 1,024 binary standard so file sizes match what you see in File Explorer and mobile storage settings, while noting decimal (1,000-based) drive labels where helpful.',
    benchmarks: [
      { label: '1 MB', equivalent: '1,024 KB', context: 'High-resolution web photo or PDF document' },
      { label: '1 GB', equivalent: '1,024 MB (1,048,576 KB)', context: 'Standard mobile data bundle or short HD video' },
      { label: '1 TB', equivalent: '1,024 GB (1,048,576 MB)', context: 'Laptop SSD or external backup hard drive' },
      { label: '500 MB', equivalent: '0.4883 GB', context: 'Common app installer or software update package' },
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
      'Car tire gauges, motorcycle pumps, CNG cylinders, espresso machines, and industrial hydraulic systems switch between pounds per square inch (PSI) and metric bar. Fuel stations in Pakistan typically set digital tire inflators in PSI, while European car door stickers and factory manuals often print bar values. Convert accurately between PSI and bar below.',
    guideDetails:
      'One bar is defined as exactly 100,000 pascals (roughly equal to sea-level atmospheric pressure, 14.5038 PSI). Conversely, 1 PSI equals 0.0689476 bar. Knowing these exact factors ensures safe car and motorbike tire inflation without over- or under-pressurizing sidewalls.',
    benchmarks: [
      { label: '30 PSI', equivalent: '2.068 bar', context: 'Common front tire pressure for compact sedans' },
      { label: '32 PSI', equivalent: '2.206 bar', context: 'Typical passenger car recommended tire pressure' },
      { label: '2.2 bar', equivalent: '31.91 PSI', context: 'Standard European hatchback tire sticker spec' },
      { label: '2.5 bar', equivalent: '36.26 PSI', context: 'Loaded SUV or highway rear tire pressure' },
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
      'Calculating work shift timesheets, flight durations, project estimates, video timestamps, and physics problems frequently requires converting between seconds, minutes, hours, and days. Unlike base-10 metric units, time follows base-60 and base-24 intervals, making decimal fractions tricky to compute mentally. Pick any time converter below for instant decimal and exact results.',
    guideDetails:
      'Standard civil time fixes 1 minute at 60 seconds, 1 hour at 60 minutes (3,600 seconds), and 1 solar day at 24 hours (1,440 minutes or 86,400 seconds). Decimal outputs (for example, 90 minutes = 1.5 hours or 36 hours = 1.5 days) help freelancers, payroll teams, and students enter accurate figures into spreadsheets.',
    benchmarks: [
      { label: '1 Minute', equivalent: '60 seconds (0.01667 hr)', context: 'Short intervals, heart rates, video clips' },
      { label: '1 Hour', equivalent: '60 minutes (3,600 sec)', context: 'Standard work billing, class periods, travel' },
      { label: '8 Hours', equivalent: '480 minutes (0.3333 day)', context: 'Standard full-time workday shift' },
      { label: '1 Day', equivalent: '24 hours (1,440 min)', context: 'Calendar day, uptime, and multi-day projects' },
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
