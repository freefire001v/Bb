/*CMD
  command: /set_profile#2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (message == "/default") {
  Bot.sendMessage("*➡️ Profile Pic Successfully Updated*")
  User.setProperty(
    "profile",
    "https://telegra.ph/file/48fffc0cc25e2cf093e17.jpg"
  )
  Bot.runCommand("/account")
  return
}
if (message == "/profile_pic") {
  User.setProperty("profile", "t.me/" + user.username + "")
  Bot.sendMessage("*➡️ Profile Pic Successfully Updated*")

  Bot.runCommand("/account")
  return
}

if (request.photo) {
  User.setProperty("profile", request.photo[0].file_id)
  //Api.sendPhoto({photo:request.photo[0].file_id})
  Bot.sendMessage("*➡️ Profile Pic Successfully Updated*")

  Bot.runCommand("/account")
  return
}

