/*CMD
  command: /fixed_com24
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Fixed
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var amount = options.amount
var name = options.name
var id = options.id
var am = (amount * 2) 
var amo = am + parseInt(amount)
var cur = Bot.getProperty("cur")
var bal = Libs.ResourcesLib.anotherUserRes("balance", id)

var tt = `🥳 *Congratulations*,Your Fixed Amount Has Been Broken Today.

💰 *Amount:* ${amount} *${cur}*

💸* Balance Added:* ${am} *${cur}*`

bal.add(+amo)
Bot.sendMessage(tt)

