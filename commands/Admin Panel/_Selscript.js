/*CMD
  command: /Selscript
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var yy = params.split("#-#-#")
var nam = yy[0]
var bac = yy[1]
var id = nam
var ff = Bot.getProperty("Uploaded" + nam)
var size = ff.file_size
var ext = ff.file_ext
var name = ff.file_name
var prc = ff.file_prc
var fix = ff.file_fixed
var des = ff.file_des
var photo = ff.file_photo
var cat = ff.file_cat
var admin = ff.file_admin
var ddd = (prc / fix) * 100
var dd = 100 - ddd
var cur = Bot.getProperty("cur")
var st = Bot.getProperty("Status" + id)
if (st == "On") {
  var st = "✅"
} else {
  var st = "❌"
}
if (prc == 0 || prc < 0.001) {
  var cst = "<b>Free</>"
} else {
  if (fix == prc || fix < prc) {
    var cst = "<i> " + prc + "</> <b>" + cur + "</>"
  } else {
    var cst =
      "<s>" +
      fix +
      "</> <i>" +
      prc +
      "</> <b>" +
      cur +
      "\n➡️ [ " +
      dd.toFixed(1) +
      "% Off On This Script ]</>"
  }
}
var up = "<a href= 'tg://user?id=" + admin + "'>File Uploader</a>"
var tt = `<b>📚 Script Name:</> <i>${name}</>

<b>🎐 Script Size:</> ${size} <b>KB</>

🪭<b> File Extension:</> ${ext}

💵<b> Price:</> ${cst} 

🔭<b> Category:</> ${cat}

👨‍💻 <b>Admin:</> ${up}

📜<b> Script Info:</> <i>${des}</>`

var button = [
  [
    { text: "🖊 Edit Price", callback_data: "/price " + id + "-Edit-" + bac },
    { text: "✒️ Edit File", callback_data: "/edit_file " + id + "-Edit-" + bac }
  ],
  [
    { text: "✒️ Edit Name", callback_data: "/name " + id + "-Edit-" + bac },
    {
      text: "✍ Edit Description",
      callback_data: "/des " + id + "-Edit-" + bac
    }
  ],
  [
    { text: "🖊 Edit Photo", callback_data: "/photo " + id + "-Edit-" + bac },
    {
      text: "✡ Status ->>" + st,
      callback_data: "/statuss " + id + "#-#-#" + bac
    }
  ],
  [
    {
      text: "🔭 Edit Category",
      callback_data: "/category " + id + "-Edit-" + bac
    },
    { text: "🗑 Delete Script", callback_data: "/deletee " + id + "#-#-#" + bac }
  ],
  [{ text: "⬅️ Back", callback_data: "/setting_store " + bac }]
]
Api.editMessageText({
  message_id: User.getProperty("private"),
  text: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: button }
})

