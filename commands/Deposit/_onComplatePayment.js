/*CMD
  command: /onComplatePayment
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!options) return

if (options.result == 100)
  Libs.OxaPayLib.getTxInfo({
    fields: { trackId: options.trackId },
    onSuccess: "/onTxSuccess"
  })

