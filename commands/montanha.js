const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("indicação de streamers")
.setDescription("você gastou 120 coins para viajar para a montanha, aproveite e NÃO DE COMIDAS PARA OS ANIMAIS")
.setImage("https://cdn.britannica.com/s:575x450/75/93575-004-3A22ACD0.jpg")

message.channel.send(sla)

}