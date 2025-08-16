/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var ads = Bot.getProperty("Ads System") ? Bot.getProperty("Ads System") : []

if (!ads.includes(user.telegramid)) {
  ads.push(user.telegramid)
  Bot.setProperty("Ads System", ads, "json")
}
//Put In /start BJ's On The Top
if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}

if (typeof params === "string" && params.includes("~")) {
  Bot.runCommand("/handel_next " + params)
  return
}
if (typeof params === "string" && params.includes("claim")) {
  Bot.runCommand("/claim")
  return
}
if (typeof params === "string" && params.includes("redeem=")) {
  Bot.runCommand("/redeem " + params)
  return
}

var key = Bot.getProperty("Chan")
var a = Bot.getProperty("adminID")
if (!a) {
  Bot.setProperty("adminID", chat.chatid)
  Bot.setProperty("admin_chat", chat.chatid)
  Bot.setProperty("maintenance", "❌")
  Bot.setProperty("Seller_Panel", "❌")
  Bot.setProperty("dp_st", "❌")
  Bot.setProperty("Captcha", "❌")
  Bot.setProperty("Daily_Bon", "❌")
  Bot.setProperty("Store_st", "❌")
  Bot.setProperty("pro", "❌")
  Bot.setProperty("premium", "❌")
  Bot.sendMessage(
    "🧑‍💻 *Successfully Login As An Admin With* " + chat.chatid + " *ID.*"
  )
}

var broadcast = Bot.getProperty("Broadcast") ? Bot.getProperty("Broadcast") : []

if (!broadcast.includes(user.telegramid)) {
  broadcast.push(user.telegramid)
  Bot.setProperty("Broadcast", broadcast, "json")
}

var key = Bot.getProperty("Chan")
var id = user.telegramid

Api.getChatMember({
  chat_id: key,
  user_id: id,
  on_result: "/isjoined"
})

Bot.setProperty("Chat" + user.telegramid, chat, "json")

var adm = Bot.getProperty("admin_chat")
if (user.username != undefined) {
  var hh = "[@" + user.username + "]"
} else {
  var hh = ""
}

function touchingOwnLink() {
  Bot.sendMessage("*❌ Stop Clicking Your Own Link*")
}

function attractedByUser(refUser) {
User.setProperty("Bot1",user.telegrsmid)
  var rf = Bot.getProperty("reffer_al" + refUser.telegramid, "🔔")
  if (rf == "🔔") {
    Api.sendMessage({
      chat_id: refUser.telegramid,
      text:
        "<b>🔋 You Got a New </b><a href='tg://user?id=" +
        user.telegramid +
        "'>Referral</a> " +
        hh +
        "",
      parse_mode: "html",
      disable_web_page_preview: true
    })
    return
  }
}

function alreadyStarted() {}

var tracks = {
  onTouchOwnLink: touchingOwnLink,
  onAtractedByUser: attractedByUser,
  onAlreadyAttracted: alreadyStarted,
  linkPrefix: "User"
}

RefLib.track(tracks)

if (!User.getProperty("UserDone")) {
  User.setProperty("UserDone", true, "boolean")
  var stat = ResLib.anotherChatRes("status", "global")
  stat.add(1)
  Api.sendMessage({
    chat_id:5612915496, //admin telegram id here
    text:
      "➕ <b>New User Notification</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
      user.telegramid +
      "'>" +
      user.first_name +
      "</a> " +
      hh +
      "\n\n🆔<b> User ID :</b> <code>" +
      user.telegramid +
      "</code>\n\n🌝 <b>Total User's Count: " +
      stat.value() +
      "</b>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
}
const idstore = Bot.getProp("idstore",[]);
const done = User.getProp("done");
if (!done) {
  idstore.push(user.telegramid);
  Bot.setProp("idstore", idstore, "json");
  User.setProp("done", user.telegramid, "text")}
