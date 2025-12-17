import type { Term } from '../marketing-data';

export const marketingTechnologyTerms: Term[] = [
  {
    id: 'customer-relationship-management',
    term: 'Customer Relationship Management (CRM)',
    category: 'Marketing Technology Terms',
    definition:
      "A technology for managing all your company's relationships and interactions with customers and potential customers. A CRM system helps companies stay connected to customers, streamline processes, and improve profitability.",
    example:
      'Using Salesforce or HubSpot to track customer interactions, manage sales leads, and automate marketing campaigns.',
    misunderstanding:
      "CRM is not just about software. It's a strategy for building and maintaining strong relationships with customers.",
    relatedTerms: [
      'digital-marketing',
      'marketing-automation',
      'sales-automation',
    ],
  },
  {
    id: 'marketing-automation-platform',
    term: 'Marketing Automation Platform (MAP)',
    category: 'Marketing Technology Terms',
    definition:
      'A software platform that automates marketing tasks and workflows, such as email marketing, lead nurturing, and social media posting.',
    example: 'Using Marketo, Pardot, or HubSpot to automate marketing campaigns and track results.',
    misunderstanding:
      "A marketing automation platform is not a replacement for human marketers. It's a tool for making them more efficient and effective.",
    relatedTerms: [
      'marketing-technology',
      'customer-relationship-management',
      'sales-automation',
    ],
  },
  {
    id: 'customer-data-platform',
    term: 'Customer Data Platform (CDP)',
    category: 'Marketing Technology Terms',
    definition:
      'A system that collects and unifies first-party customer data—from multiple sources—to build a single, coherent, complete view of each customer.',
    example:
      'A CDP can consolidate data from a CRM, e-commerce platform, and website analytics to create a 360-degree customer profile.',
    misunderstanding:
      'A CDP is different from a CRM or a DMP. A CRM is primarily for managing customer relationships, while a DMP is used for third-party ad targeting. A CDP focuses on unifying first-party data for a variety of marketing purposes.',
    relatedTerms: ['big-data', 'segmentation'],
  },
  {
    id: 'data-management-platform',
    term: 'Data Management Platform (DMP)',
    category: 'Marketing Technology Terms',
    definition:
      'A software platform used for collecting and managing data, mainly for digital marketing purposes. It allows businesses to generate audience segments, which are then used to target specific users in online advertising campaigns.',
    example:
      'A DMP can take in first-party, second-party, and third-party data, and then create audience segments that can be pushed to ad networks.',
    misunderstanding:
      'A DMP is primarily used for ad targeting and relies heavily on third-party cookies, which are being phased out. A CDP, on the other hand, is focused on creating a persistent, unified customer database using first-party data.',
    relatedTerms: ['customer-data-platform', 'third-party-data'],
  },
  {
    id: 'data-management-platform-dmp',
    term: 'Data Management Platform (DMP)',
    category: 'Marketing Technology Terms',
    definition:
      'A platform that collects and manages data from various sources and uses it to target online advertising.',
    example:
      'Using a DMP to collect data from third-party sources and then using that data to target ads to specific demographics.',
    misunderstanding:
      'A data management platform is primarily used for advertising purposes, while a customer data platform is used for a wider range of marketing activities.',
    relatedTerms: ['marketing-technology', 'customer-data-platform', 'ad-tech'],
  },
];
