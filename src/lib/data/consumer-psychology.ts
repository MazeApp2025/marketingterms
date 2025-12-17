import type { Term } from '../marketing-data';

export const consumerPsychologyTerms: Term[] = [
  {
    id: 'segmentation',
    term: 'Segmentation',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The process of dividing a broad consumer or business market into sub-groups of consumers (known as segments) based on some type of shared characteristics.',
    example:
      'A car company segments its market by demographics (age, income), psychographics (lifestyle, values), and behavior (first-time buyer, loyal customer).',
    misunderstanding:
      'Segmentation is not just for marketing. It can be used to inform product development, customer service, and overall business strategy.',
    relatedTerms: ['email-list-segmentation', 'target-audience'],
  },
  {
    id: 'cognitive-dissonance',
    term: 'Cognitive Dissonance',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The mental discomfort experienced by a person who holds two or more contradictory beliefs, ideas, or values. In marketing, it often occurs after a purchase, leading to "buyer\'s remorse."',
    example:
      'After splurging on an expensive smartphone, a consumer might feel cognitive dissonance, questioning if the high price was worth it. They might then seek out positive reviews or highlight the phone\'s features to friends to justify the purchase.',
    misunderstanding:
      "It's not just about regret. It's about the internal conflict and the need to resolve it. Marketers can help reduce it with post-purchase reassurance like thank-you emails, customer support, and highlighting positive reviews.",
    relatedTerms: [
      'buyers-remorse',
      'choice-supportive-bias',
      'post-purchase-behavior',
    ],
  },
  {
    id: 'social-proof',
    term: 'Social Proof',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A psychological and social phenomenon wherein people copy the actions of others in an attempt to undertake behavior in a given situation. It\'s the "me too" effect.',
    example:
      'An e-commerce site displaying "1,500 people have bought this in the last week" or showing customer reviews and testimonials is using social proof to build trust and encourage purchases.',
    misunderstanding:
      'Social proof is not just about numbers. It can come from experts (expert social proof), celebrities (celebrity endorsement), or friends (user social proof). The type of proof should match the audience.',
    relatedTerms: ['herd-mentality', 'influence', 'user-generated-content'],
  },
  {
    id: 'scarcity',
    term: 'Scarcity',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A principle where people place a higher value on an object that is scarce, and a lower value on one that is abundant. It creates a sense of urgency.',
    example:
      'A booking website shows "Only 2 rooms left at this price!" to encourage immediate booking. Limited-time offers and limited-edition products are also common scarcity tactics.',
    misunderstanding:
      'For scarcity to be effective, it must be believable. Artificially creating scarcity without a genuine reason can backfire and erode brand trust.',
    relatedTerms: ['urgency', 'fomo', 'limited-edition'],
  },
  {
    id: 'reciprocity',
    term: 'Reciprocity',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A social norm of responding to a positive action with another positive action. In marketing, if you give something of value to a customer, they are more likely to give you something in return (e.g., their business).',
    example:
      "A company offers a free, valuable ebook for download. The user, having received something for free, feels more inclined to consider the company's paid products or sign up for their newsletter.",
    misunderstanding:
      'The "gift" has to be perceived as valuable and given without explicit strings attached. If it feels like a cheap trick, it won\'t work.',
    relatedTerms: ['lead-magnet', 'free-sample', 'content-marketing'],
  },
  {
    id: 'anchoring',
    term: 'Anchoring (or Focalism)',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A cognitive bias where an individual depends too heavily on an initial piece of information offered (the "anchor") when making decisions.',
    example:
      'A product is shown with a "regular" price of $200, which is crossed out, and a "sale" price of $120 is displayed. The $200 price acts as an anchor, making the $120 seem like a much better deal.',
    misunderstanding:
      "The anchor doesn't have to be a price. It can be any piece of information that sets a reference point for future judgments.",
    relatedTerms: ['pricing-strategy', 'cognitive-bias', 'decoy-effect'],
  },
  {
    id: 'loss-aversion',
    term: 'Loss Aversion',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A cognitive bias where people prefer avoiding losses to acquiring equivalent gains. The pain of losing is psychologically about twice as powerful as the pleasure of gaining.',
    example:
      'A free trial that requires a credit card and auto-renews leverages loss aversion. People don\'t want to "lose" access to the service, so they are more likely to continue with the paid subscription. "Don\'t miss out!" is common loss-aversion messaging.',
    misunderstanding:
      'This is not just about money. People can be averse to losing time, status, or access to something exclusive.',
    relatedTerms: ['scarcity', 'fomo', 'endowment-effect'],
  },
  {
    id: 'paradox-of-choice',
    term: 'Paradox of Choice',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The idea that while having some choice is good, having too much choice can lead to anxiety, decision paralysis, and dissatisfaction with the choice ultimately made.',
    example:
      'A customer faced with 50 different types of jam in a supermarket may end up buying none because the decision is too overwhelming. A curated selection of 6 jams might lead to more sales.',
    misunderstanding:
      'The solution is not to eliminate choice, but to make the decision-making process easier through categorization, recommendations ("most popular"), and clear differentiation.',
    relatedTerms: [
      'analysis-paralysis',
      'decision-fatigue',
      'user-experience',
    ],
  },
  {
    id: 'decoy-effect',
    term: 'Decoy Effect (or Asymmetric Dominance)',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A phenomenon where consumers will tend to have a specific change in preference between two options when also presented with a third option that is asymmetrically dominated.',
    example:
      'A movie theater offers a small popcorn for $3 and a large for $7. Many will buy the small. But if they add a medium popcorn for $6.50 (the decoy), the large popcorn suddenly looks like a great value, and sales of the large increase.',
    misunderstanding:
      'The decoy must be carefully designed to be inferior in value to one of the other options to effectively push consumers toward the target option.',
    relatedTerms: ['anchoring', 'pricing-strategy', 'choice-architecture'],
  },
  {
    id: 'fomo',
    term: 'Fear of Missing Out (FOMO)',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      "A pervasive apprehension that one might miss out on rewarding experiences that others are having. It's a powerful driver of social and purchasing behavior.",
    example:
      'Flash sales with a countdown timer, or social media posts showing people having a great time at an event, are designed to trigger FOMO and encourage immediate action.',
    misunderstanding:
      "FOMO is deeply tied to social comparison. It's not just about missing an opportunity, but about seeing others gain from an opportunity you missed.",
    relatedTerms: ['scarcity', 'urgency', 'social-proof'],
  },
  {
    id: 'habit-loop',
    term: 'Habit Loop',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      "A neurological loop at the core of every habit, consisting of three parts: a cue, a routine, and a reward. Understanding this loop is key to building products that become part of a user's daily life.",
    example:
      'Cue: Your phone buzzes with a social media notification. Routine: You open the app and scroll. Reward: You see a new photo or message, which gives a small hit of dopamine. This loop encourages repeated use.',
    misunderstanding:
      'Creating a positive habit loop is the foundation of many successful digital products. The reward must be satisfying enough to reinforce the routine.',
    relatedTerms: ['gamification', 'user-engagement', 'operant-conditioning'],
  },
  {
    id: 'gamification',
    term: 'Gamification',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The application of game-design elements and game principles in non-game contexts. It is used to improve user engagement, learning, and motivation.',
    example:
      'A fitness app rewards users with badges for reaching milestones. A language-learning app like Duolingo uses points, streaks, and leaderboards to keep users motivated.',
    misunderstanding:
      'Effective gamification is not just about adding points or badges. It must be tied to intrinsic motivations and provide a sense of progress, mastery, and purpose.',
    relatedTerms: ['habit-loop', 'user-engagement', 'reward-system'],
  },
  {
    id: 'endowment-effect',
    term: 'Endowment Effect',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A cognitive bias where people ascribe more value to things merely because they own them.',
    example:
      'Free trials and "try before you buy" models leverage this. Once a person has used a product for 30 days, they feel a sense of ownership, and the thought of "losing" it makes them more likely to purchase.',
    misunderstanding:
      'The effect is strongest when the "ownership" feels real. This is why personalization and customization during a trial period can be so effective.',
    relatedTerms: ['loss-aversion', 'ikea-effect', 'free-trial'],
  },
  {
    id: 'ikea-effect',
    term: 'IKEA Effect',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A cognitive bias in which consumers place a disproportionately high value on products they partially created.',
    example:
      'As the name suggests, people often value a piece of IKEA furniture they assembled themselves more than a pre-assembled, equivalent piece. Meal-kit services like Blue Apron also leverage this effect.',
    misunderstanding:
      'The effort must lead to a successful outcome. If the creation process is too difficult or frustrating, the effect can be negative.',
    relatedTerms: [
      'endowment-effect',
      'effort-justification',
      'product-co-creation',
    ],
  },
  {
    id: 'confirmation-bias',
    term: 'Confirmation Bias',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      "The tendency to search for, interpret, favor, and recall information in a way that confirms or supports one's preexisting beliefs or hypotheses.",
    example:
      'A consumer who believes a certain brand is the best will actively seek out positive reviews for that brand while dismissing negative ones. Marketers can leverage this by providing content that reinforces the positive beliefs of their target audience.',
    misunderstanding:
      "This bias makes it very difficult to change a customer's mind once it is made up. It's often more effective to target customers who are already inclined to agree with your message.",
    relatedTerms: ['brand-loyalty', 'selective-perception', 'echo-chamber'],
  },
  {
    id: 'mere-exposure-effect',
    term: 'Mere-Exposure Effect',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A psychological phenomenon by which people tend to develop a preference for things merely because they are familiar with them.',
    example:
      "This is a core principle behind advertising. The more a consumer sees a brand's logo or advertisement, the more familiar and trustworthy it becomes, even if they don't actively pay attention to the ads.",
    misunderstanding:
      'Over-exposure can lead to annoyance and wear-out. The effect is strongest when the exposure is subtle and repeated over time.',
    relatedTerms: ['brand-awareness', 'retargeting', 'advertising-frequency'],
  },
  {
    id: 'peak-end-rule',
    term: 'Peak-End Rule',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A psychological heuristic in which people judge an experience largely based on how they felt at its peak (i.e., its most intense point) and at its end, rather than based on the total sum or average of every moment of the experience.',
    example:
      'A customer might have a mediocre experience at a restaurant, but if they receive a surprisingly delightful dessert at the end, their memory of the overall experience will be more positive.',
    misunderstanding:
      'This means that ending the customer journey on a high note is critically important for creating a lasting positive impression.',
    relatedTerms: ['customer-experience', 'customer-journey', 'delight'],
  },
  {
    id: 'analysis-paralysis',
    term: 'Analysis Paralysis',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The state of over-analyzing or over-thinking a situation so that a decision or action is never taken, in effect paralyzing the outcome.',
    example:
      'A B2B buyer considering five different software solutions with complex feature lists may become so overwhelmed that they postpone the decision indefinitely.',
    misunderstanding:
      'Marketers can combat this by providing clear comparison guides, expert recommendations, and simplifying the decision-making process for the consumer.',
    relatedTerms: ['paradox-of-choice', 'decision-fatigue', 'cognitive-load'],
  },
  {
    id: 'freemium',
    term: 'Freemium',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A business model where a company offers basic or limited features of a product or service for free, and then charges for advanced or additional features.',
    example:
      'Spotify offers a free, ad-supported version of its music streaming service, with the option to upgrade to a premium, ad-free subscription with more features.',
    misunderstanding:
      'The free version must be valuable enough to attract a large user base, but limited enough to create a compelling reason for users to upgrade.',
    relatedTerms: ['free-trial', 'product-led-growth', 'conversion-funnel'],
  },
  {
    id: 'choice-architecture',
    term: 'Choice Architecture',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The design of different ways in which choices can be presented to consumers, and the impact of that presentation on consumer decision-making.',
    example:
      'Placing healthier food options at eye-level in a cafeteria is an example of choice architecture. Setting a more expensive plan as the "recommended" option on a pricing page is another.',
    misunderstanding:
      'It\'s about guiding choices, not restricting them. It uses an understanding of human psychology to "nudge" people towards certain decisions.',
    relatedTerms: [
      'nudge-theory',
      'decoy-effect',
      'user-experience-design',
    ],
  },
  {
    id: 'maslows-hierarchy-of-needs',
    term: "Maslow's Hierarchy of Needs",
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A motivational theory in psychology comprising a five-tier model of human needs: physiological, safety, love and belonging, esteem, and self-actualization. Needs lower down in the hierarchy must be satisfied before individuals can attend to needs higher up.',
    example:
      'A car advertisement might appeal to the need for safety (safety features), belonging (a family enjoying a trip), or esteem (a luxury car as a status symbol).',
    misunderstanding:
      'While influential, the hierarchy is a simplified model. In reality, human motivation is more complex and less hierarchical.',
    relatedTerms: ['motivation', 'consumer-needs', 'emotional-appeal'],
  },
  {
    id: 'operant-conditioning',
    term: 'Operant Conditioning',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A method of learning that uses rewards and punishments for behavior. An association is made between a behavior and a consequence (whether negative or positive) for that behavior.',
    example:
      'A loyalty program that gives a customer a free coffee after they purchase ten coffees is using positive reinforcement (a reward) to encourage repeat business.',
    misunderstanding:
      'This is a fundamental concept behind loyalty programs, gamification, and habit formation in digital products.',
    relatedTerms: ['habit-loop', 'gamification', 'loyalty-program'],
  },
  {
    id: 'foot-in-the-door-technique',
    term: 'Foot-in-the-Door Technique',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A compliance tactic that aims at getting a person to agree to a large request by having them agree to a modest request first.',
    example:
      'A marketer first asks a user to sign up for a free newsletter (small request). Later, they ask that same user to sign up for a paid subscription (large request). The user is more likely to agree to the second request because they have already committed to the brand.',
    misunderstanding:
      'The initial request must be small and non-threatening. The goal is to get a small "yes" that paves the way for a bigger "yes" later.',
    relatedTerms: [
      'commitment-and-consistency',
      'drip-campaign',
      'customer-journey',
    ],
  },
  {
    id: 'door-in-the-face-technique',
    term: 'Door-in-the-Face Technique',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A compliance method where the persuader attempts to convince the respondent to comply by making a large request that the respondent will most likely turn down. The respondent is then more likely to agree to a second, more reasonable request.',
    example:
      'A charity asks for a $200 donation. When the person refuses, the charity asks for a $20 donation instead. The person is more likely to agree to the $20 request than if they were asked for it initially.',
    misunderstanding:
      'This works because the smaller request seems like a concession, making the person feel obligated to reciprocate with a concession of their own.',
    relatedTerms: ['reciprocity', 'negotiation-tactics', 'anchoring'],
  },
  {
    id: 'halo-effect',
    term: 'Halo Effect',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A type of cognitive bias in which our overall impression of a person, brand, or product influences how we feel and think about their character or properties.',
    example:
      'If a consumer loves one product from a brand (like the iPhone), they are more likely to assume that other products from that same brand (like the Apple Watch) are also high quality. This is also why celebrity endorsements work.',
    misunderstanding:
      'A strong brand with a positive reputation benefits immensely from the halo effect, as it creates a "halo" of positivity around all of its offerings.',
    relatedTerms: ['brand-equity', 'brand-perception', 'celebrity-endorsement'],
  },
  {
    id: 'bandwagon-effect',
    term: 'Bandwagon Effect',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A psychological phenomenon in which people do something primarily because other people are doing it, regardless of their own beliefs, which they may ignore or override.',
    example:
      'A product is marketed as a "bestseller" or "most popular," encouraging new customers to "jump on the bandwagon" and buy it too.',
    misunderstanding:
      'This is a form of social proof. It relies on the human desire to be part of a group and to make the "right" choice.',
    relatedTerms: ['social-proof', 'herd-mentality', 'fomo'],
  },
  {
    id: 'herd-mentality',
    term: 'Herd Mentality',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'Describes how people can be influenced by their peers to adopt certain behaviors on a largely emotional, rather than rational, basis.',
    example:
      'During a stock market bubble, people may invest heavily in a particular stock simply because everyone else is doing it, ignoring the underlying fundamentals. This is also seen in fashion trends.',
    misunderstanding:
      'While similar to the bandwagon effect, herd mentality often implies a less rational and more emotional decision-making process.',
    relatedTerms: ['bandwagon-effect', 'social-proof', 'viral-marketing'],
  },
  {
    id: 'cognitive-load',
    term: 'Cognitive Load',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The total amount of mental effort being used in the working memory. In marketing and UX, the goal is often to reduce cognitive load to make decisions easier.',
    example:
      'A website with a cluttered layout, confusing navigation, and too many options creates a high cognitive load, which can lead to user frustration and abandonment.',
    misunderstanding:
      'Minimizing cognitive load is a key principle of good user experience design. It involves simplifying choices, using clear language, and providing a logical flow.',
    relatedTerms: [
      'user-experience',
      'analysis-paralysis',
      'paradox-of-choice',
    ],
  },
  {
    id: 'decision-fatigue',
    term: 'Decision Fatigue',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The deteriorating quality of decisions made by an individual after a long session of decision making. The more choices you have to make, the harder it gets to make them.',
    example:
      'After a long day of making decisions at work, a person is more likely to choose a simple, default option for dinner rather than weigh multiple complex options.',
    misunderstanding:
      'Marketers can combat this by simplifying the buying process, especially at the end of the day or in complex sales cycles. "One-click" ordering is a direct solution to decision fatigue.',
    relatedTerms: [
      'analysis-paralysis',
      'cognitive-load',
      'paradox-of-choice',
    ],
  },
  {
    id: 'emotional-appeal',
    term: 'Emotional Appeal (Pathos)',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A persuasive technique used to evoke an emotional response in the audience. It aims to connect with the consumer on a personal, human level.',
    example:
      'An ad for a charity shows images of suffering animals to evoke feelings of sadness and compassion, encouraging donations. A car ad might show a family on a joyous road trip to evoke feelings of happiness and connection.',
    misunderstanding:
      'Emotional appeals can be more powerful than logical appeals (logos), as many decisions are driven by emotion rather than reason.',
    relatedTerms: ['brand-storytelling', 'pathos', 'motivation'],
  },
  {
    id: 'priming',
    term: 'Priming',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A phenomenon whereby exposure to one stimulus influences a response to a subsequent stimulus, without conscious guidance or intention.',
    example:
      'If a person is shown the word "yellow," they will be slightly faster to recognize the word "banana." In marketing, playing French music in a wine shop might prime customers to buy more French wine.',
    misunderstanding:
      'Priming is often subtle and works on a subconscious level. It is a key element of contextual marketing and creating a specific atmosphere.',
    relatedTerms: [
      'contextual-advertising',
      'subliminal-messaging',
      'choice-architecture',
    ],
  },
  {
    id: 'buyer-persona',
    term: 'Buyer Persona',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A semi-fictional representation of your ideal customer based on market research and real data about your existing customers. It includes demographics, behavior patterns, motivations, and goals.',
    example:
      'A company might create a buyer persona named "Marketing Mary," who is a 35-year-old marketing manager at a mid-sized tech company, struggling with lead generation and looking for a marketing automation solution.',
    misunderstanding:
      'Personas are not just demographic profiles. They should be rich, story-driven representations that help the entire company understand and empathize with the customer.',
    relatedTerms: ['target-audience', 'segmentation', 'customer-empathy'],
  },
  {
    id: 'authority-bias',
    term: 'Authority Bias',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The tendency to attribute greater accuracy to the opinion of an authority figure (unrelated to its content) and be more influenced by that opinion.',
    example:
      'A dental ad features a person in a white lab coat, presented as a dentist, recommending a certain brand of toothpaste. This leverages the perceived authority of the "dentist" to persuade consumers.',
    misunderstanding:
      'Authority can be signaled by titles (Dr., CEO), uniforms (lab coat, suit), or endorsements from respected institutions or individuals.',
    relatedTerms: ['social-proof', 'expert-endorsement', 'credibility'],
  },
  {
    id: 'pain-points',
    term: 'Pain Points',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'Specific problems, frustrations, or challenges that current or prospective customers are experiencing.',
    example:
      'A common pain point for small business owners is not having enough time for marketing. A marketing automation software could position itself as a solution to this pain point.',
    misunderstanding:
      "Effective marketing focuses on solving customer pain points, rather than just listing product features. The message should be about the customer's problem, not the company's product.",
    relatedTerms: ['customer-empathy', 'value-proposition', 'jobs-to-be-done'],
  },
  {
    id: 'jobs-to-be-done',
    term: 'Jobs to be Done (JTBD)',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A framework for understanding customer motivation. It posits that customers "hire" products to do a "job" for them, i.e., to help them achieve a specific goal or make progress in their lives.',
    example:
      "A person doesn't buy a drill because they want a drill. They buy a drill because they want a hole in the wall (the \"job to be done\"). Understanding this helps a company market the benefit (the hole) rather than the feature (the drill).",
    misunderstanding:
      "JTBD is a powerful lens for innovation and marketing because it focuses on the customer's underlying motivation, which is more stable than their preferences for specific products.",
    relatedTerms: [
      'pain-points',
      'customer-motivation',
      'value-proposition',
    ],
  },
  {
    id: 'selective-perception',
    term: 'Selective Perception',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'The process by which individuals perceive what they want to in media messages while ignoring opposing viewpoints. It is a broad term to identify the behavior all people exhibit to "see things" based on their particular frame of reference.',
    example:
      'A person who has just bought a new Honda car will suddenly start noticing Honda cars everywhere on the road. They are selectively perceiving information that is relevant to them.',
    misunderstanding:
      'This is why targeting and personalization are so important in marketing. Messages that are not relevant to a person\'s current needs or interests are likely to be ignored.',
    relatedTerms: ['confirmation-bias', 'cognitive-bias', 'target-audience'],
  },
  {
    id: 'sensory-marketing',
    term: 'Sensory Marketing',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      "Marketing that engages the consumers' senses and affects their perception, judgment and behavior.",
    example:
      'A retail store uses a signature scent (smell), plays a specific genre of music (sound), and has a unique interior design (sight) to create a holistic brand experience.',
    misunderstanding:
      'Sensory marketing aims to create subconscious triggers that define consumer perception of the brand and its values.',
    relatedTerms: ['brand-experience', 'atmospherics', 'priming'],
  },
  {
    id: 'diderot-effect',
    term: 'Diderot Effect',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      "A social phenomenon related to consumer goods that comprises two ideas. The first is that goods purchased by consumers will be cohesive to their sense of identity, and as a result, will be complementary to one another. The second states that the introduction of a new possession that is deviant from the consumer's current complementary goods can result in a process of spiraling consumption.",
    example:
      'A person buys a new, expensive couch. Suddenly, their old coffee table and rug look shabby in comparison, so they feel a compulsion to buy new ones that match the couch. This is the foundation of up-selling and cross-selling.',
    misunderstanding:
      'Marketers can trigger this by showing "complete the look" or "frequently bought together" recommendations.',
    relatedTerms: ['cross-selling', 'up-selling', 'spiraling-consumption'],
  },
  {
    id: 'gaze-cueing',
    term: 'Gaze Cueing',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      "The tendency for our attention to be drawn to where another person is looking. It's a powerful, subconscious cue.",
    example:
      'In an advertisement, if a person in the photo is looking at the product or the call-to-action button, the viewer\'s gaze will automatically follow, drawing their attention to that key element.',
    misunderstanding:
      'This is a simple but highly effective technique for directing user attention in visual design and advertising.',
    relatedTerms: [
      'visual-hierarchy',
      'user-experience-design',
      'attention-economy',
    ],
  },
  {
    id: 'commitment-and-consistency',
    term: 'Commitment and Consistency',
    category: 'Consumer Psychology & Behavior Terms',
    definition:
      'A psychological principle that states that once we make a choice or take a stand, we will encounter personal and interpersonal pressures to behave consistently with that commitment.',
    example:
      'This is the principle behind the "foot-in-the-door" technique. Getting a small commitment (like signing up for a newsletter) makes it more likely that the person will make a larger commitment later (like buying a product).',
    misunderstanding:
      'Public commitments are the most powerful. If someone publicly states their support for a brand, they are more likely to remain a loyal customer.',
    relatedTerms: [
      'foot-in-the-door-technique',
      'cognitive-dissonance',
      'brand-loyalty',
    ],
  },
];
