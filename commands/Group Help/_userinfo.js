/*CMD
  command: /userinfo
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Group Help
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.sendMessage({
  text:
    "<b>⫘⫘ ʏᴏᴜʀ ɪɴғᴏʀᴍᴀᴛɪᴏɴ ⫘⫘</b>\n╭──────────.★..─╮\n" +
    "├ <b>ᴜsᴇʀ ɪᴅ:</b> <code>" +
    user.telegramid +
    "</code>\n" +
    "├ <b>ᴜsᴇʀɴᴀᴍᴇ:</b> @" +
    user.username +
    "\n" +
    "├ <b>ғɪʀsᴛ ɴᴀᴍᴇ:</b> " +
    user.first_name +
    "\n" +
    (user.last_name ? "├ <b>ʟᴀsᴛ ɴᴀᴍᴇ:</b> " + user.last_name + "\n" : "") +
    "├ <b>ᴜsᴇʀ ᴘʀᴏғɪʟᴇ:</b> <a href='tg://user?id=" +
    user.telegramid +
    "'>vɪᴇᴡ ᴘʀᴏғɪʟᴇ</a>\n" +
    "├ <b>ᴄʜᴀᴛ ɪᴅ:</b> <code>" +
    request.chat.id +
    "</code>\n" +
    "├ <b>ᴍᴇssᴀɢᴇ ɪᴅ:</b> <code>" +
    request.message_id +
    "</code>\n" +
    "├ <a href='https://t.me/" +
    request.chat.username +
    "/" +
    request.message_id +
    "'> ❰ sᴀvᴇ ᴍᴇssᴀɢᴇs  ❱</a>\n" +
    (request.reply_to_message
      ? "├ <b>ʀᴇᴘʟɪᴇᴅ ᴜsᴇʀ ɪᴅ:</b> <code>" +
        request.reply_to_message.from.id +
        "</code>\n" +
        "├ <b>ʀᴇᴘʟɪᴇᴅ ᴜsᴇʀɴᴀᴍᴇ:</b> @" +
        request.reply_to_message.from.username +
        "\n"
      : "") +
    (user.telegramid === 5572081489
      ? "╰─..★.──────────╯\n" +
        "╭ ᴏᴡɴᴇʀ ɪᴅ: <code>5572081489</code>\n╰ ʙᴏᴛ ᴏᴡɴᴇʀ: <a href='https://t.me/Shineii86'>❰ 𝐒нιиει ❱ ᵠˣ</a> \n"
      : "════════════════════════\n"),
  parse_mode: "HTML",
  disable_web_page_preview: true,
  reply_to_message_id: request.message_id
})
