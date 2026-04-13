const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("indicação de streamers")
.setDescription("⛰️ - montanha da mineração - `aa!montanha` \n \n"+

"🏕️ - acampamento africano - `aa!acampamento` \n \n " +

"bom, temos esses dois locais por enquanto, fique de olho nas atualizações ")

message.channel.send(sla)

}