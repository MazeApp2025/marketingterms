import { advertisingMediaTerms } from './data/advertising-media';
import { brandingPositioningTerms } from './data/branding-positioning';
import { consumerPsychologyTerms } from './data/consumer-psychology';
import { customerExperienceTerms } from './data/customer-experience';
import { digitalMarketingTerms } from './data/digital-marketing';
import { emailMarketingTerms } from './data/email-marketing';
import { inboundMarketingTerms } from './data/inbound-marketing';
import { marketingChannelsTerms } from './data/marketing-channels';
import { marketingMeasurementTerms } from './data/marketing-measurement';
import { marketingStrategyTerms } from './data/marketing-strategy';
import { marketingTechnologyTerms } from './data/marketing-technology';
import { performanceMarketingTerms } from './data/performance-marketing';
import { seoTerms } from './data/seo';

export type Term = {
  id: string;
  term: string;
  category: string;
  definition: string;
  example: string;
  misunderstanding: string;
  relatedTerms: string[];
};

export const marketingTerms: Term[] = [
  ...advertisingMediaTerms,
  ...brandingPositioningTerms,
  ...consumerPsychologyTerms,
  ...customerExperienceTerms,
  ...digitalMarketingTerms,
  ...emailMarketingTerms,
  ...inboundMarketingTerms,
  ...marketingChannelsTerms,
  ...marketingMeasurementTerms,
  ...marketingStrategyTerms,
  ...marketingTechnologyTerms,
  ...performanceMarketingTerms,
  ...seoTerms,
];

export function getTermById(id: string): Term | undefined {
  return marketingTerms.find((term) => term.id === id);
}

export function groupTermsByCategory(terms: Term[]): Record<string, Term[]> {
  const groups = terms.reduce(
    (acc, term) => {
      const { category } = term;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(term);
      return acc;
    },
    {} as Record<string, Term[]>
  );

  // Sort terms within each category
  for (const category in groups) {
    groups[category].sort((a, b) => a.term.localeCompare(b.term));
  }

  return groups;
}
