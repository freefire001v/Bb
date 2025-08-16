/*CMD
  command: /sab_file_yaha_hai_?
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🔒 premium, 📢 socialmedia, 🎮 games, 🎞️ video, 🎬 ott, 🎶 music, 🔥 editingapps, 🖼 others, ➕ more, 🗄️ storage
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}

var yy = params.split("#-#-#")
var nam = yy[0]
var id = nam
var bac = yy[1]
var str = Bot.getProperty("Store_st")
if (str == "✅") {
  var st = Bot.getProperty("Status" + id)
  var oke = message.split(" ")
  var sara = oke[1]
  var all = Bot.getProperty("File" + sara)
  if (!all) {
    Bot.sendMessage("*🏪 No Script Available At This Section*")
    return
  }
  for (var index in all) {
    var id = all[index].added
    var ff = Bot.getProperty("Uploaded" + id)
    if (!ff) {
      return
    }
    var size = ff.file_size
    var ext = ff.file_ext
    var name = ff.file_name
    var prc = ff.file_prc
    var fix = ff.file_fixed
    var og = size / 1024
    var og2 = og.toFixed(2)
    var og1 = og2 / 1024
    var oo = og1.toFixed(2)
    var des = ff.file_des
    var photo = ff.file_photo
    var cat = ff.file_cat
    var ddd = (prc / fix) * 100
    var dd = 100 - ddd
    var cur = Bot.getProperty("cur")
    var adm = Bot.getProperty("adminID")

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
    var link =
      "https://t.me/" + bot.name + "?start=" + id + "~" + user.telegramid

    var thxt = `<b>📚 Script Name:</> <i>${name}</>

<b>🎐 Script Size:</> ${oo} <b>MB</>

🪭<b> File Extension:</> ${ext}

💵<b> Price:</> ${cst} 

📜<b> Script Info:</> <i>${des}</>

<b>🔗 Commission Link:</> <code>${link}</>`

    if (adm == user.telegramid) {
      var but = [
        [
          { text: "✒️ Edit Name", callback_data: "/name " + id + "-Raushan" },
          {
            text: "✍ Edit Description",
            callback_data: "/des " + id + "-Raushan"
          }
        ],
        [
          { text: "🖊 Edit Photo", callback_data: "/photo " + id + "-Raushan" },
          {
            text: "✡ Status ->>" + st,
            callback_data: "/status " + id + "#-#-#" + bac
          }
        ],
        [
          {
            text: "🗑 Delete Script",
            callback_data: "/delete " + id + "#-#-#" + bac
          }
        ],
        [
          {
            text: "✅ Buy Now",
            callback_data: "/bot-buy2004 " + id + "-" + user.telegramid
          }
        ]
      ]
    } else {
      var but = [
        [
          {
            text: "✅ Buy Now",
            callback_data: "/bot-buy2004 " + id + "-" + user.telegramid
          },
          { text: "🛒 Add to Cart", callback_data: "/addcart " + id }
        ]
      ]
    }
    if (!photo || photo == null) {
      Api.sendMessage({
        text: thxt,
        parse_mode: "html",
        disable_web_page_preview: true,
        reply_markup: { inline_keyboard: but }
      })
    } else {
      Api.sendPhoto({
        photo: photo,
        caption: thxt,
        parse_mode: "html",
        disable_web_page_preview: true,
        reply_markup: { inline_keyboard: but }
      })
    }
  }
} else {
  Bot.sendMessage("*🚯 Store Has Been Currently Disabled..*")
}

