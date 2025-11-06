"use client";

import { useMemo, useState } from "react";
import {
  ContentInputs,
  GeneratedArticle,
  generateArticle,
  generateOutline,
} from "@/lib/generator";

const INITIAL_INPUTS: ContentInputs = {
  topic: "AI-driven Customer Success Platforms",
  primaryKeyword: "AI Customer Success Strategy",
  secondaryKeywords: [
    "customer retention analytics",
    "customer success automation",
    "predictive customer health scoring",
  ],
  targetAudience: "VPs of Customer Experience",
  toneOfVoice: "Authoritative and inspiring",
  articleLength: "1500 words",
  callToAction: "Book a strategy workshop with our advisory team",
};

export function ContentBuilder() {
  const [inputs, setInputs] = useState<ContentInputs>(INITIAL_INPUTS);
  const [secondaryInput, setSecondaryInput] = useState(
    INITIAL_INPUTS.secondaryKeywords.join(", "),
  );
  const [article, setArticle] = useState<GeneratedArticle | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyState, setCopyState] = useState<string | null>(null);

  const outline = useMemo(() => generateOutline(inputs), [inputs]);

  const handleChange = (
    field: keyof ContentInputs,
    value: string,
  ) => {
    if (field === "secondaryKeywords") {
      const keywords = value
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean);
      setSecondaryInput(value);
      setInputs((prev) => ({
        ...prev,
        secondaryKeywords: keywords,
      }));
      return;
    }

    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setCopyState(null);
    await new Promise((resolve) => setTimeout(resolve, 120));
    const generated = generateArticle(inputs);
    setArticle(generated);
    setIsGenerating(false);
  };

  const handleCopy = async () => {
    if (!article) return;
    const text = serializeArticle(article);
    await navigator.clipboard.writeText(text);
    setCopyState("Copied!");
    setTimeout(() => setCopyState(null), 2500);
  };

  const handleCopyOutline = async () => {
    const outlineText = serializeOutline(outline);
    await navigator.clipboard.writeText(outlineText);
    setCopyState("Outline copied!");
    setTimeout(() => setCopyState(null), 2500);
  };

  return (
    <div className="flex min-h-screen flex-col gap-10 bg-slate-950/5 pb-12">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-10">
          <p className="text-sm font-medium tracking-[0.2em] text-slate-500 uppercase">
            Elite Content Generator
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            {inputs.primaryKeyword} Content OS
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Transform rough prompts into a publication-ready article with
            research-backed talking points, a strategic outline, and an
            editorial voice tuned for {inputs.targetAudience}.
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 lg:flex-row">
        <section className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:w-[430px]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Input Brief</h2>
            <button
              type="button"
              onClick={() => {
                setInputs(INITIAL_INPUTS);
                setSecondaryInput(
                  INITIAL_INPUTS.secondaryKeywords.join(", "),
                );
              }}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              Reset
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            <Field
              label="Topic"
              value={inputs.topic}
              onChange={(value) => handleChange("topic", value)}
              placeholder="Enter the core subject you want to cover"
            />
            <Field
              label="Primary Keyword"
              value={inputs.primaryKeyword}
              onChange={(value) => handleChange("primaryKeyword", value)}
              placeholder="Primary keyword target"
            />
            <Field
              label="Secondary Keywords"
              value={secondaryInput}
              onChange={(value) => handleChange("secondaryKeywords", value)}
              placeholder="Comma separated keywords"
            />
            <Field
              label="Target Audience"
              value={inputs.targetAudience}
              onChange={(value) => handleChange("targetAudience", value)}
              placeholder="Who are you writing for?"
            />
            <Field
              label="Tone of Voice"
              value={inputs.toneOfVoice}
              onChange={(value) => handleChange("toneOfVoice", value)}
              placeholder="e.g., authoritative, energetic, inspiring"
            />
            <Field
              label="Article Length"
              value={inputs.articleLength}
              onChange={(value) => handleChange("articleLength", value)}
              placeholder="e.g., 1200 words"
            />
            <Field
              label="Call To Action"
              value={inputs.callToAction}
              onChange={(value) => handleChange("callToAction", value)}
              placeholder="What should readers do next?"
            />
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="mt-6 w-full rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
            disabled={isGenerating}
          >
            {isGenerating ? "Shaping Narrative..." : "Generate Article"}
          </button>

          {copyState && (
            <p className="mt-3 text-center text-sm font-medium text-emerald-600">
              {copyState}
            </p>
          )}
        </section>

        <section className="flex-1 space-y-8">
          <OutlinePanel outline={outline} onCopyOutline={handleCopyOutline} />
          <ArticlePanel
            article={article}
            onCopy={handleCopy}
            generating={isGenerating}
          />
        </section>
      </main>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
    </label>
  );
}

