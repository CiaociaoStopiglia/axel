const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("OLHA O PÃÃÃÃOO")
.setFooter("pãozin quentin")
.setImage("https://amopaocaseiro.com.br/wp-content/uploads/2020/01/pao-caseiro-para-iniciantes_02.jpg")

message.channel.send(sla)

}