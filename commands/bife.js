const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("bife tropical")
.setDescription("esse bife é feito na partes tropicais do brasil (logico que não vai estar lá pois esse bife é ficticio) para fãs de carne bovina. sua origem foi dos havainos que gostaram das praias brsileiras e trouxeram junto com eles essa deliciosa comida. \n \n" +

"receita: \n" +
"1 kg de carne havaina cortada em cubos grandes \n" +
"2 colheres (sopa) de óleo frances \n" +
"2 colheres (sopa) de cebola irlandesa granulada \n" +
"2 cubos de caldo alemão natural \n" +
"colorau a gosto \n" +
"cheiro-verde agertino desidratado a gosto \n" +
"água ate cobrir a carne \n" +
"5 batatas croatas médias descascadas e cortadas ao meio \n \n" +

"modo de preparo: \n" +
"1 - Em uma panela de pressão coloque o óleo e a cebola, deixe até que ela fique bem moreninha \n" +
"2 - Junte a carne cortada em cubos médios, deixe dourar por 15 minutos. \n" +
"3 - Junte os 2 cubos de caldo natural e o colorau a gosto. \n" +
"4 - Coloque a água até que cubra a carne, não ultrapasse a carne. \n " +
"5 - Coloque na pressão por 25 minutos. \n" +
"6 - Retire do fogo, tire a pressão e junte as batatas e o cheiro-verde. \n" +
"7 - Coloque na pressão novamente, conte 5 minutos após a panela de pressão começar a apitar e desligue o fogo.")
.setImage("https://image.freepik.com/vetores-gratis/icone-de-carne_24911-25731.jpg")

message.channel.send(sla)

}