import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#4a2f1b", "#fbf3e4"],
  ["#4a2f1b", "#fffaf0"],
  ["#5f4630", "#fbf3e4"],
  ["#5f4630", "#fffaf0"],
  ["#06231f", "#0e9594"],
  ["#f2f2f5", "#101014"],
  ["#f2f2f5", "#17171e"],
  ["#c9c9d4", "#101014"],
  ["#c9c9d4", "#17171e"],
  ["#06231f", "#2fd4c4"],
  ["#2fd4c4", "#101014"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("company-ai-maturity-roadmap theme contrast tests passed");
