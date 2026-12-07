#!/usr/bin/env node
/* WARMAPS daily watch dead-man's switch. Runs in GitHub Actions, independent of Claude usage and of Firecrawl credits.
 * Expects research/daily/YYYY-MM-DD.json written by the daily watch: { date, generatedAt, partiesTotal, partiesRead, failures[] }.
 * Exit 0: watch not started yet, or healthy. Exit 1 (GitHub emails the repo owner): newest file too old, or too many parties failed. */
const fs = require('fs'), path = require('path');
const dir = process.argv[2] || 'research/daily', MAX_AGE_H = +(process.argv[3] || 36), MIN_OK = 0.5;
if (!fs.existsSync(dir)) { console.log('Daily watch not started yet (no ' + dir + '). Nothing to check.'); process.exit(0); }
const files = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
if (!files.length) { console.log('No daily files yet. Nothing to check.'); process.exit(0); }
const newest = files[files.length - 1];
let d; try { d = JSON.parse(fs.readFileSync(path.join(dir, newest), 'utf8')); } catch (e) { console.error('FAIL: newest file ' + newest + ' is not valid JSON'); process.exit(1); }
const stamp = Date.parse(d.generatedAt || (newest.slice(0, 10) + 'T12:00:00Z')), ageH = (Date.now() - stamp) / 36e5;
let bad = [];
if (!(ageH <= MAX_AGE_H)) bad.push('newest daily file ' + newest + ' is ' + ageH.toFixed(1) + ' hours old (limit ' + MAX_AGE_H + ')');
if (d.partiesTotal > 0 && d.partiesRead / d.partiesTotal < MIN_OK) bad.push('only ' + d.partiesRead + ' of ' + d.partiesTotal + ' parties were read in ' + newest);
if (bad.length) { console.error('FAIL: ' + bad.join('; ')); process.exit(1); }
console.log('OK: ' + newest + ', ' + ageH.toFixed(1) + ' h old, ' + d.partiesRead + '/' + d.partiesTotal + ' parties read.');
