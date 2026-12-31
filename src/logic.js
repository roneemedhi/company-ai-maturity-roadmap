export const CONFIG={
 "name": "Company AI Maturity Roadmap",
 "repo": "company-ai-maturity-roadmap",
 "tag": "Climb AI maturity levels without skipping steps",
 "live": "https://aimaturity.productbyronee.me/",
 "fields": [
  {
   "k": "policy",
   "l": "Usage policy clarity",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": 50,
   "o": []
  },
  {
   "k": "prompts",
   "l": "Shared prompt library",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 40,
   "u": 50,
   "o": []
  },
  {
   "k": "agents",
   "l": "Agents in processes",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 25,
   "u": 50,
   "o": []
  },
  {
   "k": "product",
   "l": "AI in products",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 30,
   "u": 50,
   "o": []
  },
  {
   "k": "data",
   "l": "Data readiness",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 50,
   "u": 50,
   "o": []
  },
  {
   "k": "governance",
   "l": "Governance maturity",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 45,
   "u": 50,
   "o": []
  }
 ],
 "defaults": {
  "policy": 55,
  "prompts": 40,
  "agents": 25,
  "product": 30,
  "data": 50,
  "governance": 45
 },
 "chips": [
  "AI maturity",
  "AI adoption",
  "AI governance",
  "change management",
  "operating model",
  "AI strategy"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const lv=v.policy>=60&&v.prompts>=60&&v.agents>=60&&v.product>=60?4:v.policy>=60&&v.prompts>=60&&v.agents>=40?3:v.policy>=60&&v.prompts>=40?2:1;
const score=Math.round((v.policy+v.prompts+v.agents+v.product+v.data+v.governance)/6);
const rows=[['Level 1 Individual chat',v.policy],['Level 2 Shared prompts',v.prompts],['Level 3 Agents in processes',v.agents],['Level 4 AI in products',v.product]].map(r=>[r[0],r[1]+'/100',r[1]>=60?'In place':'Build next','Owner: AI lead']);
const recs=['Do not skip a level, agents need policy and shared prompts first.','Name one owner per initiative, review monthly.','Governance and data readiness gate every level jump.'];
return {score,verdict:'Maturity level '+lv+' of 4',kpis:[['Level',lv],['Data readiness',v.data+'/100'],['Governance',v.governance+'/100']],series:rows.map(r=>[r[0].split(' ').slice(0,2).join(' '),parseInt(r[1])]),rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}
