const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("trabalhos")
.setColor("#ff8e00")
.setDescription("💻 - programador - `aa!programador`\n \n" +

"⛏ - minerador - `aa!minerador` \n \n" +

"✈️ - piloto de avião - `aa!piloto`")
.setTimestamp()
.setFooter("salario minimo de 120 axelcoins")

message.channel.send(sla)

}