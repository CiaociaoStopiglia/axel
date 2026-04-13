const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("HELP DO AXEL")
.setColor("RANDOM")
.setFooter(`olá, sou o johnny, criador do axel ou axelzinho, nosso bot é concentrado em divertir os membros do seu server. temos muitos comandos, bem estruturado para que você entenda certinho. temos muitos comandos que podem ser utilizados para divertir seu servidor.

🎊 | COMANDOS DE DIVERSÃO (10) food - house - comidas - coin - morder - breakfast - avatar - kiss - coinflip - help

💸 | COMANDOS DE ECONOMIA (4) work - daily - travel - saldo - rank. obs: o comando de work é uma embed e dentro tem outros comandos de economia.

📚 | COMANDOS INFORMATIVOS (2) botinfo - userinfo

🎉 | COMANDOS DE JOGOS (3) 8ball - forca - jokempo

bom, esse foi os comandos do meu bot, divirtasse`)

message.channel.send(sla)

}