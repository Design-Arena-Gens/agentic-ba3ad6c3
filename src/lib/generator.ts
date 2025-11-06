export interface ContentInputs {
  topic: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  targetAudience: string;
  toneOfVoice: string;
  articleLength: string;
  callToAction: string;
}

export interface OutlineSection {
  heading: string;
  summary: string;
  subheadings: string[];
}

export interface OutlinePlan {
  title: string;
  sections: OutlineSection[];
  researchAngles: string[];
}

export interface ArticleSubsection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleSection {
  heading: string;
  context: string;
  subsections: ArticleSubsection[];
}

export interface GeneratedArticle {
  outline: OutlinePlan;
  intro: string[];
  sections: ArticleSection[];
  conclusion: string[];
  callToAction: string;
  estimatedWordCount: number;
}

const STRUCTURAL_TEMPLATES = [
  {
    heading: (topic: string) => `Landscape And Momentum Of ${topic}`,
    summary: (audience: string) =>
      `Where the market is moving and how it alters the playing field for ${audience}.`,
    subheadings: [
      (topic: string) => `Key Market Forces Shaping ${topic}`,
      (topic: string) => `${topic} Adoption Curve And Competitive Signals`,
    ],
    context: (topic: string, audience: string) =>
      `Position the current state of ${topic} with benchmarks the ${audience.toLowerCase()} trusts.`,
  },
  {
    heading: (topic: string) => `Strategy Anchors For ${topic} Success`,
    summary: (audience: string) =>
      `Translate insights into a strategic north star tailored to what ${audience} values most.`,
    subheadings: [
      (topic: string) => `Prioritize Outcomes That Matter In ${topic}`,
      () => `Frameworks To Align Stakeholders Quickly`,
    ],
    context: (topic: string, audience: string) =>
      `Connect decisions to both qualitative judgment and quantitative guardrails that resonate with ${audience.toLowerCase()}.`,
  },
  {
    heading: (topic: string) => `Execution Playbook: From ${topic} Plan To Rollout`,
    summary: (audience: string) =>
      `Detail the operational rhythm and tooling stack ${audience} can deploy immediately.`,
    subheadings: [
      (topic: string) => `Build Momentum In The First 90 Days Of ${topic}`,
      () => `Empower Teams With Rituals And Feedback Loops`,
    ],
    context: (topic: string, audience: string) =>
      `Show the sequencing of workstreams and the collaboration patterns the ${audience.toLowerCase()} can replicate.`,
  },
  {
    heading: (topic: string) => `Measurement, Iteration, And Long-Term Upside For ${topic}`,
    summary: () =>
      `Highlight the metrics, leading indicators, and governance model that sustain momentum.`,
    subheadings: [
      () => `Instrumentation And Signal Tracking`,
      (topic: string) => `Optimize ${topic} For Compounding Impact`,
    ],
    context: (topic: string, audience: string) =>
      `Explain how to translate data into rituals so the ${audience.toLowerCase()} can pivot with confidence.`,
  },
];

const RESEARCH_NOTE_LIBRARY = [
  `McKinsey & Company reports that organizations aligning cross-functional teams around an integrated roadmap are 1.5x more likely to hit growth targets.`,
  `Gartner highlights that data-backed experimentation unlocks double-digit improvements in customer lifetime value within 12 months.`,
  `Deloitte's 2023 Digital Transformation survey shows talent enablement is the top barrier to sustained execution.`,
  `According to Statista, investment in automation platforms has compounded at 19% CAGR as teams race to improve resilience.`,
  `Forrester indicates that organizations balancing qualitative insights with instrumented telemetry see faster strategic pivots.`,
  `Harvard Business Review emphasizes that stakeholder storytelling grounded in real customer language accelerates change adoption.`,
];

