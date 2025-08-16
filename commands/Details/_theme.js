/*CMD
  command: /theme
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Details

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var mes_id = request.message.message_id
if (params == 1) {
  Api.editMessageMedia({
    message_id: mes_id,
    media: {
      type: "photo",
      media: "https://t.me/ghgfhkkj/84",
      parse_mode: "markdown"
    },
    reply_markup: {
      inline_keyboard: [
        [
          { text: "▶️ Next", callback_data: "/theme 2" },
          { text: "✅ Set Theme", callback_data: "/settheme 1" }
        ],
        [{ text: "🔙 Back", callback_data: "/account" }]
      ]
    }
  })
  return
}
if (params == 2) {
  Api.editMessageMedia({
    message_id: mes_id,
    media: {
      type: "photo",
      media: "https://t.me/ghgfhkkj/83",
      parse_mode: "markdown"
    },
    reply_markup: {
      inline_keyboard: [
        [
          { text: "◀️ Previous", callback_data: "/theme 1" },
          { text: "▶️ Next", callback_data: "/theme 3" }
        ],
        [{ text: "✅ Set Theme", callback_data: "/settheme 2" }],
        [{ text: "🔙 Back", callback_data: "/account " }]
      ]
    }
  })
  return
}
if (params == 3) {
  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: "https://t.me/ghgfhkkj/84",
      parse_mode: "markdown"
    },
    reply_markup: {
      inline_keyboard: [
        [
          { text: "◀️ Previous", callback_data: "/theme 2" },
          { text: "▶️ Next", callback_data: "/theme 4" }
        ],
        [{ text: "✅ Set Theme", callback_data: "/settheme 3" }],
        [{ text: "🔙 Back", callback_data: "/account " }]
      ]
    }
  })
  return
}
if (params == 4) {
  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: "https://t.me/ghgfhkkj/85",
      parse_mode: "markdown"
    },
    reply_markup: {
      inline_keyboard: [
        [
          { text: "◀️ Previous", callback_data: "/theme 3" },
          { text: "✅ Set Theme", callback_data: "/settheme 4" }
        ],
        [{ text: "🔙 Back", callback_data: "/account " }]
      ]
    }
  })
  return
}

