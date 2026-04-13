const Discord = require('discord.js');
const emojis = ['◀', '▶'];

module.exports.run = async (client, message, args) => {
	//if(message.author.id !== "472570458756218880") return message.channel.send("<:incorreto:659626406757531651>  Oops! Esse comando foi temporariamente desativado!").then(msg => msg.delete(10000))

	if (
		!message.guild.members.cache.get('736004562472665138')
			.hasPermission('MANAGE_EMOJIS')
	)
		return message.channel
			.send(
				'<:incorreto:659626406757531651>  Oops! Eu não tenho permissão para `Gerenciar Emojis`'
			)
			.then(msg => msg.delete(6000));
	if (!message.member.hasPermission('MANAGE_EMOJIS'))
		return message.channel
			.send(
				'<:incorreto:659626406757531651>  Oops! Você não tem a permissão de `Gerenciar Emojis` para utilizar este comando.'
			)
			.then(msg => msg.delete(6000));

	if (!args[0])
		return message.channel
			.send(
				`<:incorreto:659626406757531651>  utilize: \`aa!findemoji\` **<nome do emoji>**`
			)
			.then(msg => msg.delete(10000));

	let busca = args.join(' ');

	if (!busca)
		return message.channel.send(
			'<:incorreto:659626406757531651>  Você não informou o nome de um emoji para ser procurado.'
		);
	const array = client.emojis
		.cache.filter(a => a.name.includes(busca))
		.map(a => a.id);
	if (array.length < 1)
		return message.channel.send(
			'<:incorreto:659626406757531651>  Não consegui encontrar nenhum emoji com este nome.'
		);
	let pages = Math.floor(array.length / 9) || 1;
	let page = 0;

	const embed = new Discord.MessageEmbed()
		.setTitle(
			`<:Lupa:660287664796467212>  **Resultados da pesquisa »** \`${busca}\``
		)
		.setDescription(
			`• Logo abaixo estão todos os resultados para a sua pesquisa, para poder adicionar o emoji basta clicar no emoji correspondente`
		)
		.setColor('#36393e')
		.setFooter(`Página 1/${pages}`);

	const msg = await message.channel.send(embed);
	for (let i = 0; i < 9; i++) array[i] && msg.react(`${array[i]}`);
	for (let emoji of emojis) await msg.react(emoji);

	const r1 = msg.createReactionCollector(
		(r, user) => user.id === message.author.id,
		{ max: 1 }
	);

	r1.on('collect', async r => {
		if (r.emoji.id == emojis[0]) {
			if (page == 0) return;
			await msg.clearReaction(message.author.id);
			page--;
			embed.setFooter(`Página ${page}/${pages}`);
			msg.edit(embed);
			for (let i = page * 9; i < page * 9 + 9; i++)
				array[i] && msg.react(array[i]);
		}

		if (r.emoji.id == emojis[1]) {
			if (page == pages) return;
			await msg.clearReaction(message.author.id);
			page++;
			embed.setFooter(`Página ${page}/${pages}`);
			msg.edit(embed);
			for (let i = page * 9; i < page * 9 + 9; i++)
				array[i] && msg.react(array[i]);
		}

		if (array.includes(r.emoji.id)) {
			const emoji = client.emojis.cache.get(r.emoji.id);
			message.guild.createEmoji(emoji.url, emoji.id);
			message.channel.send(
				`<:correto:659626480401383424>  O emoji ${emoji} foi adicionado com sucesso!\n ${emoji} » \`${emoji}\``
			);
		}
	});
};