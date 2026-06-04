import { CLIENT, METRICS, REQUEST_BREAKDOWN, HEADLINE_MOMENTS, VERBATIMS, COMING_NEXT, CURRENT_QUARTER } from "./data";

function buildDataContext(): string {
  return `
CLIENT: ${CLIENT.name} (${CLIENT.type})
SPONSOR: ${CLIENT.sponsor.name}, ${CLIENT.sponsor.title}
QUARTER: ${CURRENT_QUARTER.label}
CONTRACT: Live since ${CLIENT.contractStart}, renewal ${CLIENT.renewalDate}

KEY METRICS:
- Active members: ${METRICS.activeMembers.value} (${METRICS.activeMembers.rate}% of ${CLIENT.membersOnTen} on-platform, up from ${METRICS.activeMembers.prev}% last quarter)
- Total requests: ${METRICS.totalRequests.value}
- NPS: ${METRICS.nps.value} (up from ${METRICS.nps.prev}, vs. portfolio benchmark of 64)
- Commission revenue generated: ${METRICS.supplierIncome.formatted}
- TOP-DECILE MEMBER ENGAGEMENT: DOWN 6% QoQ — this cohort drives outsized supplier income and is highest renewal risk

REQUEST MIX:
${REQUEST_BREAKDOWN.map((r) => `- ${r.category}: ${r.pct}% (${r.requests} requests)`).join("\n")}

HEADLINE MOMENTS:
${HEADLINE_MOMENTS.map((m) => `- ${m.title}: ${m.description}`).join("\n")}

POSITIVE MEMBER VERBATIMS:
${VERBATIMS.positive.map((v) => `"${v.quote}" — ${v.source}`).join("\n")}

NEGATIVE VERBATIMS (must be addressed honestly):
${VERBATIMS.negative.map((v) => `"${v.quote}" — ${v.source}`).join("\n")}

COMING NEXT QUARTER:
${COMING_NEXT.map((c) => `- ${c}`).join("\n")}

COMPETITIVE CONTEXT:
${CLIENT.competitiveContext}

SARAH'S STRATEGIC PRIORITIES:
${CLIENT.sponsor.priorities.map((p) => `- ${p}`).join("\n")}
`.trim();
}

export function buildQBRPrompt(): string {
  return `You are a senior Account Director at Ten Lifestyle Group preparing a Quarterly Business Review for ${CLIENT.name}. Write in a direct, confident, commercially-minded voice — no filler, no clichés, no "exciting journey" language. This is a B2B document that will influence a multi-year contract renewal.

${buildDataContext()}

Write a structured QBR narrative with exactly these six sections. Use the section headers as written.

## Headline
One punchy paragraph. Lead with the most commercially important story this quarter. Don't bury the lede.

## Numbers That Matter
Four to six metrics presented as a narrative, not a table. Each number should tell a story. Include the top-decile engagement dip — a good AD leads with the risk, not just the wins.

## What's Working
Two to three specific things working well, grounded in evidence. Reference real moments where possible. Pull in member verbatims.

## What We're Watching
Be honest about the top-decile engagement drop. Frame it as something Ten has already identified and is moving on — not a problem being discovered in the meeting. Also address the two negative verbatims directly.

## What's Coming Next Quarter
Concrete, specific. Not a wishlist.

## The Renewal Frame
A one-paragraph strategic close. Connect the member value to Meridian's competitive position against Coutts and Weatherbys. Make the case for renewal without being salesy. Sarah needs to be able to use this paragraph in her own board presentation.

Write in third-person-neutral prose. No bullet points within sections. Aim for ~600–750 words total.`;
}

export function buildReframePrompt(customFocus: string): string {
  return `You are a senior Account Director at Ten Lifestyle Group. You have just been told by ${CLIENT.sponsor.name} (${CLIENT.sponsor.title} at ${CLIENT.name}) that her board's key challenge this quarter is: "${customFocus}"

Your job is to regenerate the QBR narrative with this challenge as the throughline. Every section should be written with this boardroom pressure in mind. The data is the same — only the emphasis and framing changes.

${buildDataContext()}

Write the same six-section QBR structure as before:

## Headline
## Numbers That Matter
## What's Working
## What We're Watching
## What's Coming Next Quarter
## The Renewal Frame

The renewal frame in particular must be written so Sarah can lift it almost verbatim into a board slide. Aim for ~600–750 words. No filler. No bullet points within sections.`;
}

export function buildObjectionsPrompt(): string {
  return `You are a senior Account Director at Ten Lifestyle Group preparing for a QBR with ${CLIENT.sponsor.name} (${CLIENT.sponsor.title} at ${CLIENT.name}). Based on the data below, identify the three hardest questions she is likely to ask — questions where the answer is uncomfortable, the data is mixed, or she has board pressure behind her.

${buildDataContext()}

For each question:
1. State the question exactly as Sarah might ask it — direct, commercially sharp
2. Acknowledge what's legitimate about the concern
3. Give the recommended response — confident, honest, specific, no flannel

Format each as:
**Question [N]: [The question]**
*Why she's asking it:* [one sentence]
*Recommended response:* [two to four sentences — be direct]

Do not soften the questions. The harder they are, the more useful this prep is.`;
}
