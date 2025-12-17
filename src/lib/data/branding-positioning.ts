import type { Term } from '../marketing-data';

export const brandingPositioningTerms: Term[] = [
  {
    id: 'brand-identity',
    term: 'Brand Identity',
    category: 'Branding & Positioning Terms',
    definition:
      'The collection of all visual elements that a company creates to portray the right image to its consumer. It includes the logo, color palette, typography, and imagery, and is a crucial part of the overall brand.',
    example:
      "Coca-Cola's brand identity is instantly recognizable through its script logo, specific shade of red, and classic bottle shape.",
    misunderstanding:
      'Brand identity is not the same as brand. Identity is the tangible, visual part you create, while the brand is the intangible perception and emotional connection consumers have with you.',
    relatedTerms: ['brand-image', 'brand-guidelines', 'logo'],
  },
  {
    id: 'brand-positioning',
    term: 'Brand Positioning',
    category: 'Branding & Positioning Terms',
    definition:
      "The strategic act of designing a company's offering and image to occupy a distinctive place in the minds of the target market. It's about defining what makes your brand unique and valuable.",
    example:
      'Volvo has positioned itself as the safest car brand on the market. This message is consistently reinforced in their advertising, design, and safety features.',
    misunderstanding:
      'Positioning is not a tagline. A tagline is a creative expression of the positioning, but the positioning itself is the strategic foundation that guides all marketing efforts.',
    relatedTerms: [
      'positioning-statement',
      'unique-selling-proposition',
      'differentiation',
    ],
  },
  {
    id: 'brand-equity',
    term: 'Brand Equity',
    category: 'Branding & Positioning Terms',
    definition:
      'The commercial value that derives from consumer perception of the brand name of a particular product or service, rather than from the product or service itself. It reflects the power and value of the brand.',
    example:
      'Apple has immense brand equity, which allows them to charge premium prices for products like the iPhone. Customers are willing to pay more because of the trust, loyalty, and perceived quality associated with the Apple brand.',
    misunderstanding:
      "Brand equity is an intangible asset that is built over a long period through consistent, positive experiences. It's not something that can be achieved overnight.",
    relatedTerms: ['brand-loyalty', 'brand-perception', 'brand-valuation'],
  },
  {
    id: 'brand-awareness',
    term: 'Brand Awareness',
    category: 'Branding & Positioning Terms',
    definition:
      'The extent to which consumers are familiar with the distinctive qualities or image of a particular brand of goods or services. It is the first stage in the marketing funnel.',
    example:
      'When someone asks for a "Kleenex" instead of a "tissue," it shows the high level of brand awareness that Kleenex has achieved.',
    misunderstanding:
      'Brand awareness is not just about recognition. It also includes recall (can a customer name your brand without being prompted?) and top-of-mind awareness.',
    relatedTerms: ['brand-recognition', 'brand-recall', 'top-of-mind-awareness'],
  },
  {
    id: 'brand-loyalty',
    term: 'Brand Loyalty',
    category: 'Branding & Positioning Terms',
    definition:
      "The tendency of consumers to continuously purchase one brand's products over others. It is driven by trust, satisfaction, and an emotional connection to the brand.",
    example:
      'A coffee drinker who goes out of their way to visit a specific coffee shop every morning, even if other options are cheaper or more convenient, is demonstrating brand loyalty.',
    misunderstanding:
      'Brand loyalty is different from customer retention. Retention can be based on convenience or lack of alternatives, while loyalty is a deeper, emotional commitment.',
    relatedTerms: ['brand-equity', 'customer-retention', 'loyalty-program'],
  },
  {
    id: 'brand-perception',
    term: 'Brand Perception',
    category: 'Branding & Positioning Terms',
    definition:
      'What customers believe a product or service represents, not what the company says it does. It is shaped by a combination of personal experiences, word-of-mouth, and marketing messages.',
    example:
      'Despite its advertising, a fast-food chain might have a brand perception of being unhealthy due to public conversations about its ingredients.',
    misunderstanding:
      "A company cannot directly control its brand perception, but it can influence it through its actions, communications, and customer service.",
    relatedTerms: ['brand-image', 'brand-equity', 'public-opinion'],
  },
  {
    id: 'brand-voice',
    term: 'Brand Voice',
    category: 'Branding & Positioning Terms',
    definition:
      'The distinct personality a brand takes on in its communications. It encompasses the words, style, and attitude used to connect with the audience.',
    example:
      'Mailchimp is known for its friendly, encouraging, and slightly quirky brand voice, which is consistent across its website, emails, and social media.',
    misunderstanding:
      'Brand voice is not just what you say, but how you say it. It should be authentic to your brand and resonate with your target audience.',
    relatedTerms: ['tone-of-voice', 'brand-personality', 'brand-identity'],
  },
  {
    id: 'tone-of-voice',
    term: 'Tone of Voice',
    category: 'Branding & Positioning Terms',
    definition:
      'A subset of brand voice, tone refers to the specific way you communicate in different situations. While your brand voice is consistent, your tone can adapt to the context.',
    example:
      'A brand might use a humorous and informal tone on social media, but a more formal and professional tone in a customer support email responding to a complaint.',
    misunderstanding:
      'Tone of voice allows a brand to be flexible and empathetic while still maintaining a consistent overall personality (brand voice).',
    relatedTerms: ['brand-voice', 'copywriting', 'customer-empathy'],
  },
  {
    id: 'brand-storytelling',
    term: 'Brand Storytelling',
    category: 'Branding & Positioning Terms',
    definition:
      'Using a narrative to connect your brand to customers, with a focus on linking what you stand for to the values you share with your customers.',
    example:
      'TOMS Shoes tells the story of its "One for One" business model, where for every pair of shoes purchased, a pair is donated to a child in need. This story resonates with customers who want to make a positive impact with their purchases.',
    misunderstanding:
      'Brand storytelling is not just about telling the history of your company. It is about creating an emotional connection with your audience by sharing stories that are authentic, engaging, and relatable.',
    relatedTerms: ['brand-purpose', 'content-marketing', 'narrative'],
  },
  {
    id: 'brand-architecture',
    term: 'Brand Architecture',
    category: 'Branding & Positioning Terms',
    definition:
      'The structure of brands within an organization. It is the way a company organizes and names its brands and sub-brands.',
    example:
      'Google uses a branded house architecture, with products like "Google Drive" and "Google Maps." In contrast, Procter & Gamble uses a house of brands architecture, with individual brands like Tide, Pampers, and Gillette.',
    misunderstanding:
      'There are three main types of brand architecture: monolithic (branded house), endorsed (e.g., Courtyard by Marriott), and pluralistic (house of brands).',
    relatedTerms: ['brand-portfolio', 'brand-extension', 'sub-brand'],
  },
  {
    id: 'brand-extension',
    term: 'Brand Extension',
    category: 'Branding & Positioning Terms',
    definition:
      'A marketing strategy in which a firm marketing a product with a well-developed image uses the same brand name in a different product category.',
    example:
      'Honda, a company known for cars, extended its brand into lawnmowers and generators. Apple extended from computers to music players (iPod) and phones (iPhone).',
    misunderstanding:
      'A brand extension can be a powerful way to enter a new market, but it can also be risky. If the new product is not successful, it can dilute or damage the reputation of the parent brand.',
    relatedTerms: ['brand-architecture', 'diversification', 'brand-dilution'],
  },
  {
    id: 'rebranding',
    term: 'Rebranding',
    category: 'Branding & Positioning Terms',
    definition:
      'The process of changing the corporate image of an organization. It is a market strategy of giving a new name, symbol, or change in design for an already-established brand.',
    example:
      'In 2015, Google restructured under a new parent company, Alphabet, and introduced a new logo to signal its evolution beyond just a search engine.',
    misunderstanding:
      "Rebranding is much more than just changing a logo. It often involves a shift in the company's mission, vision, and strategic direction.",
    relatedTerms: ['brand-identity', 'brand-strategy', 'brand-positioning'],
  },
  {
    id: 'brand-guidelines',
    term: 'Brand Guidelines (or Style Guide)',
    category: 'Branding & Positioning Terms',
    definition:
      "A document that provides a set of rules for how a brand should be represented across all media. It ensures consistency in the brand's visual identity, voice, and messaging.",
    example:
      "A company's brand guidelines would specify the correct usage of the logo, the official color palette (with HEX codes), typography, and the appropriate tone of voice.",
    misunderstanding:
      'Brand guidelines are essential for maintaining a strong and consistent brand identity, especially in large organizations or when working with external agencies.',
    relatedTerms: ['brand-identity', 'brand-voice', 'visual-identity'],
  },
  {
    id: 'logo',
    term: 'Logo',
    category: 'Branding & Positioning Terms',
    definition:
      'A graphic mark, emblem, or symbol used to identify a company, organization, product, or brand.',
    example:
      'The Nike "swoosh" and the Apple "bitten apple" are two of the most iconic logos in the world.',
    misunderstanding:
      'A logo is a key element of a brand\'s identity, but it is not the entire brand. The brand is the full experience and perception that customers have.',
    relatedTerms: ['brand-identity', 'visual-identity', 'trademark'],
  },
  {
    id: 'tagline',
    term: 'Tagline',
    category: 'Branding & Positioning Terms',
    definition:
      'A short, memorable phrase used in advertising and marketing to summarize the essence of a brand or product. It is typically used consistently across campaigns.',
    example: 'Nike\'s tagline is "Just Do It." McDonald\'s is "I\'m Lovin\' It."',
    misunderstanding:
      'A tagline is different from a slogan. A tagline represents the brand as a whole, while a slogan is often specific to a single advertising campaign.',
    relatedTerms: [
      'slogan',
      'brand-positioning',
      'unique-selling-proposition',
    ],
  },
  {
    id: 'slogan',
    term: 'Slogan',
    category: 'Branding & Positioning Terms',
    definition:
      'A short and striking or memorable phrase used in advertising, often for a specific campaign.',
    example:
      'During their "Think Different" campaign, Apple used that phrase as a slogan. The company\'s overall tagline, however, is not as publicly defined.',
    misunderstanding:
      'Slogans are more temporary and flexible than taglines. A company can have many slogans over time, but usually only one tagline.',
    relatedTerms: ['tagline', 'marketing-campaign', 'advertising'],
  },
  {
    id: 'value-proposition',
    term: 'Value Proposition',
    category: 'Branding & Positioning Terms',
    definition:
      'A clear statement that explains the benefits a product provides, how it solves customer problems, and what distinguishes it from the competition.',
    example:
      'Slack\'s value proposition is "Be more productive at work with less effort." It clearly communicates the primary benefit of using their platform.',
    misunderstanding:
      'A value proposition is not a slogan or a tagline. It is a concise explanation of the tangible results a customer will get from using a product.',
    relatedTerms: [
      'positioning',
      'differentiation',
      'unique-selling-proposition',
    ],
  },
  {
    id: 'unique-selling-proposition',
    term: 'Unique Selling Proposition (USP)',
    category: 'Branding & Positioning Terms',
    definition:
      "The one thing that makes your business better than the competition. It's a specific benefit that a competitor does not, or cannot, offer.",
    example:
      'Domino\'s Pizza had a famous USP in the 1980s: "You get fresh, hot pizza delivered to your door in 30 minutes or less — or it\'s free." It highlighted their speed and reliability.',
    misunderstanding:
      'A USP is not just a slogan. It is the core reason why a customer should choose you over a competitor. It must be a promise that you can deliver on.',
    relatedTerms: ['positioning', 'differentiation', 'value-proposition'],
  },
  {
    id: 'positioning-statement',
    term: 'Positioning Statement',
    category: 'Branding & Positioning Terms',
    definition:
      "An internal strategic document that describes the target market, the product's category, its key benefit, and the reason to believe in that benefit. It is the foundation for all marketing messages.",
    example:
      'A template is: "For [target audience], [brand name] is the [frame of reference] that [differentiating benefit] because [reason to believe]."',
    misunderstanding:
      'A positioning statement is for internal use only. It is not a tagline or ad copy. It is the guide for creating those external messages.',
    relatedTerms: ['brand-positioning', 'messaging-framework', 'target-market'],
  },
  {
    id: 'brand-message',
    term: 'Brand Message',
    category: 'Branding & Positioning Terms',
    definition:
      'The core message and value that a brand consistently communicates across all its marketing channels. It is the story you tell your audience.',
    example:
      "Patagonia's brand message revolves around environmentalism, quality, and a love for the outdoors.",
    misunderstanding:
      'A strong brand message is clear, consistent, and compelling. It should be aligned with the brand\'s positioning and resonate with the target audience.',
    relatedTerms: ['brand-storytelling', 'messaging-framework', 'copywriting'],
  },
  {
    id: 'brand-personality',
    term: 'Brand Personality',
    category: 'Branding & Positioning Terms',
    definition:
      'A set of human characteristics that are attributed to a brand name. A brand personality is something to which the consumer can relate.',
    example:
      'Harley-Davidson has a rugged, rebellious, and adventurous brand personality. Apple has an innovative, creative, and sophisticated personality.',
    misunderstanding:
      'Brand personality is often described using the five dimensions of brand personality: Sincerity, Excitement, Competence, Sophistication, and Ruggedness.',
    relatedTerms: ['brand-voice', 'brand-archetype', 'brand-image'],
  },
  {
    id: 'brand-promise',
    term: 'Brand Promise',
    category: 'Branding & Positioning Terms',
    definition:
      'The statement that you make to customers that identifies what they should expect for all interactions with your people, products, services and company.',
    example:
      'FedEx\'s brand promise for many years was "When it absolutely, positively has to be there overnight." This set a clear expectation of reliability and speed.',
    misunderstanding:
      'A brand promise is not a marketing slogan. It is a commitment that must be delivered upon consistently across the entire customer experience.',
    relatedTerms: ['value-proposition', 'brand-equity', 'customer-experience'],
  },
  {
    id: 'brand-trust',
    term: 'Brand Trust',
    category: 'Branding & Positioning Terms',
    definition:
      "The level of confidence and security a consumer has in a brand. It is the belief that a brand will deliver on its promises and act in the customer's best interest.",
    example:
      'A customer trusts that a certain brand of car is safe and reliable, based on its long history of positive reviews and crash test ratings.',
    misunderstanding:
      'Brand trust is a critical asset that is built over time through consistent, positive experiences. It is very difficult to build and very easy to lose.',
    relatedTerms: ['brand-equity', 'brand-loyalty', 'brand-promise'],
  },
  {
    id: 'brand-recognition',
    term: 'Brand Recognition',
    category: 'Branding & Positioning Terms',
    definition:
      'The ability of consumers to correctly identify a brand through visual or auditory cues, such as a logo, color, jingle, or tagline.',
    example:
      "People can easily recognize the McDonald's brand just by seeing the Golden Arches, even without the brand name present.",
    misunderstanding:
      "Brand recognition is a superficial level of brand awareness. It's important to also build brand recall and brand preference.",
    relatedTerms: ['brand-awareness', 'brand-recall', 'visual-identity'],
  },
  {
    id: 'brand-archetype',
    term: 'Brand Archetype',
    category: 'Branding & Positioning Terms',
    definition:
      'A set of 12 universal, mythic characters that represent fundamental human motivations. Brands can personify these archetypes to create a deeper, more resonant connection with their audience.',
    example:
      'Nike is a classic "Hero" archetype (triumph over adversity). Disney is a "Magician" (making dreams come true). Harley-Davidson is an "Outlaw" (rebellion and freedom).',
    misunderstanding:
      'Using brand archetypes helps to create a consistent and compelling brand personality and story that is instantly recognizable and emotionally engaging.',
    relatedTerms: [
      'brand-personality',
      'brand-storytelling',
      'collective-unconscious',
    ],
  },
];
