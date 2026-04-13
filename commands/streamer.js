const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("indicação de streamers")
.setDescription("trerp, draw_joao, galhardo, viihking, keuzuka, energik, urso blanco, kenjik76, Aakaku, jiyuri, DRAAU, nayana veiga, malkavianleon e naataao")

message.channel.send(sla)

}