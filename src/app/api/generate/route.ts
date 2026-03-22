import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { competitorUrl, yourProductUrl, keyDifferentiators, targetAudience, primaryConversionGoal } = await req.json();
    if (!competitorUrl?.trim() || !yourProductUrl?.trim()) {
      return NextResponse.json({ error: "Both competitor and your product URLs are required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert conversion rate optimization strategist specializing in competitive analysis. Generate detailed landing page comparison reports with actionable recommendations.`,
        },
        {
          role: "user",
          content: `Generate a comprehensive competitor landing page analysis:

**Competitor URL:** ${competitorUrl}
**Your Product URL:** ${yourProductUrl}
**Key Differentiators:** ${keyDifferentiators || "Not specified"}
**Target Audience:** ${targetAudience || "General B2B"}
**Primary Conversion Goal:** ${primaryConversionGoal || "Lead generation"}

Generate a comprehensive analysis report including:

## Hero Section Breakdown
### Competitor Hero
- Headline analysis
- Subheadline effectiveness
- CTA placement and copy
- Visual elements used

### Your Hero
- How your approach compares
- Strengths and weaknesses vs competitor

## Headline Comparison
- Competitor's main value proposition
- Your headline positioning
- Which approach resonates more for ${targetAudience || "your audience"}

## Feature Positioning Analysis
- How competitor positions features
- How you position features
- Key differentiators: ${keyDifferentiators || "Not specified"}
- Where you have competitive advantages

## Social Proof Tactics
- Competitor's social proof strategy
- Your social proof strategy
- What's more effective for your audience

## Pricing Visibility
- Is pricing shown prominently on competitor page?
- Should you match or differentiate?

## CTA Strategy Comparison
- Competitor CTAs: placement, copy, design
- Your CTAs: placement, copy, design
- Recommended improvements for your page

## Gap Analysis
- What competitor does better than you
- What you do better than competitor
- Quick wins for improving your page

## Actionable Recommendations
- Top 5 improvements to outperform competitor
- Priority ranking
- Expected impact of each change

Format with clear ### headers.`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
