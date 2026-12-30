// Run with: node tests.js
const fs = require("fs"), assert = require("assert");
const js = fs.readFileSync(__dirname + "/index.html", "utf8").split("<script>")[1].split("</script>")[0];
const els = {}, el = () => ({appendChild(){}, setAttribute(){}, insertAdjacentHTML(){}, value:"", hidden:true});
global.document = {getElementById:i => els[i] || (els[i] = el()), createElement:el};
global.setTimeout = () => {};

eval(js + `
const at = s => (8 - +s[1])*8 + "abcdefgh".indexOf(s[0]);
function setup(pieces, turn = 0){
  reset(); S.b = Array(64).fill("");
  for (const [s,p] of Object.entries(pieces)) S.b[at(s)] = p;
  S.turn = turn; S.seen = {}; S.seen[key(S.b, turn)] = 1;
}
const go = (a, b, e) => { const m = moves(S.b, S.turn).find(m => m[0] === at(a) && m[1] === at(b) && m[2] === e); assert(m, "illegal " + a + b); play(m); };
const to = s => moves(S.b, S.turn).filter(m => m[0] === at(s)).length;

reset(); assert.equal(moves(S.b, 0).length, 20);
setup({d4:"K"}); assert.equal(to("d4"), 8);
setup({d4:"Q"}); assert.equal(to("d4"), 27);
setup({d4:"R"}); assert.equal(to("d4"), 14);
setup({d4:"B"}); assert.equal(to("d4"), 13);
setup({d4:"N"}); assert.equal(to("d4"), 8);
setup({a1:"R", a3:"P"}); assert.equal(to("a1"), 8); // cannot pass a friendly piece
setup({e1:"K", e2:"r", h8:"k"}); go("e1","e2"); assert.equal(S.over, "");  // Brain captures
setup({a1:"R", a8:"k", h1:"K"}); go("a1","a8"); assert.equal(S.title, "Humanity wins");
setup({a8:"r", a1:"K", h8:"k"}, 1); go("a8","a1"); assert.equal(S.title, "The machine wins");
for (const e of "qrbn"){ setup({b7:"P", h1:"K", h8:"k"}); go("b7","b8",e); assert.equal(S.b[at("b8")], e.toUpperCase()); }
setup({b2:"p", h1:"K", h8:"k"}, 1); assert.equal(to("b2"), 4); go("b2","b1","n"); assert.equal(S.b[at("b1")], "n");

reset(); // start position counts toward repetition
for (let i = 0; i < 2; i++){ go("g1","f3"); go("g8","f6"); go("f3","g1"); assert.equal(S.over, ""); go("f6","g8"); }
assert.equal(S.title, "Draw");

setup({a1:"K", b8:"k", h1:"P", h2:"p"}); S.quiet = 99; go("a1","b1"); assert.equal(S.title, "Draw");

// Blocked Cell is Black's only piece: no legal move, a draw, and the AI scores it as 0
setup({a3:"p", a2:"P", h1:"K"}); assert.equal(search(S.b, 1, 2, -1e9, 1e9, 0), 0);
go("h1","g1"); assert.equal(S.title, "Draw");

reset(); const before = S.b.join(); go("e2","e4"); $("mode").value = "two"; $("undo").onclick(); assert.equal(S.b.join(), before); assert.equal(S.log.length, 0);
go("e2","e4"); $("mode").onchange(); assert.equal(S.b.join(), before);

setup({a8:"r", a1:"K", h8:"k"}, 1); assert.equal(bestMove(S.b, 1, 3, 1000, 0)[1], at("a1"));
setup({b2:"p", h1:"K", h8:"k"}, 1); assert(bestMove(S.b, 1, 3, 1000, 0)[2]); // AI evolves and picks a piece
console.log("All rule tests passed");
`);
