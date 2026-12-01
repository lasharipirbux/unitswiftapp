import { CONVERTERS, ConverterPageConfig } from './converters';

export type CategoryPageSlug =
  | 'land-converters'
  | 'gold-and-weight-converters'
  | 'length-converters'
  | 'temperature-converters';

export type CategoryPageIconKey = 'land' | 'weight' | 'length' | 'temperature';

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
    converterSlugs: [
      'celsius-to-fahrenheit',
      'fahrenheit-to-celsius',
      'celsius-to-kelvin',
      'kelvin-to-celsius',
      'fahrenheit-to-kelvin',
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