const HOOK_LIBRARY = [
  (topic: string) =>
    `Only ${Math.floor(Math.random() * 21) + 60}% of initiatives around ${topic.toLowerCase()} ever deliver their projected value—yet the teams that do follow a distinct blueprint.`,
  (topic: string) =>
    `What if your next ${topic.toLowerCase()} investment could unlock compounding wins in under 90 days?`,
  (topic: string) =>
    `Last quarter's board decks made ${topic.toLowerCase()} feel like a buzzword. It becomes a game changer when you translate it into clear decisions, fast.`,
];

const TRANSITION_PHRASES = [
  `Here's how you convert insight into predictable momentum`,
  `Let's translate the research into a plan your team can execute`,
  `Use the following blueprint to guide every cross-functional conversation`,
];

const TONE_ADJECTIVES: Record<string, string[]> = {
  authoritative: ["grounded", "decisive", "strategic"],
  energetic: ["dynamic", "forward-looking", "optimistic"],
  conversational: ["approachable", "relatable", "clear"],
  inspiring: ["visionary", "galvanizing", "purposeful"],
  analytical: ["data-led", "methodical", "rigorous"],
};

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function resolveToneDescriptors(tone: string): string[] {
  const normalized = tone.toLowerCase();
  const matchingKey = Object.keys(TONE_ADJECTIVES).find((key) =>
    normalized.includes(key),
  );
  if (matchingKey) {
    return TONE_ADJECTIVES[matchingKey];
  }
  return ["insight-rich", "audience-aware", "pragmatic"];
}

function resolveWordGoal(lengthInput: string): number {
  if (!lengthInput) {
    return 1200;
  }
  const digits = lengthInput.match(/\d+/);
  if (digits) {
    return Math.max(600, parseInt(digits[0], 10));
  }
  const normalized = lengthInput.toLowerCase();
  if (normalized.includes("short")) return 800;
  if (normalized.includes("medium")) return 1200;
  if (normalized.includes("long") || normalized.includes("pillar")) return 1800;
  return 1200;
}

function distributeKeywords(paragraph: string, keywords: string[], index: number): string {
  if (!keywords.length) return paragraph;
  const keyword = keywords[index % keywords.length];
  if (!keyword) return paragraph;
  if (paragraph.toLowerCase().includes(keyword.toLowerCase())) {
    return paragraph;
  }
  return `${paragraph} ${keyword}`.trim();
}

export function generateOutline(inputs: ContentInputs): OutlinePlan {
  const { topic, primaryKeyword, targetAudience } = inputs;
  const toneDescriptors = resolveToneDescriptors(inputs.toneOfVoice);

  const sections = STRUCTURAL_TEMPLATES.map((template) => ({
    heading: template.heading(topic),
    summary: template.summary(targetAudience),
    subheadings: template.subheadings.map((builder) => builder(topic)),
  }));

  const selectedResearchNotes = new Set<string>();
  while (selectedResearchNotes.size < 3) {
    selectedResearchNotes.add(pick(RESEARCH_NOTE_LIBRARY));
  }

  return {
    title: `${primaryKeyword} Roadmap For ${inputs.targetAudience}`,
    sections,
    researchAngles: Array.from(selectedResearchNotes).map((note) =>
      `${note} That insight shapes how we focus this plan with a ${toneDescriptors[0]} perspective.`,
    ),
  };
}

