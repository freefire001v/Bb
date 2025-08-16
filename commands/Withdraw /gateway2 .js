/*CMD
  command: gateway2 
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Withdraw 
  answer: 
  keyboard: 
  aliases: 🏖 𝐂𝐎𝐍𝐅𝐈𝐑𝐌
  group: 
CMD*/

let balance = Libs.ResourcesLib.userRes("balance")
let withdrawn = Libs.ResourcesLib.userRes("withdrawn")
var userPayment = Libs.ResourcesLib.anotherChatRes("userpayment", "global")

var user_link = Libs.commonLib.getLinkFor(user)
var twithdrawn = Bot.getProperty("totalWithdrawn")
twithdrawn = parseFloat(twithdrawn)
var lib = Libs.ReferralLib
var refList = lib.currentUser.refList.get()
var wallet = User.getProperty("wallet")
var withamount = User.getProperty("withamount")
var am = User.getProperty("am")
var userwith = Libs.ResourcesLib.userRes("userwith")
userPayment.add(+withamount)


if (message == "🏖 𝐂𝐎𝐍𝐅𝐈𝐑𝐌") {
  if (withamount < 10) {
    Bot.sendMessage("_❌ 𝐌𝐈𝐍𝐈𝐌𝐔𝐌 𝐖𝐈𝐓𝐇𝐃𝐑𝐀𝐖  10 ₹_")
    Bot.runCommand("M")
  } else {
    if (withamount > balance.value()) {
      Bot.sendMessage("_❌ 𝐘𝐎𝐔 𝐃𝐎𝐍'𝐓 𝐇𝐀𝐕𝐄 𝐄𝐍𝐎𝐔𝐆𝐇 𝐁𝐀𝐋𝐀𝐍𝐂𝐄")
      Bot.runCommand("M")
     } else {


// Edit Your Credentials Details

/*var mid = "B2B3D8FEC3868C7B"
  var mkey = "B56DC5CA2C83AD79A57D4B7BFBABF"
  var sid = "jJtHwNwKgHnAMW3NoJzOgZ5Dw1jqhVSJ"
  var info = ""+bot.name+""
  var num = ""+wallet+""
  var amo = ""+am+""
//Bot.sendMessage(""+amo)
  var url =
    "https://job2all.xyz/api/index.php?mid="+mid+"&mkey="+mkey+"&guid="+sid+"&mob=" +
    num +
    "&amount=" +
    amo +
    "&info="+info+""

  HTTP.post({
    url: url,
    success: "Done",
    body: { number: num, amount: amo }
  })
*/


      Bot.sendMessage("*🚀 𝐏𝐑𝐎𝐂𝐄𝐒𝐒𝐈𝐍𝐆...*")
      Bot.sendMessage("*✅𝐍𝐄𝐖 𝐖𝐈𝐓𝐇𝐃𝐑𝐀𝐖𝐀𝐋 𝐏𝐑𝐎𝐂𝐄𝐒𝐒Ing! ⚡️ \n🔭 𝐒𝐄𝐍𝐓 𝐓𝐎 : " +
          wallet +
          "\n💰 𝐀𝐌𝐎𝐔𝐍𝐓 : " +
          withamount +
          "𝐑𝐒\n🤖 Bot : @" +
         bot.name +
          "*")
      

      balance.add(-withamount)
      userwith.add(+withamount)

var num = User.getProperty("wallet")
var msg = " "+num.slice(0,4)+"••••"+num.slice(8,10)+""


      Api.sendMessage({
        chat_id:5612915496,
        text:
          "*🌸🌼𝐍𝐄𝐖 𝐖𝐈𝐓𝐇𝐃𝐑𝐀𝐖𝐀𝐋 𝐒𝐔𝐂𝐄𝐒𝐒𝐅𝐔𝐋 𝐃𝐎𝐍𝐄🌼🌸\n\n▪️ 𝐒𝐓𝐀𝐓𝐔𝐒 = 𝐏𝐀𝐈𝐃\n▪️ 𝐍𝐀𝐌𝐄 = * ["+user.first_name+"](tg://user?id="+user.telegramid+")\n*▪️ 𝐔𝐒𝐄𝐑 =* " +
          user_link +
          "*\n▪️ 𝐔𝐒𝐄𝐑 𝐈𝐃 = " +
          user.telegramid +
          "\n▪️ 𝐀𝐌𝐎𝐔𝐍𝐓 = " +
          withamount +
          "\n\n💳 𝐖𝐀𝐋𝐋𝐄𝐓 = " +
          msg +
          "\n\n🤖 𝐁𝐎𝐓 = @" +
          bot.name +
          "*",
        parse_mode: "markdown"
      })

Api.sendMessage({
        chat_id:-1002228584598,
        text:
          "*🌸🌼𝐍𝐄𝐖 𝐖𝐈𝐓𝐇𝐃𝐑𝐀𝐖𝐀𝐋 𝐒𝐔𝐂𝐄𝐒𝐒𝐅𝐔𝐋 𝐃𝐎𝐍𝐄🌼🌸\n\n▪️ 𝐒𝐓𝐀𝐓𝐔𝐒 = 𝐏𝐀𝐈𝐃\n▪️ 𝐍𝐀𝐌𝐄 = * ["+user.first_name+"](tg://user?id="+user.telegramid+")\n*▪️ 𝐔𝐒𝐄𝐑 =* " +
          user_link +
          "*\n▪️ 𝐔𝐒𝐄𝐑 𝐈𝐃 = " +
          user.telegramid +
          "\n▪️ 𝐀𝐌𝐎𝐔𝐍𝐓 = " +
          withamount +
          "\n\n💳 𝐖𝐀𝐋𝐋𝐄𝐓 = " +
          num +
          "\n\n🤖 𝐁𝐎𝐓 = @" +
          bot.name +
          "*",
        parse_mode: "markdown"
      })
      Bot.runCommand("M")
    }
  }
} else if (message == "❌ 𝐂𝐀𝐍𝐂𝐄𝐋") {
  Bot.sendMessage("⚡️ 𝐏𝐀𝐘𝐌𝐄𝐍𝐓 𝐂𝐀𝐍𝐂𝐄𝐋𝐋𝐄𝐃 !!")
  Bot.runCommand("op")
}
User.setProperty("last_withdraw", Date.now(), "integer");
