# WARMAPS scope re-sample brief (shared by all research agents), 2026-12-05

WARMAPS is a public map of the war that began Feb 28, 2026 (Day 1) with US and Israeli strikes on Iran, and of every
party drawn in since. Today is Dec 5, 2026 (Day 281). The live data ends at event 600, dated Nov 8, 2026 (Day 254).
Allan's concern: collection may still be framed as "Israel + US vs Iran, plus the occasional Hezbollah", while the
conflict has widened (more parties, energy and civilian infrastructure, older conflicts running inside it). You
research ONE assignment and return CANDIDATE records. Nothing you write goes into the live app.

## Editorial charter (binding; read the "RULING 2026-11-10" sourcing rule v2 in STATE.md if you can)
- Record **who said what, with the source**. Never say a claim is true, false, confirmed, credible, reliable, likely
  or probable. Do not grade. Provenance ("IRGC says", "IDF statement", "Houthi military spokesman") is not a rating.
- Keep sources from all sides, including state and party media, **attributed and labelled**. Drop a source only for
  demonstrated fabrication or because it will not open. Exile, opposition and independent outlets are listed in their
  own name, not as a side.
- A side that claims its OWN action is recorded as the claimant (a self-claim). A claim by one side against its
  opposite is recorded as that side's accusation, not as a fact. Never fill a gap from memory or inference.
- If a source blocks you or sits behind a paywall or login, do not try to get round it: cover the event from other
  sources and say so. Use only WebSearch and WebFetch. No scripts that pretend to be a person.
- Allan's casual remarks are leads, not sources. Unsubstantiated rumour stays out. Where a claim is only a rumour in
  your sources, say it is a rumour and who reports it, or leave it out.

## Hard rules
- Every record needs at least one source URL you actually opened or saw in search results. The DATE is the day the
  thing happened. Prefer two independent sources for major items.
- Label each fact VERIFIED (read in the source), OBSERVED (seen in a search result only) or leave it out.
- Check `existing-events-index.json` (same folder: id, date, city, country, type, attacker, target) so you do not
  duplicate an event already in the record; if yours is the same event, skip it and note the id in your reply.
- Selection: quality over quantity; 1 to 3 events a day at most; combine a day's repeated strikes into one record.

## Output: ONE JSON file (array) at the path you are given. Each element:
{ "date":"YYYY-MM-DD", "type":"joint|isr|us|iran|launch|naval|energy|intel|political|hez|global",
  "city":"", "country":"", "lat":0, "lng":0 (approximate ok, say so in misc),
  "attacker":"who acted, as reported", "weapon":"", "target":"", "structuralDmg":"", "humanCasualties":"with attribution",
  "launchOrigin":"", "misc":"2 to 4 plain sentences, then 'Source: outlet url ; outlet url'",
  "tier":"milestone|major|standard", "fog":true|false,
  "claimant":"party that claimed its own action, or null",
  "responses":[ {"party":"", "said":"claimed|acknowledged|denied|intercepted-only|silent|other", "note":"one short phrase",
                 "date":"YYYY-MM-DD or null", "source":"url"} ],
  "newParty":true|false (true if a party not yet in the record is involved),
  "sources":["url","url"] }
`responses` records what EACH named side said about THIS event and when; "silent" only if you looked and found no
statement by that date (say the date you looked). This evidences how often the other side answers; do not guess.

## Finally, in your reply (not the file): at most 12 lines: record count by tier; the 3 to 5 most important items; the
parties and regions you found that are NOT represented in the existing index; anything you could not read or confirm;
sites that refused access. Give the file path.
