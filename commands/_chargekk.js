/*CMD
  command: /chargekk
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("adminID", chat.chatid)
  Bot.setProperty("admin_chat", chat.chatid)
  Bot.setProperty("maintenance", "❌")
  Bot.setProperty("Seller_Panel", "❌")
  Bot.setProperty("dp_st", "❌")
  Bot.setProperty("Captcha", "❌")
  Bot.setProperty("Daily_Bon", "❌")
  Bot.setProperty("Store_st", "❌")
  Bot.sendMessage(
    "🧑‍💻 *Successfully Login As An Admin With* `" + chat.chatid + "` *ID.*"
  )
