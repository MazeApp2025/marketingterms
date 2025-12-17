import type { Term } from '../marketing-data';

export const customerExperienceTerms: Term[] = [
  {
    id: 'customer-experience',
    term: 'Customer Experience (CX)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The overall perception a customer has of a company, encompassing every interaction they have with the brand throughout the entire customer lifecycle.',
    example:
      'A positive CX includes an easy-to-navigate website, a simple purchase process, helpful customer support, and a high-quality product.',
    misunderstanding:
      'CX is not the same as customer service. Customer service is just one part of the overall customer experience.',
    relatedTerms: [
      'customer-journey',
      'user-experience',
      'customer-satisfaction',
    ],
  },
  {
    id: 'customer-journey',
    term: 'Customer Journey',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The complete sum of experiences that customers go through when interacting with a company and brand across all touchpoints over time.',
    example:
      'A customer journey starts with seeing a social media ad (awareness), visiting the website (consideration), making a purchase (decision), and receiving post-purchase support (retention).',
    misunderstanding:
      'The journey is not a single, linear path. It is a complex, multi-channel experience that is unique to each customer.',
    relatedTerms: [
      'customer-journey-mapping',
      'touchpoint',
      'omnichannel-experience',
    ],
  },
  {
    id: 'customer-journey-mapping',
    term: 'Customer Journey Mapping',
    category: 'Customer Experience (CX) Terms',
    definition:
      "The process of creating a visual representation (a map) of the customer journey. It helps businesses understand and improve the customer experience from the customer's perspective.",
    example:
      "A company creates a detailed map outlining each stage of the journey, the customer's actions, thoughts, and feelings at each touchpoint, and the opportunities for improvement.",
    misunderstanding:
      'A journey map should be based on real user research, not internal assumptions. It is a tool for empathy and strategic decision-making.',
    relatedTerms: [
      'customer-journey',
      'user-persona',
      'voice-of-the-customer',
    ],
  },
  {
    id: 'touchpoint',
    term: 'Touchpoint',
    category: 'Customer Experience (CX) Terms',
    definition:
      'Any point of interaction or contact between a customer (or potential customer) and a brand.',
    example:
      'Touchpoints include visiting the website, seeing an ad, reading a review, speaking with a sales rep, using the product, and contacting customer support.',
    misunderstanding:
      "Every touchpoint is an opportunity to shape the customer's perception. A consistent and positive experience across all touchpoints is the goal of CX.",
    relatedTerms: [
      'customer-journey',
      'omnichannel-experience',
      'moment-of-truth',
    ],
  },
  {
    id: 'user-experience',
    term: 'User Experience (UX)',
    category: 'Customer Experience (CX) Terms',
    definition:
      "A person's emotions and attitudes about using a particular product, system, or service. It focuses on the usability, accessibility, and pleasure of the interaction.",
    example:
      'An app with an intuitive interface, fast loading times, and clear navigation provides a good UX.',
    misunderstanding:
      'UX is a component of the broader Customer Experience (CX). While UX focuses on the interaction with a specific product or service, CX covers all interactions with the brand.',
    relatedTerms: ['customer-experience', 'usability', 'user-interface'],
  },
  {
    id: 'omnichannel-experience',
    term: 'Omnichannel Experience',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A multi-channel sales and marketing approach that provides the customer with a seamless and integrated experience, whether the customer is shopping online from a desktop or mobile device, by telephone, or in a brick-and-mortar store.',
    example:
      "A customer adds an item to their cart on a mobile app, and it is still in their cart when they log in on their desktop. They can then buy online and pick up in-store, with a consistent brand experience throughout.",
    misunderstanding:
      'Omnichannel is different from multichannel. Multichannel means having a presence on multiple channels, while omnichannel means those channels are integrated and work together seamlessly.',
    relatedTerms: [
      'multi-channel-marketing',
      'customer-journey',
      'customer-centric',
    ],
  },
  {
    id: 'multi-channel-experience',
    term: 'Multi-channel Experience',
    category: 'Customer Experience (CX) Terms',
    definition:
      'Engaging with customers across various channels, such as email, social media, and a physical store. However, these channels often operate in silos and are not integrated.',
    example:
      "A customer receives an email promotion that is not reflected on the company's website, leading to a disconnected experience.",
    misunderstanding:
      'Multi-channel is a step towards omnichannel, but it lacks the integration and consistency that defines a true omnichannel strategy.',
    relatedTerms: [
      'omnichannel-experience',
      'channel-silos',
      'customer-experience',
    ],
  },
  {
    id: 'customer-satisfaction',
    term: 'Customer Satisfaction (CSAT)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A measure of how products and services supplied by a company meet or surpass customer expectation. It is typically measured with a survey asking "How satisfied were you with your experience?"',
    example:
      'After a support call, a customer is asked to rate their satisfaction on a scale of 1 (Very Unsatisfied) to 5 (Very Satisfied). The average of these scores is the CSAT score.',
    misunderstanding:
      'CSAT is a transactional, short-term metric that measures satisfaction with a specific interaction. It is different from Net Promoter Score (NPS), which measures long-term loyalty.',
    relatedTerms: [
      'net-promoter-score',
      'customer-effort-score',
      'voice-of-the-customer',
    ],
  },
  {
    id: 'net-promoter-score',
    term: 'Net Promoter Score (NPS)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A customer loyalty metric that measures the willingness of customers to recommend a company\'s products or services to others. It is based on the answer to a single question: "How likely is it that you would recommend our company to a friend or colleague?"',
    example:
      'Customers are scored on a 0-10 scale. NPS is calculated by subtracting the percentage of Detractors (0-6) from the percentage of Promoters (9-10).',
    misunderstanding:
      'NPS is a measure of overall brand loyalty and a predictor of future growth, as opposed to CSAT which measures satisfaction with a single interaction.',
    relatedTerms: [
      'customer-satisfaction',
      'brand-advocacy',
      'voice-of-the-customer',
    ],
  },
  {
    id: 'customer-effort-score',
    term: 'Customer Effort Score (CES)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A customer service metric that measures how much effort a customer had to exert to get an issue resolved, a request fulfilled, or a question answered.',
    example:
      'After an interaction, a customer is asked to rate the statement: "The company made it easy for me to handle my issue." A high score indicates a low-effort, positive experience.',
    misunderstanding:
      'The underlying principle is that customers are more loyal to companies that provide a low-effort service experience. Reducing customer effort is a key driver of satisfaction and loyalty.',
    relatedTerms: [
      'customer-satisfaction',
      'first-contact-resolution',
      'effortless-experience',
    ],
  },
  {
    id: 'voice-of-the-customer',
    term: 'Voice of the Customer (VoC)',
    category: 'Customer Experience (CX) Terms',
    definition:
      "A research process used to capture customers' needs, expectations, and feedback, and then using that data to improve products, services, and the overall customer experience.",
    example:
      'A company implements a VoC program by collecting feedback through surveys (NPS, CSAT), online reviews, focus groups, and customer support interactions.',
    misunderstanding:
      "VoC is not just about collecting feedback. It's about systematically analyzing that feedback and turning it into actionable insights that drive business improvements.",
    relatedTerms: [
      'customer-feedback',
      'net-promoter-score',
      'customer-centric',
    ],
  },
  {
    id: 'customer-feedback',
    term: 'Customer Feedback',
    category: 'Customer Experience (CX) Terms',
    definition:
      'Information provided by customers about their experience with a product or service. It can be solicited (e.g., through surveys) or unsolicited (e.g., social media comments).',
    example:
      'A customer leaves a review on a product page, providing feedback on its quality and performance.',
    misunderstanding:
      'Collecting customer feedback is crucial, but it is only valuable if it is listened to, analyzed, and acted upon to improve the customer experience.',
    relatedTerms: ['voice-of-the-customer', 'survey', 'customer-review'],
  },
  {
    id: 'service-design',
    term: 'Service Design',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The activity of planning and organizing people, infrastructure, communication, and material components of a service in order to improve its quality and the interaction between the service provider and its customers.',
    example:
      'A hospital uses service design principles to redesign its patient check-in process, aiming to reduce wait times and anxiety.',
    misunderstanding:
      'Service design looks at the entire end-to-end service, including both front-stage (what the customer sees) and back-stage (internal processes) elements, to create a holistic and efficient experience.',
    relatedTerms: [
      'customer-experience',
      'user-experience-design',
      'service-blueprint',
    ],
  },
  {
    id: 'service-blueprint',
    term: 'Service Blueprint',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A diagram that visualizes the relationships between different service components — people, props (physical or digital evidence), and processes — that are directly tied to touchpoints in a specific customer journey.',
    example:
      "A hotel creates a service blueprint for the check-in process, mapping out the customer actions, the front-desk staff actions (frontstage), and the back-office systems (backstage) that support the process.",
    misunderstanding:
      'A service blueprint is a key tool in service design. It helps identify pain points and opportunities for improvement in the service delivery process.',
    relatedTerms: [
      'service-design',
      'customer-journey-mapping',
      'process-mapping',
    ],
  },
  {
    id: 'customer-empathy',
    term: 'Customer Empathy',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The ability to understand and share the feelings, needs, and motivations of your customers. It involves seeing the world from their perspective.',
    example:
      'A UX designer conducts interviews with users to understand their frustrations with a product, demonstrating empathy for their challenges.',
    misunderstanding:
      'Empathy is the foundation of a customer-centric culture. It enables businesses to design products and experiences that truly meet customer needs.',
    relatedTerms: [
      'user-persona',
      'customer-journey-mapping',
      'voice-of-the-customer',
    ],
  },
  {
    id: 'user-persona',
    term: 'User Persona',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A semi-fictional representation of your ideal user based on research. Personas help teams to design and build products with a specific user in mind.',
    example:
      'A software company creates a persona named "Freelancer Frank," who is a 30-year-old graphic designer who needs a simple tool for invoicing and time tracking.',
    misunderstanding:
      'Personas are not just demographic profiles. They should include goals, motivations, and pain points to create a realistic and empathetic picture of the user.',
    relatedTerms: ['buyer-persona', 'customer-empathy', 'user-research'],
  },
  {
    id: 'customer-retention',
    term: 'Customer Retention',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The activities and actions companies take to reduce the number of customer defections (churn).',
    example:
      'A company implements a loyalty program, sends personalized offers, and provides excellent customer service to encourage customers to continue doing business with them.',
    misunderstanding:
      'It is typically more cost-effective to retain an existing customer than to acquire a new one. A high retention rate is a sign of a healthy business and a positive customer experience.',
    relatedTerms: [
      'churn-rate',
      'customer-lifetime-value',
      'loyalty-program',
    ],
  },
  {
    id: 'customer-loyalty',
    term: 'Customer Loyalty',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The result of consistently positive emotional experiences, perceived value of an experience, which includes the product or services.',
    example:
      'A customer who chooses to fly with a specific airline, even when there are cheaper options available, because they consistently have a good experience.',
    misunderstanding:
      'Loyalty is an emotional connection to a brand, which is stronger than retention based purely on convenience or price.',
    relatedTerms: ['brand-loyalty', 'customer-retention', 'brand-advocacy'],
  },
  {
    id: 'brand-advocacy',
    term: 'Brand Advocacy',
    category: 'Customer Experience (CX) Terms',
    definition:
      'When a customer loves your brand so much that they actively promote it to others, often for free.',
    example:
      'A customer posts a glowing review on social media, recommends a product to friends, and defends the brand in online forums.',
    misunderstanding:
      'Brand advocates are the most valuable type of customer. They are a powerful source of word-of-mouth marketing and social proof.',
    relatedTerms: [
      'net-promoter-score',
      'word-of-mouth-marketing',
      'customer-delight',
    ],
  },
  {
    id: 'customer-delight',
    term: 'Customer Delight',
    category: 'Customer Experience (CX) Terms',
    definition:
      'Surprising a customer by exceeding their expectations and thus creating a positive emotional reaction.',
    example:
      "A hotel leaves a handwritten welcome note and a small gift in a guest's room. An e-commerce site includes a free sample with an order.",
    misunderstanding:
      'Delight is about going beyond satisfaction. It creates memorable experiences that customers are likely to share with others.',
    relatedTerms: [
      'customer-satisfaction',
      'peak-end-rule',
      'brand-advocacy',
    ],
  },
  {
    id: 'moment-of-truth',
    term: 'Moment of Truth (MOT)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'Any instance when a customer comes into contact with any aspect of a company and has an opportunity to form an impression.',
    example:
      'The "First Moment of Truth" (FMOT) is when a customer is first confronted with a product on a store shelf. The "Zero Moment of Truth" (ZMOT) is the research a customer does online before making a purchase.',
    misunderstanding:
      'Every moment of truth is a critical opportunity to either win or lose a customer. Mapping and optimizing these moments is key to a good CX strategy.',
    relatedTerms: ['touchpoint', 'customer-journey', 'first-impression'],
  },
  {
    id: 'first-contact-resolution',
    term: 'First Contact Resolution (FCR)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A customer service metric that measures the percentage of customer issues that are resolved on the first contact, without the need for follow-up.',
    example:
      'A customer calls a support line, and their issue is fully resolved by the first agent they speak to.',
    misunderstanding:
      'A high FCR rate is a strong indicator of an efficient and effective customer service operation. It is a key driver of customer satisfaction and reduces customer effort.',
    relatedTerms: [
      'customer-effort-score',
      'customer-service',
      'average-handle-time',
    ],
  },
  {
    id: 'self-service',
    term: 'Self-Service',
    category: 'Customer Experience (CX) Terms',
    definition:
      'Allowing customers to find solutions to their problems or answers to their questions on their own, without needing to contact a customer service representative.',
    example:
      'A company provides a detailed knowledge base, FAQs, and video tutorials on its website to help customers help themselves.',
    misunderstanding:
      'Effective self-service not only reduces costs for the company but also provides a faster, more convenient experience for many customers who prefer to find answers on their own.',
    relatedTerms: ['knowledge-base', 'faq', 'customer-effort-score'],
  },
  {
    id: 'knowledge-base',
    term: 'Knowledge Base',
    category: 'Customer Experience (CX) Terms',
    definition:
      'An online library of information about a service, product, department, or topic.',
    example:
      "A software company's knowledge base includes setup guides, troubleshooting articles, and \"how-to\" tutorials for all of its features.",
    misunderstanding:
      'A well-organized and searchable knowledge base is a cornerstone of an effective self-service strategy.',
    relatedTerms: ['self-service', 'faq', 'customer-support'],
  },
  {
    id: 'customer-support',
    term: 'Customer Support',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A range of services to assist customers in making cost effective and correct use of a product. It includes assistance in planning, installation, training, troubleshooting, maintenance, upgrading, and disposal of a product.',
    example: 'Offering support through phone, email, live chat, and social media channels.',
    misunderstanding:
      'Customer support is reactive; it responds to customer issues. Customer success, on the other hand, is proactive and aims to help customers achieve their goals.',
    relatedTerms: ['customer-service', 'customer-success', 'technical-support'],
  },
  {
    id: 'customer-service',
    term: 'Customer Service',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The assistance and advice provided by a company to those people who buy or use its products or services.',
    example: "Answering a customer's question about a product or helping them with a return.",
    misunderstanding:
      'Customer service is a crucial touchpoint and has a major impact on the overall customer experience and brand perception.',
    relatedTerms: ['customer-support', 'customer-experience', 'help-desk'],
  },
  {
    id: 'customer-success',
    term: 'Customer Success',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A business methodology that ensures customers achieve their desired outcomes while using your product or service. It is a proactive approach focused on the long-term success and value realization of the customer.',
    example:
      'A Customer Success Manager (CSM) at a SaaS company works with a new client to ensure they are properly onboarded and are using the software effectively to meet their business goals.',
    misunderstanding:
      'Customer Success is not the same as customer support. Support is reactive, while Success is proactive. The goal of Customer Success is to increase retention, reduce churn, and identify up-sell opportunities.',
    relatedTerms: ['customer-retention', 'churn-rate', 'onboarding'],
  },
  {
    id: 'onboarding',
    term: 'Onboarding',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The process of introducing a new customer to a product or service and helping them to get started. It aims to demonstrate value and set the customer up for success.',
    example:
      "A mobile app provides a guided tour of its key features the first time a user opens it. A SaaS company provides a series of welcome emails and a setup checklist.",
    misunderstanding:
      'A good onboarding experience is critical for user activation and long-term retention. A confusing or frustrating onboarding process is a major cause of churn.',
    relatedTerms: ['customer-success', 'user-activation', 'welcome-series'],
  },
  {
    id: 'user-activation',
    term: 'User Activation',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The point at which a new user takes a key action that signifies they have experienced the core value of your product. This is often called the "Aha! moment".',
    example:
      'For Facebook, activation might be defined as a user connecting with 7 friends in 10 days. For an e-commerce site, it might be the first purchase.',
    misunderstanding:
      'Activation is a critical metric for product-led growth. The goal of onboarding is to get the user to this "Aha! moment" as quickly as possible.',
    relatedTerms: ['onboarding', 'aha-moment', 'pirate-metrics'],
  },
  {
    id: 'aha-moment',
    term: 'Aha! Moment',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The point in the user experience where a user suddenly understands the value of a product.',
    example:
      'The "Aha! moment" for a music streaming service might be when a user discovers a new favorite song through a personalized playlist.',
    misunderstanding:
      'Identifying and optimizing for the "Aha! moment" is a key goal of user onboarding and is crucial for converting new users into long-term, engaged customers.',
    relatedTerms: ['user-activation', 'onboarding', 'value-proposition'],
  },
  {
    id: 'customer-lifecycle',
    term: 'Customer Lifecycle',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The stages a customer goes through during their entire relationship with a brand. It typically includes stages like Reach, Acquisition, Conversion, Retention, and Loyalty.',
    example:
      'A company maps out its customer lifecycle to understand how to communicate with customers at each stage, from the first time they hear about the brand to becoming a loyal advocate.',
    misunderstanding:
      'Understanding the customer lifecycle helps businesses to create more targeted and effective marketing and CX strategies.',
    relatedTerms: ['customer-journey', 'pirate-metrics', 'marketing-funnel'],
  },
  {
    id: 'customer-churn',
    term: 'Customer Churn',
    category: 'Customer Experience (CX) Terms',
    definition:
      "The percentage of customers that stopped using your company's product or service during a certain time frame.",
    example:
      'If a subscription service had 100 customers at the beginning of the month and lost 5, their monthly churn rate is 5%.',
    misunderstanding:
      'Churn is a critical metric for any subscription-based business. A high churn rate can be a sign of a poor product or customer experience.',
    relatedTerms: [
      'churn-rate',
      'customer-retention',
      'customer-lifetime-value',
    ],
  },
  {
    id: 'voice-of-employee',
    term: 'Voice of the Employee (VoE)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The process of capturing and analyzing feedback from employees about their experience working for a company.',
    example:
      'A company uses employee surveys and feedback sessions to understand employee satisfaction and identify areas for improvement in the work environment.',
    misunderstanding:
      'A positive employee experience (EX) is often linked to a positive customer experience (CX). Happy, engaged employees are more likely to provide excellent service.',
    relatedTerms: [
      'employee-experience',
      'company-culture',
      'voice-of-the-customer',
    ],
  },
  {
    id: 'employee-experience',
    term: 'Employee Experience (EX)',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The overall perception an employee has of their journey through all the touchpoints at a particular company.',
    example:
      'A positive EX includes a smooth onboarding process, supportive managers, opportunities for growth, and a healthy work-life balance.',
    misunderstanding:
      'Many CX leaders believe that EX is the new CX, as empowering employees to provide great service is one of the most effective ways to improve the customer experience.',
    relatedTerms: [
      'voice-of-the-employee',
      'customer-experience',
      'company-culture',
    ],
  },
  {
    id: 'proactive-customer-service',
    term: 'Proactive Customer Service',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The practice of anticipating customer issues and addressing them before the customer has to reach out for help.',
    example:
      'An airline sends a text message to a passenger about a flight delay before they even leave for the airport. An e-commerce company notifies a customer that a package might be delayed due to a storm.',
    misunderstanding:
      'Proactive service can turn a potentially negative experience into a positive one by showing the customer that you are looking out for them.',
    relatedTerms: [
      'customer-service',
      'customer-success',
      'predictive-analytics',
    ],
  },
  {
    id: 'reactive-customer-service',
    term: 'Reactive Customer Service',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The traditional model of customer service where the company waits for the customer to initiate contact with a problem or question.',
    example: 'A customer calls a support hotline to report a broken product.',
    misunderstanding:
      'While necessary, a purely reactive approach is no longer sufficient. Leading companies combine reactive support with proactive service and self-service options.',
    relatedTerms: ['proactive-customer-service', 'customer-support', 'help-desk'],
  },
  {
    id: 'customer-data-analytics',
    term: 'Customer Data Analytics',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The process of collecting, analyzing, and interpreting customer data to gain insights into customer behavior and preferences.',
    example:
      'An e-commerce company analyzes purchase history and browsing data to personalize product recommendations and marketing messages.',
    misunderstanding:
      'Customer data analytics is the engine that powers a personalized and data-driven customer experience strategy.',
    relatedTerms: [
      'big-data',
      'customer-data-platform',
      'predictive-analytics',
    ],
  },
  {
    id: 'personalization',
    term: 'Personalization',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The act of tailoring an experience or communication based on information a company has learned about an individual.',
    example:
      'Netflix personalizes its homepage for each user, recommending shows and movies based on their viewing history.',
    misunderstanding:
      "Effective personalization goes beyond just using a customer's first name. It involves using data to provide relevant and valuable content and experiences at every touchpoint.",
    relatedTerms: [
      'contextual-marketing',
      'customer-data-analytics',
      'dynamic-content',
    ],
  },
  {
    id: 'sentiment-analysis',
    term: 'Sentiment Analysis',
    category: 'Customer Experience (CX) Terms',
    definition:
      "The process of computationally identifying and categorizing opinions expressed in a piece of text, especially in order to determine whether the writer's attitude towards a particular topic, product, etc. is positive, negative, or neutral.",
    example:
      'A company uses sentiment analysis to monitor social media mentions of its brand, automatically classifying tweets as positive, negative, or neutral.',
    misunderstanding:
      'Sentiment analysis is a key component of social listening and Voice of the Customer (VoC) programs, helping companies to understand customer emotion at scale.',
    relatedTerms: [
      'social-listening',
      'voice-of-the-customer',
      'natural-language-processing',
    ],
  },
  {
    id: 'customer-intelligence',
    term: 'Customer Intelligence',
    category: 'Customer Experience (CX) Terms',
    definition:
      'The process of gathering and analyzing information regarding customers, and their details and activities, to build deeper and more effective customer relationships and improve strategic decision making.',
    example:
      'Combining data from a CRM, website analytics, and customer surveys to build a complete picture of customer behavior and motivations.',
    misunderstanding:
      'Customer intelligence is about turning raw customer data into actionable insights that can be used to improve the customer experience.',
    relatedTerms: [
      'customer-data-analytics',
      'voice-of-the-customer',
      'business-intelligence',
    ],
  },
  {
    id: 'usability-testing',
    term: 'Usability Testing',
    category: 'Customer Experience (CX) Terms',
    definition:
      'A technique used in user-centered interaction design to evaluate a product by testing it on users. It is a way to see how easy to use a product is by testing it with real users.',
    example:
      'A researcher asks a user to complete a series of tasks on a website or app while observing their behavior and listening to their feedback.',
    misunderstanding:
      'Usability testing is not about asking users what they want. It is about observing what they do and identifying areas of confusion or frustration.',
    relatedTerms: ['user-experience', 'user-research', 'task-analysis'],
  },
];
