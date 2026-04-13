const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("strogonoff dos alpes")
.setDescription("esse prato é digno dos alpes (logico n vai estar lá pq esse prato é ficticio rsrs) ele é feito a lenha para os fãs de strogonoff. a sua origem é dos suiços que gostaram dessa comida russa e trouxeram para os alpes suiços. \n \n" +

"receita: \n" +
"4 colheres (sopa) de manteiga suiça \n" +
"1 quilo de frango selvagem \n" +
"2 cebolas irlandesas picadas \n" +
"meia colher (sopa) de sal \n" +
"1 pitada de pimenta-do-reino moída \n" +
"200 g de champignons das florestas francesas em conserva fatiados \n" +
"3 colheres (sopa) de purê de tomate irlandes \n" +
"1 colher (sopa) de mostarda \n" +
"2 colheres (sopa) de ketchup americano \n" +
"por fim 1 colher de creme de leite de alpaca")
.setImage("https://media.istockphoto.com/vectors/beef-stroganoff-russian-food-icon-vector-id1180074085?k=6&m=1180074085&s=612x612&w=0&h=CQPFp239X3Y4CoUCO7hU7z5mY5eEYX8GoiSVRiBBcx0=")

message.channel.send(sla)

}