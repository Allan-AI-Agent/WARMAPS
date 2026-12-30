# WARMAPS daily stakeholder status watch: run instructions (Iran-war theater), v2 2026-12-30
Written by Claude for Allan. Read `research/watch/PARTIES.json` (on main) for the party list, tiers and outlets.

## Rules (charter, binding)
- Record WHO SAID WHAT, with source URL, date and outlet. Never call a claim true, false, confirmed, credible, reliable, likely or
  probable. Never label a party an ally, enemy, proxy or camp. A side's own outlet is its own account, labelled as such.
- No gap filled from memory. "not found" is a valid value. Allan's casual remarks are leads, never content.
- Sites that block: do not get round it; note it and move on. Skip AP and Dawn. Never use Firecrawl stealth or enhanced proxies.
- Scope: the Iran war and its regional fallout. A statement about another war (Ukraine and others) is skipped, or tagged theater "other".
- UK statements dated 2026-07-20 or later are from Andy Burnham's government (earlier: Keir Starmer's), per news reports of 20 Jul 2026.

## Which parties today
Today = the run date in America/Phoenix. Include every "daily" party; include "every3" parties when dayOfYear mod 3 == 0; include
"weekly" parties on Sundays. `partiesTotal` is the number included today.

## How to read
- Scheduled sessions run WITHOUT connectors, so Firecrawl is normally NOT available. Read pages with WebFetch (free) on the outlets in
  PARTIES.json. WebFetch only reaches hosts Allan has allowed in the environment's network settings: if a host is refused or does not
  resolve, record that outlet as result "failed" with why "host not allowed" and move on; do not try to get round it.
- Firecrawl fallback (REST API, no connector needed): for an outlet WebFetch cannot reach (refused, 403, empty, or a page that needs
  scripts), you may fetch it once through the Firecrawl REST API with curl in Bash. The real API key is held by the environment as a
  network secret for `api.firecrawl.dev` and added by the proxy; never print, echo, log or write any key, and never ask Allan for one.

      curl -sS --max-time 90 -X POST https://api.firecrawl.dev/v2/scrape \
        -H "Authorization: Bearer ${FIRECRAWL_API_KEY:-placeholder}" -H "Content-Type: application/json" \
        -d '{"url":"<outlet URL>","formats":["markdown"],"onlyMainContent":true,"proxy":"basic","maxAge":0,"timeout":60000}' \
        -o /tmp/fc.json -w "%{http_code}\n"

  Read only `data.markdown`, with jq or head (first 8,000 characters). Rules: proxy "basic" only (never "enhanced" or "auto", never
  stealth); no other formats; **hard cap 20 pages a run** (Allan's key is limited to 600 credits a month; a refused or 404 page still
  costs one). If the API answers 401 or 402, or the host is refused, record the outlet as "failed" with why "Firecrawl unavailable"
  and make no more Firecrawl calls this run. A site that blocks Firecrawl too is not retried. Count every call in "firecrawlPages".
- If a Firecrawl connector tool (mcp__Firecrawl__firecrawl_scrape) is present instead, the same rules and the same cap apply.
- WebSearch (load with ToolSearch if deferred, mode "standard") is free: use it for the "websearch" parties and to date items.
- Set "firecrawlPages" to the number of Firecrawl calls made (at most 20).
- Per party fill five fields (each {text, date, source, attribution} or null): statedPosition, militaryInvolvement, basingAccess,
  diplomacy, latestStatement. For a daily run, latestStatement and anything new since yesterday matter most; carry nothing forward.


## Monitors (daily): ISW and UKMTO
`monitors` in PARTIES.json are organisations that publish assessments or incident reports, not parties. For each, record up to 5 newest
items as {title or summary, date, url, attribution "ISW assesses..." / "UKMTO reports..."} under a top-level "monitors" array in the
daily file, with "monitorsTotal" and "monitorsRead". They are that organisation's own assessments, never ours; do not grade them.

## Output
Write `research/daily/YYYY-MM-DD.json` (date in America/Phoenix):
{ "date":"", "generatedAt":"<UTC ISO>", "theater":"iran-war", "partiesTotal":N, "partiesRead":M, "firecrawlPages":K,
  "failures":[{"party":"","url":"","why":""}],
  "parties":[ {"party":"","tier":"","status":{...five fields...},"outletsTried":[{"url":"","result":"ok|blocked|empty|failed"}],"notFound":[]} ] }
`partiesRead` = parties with at least one dated, sourced field. Validate the JSON before saving (python3 -m json.tool).

## Publish (Allan has authorised this one push)
Commit the file and push it to the branch `watch-data` of Allan-AI-Agent/WARMAPS:
`git fetch origin watch-data` (create the branch from main if it does not exist), put the file in it, commit, `git push origin HEAD:watch-data`.
Do not push to main and do not open a pull request. If the push is refused, say so plainly in the digest.

## Digest (your final message; at most 10 short lines, phone-friendly)
Line 1: "Watch <date>: <M>/<N> parties read, <K> Firecrawl pages". Then one line per party whose latest statement or posture CHANGED today
(party, one clause, attributed, with the date), then failures (party names only), then "Pushed to watch-data: yes/no".
If most parties failed or the push was refused, start the digest with "ALERT:".
