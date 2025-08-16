/*CMD
  command: /maildetail
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Userdetailstomail
  answer: Send me your Gmail address to send your details
  keyboard: 
  aliases: 
  group: 
CMD*/

let free = new Date().toLocaleString("en-US", {
  timeZone: "Asia/kolkata"
})
var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
var tm = Libs.DateTimeFormat.format(free, "h:MM:ss T")
var balance = Libs.ResourcesLib.userRes("balance")
let sc = Libs.Random.randomInt(100, 900)
var s = Libs.ResourcesLib.userRes("Cartitems")
var refList = RefLib.getRefList()
HTTP.post({
  url: "https://gmailapi.vercel.app",
  success: "onsuccess",
  body: {
    sender: "perfectcoders2024@gmail.com",
    password: "pqhy tnxe nfot roaj",
    recipient: message,
    subject: "Your Telegram Details @Mod_Apps_MP_BOT",
    message:
      "<i>🌟 Hey, Your Details Can be Seen Below</i><br><b>🪪 Telegram ID :</b> " +
      user.telegramid +
      "<br><b>🌷Telegram Name :</b> " +
      user.first_name +
      "" +
      user.last_name +
      " <br><b>🌹Telegram UserName :</b> @" +
      user.username +
      "<br><b>💵 Balance :</b>" +
      balance.value() +
      "<br><b>🛒 Item in Cart :</b> " +
      s.value() +
      "<br><b>😅 Refer:</b>" +
      RefLib.getRefCount() +
      "Users" +
      "<br><b>🔰 Message Generated for @mod_apps_mp_bot</b>" +
      "<br><b>📚 App Sold in Bot:</b> " +
      sc +
      "<br><b> 📅 DATE :</b>" +
      dt + 
      "<br><b>⌚️ TIME :</b>" +
      tm +"m"}})
Bot.sendMessage("Details Has Sent to " + message)

