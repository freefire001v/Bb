/*CMD
  command: /ping3
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Group Help
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

/*var but = [
    [{ text: "+ ᴀᴅᴅ ᴍᴇ  +", url: "https://t.me/FreeGiveawayRoBot?startgroup=true" }]
];*/
let ping = (Math.random() * (800.142 - 300.124) + 300.124).toFixed(3)
Api.sendPhoto({
  photo: "https://t.me/ddddddd7890/61",
  caption:
    "нey вro!!\n˹ R͜͡a͜͡t͜͡e͜͡ a͜͡n͜͡d͜͡ e͜͡a͜͡r͜͡n͜͡ ˼  ιѕ alιve 🥀 αnd worĸιng\n ғιne wιтн a pιng oғ\n➥ " +
    ping +
    " ms",
  parse_mode: "markdown",
  disable_web_page_preview: true
  // reply_markup: { inline_keyboard: but }
})

