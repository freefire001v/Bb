/*CMD
  command: /add_script_7
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
User.setProperty("file_cat", message)
var id = User.getProperty("file_id")
var size = User.getProperty("file_size")
var og = size / 1024
var og2 = og.toFixed(2)
var og1 = og2 / 1024
var oo = og1.toFixed(2)
var ext = User.getProperty("file_extension")
var name = User.getProperty("file_name")
var prc = User.getProperty("file_mrp")
var des = User.getProperty("file_des")
var photo = User.getProperty("file_photo")
var cat = User.getProperty("file_cat")
var adm = Bot.getProperty("adminID")
var cur = Bot.getProperty("cur")
var mm = User.getProperty("mm")
var rr = generateCaptchaText(5)
var fiel =
  id +
  "#$#" +
  size +
  "#$#" +
  ext +
  "#$#" +
  name +
  "#$#" +
  prc +
  "#$#" +
  des +
  "#$#" +
  photo +
  "#$#" +
  cat +
  "#$#" +
  chat.chatid
Bot.setProperty(rr, fiel)
function thro() {
  if (!photo || photo == null) {
    Api.sendMessage({ chat_id: adm, text: "Photo Not Available" })
  } else {
    Api.sendPhoto({ chat_id: adm, photo: photo })
  }
  var inff =
    "<a href='tg://user?id=" + user.telegramid + "'>" + user.first_name + "</a>"
  var inl = [
    [
      { text: "✅ Approved", callback_data: "/approved " + rr },
      { text: "❌ Rejecte", callback_data: "/reject " + rr }
    ]
  ]
  Api.sendDocument({
    chat_id: adm,
    document: id,
    caption: `<b>• File Size:</> ${oo} <b>MB</>
    
• <b>File Extension:</> ${ext}
    
• <b>File Title:</> ${name}
    
• <b>File Price:</> ${prc} ${cur}
    
• <b>File Category:</> ${cat}

• <b>File Admin:</> ${inff} [<code>${chat.chatid}</>]
   
• <b>Description:</> ${des}`,
    parse_mode: "html",
    reply_markup: { inline_keyboard: inl }
  })
  Api.editMessageText({
    message_id: mm,
    text:
      "<b>🎉 Congratulations,</>\n<i>Your Script Has Been Under Review. Wait For Admin Review</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
}
var m = message
if (m == "Socialmedia") {
  thro()
  return
}
if (m == "Games") {
  thro()
  return
}
if (m == "EditingApps") {
  thro()
  return
}
if (m == "Music") {
  thro()
  return
}
if (m == "Video") {
  thro()
  return
}
if (m == "OTT") {
  thro()
  return
}
if (m == "Storage") {
  thro()
  return
}
if (m == "Logo") {
  thro()
  return
}
if (m == "Premium") {
  thro()
  return
}
if (m == "Rare") {
  thro()
  return
}
if (m == "APK") {
  thro()
  return
}
if (m == "Free") {
  thro()
  return
}
if (m == "Awesome") {
  thro()
  return
}
if (m == "Tools") {
  thro()
  return
}
if (m == "Booster") {
  thro()
  return
}
if (m == "Crypto") {
  thro()
  return
}
if (m == "Sketchware") {
  thro()
  return
}
if (m == "Copy") {
  thro()
  return
}
if (m == "Extinctions") {
  thro()
  return
}
if (m == "Template") {
  thro()
  return
}
if (m == "Hacking") {
  thro()
  return
}
if (m == "Bypass") {
  thro()
  return
}
if (m == "Modes") {
  thro()
  return
}
if (m == "Invest") {
  thro()
  return
}
if (m == "Social") {
  thro()
  return
}
if (m == "More") {
  thro()
  return
}
if (m == "Extra") {
  thro()
  return
}
if (m == "Others") {
  thro()
  return
}
if (m == "Mods") {
  thro()
  return
}
if (m == "Plugin") {
  thro()
  return
}
if (m == "BJS") {
  thro()
  return
}
Api.editMessageText({
  message_id: mm,
  text:
    "<b>❌ Please pick From the options Below .</>\n<i>➡️ Please Enter Again Your Script Category.</>",
  parse_mode: "html",
  disable_web_page_preview: true
})
Bot.runCommand("/add_script_7")

