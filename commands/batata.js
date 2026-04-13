const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("batata assada recheada de machu pichu")
.setDescription("esse prato foi feito no machu pichu (logico n vai estar lá pq esse prato é ficticio rsrs) essa receita é originalizada dos alemães que trouxeram essa deliciosa comida para machu pichu. \n \n" +

"receita: \n" +
"1/2 cl sopa de alecrim dos alpes fresco picado \n" +
"400 g de batata asterix irlandesa \n" +
"1 cl sopa de azeite de oliva jamaicana \n" +
"sal e pimenta do reino a gosto \n \n" +
"modo de preparo: \n" +
"1 - pré-aqueça o forno a 180 graus \n" +
"2 - Corte as batatas em 4 pedaços, sem tirar a casca \n" +
"3 - Em uma tijela junte todos os ingredientes, misture e coloque em uma forma com as partes cortadas voltadas para baixo \n" +
"4 - Asse por 30 minutos")
.setImage("https://media.discordapp.net/attachments/773921550097317928/774792073383510046/unknown.png")

message.channel.send(sla)

}