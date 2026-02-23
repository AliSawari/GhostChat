$(document).ready(() => {

  const username_inp = $("#username-inp");
  const username_btn = $("#username-btn");
  const message_inp = $("#message-inp");
  const send_btn = $("#send-btn");
  const masterpassword_inp = $("#masterpassword");
  const saltseed_inp = $("#saltseed");
  const keys_btn = $("#keys-btn");

  const messageList = $(".message-list");


  let MESSAGES = [];
  let CONNECT_INTERV;

  let LASTMESSAGEID = null
  let MYNAME = localStorage.getItem("username")
  let MASTERPASSWORD = localStorage.getItem("masterpassword")
  let SALTSEED = localStorage.getItem("saltseed") ? localStorage.getItem("saltseed").split(" ").filter(x => x) : null


  async function sendMessage(text) {
    const someid = generateID();
    const data = { from: MYNAME, text: encrypt(text), id: someid, timestamp: new Date().toJSON() }
    const req = await fetch('/send', {
      body: JSON.stringify(data),
      method: 'POST'
    })
    const resp = await req.json();
    if (resp.ok) {
      // attach do not get all
      renderMessages([data])
    }
  }

  async function getAllMessages() {
    const req = await fetch('/history');
    const resp = await req.json();
    if (resp.ok) renderMessages(resp.messages);
    messageList[0].scroll(0, messageList[0].scrollHeight)
  }

  async function getLastMessages() {
    const req = await fetch('/last', { method: 'POST', body: JSON.stringify({ lastId: LASTMESSAGEID }) });
    const resp = await req.json();
    if (resp.ok) renderMessages(resp.messages);
  }

  function createMessage(data) {
    let direction = data.from == MYNAME ? "message-out" : "message-in";
    let str = `<div class='message ${direction}'> <b>${data.from}</b>: ${decrypt(data.text)} </div>`;
    return str;
  }

  function generateID() {
    return Number(Math.random().toString().split('.')[1]).toString(16)
  }

  function renderMessages(messages) {
    let msgStr = ''
    for (let m of messages) {
      const s = createMessage(m);
      msgStr += s;
    }
    messageList.append(msgStr);
    if (messages && messages.length) {
      LASTMESSAGEID = messages[messages.length - 1].id;
    }
  }

  function enableChat() {
    if (MYNAME && MASTERPASSWORD && SALTSEED && MYNAME.length && MASTERPASSWORD.length && SALTSEED.length) {
      username_inp.prop("disabled", "true");
      username_btn.prop("disabled", "true");
      masterpassword_inp.prop("disabled", "true");
      saltseed_inp.prop("disabled", "true");
      keys_btn.prop("disabled", "true");
      message_inp.removeAttr("disabled");
      send_btn.removeAttr("disabled");
      return true;
    } else {
      username_inp.removeAttr("disabled");
      username_btn.removeAttr("disabled");
      masterpassword_inp.removeAttr("disabled");
      saltseed_inp.removeAttr("disabled");
      keys_btn.removeAttr("disabled");
      message_inp.prop("disabled", "true");
      send_btn.prop("disabled", "true");
      clearInterval(CONNECT_INTERV);
      return false;
    }
  }


  username_btn.click(() => {
    const u = username_inp.val()
    if (u && u !== "") {
      localStorage.setItem("username", u)
      MYNAME = u
      if(enableChat()){
        initConnection();
      }
    }
  });

  keys_btn.click(() => {
    const mp = masterpassword_inp.val();
    const ss = saltseed_inp.val();
    if (mp.length && ss.length) {
      localStorage.setItem("masterpassword", mp)
      localStorage.setItem("saltseed", ss)
      MASTERPASSWORD = mp;
      SALTSEED = ss.split(" ");
      if (enableChat()) {
        initConnection();
      }
    }
  })

  send_btn.click(() => {
    if (enableChat()) {
      const text = message_inp.val();
      if (text.length > 0) sendMessage(text);
      message_inp.val("");
      setTimeout(() => messageList[0].scroll(0, messageList[0].scrollHeight + 2000),200)
    }
  });

  $(document).keypress(e => {
    if (e.key == 'Enter') {
      if (enableChat()) {
        const text = message_inp.val();
        if (text.length > 0) sendMessage(text);
        message_inp.val("");
        setTimeout(() => messageList[0].scroll(0, messageList[0].scrollHeight + 2000),200)
      }
    }
  })


  if (enableChat()) {
    initConnection();
  }

  function initConnection(){
    getAllMessages();
    CONNECT_INTERV = setInterval(() => {
      getLastMessages();
    }, 2000)
  }


  const ASCII = [
    {
      "char": "a",
      "code": 97
    },
    {
      "char": "b",
      "code": 98
    },
    {
      "char": "c",
      "code": 99
    },
    {
      "char": "d",
      "code": 100
    },
    {
      "char": "e",
      "code": 101
    },
    {
      "char": "f",
      "code": 102
    },
    {
      "char": "g",
      "code": 103
    },
    {
      "char": "h",
      "code": 104
    },
    {
      "char": "i",
      "code": 105
    },
    {
      "char": "j",
      "code": 106
    },
    {
      "char": "k",
      "code": 107
    },
    {
      "char": "l",
      "code": 108
    },
    {
      "char": "m",
      "code": 109
    },
    {
      "char": "n",
      "code": 110
    },
    {
      "char": "o",
      "code": 111
    },
    {
      "char": "p",
      "code": 112
    },
    {
      "char": "q",
      "code": 113
    },
    {
      "char": "r",
      "code": 114
    },
    {
      "char": "s",
      "code": 115
    },
    {
      "char": "t",
      "code": 116
    },
    {
      "char": "u",
      "code": 117
    },
    {
      "char": "v",
      "code": 118
    },
    {
      "char": "w",
      "code": 119
    },
    {
      "char": "x",
      "code": 120
    },
    {
      "char": "y",
      "code": 121
    },
    {
      "char": "z",
      "code": 122
    },
    {
      "char": " ",
      "code": 32
    },
    {
      "char": "A",
      "code": 65
    },
    {
      "char": "B",
      "code": 66
    },
    {
      "char": "C",
      "code": 67
    },
    {
      "char": "D",
      "code": 68
    },
    {
      "char": "E",
      "code": 69
    },
    {
      "char": "F",
      "code": 70
    },
    {
      "char": "G",
      "code": 71
    },
    {
      "char": "H",
      "code": 72
    },
    {
      "char": "I",
      "code": 73
    },
    {
      "char": "J",
      "code": 74
    },
    {
      "char": "K",
      "code": 75
    },
    {
      "char": "L",
      "code": 76
    },
    {
      "char": "M",
      "code": 77
    },
    {
      "char": "N",
      "code": 78
    },
    {
      "char": "O",
      "code": 79
    },
    {
      "char": "P",
      "code": 80
    },
    {
      "char": "Q",
      "code": 81
    },
    {
      "char": "R",
      "code": 82
    },
    {
      "char": "S",
      "code": 83
    },
    {
      "char": "T",
      "code": 84
    },
    {
      "char": "U",
      "code": 85
    },
    {
      "char": "V",
      "code": 86
    },
    {
      "char": "W",
      "code": 87
    },
    {
      "char": "X",
      "code": 88
    },
    {
      "char": "Y",
      "code": 89
    },
    {
      "char": "Z",
      "code": 90
    },
    {
      "char": "0",
      "code": 48
    },
    {
      "char": "1",
      "code": 49
    },
    {
      "char": "2",
      "code": 50
    },
    {
      "char": "3",
      "code": 51
    },
    {
      "char": "4",
      "code": 52
    },
    {
      "char": "5",
      "code": 53
    },
    {
      "char": "6",
      "code": 54
    },
    {
      "char": "7",
      "code": 55
    },
    {
      "char": "8",
      "code": 56
    },
    {
      "char": "9",
      "code": 57
    },
    {
      "char": "!",
      "code": 33
    },
    {
      "char": "@",
      "code": 64
    },
    {
      "char": "#",
      "code": 35
    },
    {
      "char": "$",
      "code": 36
    },
    {
      "char": "%",
      "code": 37
    },
    {
      "char": "^",
      "code": 94
    },
    {
      "char": "&",
      "code": 38
    },
    {
      "char": "*",
      "code": 42
    },
    {
      "char": "(",
      "code": 40
    },
    {
      "char": ")",
      "code": 41
    },
    {
      "char": "_",
      "code": 95
    },
    {
      "char": "+",
      "code": 43
    },
    {
      "char": ".",
      "code": 46
    },
    {
      "char": "?",
      "code": 63
    },
    {
      "char": "\"",
      "code": 34
    },
    {
      "char": "'",
      "code": 39
    },
    {
      "char": ";",
      "code": 59
    },
    {
      "char": "چ",
      "code": 1670
    },
    {
      "char": "ج",
      "code": 1580
    },
    {
      "char": "ح",
      "code": 1581
    },
    {
      "char": "خ",
      "code": 1582
    },
    {
      "char": "ه",
      "code": 1607
    },
    {
      "char": "ع",
      "code": 1593
    },
    {
      "char": "غ",
      "code": 1594
    },
    {
      "char": "ف",
      "code": 1601
    },
    {
      "char": "ق",
      "code": 1602
    },
    {
      "char": "ث",
      "code": 1579
    },
    {
      "char": "ص",
      "code": 1589
    },
    {
      "char": "ض",
      "code": 1590
    },
    {
      "char": "گ",
      "code": 1711
    },
    {
      "char": "ک",
      "code": 1705
    },
    {
      "char": "م",
      "code": 1605
    },
    {
      "char": "ن",
      "code": 1606
    },
    {
      "char": "ت",
      "code": 1578
    },
    {
      "char": "ا",
      "code": 1575
    },
    {
      "char": "ل",
      "code": 1604
    },
    {
      "char": "ب",
      "code": 1576
    },
    {
      "char": "ی",
      "code": 1740
    },
    {
      "char": "س",
      "code": 1587
    },
    {
      "char": "ش",
      "code": 1588
    },
    {
      "char": "ئ",
      "code": 1574
    },
    {
      "char": "د",
      "code": 1583
    },
    {
      "char": "ذ",
      "code": 1584
    },
    {
      "char": "ر",
      "code": 1585
    },
    {
      "char": "ز",
      "code": 1586
    },
    {
      "char": "ط",
      "code": 1591
    },
    {
      "char": "ظ",
      "code": 1592
    },
    {
      "char": "ؤ",
      "code": 1572
    },
    {
      "char": "ژ",
      "code": 1688
    },
    {
      "char": "ي",
      "code": 1610
    },
    {
      "char": "ة",
      "code": 1577
    },
    {
      "char": "ؤ",
      "code": 1572
    },
    {
      "char": "؟",
      "code": 1567
    },
    {
      "char": "پ",
      "code": 1662
    },
    {
      "char": "و",
      "code": 1608
    },
    {
      "char": "-",
      "code": 45
    },
    {
      "char": "🤣",
      "code": 55358
    },
    {
      "char": "😆",
      "code": 55357
    },
    {
      "char": "😭",
      "code": 55357
    },
    {
      "char": "😜",
      "code": 55357
    }
  ]



  function encrypt(text) {
    // console.log("Encrypting", text, MASTERPASSWORD, SALTSEED)
    let cypher = '';
    let c = 0;
    for (let ch of text) {
      let chCode = ch.charCodeAt(0);
      let passChCode1 = MASTERPASSWORD.charCodeAt(c);
      let passChCode2 = MASTERPASSWORD.charCodeAt(MASTERPASSWORD.length - 1 - c);
      let multp = passChCode1 * passChCode2;
      const salt = Number(SALTSEED[c % 6])
      let temp = Number(chCode + multp + salt).toString(16);
      // console.log("temp", temp)
      cypher += temp + " ";
      c++;
      if (c == MASTERPASSWORD.length) c = 0;
    }
    return btoa(cypher);
  }

  function decrypt(cyph) {
    // console.log("Decrypting", cyph, MASTERPASSWORD, SALTSEED)
    if (!cyph || !cyph.length) return;
    cyph = atob(cyph)
    let visible = '';
    let c = 0;
    const list = cyph.split(" ");
    for (let char of list) {
      if (char == '') continue
      const salt = Number(SALTSEED[c % 6])
      let passChCode1 = MASTERPASSWORD.charCodeAt(c);
      let passChCode2 = MASTERPASSWORD.charCodeAt(MASTERPASSWORD.length - 1 - c);
      let multp = passChCode1 * passChCode2;
      const dec = parseInt(char, 16);
      const withoutSalt = dec - salt;
      const finalCharCode = withoutSalt - multp;
      const CH = ASCII.find((x) => x.code === finalCharCode);
      if (CH && CH.char) visible += CH.char;
      else throw Error("Invalid Cypher or Text")
      c++;
      if (c == MASTERPASSWORD.length) c = 0;
    }
    return visible;
  }

});
