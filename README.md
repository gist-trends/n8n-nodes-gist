![Gist Social Intelligence](nodes/Gist/gist.svg)

# Gist Social Intelligence for n8n

Discover a category's hot topics and emerging keywords, add them to your n8n workflows and AI agents. Based on Instagram, TikTok and X.

[Website](https://gist.the-alt.co) · [Docs](https://gist.the-alt.co/docs) · [Privacy](https://gist.the-alt.co/privacy) · [Terms](https://gist.the-alt.co/terms)

Trends from what people say on social - keywords & topics with growth metrics, sources and context, plus cited answers on what people are saying and why. This [n8n](https://n8n.io/) community node brings them into your workflows and AI agents. Calls use your Gist credits; cached results are free. [Create an account](https://gist.the-alt.co/signup).

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Example workflows](#example-workflows) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation, using the package name `@gist-trends/n8n-nodes-gist`.

## Operations

| Resource | Operation | What it returns | Cost |
| --- | --- | --- | --- |
| Keyword | Discover | Trends about a query: a label, context, a 0–100 signal score with a strength band, related keywords with share of voice, growth and intent, and source posts. Mode **Emerging** finds what is gaining attention; **Prevalent** finds what is prominent now. | 5 units |
| Answer | Ask | A cited answer to a question, from social conversations: a summary, the full answer, notes on evidence gaps, and the sources. | 5 units |
| Trendline | Get | A week-by-week index (0–100) for one phrase, where 100 is the phrase's own peak week. | 0.5 units |
| Topic | List | The topics your account can search. | Free |

Costs apply to uncached calls only; cached responses are free.

Keyword, Answer and Trendline take a **Topic**. Pick one from the list, or keep **All Topics** to let Gist choose the most relevant topics for the query.

The **Geo** field filters by where the authors or creators are based (for example `UAE`). To explore a place as the subject, put it in the query instead.

## Credentials

You need a Gist account and an API key.

1. Sign up at [gist.the-alt.co](https://gist.the-alt.co).
2. Open [Dashboard → API keys](https://gist.the-alt.co/dashboard/keys) and create a key. It starts with `gist_sk_live_`.
3. In n8n, create a **Gist Social Intelligence API** credential and paste the key.

n8n tests the credential by listing your topics, which uses no units.

## Compatibility

Requires n8n 2.46.1 or later.

## Usage

- **Use it as an AI agent tool.** The node can be attached to n8n's AI Agent as a tool, so the agent can discover trends and ask follow-up questions on its own.
- **No signal is not an error.** When there is not enough evidence, the response has `noSignal: true`. Broaden the query, use All Topics, or drop Geo.
- **Scores.** `score` is an absolute 0–100 signal strength, comparable across calls. `growth` is a relative score from -100 to +100, not a percentage. `null` means not enough data, not zero.
- **Trendline values are relative to that one line.** Don't compare them with a keyword score or across calls. Short phrases of 2–4 words find the most signal.
- Keep `knowledgeCutoff` with the results, and cite the source post URLs.

## Example workflows

**Weekly trend digest to Slack.** Schedule Trigger (every Monday) → Gist: *Keyword → Discover* (query "home cooking", mode Emerging) → Split Out (`signals`) → Slack: post each trend's label and context.

**Content brief from a trend.** Gist: *Keyword → Discover* → Gist: *Answer → Ask* (query `what are people saying about {{ $json.label }}`, with Include Content Analysis on) → Google Docs: create a brief from the answer.

**Is it still rising?** Gist: *Trendline → Get* (phrase "matcha latte") → If: the last week's value is above the previous one → notify the team.

**Research agent.** AI Agent with the Gist node attached as a tool, and the prompt "Find emerging trends in sustainable fashion in the UK and explain the top three."

## Resources

- [Gist API documentation](https://gist.the-alt.co/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

See [CHANGELOG.md](CHANGELOG.md).
