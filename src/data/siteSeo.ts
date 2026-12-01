import { CONVERTERS } from './converters';

export interface StaticPageSeo {
  title: string;
  description: string;
}

export const SITE_PAGES_SEO: Record<
  '/' | '/bulk-converter' | '/about' | '/contact' | '/privacy-policy' | '/terms' | '/disclaimer',
  StaticPageSeo
> = {
  '/': {
    title: `UnitSwift - ${CONVERTERS.length} Free Online Unit Converters`,
    description: `Convert Marla, Kanal, Tola, Maund, Kg, Pounds, Feet, and Celsius instantly. ${CONVERTERS.length} free unit converters with formulas, examples, and Bulk CSV support.`,
  },
  '/bulk-converter': {
    title: 'Bulk Unit Converter (CSV) - UnitSwift',
    description:
      'Convert many unit values at once with UnitSwift Bulk Converter. Upload a CSV file or paste numbers for any unit pair and download results instantly.',
  },
  '/about': {
    title: 'About UnitSwift - Free Unit Converter by Naseeb',
    description: `Learn about UnitSwift, a free suite of ${CONVERTERS.length} unit converters built by Naseeb for instant browser calculations with zero sign-up and zero tracking.`,
  },
  '/contact': {
    title: 'Contact UnitSwift - Feedback & Unit Requests',
    description:
      'Found a wrong conversion value or want a new converter added to UnitSwift? Write to us directly by email to share feedback or request new units.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy - UnitSwift Unit Converter',
    description:
      'Read the UnitSwift Privacy Policy. We do not collect personal data, and all unit conversions happen privately in your browser with no sign-up required.',
  },
  '/terms': {
    title: 'Terms of Service - UnitSwift Unit Converter',
    description: `Read the UnitSwift Terms of Service covering the free browser-based unit conversion calculators, Pakistani local tools, and CSV export features.`,
  },
  '/disclaimer': {
    title: 'Disclaimer - UnitSwift Free Unit Converter',
    description:
      'Read the UnitSwift Disclaimer regarding informational calculations, regional Pakistani unit variations like Marla and Tola, and reference accuracy.',
  },
};
