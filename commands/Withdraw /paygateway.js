/*CMD
  command: paygateway
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Withdraw 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (message >="10" || message >="10") {
  let balance = Libs.ResourcesLib.userRes("balance")
  let withdrawn = Libs.ResourcesLib.userRes("withdrawn")

  var stat = Bot.getProperty("" + user.telegramid + "")

  if (stat == "ban") {
    Bot.sendMessage("*You're Ban*")
  } else {
    var userPayment = Libs.ResourcesLib.anotherChatRes("userpayment", "global")
    userPayment.add(+message)
    var twithdrawn = Bot.getProperty("totalWithdrawn")
    withdrawn = parseFloat(withdrawn)
    var lib = Libs.ReferralLib
    var refList = lib.currentUser.refList.get()
    var wallet = User.getProperty("wallet")
    var withamount = User.getProperty("withamount")

    function isNumeric(n) {
      return !isNaN(parseFloat(n)) && isFinite(n)
    }
    var value = message
    if (!isNumeric(value)) {
      Bot.sendMessage("*⚠️ Please Enter in Numbers !*", {
        is_reply: true
      })
      Bot.runCommand("🤩 Withdraw")
      return
    } else {
      User.setProperty("am", message, "integer")

      Bot.sendKeyboard(
        "🏖 𝐂𝐎𝐍𝐅𝐈𝐑𝐌,❌ 𝐂𝐀𝐍𝐂𝐄𝐋",
        "*🚧 𝐂𝐎𝐍𝐅𝐈𝐑𝐌𝐍𝐀𝐓𝐈𝐎𝐍 : 🚧\n\n 🎁 UPI ID : *" +
          wallet +
          "\n*💰 𝐀𝐌𝐎𝐔𝐍𝐓 : *" +
          message +
          " (𝐅𝐄𝐄 𝐍𝐔𝐋𝐋)\n\n" +
          "*⚡️ 𝐂𝐎𝐍𝐅𝐈𝐑𝐌 𝐘𝐎𝐔𝐑 𝐏𝐀𝐘𝐌𝐄𝐍𝐓 𝐂𝐋𝐈𝐂𝐊 𝐎𝐍 𝐂𝐎𝐍𝐅𝐈𝐑𝐌*"
      )
      var withamount = User.setProperty("withamount", message, "integer")
      Bot.runCommand("gateway2")
    }
  }
} else {
  Bot.sendMessage("*⚠️ Minimum Withdraw amount is 10!!*", { is_reply: true })
  Bot.runCommand("🤩 Withdraw")
  return
}

