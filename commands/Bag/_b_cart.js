/*CMD
  command: /b_cart
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Bag

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var fullCart = User.getProperty("ScriptsCart")
//Bot.sendMessage(fullBag)

var s = Libs.ResourcesLib.userRes("Cartitems")
var ism = Libs.ResourcesLib.userRes("Cartbitems").value()
var iss = s.value() - ism //Libs.ResourcesLib.userRes("bagcitems")
//   .value()

if (!fullCart) {
  Bot.sendMessage(
    "📚* Your Cart is Empty!! *\nClick *🛒Add to Cart* Button below item to Add in Your Cart."
  )
} else if (fullCart == "") {
  Bot.sendMessage(
    "📚 *Your Cart is Empty!! *\nClick *🛒Add to Cart* Button below item to Add in Your Cart."
  )
} else
  for (var index in fullCart) {
    var info = fullCart[index].name

    var ff = Bot.getProperty("Uploaded" + info)
    var size = ff.file_size
    var ext = ff.file_ext
    var name = ff.file_name
    var prc = ff.file_prc
    var fix = ff.file_fixed
    var des = ff.file_des
    var photo = ff.file_photo
    var cat = ff.file_cat
    var ddd = (prc / fix) * 100
    var dd = 100 - ddd
    var cur = Bot.getProperty("cur")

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
    var thxt = `<b>📚 Script Name:</> <i>${name}</>

<b>🎐 Script Size:</> ${size} <b>KB</>

🪭<b> File Extension:</> ${ext}

💵<b> Price:</> ${cst} 

📜<b> Script Info:</> <i>${des}</>`

    var but = [
      [
        { text: "✅ Buy Now", callback_data: "/bot-buy2004 " + info },
        { text: "❎ Remove To Cart", callback_data: "/rc_cart " + info }
      ]
    ]

    if (!photo || photo == "null") {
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

