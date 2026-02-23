import express from "express";
import dotenv from 'dotenv';
import BP from "body-parser";
import fs from 'node:fs';

const { json, text, raw } = BP;
dotenv.config();

const app = express();
app.use(json(), text());
app.use(express.static('./public'));

app.listen(80, (err) => {
  if (err) console.log("ERROR", err);
  console.log("server is up on 80");
});

let messages = [];

function loadMessages() {
  console.log("Loading messages from DB...")
  const data = fs.readFileSync('./db/messages.json');
  const jsoned = JSON.parse(data);
  messages = jsoned;
}

function saveMessages() {
  console.log("Saving messages to DB...")
  const savingmessages = [...messages]
  fs.writeFileSync('./db/messages.json', JSON.stringify(savingmessages, null, 2));
}

app.post('/send', (req, res) => {
  const msg = JSON.parse(req.body);
  console.log(" new message ", msg)
  messages.push(msg);
  res.send({ ok: true, msg: "Message Sent" });
})

app.get('/history', (req, res) => {
  res.send({ ok: true, messages });
});

app.post("/last", (req, res) => {
  const { lastId } = JSON.parse(req.body);
  let index = messages.map(m => m.id).indexOf(lastId);
  if (index < 0) return res.send({ ok: true, messages: [] });
  const newOnes = messages.slice(index + 1);
  return res.send({ ok: true, messages: newOnes });
})


setInterval(() => {
  saveMessages()
}, 60 * 1000)

loadMessages();
