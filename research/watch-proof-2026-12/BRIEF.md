# WARMAPS stakeholder status watch: PROOF RUN brief (shared), 2026-12-07 (Day 280)

Purpose: find out whether we can get a dated STATUS for each party to the war and its stakeholders, from each party's OWN
outlets and official channels, cheaply and repeatably, so a daily watch can be built on it. This is a proof run. Nothing you
write goes into the live app or its data. You research ONE group of parties (given in your assignment).

## Editorial charter (binding)
- Record WHO SAID WHAT, with the source, the date and the outlet. Never say a claim is true, false, confirmed, credible,
  reliable, likely or probable. Never label a party an ally, enemy, proxy or member of a camp; record only what that party
  or another named party says, attributed ("Pakistan's foreign ministry says...", "US officials told X that...").
- A side's own outlets (state or party media, ministries, armed forces, official agencies) are its own account, labelled so.
  Exile, opposition and independent outlets are listed in their own name, not as the side.
- Every item needs a source URL you actually opened or saw in a result. Fill no gap from memory. If you cannot find an item,
  write "not found" (and where you looked). A wrong entry is worse than "not found".
- Sites that block you: do NOT try to get round it. Cover the item from another source and note the block. Skip AP and Dawn.
- Casual remarks by Allan are leads, not sources. Unsubstantiated rumour stays out; if a source reports a rumour, say it is
  reported as a rumour, by whom.

## What "status" means: five fields per party, each with a text (1 to 2 sentences, plain), a date (the date of the statement or
event, not the page date), the source URL, and the attribution (who said it):
1. statedPosition: the party's own declared position on the war (or on the parties to it).
2. militaryInvolvement: what the party is reported to be doing militarily, or says it is doing / not doing.
3. basingAccess: forces, bases, airspace or port access on its territory, or that it grants or denies. For a host nation,
   name each foreign base or force presence found in sources (base name, country, who operates it) and who reports it.
4. diplomacy: talks, mediation, votes, sanctions, visits.
5. latestStatement: its most recent public statement about the war, with its date.

## Tools and cost
- Firecrawl (mcp__Firecrawl__firecrawl_scrape): use formats ["markdown"], proxy "basic", onlyMainContent true. This costs
  1 credit per page. NEVER use the "query" format (5 credits), never proxy "stealth" or "enhanced". Use at most 25 Firecrawl
  scrapes in total.
- A page can be huge (one was 569,000 characters). If a result is saved to a file, do NOT read it whole: use Bash with jq or
  head to read only the first 8,000 characters of the markdown, and grep for dates or key words if needed.
- WebSearch and WebFetch are free and may be used. WebFetch only works on hosts the environment allows; Firecrawl reads any.
- If WebSearch is a deferred tool, load it with ToolSearch first.
- Count the Firecrawl pages you read and report the number.

## Output: ONE JSON file (array) at the path you are given. One element per party:
{ "party": "", "outletsTried": [ {"url":"", "result":"ok|blocked|empty|failed", "tool":"firecrawl|webfetch|websearch"} ],
  "status": { "statedPosition": {"text":"","date":"","source":"","attribution":""} or null,
              "militaryInvolvement": {...} or null, "basingAccess": {...} or null, "diplomacy": {...} or null,
              "latestStatement": {...} or null },
  "notFound": ["which of the five you could not find"], "notes": "" }

## Finally, in your reply (not the file), at most 12 lines: how many parties you covered; how many of the five fields you
filled on average; the number of Firecrawl pages used; which outlets worked, which were blocked or empty (so the daily watch
can drop or replace them); anything that should be flagged to Allan (for example an explicit prohibition on reading a site).