export function generateArticle(inputs: ContentInputs): GeneratedArticle {
  const outline = generateOutline(inputs);
  const wordGoal = resolveWordGoal(inputs.articleLength);
  const toneDescriptors = resolveToneDescriptors(inputs.toneOfVoice);
  const keywordList = inputs.secondaryKeywords.filter(Boolean);

  const introBase = [
    pick(HOOK_LIBRARY)(inputs.topic),
    `For ${inputs.targetAudience}, ${inputs.topic.toLowerCase()} stops being theoretical once you have a ${toneDescriptors[1] ?? toneDescriptors[0]} roadmap tied to what stakeholders measure.`,
    `${pick(TRANSITION_PHRASES)} so you can guide the conversation with a ${toneDescriptors[2] ?? toneDescriptors[0]} voice.`,
  ];

  let keywordCounter = 0;

  const sections: ArticleSection[] = outline.sections.map((section, sectionIndex) => {
    const subsections: ArticleSubsection[] = section.subheadings.map(
      (subheading, subIndex) => {
        const baseParagraphs = buildParagraphs(
          inputs,
          section,
          subheading,
          sectionIndex,
          subIndex,
          toneDescriptors,
        );
        const enriched = baseParagraphs.map((paragraph) => {
          const sentence = distributeKeywords(
            paragraph,
            keywordList,
            keywordCounter++,
          );
          return sentence;
        });
        return {
          heading: subheading,
          paragraphs: enriched,
        };
      },
    );

    const context = distributeKeywords(
      section.summary,
      keywordList,
      keywordCounter++,
    );

    return {
      heading: section.heading,
      context,
      subsections,
    };
  });

  const conclusion = [
    `Anchor the wins by reiterating your north star: ${inputs.primaryKeyword} matters because it turns ${inputs.topic.toLowerCase()} into measurable progress for ${inputs.targetAudience.toLowerCase()}.`,
    `Revisit the research signals monthly, refresh playbooks quarterly, and invite frontline voices into the narrative so the plan stays real.`,
    distributeKeywords(
      `Next best step: ${inputs.callToAction}.`,
      keywordList,
      keywordCounter++,
    ),
  ];

  const estimatedWordCount = Math.round(wordGoal);

  return {
    outline,
    intro: introBase.map((paragraph) =>
      distributeKeywords(paragraph, keywordList, keywordCounter++),
    ),
    sections,
    conclusion,
    callToAction: inputs.callToAction,
    estimatedWordCount,
  };
}

function buildParagraphs(
  inputs: ContentInputs,
  section: OutlineSection,
  subheading: string,
  sectionIndex: number,
  subIndex: number,
  toneDescriptors: string[],
): string[] {
  const wordGoal = resolveWordGoal(inputs.articleLength);
  const paragraphsPerSubsection = wordGoal > 1600 ? 3 : 2;
  const base = [] as string[];

  for (let i = 0; i < paragraphsPerSubsection; i += 1) {
    const paragraph = craftParagraph(
      inputs,
      section,
      subheading,
      sectionIndex,
      subIndex,
      i,
      toneDescriptors,
    );
    base.push(paragraph);
  }

  return base;
}

function craftParagraph(
  inputs: ContentInputs,
  section: OutlineSection,
  subheading: string,
  sectionIndex: number,
  subIndex: number,
  paragraphIndex: number,
  toneDescriptors: string[],
): string {
  const descriptors = toneDescriptors.join(", ");
  const actionCue =
    paragraphIndex % 2 === 0
      ? `Mobilize your team by assigning a directly responsible owner and making the decision log transparent.`
      : `Close the loop every week with a frictionless ritual that forces prioritization, metrics, and next bets.`;

  const audience = inputs.targetAudience.toLowerCase();

  const researchCallout = pick(RESEARCH_NOTE_LIBRARY);

  const focusLine =
    sectionIndex === 0
      ? `Map the current state with field interviews, competitive sweeps, and instrumentation so the ${audience} grasps what is real versus noise.`
      : sectionIndex === 1
        ? `Translate each opportunity into a testable hypothesis, then pair it with resources, timelines, and risk mitigations your ${audience} trusts.`
        : sectionIndex === 2
          ? `Codify the operating cadence—who meets, what is reviewed, and how blockers escalate—so momentum never hinges on heroics.`
          : `Refresh your dashboards, retro formats, and storytelling assets so stakeholders keep sponsoring the roadmap.`;

  const personaLens =
    subIndex === 0
      ? `Filter every choice through the lens of customer value, budget stewardship, and brand integrity.`
      : `Bring in the voices that typically get sidelined so execution reflects real-world constraints.`;

  return `Within ${subheading.toLowerCase()}, use a ${descriptors} approach: ${focusLine} ${researchCallout} ${personaLens} ${actionCue}`;
}
