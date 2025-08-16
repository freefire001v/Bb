/*CMD
  command: 💝 Bonus
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Extra

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /bonus
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var bon = Bot.getProperty("bon_in")
var bn = Bot.getProperty("Daily_Bon")
if (bn == "✅") {
  function canRun() {
    var last_run_at = User.getProperty("last_run_at")
    if (!last_run_at) {
      return true
    }

    var minutes = (Date.now() - last_run_at) / 1000 / 60

    var minutes_in_day = 24 * 60
    var next = minutes_in_day - minutes
    var wait_hours = Math.floor(next / 60)
    next -= wait_hours * 60
    var wait_minutes = Math.floor(next)
    var seconds = Math.floor((next - wait_minutes) * 60)
    if (minutes < minutes_in_day) {
      Bot.sendMessage("⛔_ You Already Recieved Bonus in Last 24 Hours_")
      return
    }
    return true
  }

  if (!canRun()) {
    return
  }
  User.setProperty("last_run_at", Date.now(), "integer")
  let balance = Libs.ResourcesLib.userRes("balance")
  let cur = Bot.getProperty("cur")
  balance.add(+bon)
  Bot.sendMessage(
    "*🎁 Congrats , you Received " +
      bon +
      " " +
      cur +
      "*\n\n🔍 Check Back After 24 Hours!\n\n*🔔 I'll Notify You After 24 Hours For Claim Bonus*"
  )
  Bot.run({
    command: "/bonready",
    run_after: 86400
  })
  var rn = Libs.Random.randomInt(0.1, 5)
  const level = Libs.ResourcesLib.userRes("level")
  level.add(rn)
} else {
  Bot.sendMessage("*🚯 Bonus Has Been Currently Disabled..*")
}

