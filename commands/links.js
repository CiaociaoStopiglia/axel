const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("links")
.setColor("#ff8e00")
.setDescription("✉️ [invite me](https://discord.com/oauth2/authorize?client_id=736996895376801794&scope=bot&permissions=0) \n" +
"🗳️ [vote em mim](https://top.gg/bot/736996895376801794/vote) \n" +
":homes: [support server](https://discord.gg/PDc6r8Ze46) \n" +
"💬 [support server](https://discord.gg/JRBuahypjU)  \n" +


message.channel.send(sla)

}