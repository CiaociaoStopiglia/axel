const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("trabalhos")
.setColor("#ff8e00")
.setDescription("**TUTORIAL BASICO DO AXEL+** \n \n" +

"este tutorial é explicando da melhor maneira possivel para que novos usuaruios não fiquem confusos com os comandos, vamos lá! \n \n" +

"`aa!diversão` - tutorial de como mecher na parte de diversão. \n" +

"`aa!economia` - tutorial de economia")
.setFooter("salario minimo de 120 axelcoins")

message.channel.send(sla)

}