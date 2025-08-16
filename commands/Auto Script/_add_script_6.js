/*CMD
  command: /add_script_6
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

if (message == "/null") {
  var mm = User.getProperty("mm")
  Api.deleteMessage({ message_id: request.message_id })
  var kunal = "https://i.ibb.co/KFm35K4/file-324.jpg"

  User.setProperty("file_photo", kunal, "string")
  Api.editMessageText({
    message_id: mm,
    text:
      "<b>💚 Choose Your Script Category, \n\n☄️ Available Categories:</>\n<code>Socialmedia</>\n<code>EditingApps</>\n<code>Games</>\n<code>Music</>\n<code>OTT</>\n<code>Video</>\n<code>Storage</>\n<code>Logo</>\n<code>Premium</>\n<code>Rare</>\n<code>APK</>\n<code>Free</>\n<code>Awesome</>\n<code>Tools</>\n<code>Booster</>\n<code>Crypto</>\n<code>Sketchware</>\n<code>Copy</>\n<code>Extinctions</>\n<code>Template</>\n<code>Hacking</>\n<code>Bypass</>\n<code>Mods</>\n<code>Invest</>\n<code>Social</>\n<code>Plugin</>\n<code>BJS</>\n<code>More</>\n<code>Extra</>\n<code>Others</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/add_script_7")
} else {
  var mm = User.getProperty("mm")
  Api.deleteMessage({ message_id: request.message_id })

  User.setProperty("file_photo", request.photo[0].file_id, "string")
  Api.editMessageText({
    message_id: mm,
    text:
      "<b>💚 Choose Your Script Category, \n\n☄️ Available Categories:</>\n<code>Socialmedia</>\n<code>EditingApps</>\n<code>Games</>\n<code>Music</>\n<code>OTT</>\n<code>Video</>\n<code>Storage</>\n<code>Logo</>\n<code>Premium</>\n<code>Rare</>\n<code>APK</>\n<code>Free</>\n<code>Awesome</>\n<code>Tools</>\n<code>Booster</>\n<code>Crypto</>\n<code>Sketchware</>\n<code>Copy</>\n<code>Extinctions</>\n<code>Template</>\n<code>Hacking</>\n<code>Bypass</>\n<code>Mods</>\n<code>Invest</>\n<code>Social</>\n<code>Plugin</>\n<code>BJS</>\n<code>More</>\n<code>Extra</>\n<code>Others</>",
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/add_script_7")
}
