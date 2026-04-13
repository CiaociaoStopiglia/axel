const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("indicação de streamers")
.setDescription("gastou 30 axelcoins (falso pq ainda n aprendi retirar) para vir aqui, aproveite o acampamento")
.setImage("https://cdn.britannica.com/s:575x450/75/93575-004-3A22ACD0.jpg")

message.channel.send(sla)

}