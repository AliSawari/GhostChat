
// const text = "🤣😆😭😜"
const text = "😐" 

const ASCII = []

// const ALLSTR = `abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+.?"';چجحخهعغفقثصضگکمنتالبیسشئدذرزطظؤژيةؤ`;

for(let S of text){
  const o = {char: S, code: S.charCodeAt(0)};
  console.log(o)
  ASCII.push(o) 
}

console.log(JSON.stringify(ASCII))

