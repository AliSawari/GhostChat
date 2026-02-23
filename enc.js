const ASCII = require("./chars.json");
const master = "zyqeUJ861xGKbneY";
const SALT_SEED = [261445, 114115, 893217, 999120, 129012, 773277]

function encrypt(text){
  console.log("Encrypting", text, master, SALT_SEED)
  let cypher = '';
  let c = 0;
  for(let ch of text){
    let chCode = ch.charCodeAt(0);
    let passChCode1 = master.charCodeAt(c);
    let passChCode2 = master.charCodeAt(master.length-1-c);
    let multp = passChCode1 * passChCode2;
    const salt = SALT_SEED[c % 6]
    let temp = Number(chCode + multp + salt).toString(16);
    console.log("temp", temp)
    cypher += temp + " ";
    c++;
    if(c == master.length) c = 0;
  }
  return btoa(cypher);
}

function decrypt(cyph){
  console.log("Decrypting", cyph, master, SALT_SEED)
  if(!cyph || !cyph.length) return;
  cyph = atob(cyph)
  let visible = '';
  let c = 0;
  const list = cyph.split(" ");
  for(let char of list){
    if(char == '') continue
    const salt = SALT_SEED[c % 6]
    let passChCode1 = master.charCodeAt(c);
    let passChCode2 = master.charCodeAt(master.length-1-c);
    let multp = passChCode1 * passChCode2;
    const dec = parseInt(char, 16);
    const withoutSalt = dec - salt;
    const finalCharCode = withoutSalt - multp;
    const CH = ASCII.find((x) => x.code === finalCharCode);
    if(CH && CH.char) visible += CH.char;
    else throw Error("Invalid Cypher or Text")
    c++;
    if(c == master.length) c = 0;
  }
  return visible;
}

console.log(encrypt("hello"))

// console.log(decrypt("MjhiN2U4ZGM1IDJkZTc0OGE0MyAyZWI2MDUzYTEgMjU0NzZiMDUwIDE4MjlhNzk3NCAxM2IxZGMyMWQgMTk3YTZkOTA1IGE0NTYzOTAzIGE0OGZlMzIxIDE5NzBhNDFkMCAxM2YyMTg2NzQg"))