function OutlinePanel({
  outline,
  onCopyOutline,
}: {
  outline: ReturnType<typeof generateOutline>;
  onCopyOutline: () => void;
}) {
  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
            Editorial Outline
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            {outline.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onCopyOutline}
          className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
        >
          Copy Outline
        </button>
      </div>

      <div className="space-y-3">
        {outline.researchAngles.map((angle) => (
          <p
            key={angle}
            className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700"
          >
            {angle}
          </p>
        ))}
      </div>

      <ol className="space-y-5">
        {outline.sections.map((section) => (
          <li key={section.heading} className="space-y-2">
            <h3 className="text-lg font-semibold text-slate-900">
              {section.heading}
            </h3>
            <p className="text-sm text-slate-600">{section.summary}</p>
            <div className="space-y-1">
              {section.subheadings.map((sub) => (
                <p key={sub} className="text-sm text-slate-500">
                  • {sub}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ArticlePanel({
  article,
  onCopy,
  generating,
}: {
  article: GeneratedArticle | null;
  onCopy: () => void;
  generating: boolean;
}) {
  if (generating) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-400">
          Crafting Narrative
        </p>
        <p className="mt-3 text-lg text-slate-600">
          Building research-backed arguments, clustering keywords, and shaping
          your editorial voice.
        </p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/60 p-10 text-center">
        <p className="text-lg font-medium text-slate-500">
          Add your brief and generate to see the full article here.
        </p>
      </div>
    );
  }

  return (
    <article className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
            Publication Draft
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">
            {article.outline.title}
          </h2>
          <p className="text-sm text-slate-500">
            Estimated length: ~{article.estimatedWordCount} words
          </p>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-slate-700"
        >
          Copy Article
        </button>
      </div>

      <div className="space-y-4">
        {article.intro.map((paragraph, index) => (
          <p key={index} className="text-base leading-7 text-slate-700">
            {paragraph}
          </p>
        ))}
      </div>

      {article.sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              {section.heading}
            </h3>
            <p className="text-base text-slate-600">{section.context}</p>
          </div>
          {section.subsections.map((subsection) => (
            <div key={subsection.heading} className="space-y-2">
              <h4 className="text-lg font-semibold text-slate-800">
                {subsection.heading}
              </h4>
              {subsection.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-7 text-slate-700">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </section>
      ))}

      <div className="space-y-2 border-t border-slate-100 pt-6">
        <h3 className="text-xl font-semibold text-slate-900">Conclusion</h3>
        {article.conclusion.map((paragraph, index) => (
          <p key={index} className="text-base leading-7 text-slate-700">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

function serializeArticle(article: GeneratedArticle): string {
  const lines: string[] = [];
  lines.push(`# ${article.outline.title}`);
  lines.push("\n");
  article.intro.forEach((paragraph) => {
    lines.push(paragraph);
    lines.push("\n");
  });
  article.sections.forEach((section) => {
    lines.push(`## ${section.heading}`);
    lines.push(section.context);
    lines.push("\n");
    section.subsections.forEach((sub) => {
      lines.push(`### ${sub.heading}`);
      sub.paragraphs.forEach((paragraph) => {
        lines.push(paragraph);
        lines.push("\n");
      });
    });
  });
  lines.push("## Conclusion");
  article.conclusion.forEach((paragraph) => {
    lines.push(paragraph);
    lines.push("\n");
  });
  lines.push(`CTA: ${article.callToAction}`);
  return lines.join("\n");
}

function serializeOutline(outline: ReturnType<typeof generateOutline>): string {
  const lines: string[] = [];
  lines.push(`# ${outline.title}`);
  lines.push("\n");
  lines.push("## Research Anchors");
  outline.researchAngles.forEach((angle) => {
    lines.push(`- ${angle}`);
  });
  lines.push("\n");
  outline.sections.forEach((section) => {
    lines.push(`## ${section.heading}`);
    lines.push(section.summary);
    section.subheadings.forEach((subheading) => {
      lines.push(`- ${subheading}`);
    });
    lines.push("\n");
  });
  return lines.join("\n");
}
