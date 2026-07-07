const { SlashCommandBuilder, PermissionsBitField, EmbedBuilder, ActionRowBuilder, ButtonBuilder } = require("discord.js");

module.exports = {
    name: "blacklistrank-list",
    description: "Afficher la liste des membres blacklist-rank",
    aliases: ["bl-list"],
    permissions: [PermissionsBitField.Flags.Administrator],
    guildOwnerOnly: false,
    botOwnerOnly: true,
    hide: false,
    
    async execute(client, message, args) {
        if (!client.db[message.guild.id])
            client.db[message.guild.id] = {};

        const blacklistData = Object.values(client.db[message.guild.id]);

        if (blacklistData.length === 0)
            return message.reply("Aucun membre n'est dans la blacklist-rank.").catch(() => {});

        const itemsPerPage = 20;
        const totalPages = Math.ceil(blacklistData.length / itemsPerPage);

        const embeds = [];

        for (let page = 0; page < totalPages; page++) {
            const start = page * itemsPerPage;
            const end = start + itemsPerPage;
            const pageData = blacklistData.slice(start, end);

            const embed = new EmbedBuilder()
                .setColor("#ff0000")
                .setTitle("Liste des Blacklist-Rank")
                .setDescription(`Total: ${blacklistData.length} membre(s)`)
                .setFooter({ text: `Page ${page + 1}/${totalPages}` })
                .setTimestamp();

            for (const data of pageData) {
                const user = client.users.cache.get(data.userId) || await client.users.fetch(data.userId).catch(() => null);
                const moderator = client.users.cache.get(data.moderatorId) || await client.users.fetch(data.moderatorId).catch(() => null);
                const timestamp = Math.floor(data.timestamp / 1000);

                embed.addFields({
                    name: `${user ? user.displayName : "Utilisateur inconnu"} (${data.userId})`,
                    value: `**Par:** ${moderator ? moderator : "Inconnu"}\n**Date:** <t:${timestamp}:R>\n**Raison:** ${data.reason}`,
                    inline: false
                });
            }

            embeds.push(embed);
        }

        createSimpleSlider(message, embeds);
    },

    async executeSlash(client, interaction) {
        if (!client.db[interaction.guild.id]) 
            client.db[interaction.guild.id] = {};

        const blacklistData = Object.values(client.db[interaction.guild.id]);

        if (blacklistData.length === 0)
            return interaction.reply({ content: "Aucun membre n'est dans la blacklist-rank.", flags: 64 }).catch(() => {});

        const itemsPerPage = 20;
        const totalPages = Math.ceil(blacklistData.length / itemsPerPage);

        const embeds = [];

        for (let page = 0; page < totalPages; page++) {
            const start = page * itemsPerPage;
            const end = start + itemsPerPage;
            const pageData = blacklistData.slice(start, end);

            const embed = new EmbedBuilder()
                .setColor("#ff0000")
                .setTitle("Liste des Blacklist-Rank")
                .setDescription(`Total: ${blacklistData.length} membre(s)`)
                .setFooter({ text: `Page ${page + 1}/${totalPages}` })
                .setTimestamp();

            for (const data of pageData) {
                const user = client.users.cache.get(data.userId) || await client.users.fetch(data.userId).catch(() => null);
                const moderator = client.users.cache.get(data.moderatorId) || await client.users.fetch(data.moderatorId).catch(() => null);
                const timestamp = Math.floor(data.timestamp / 1000);

                embed.addFields({
                    name: `${user ? user.displayName : "Utilisateur inconnu"} (${data.userId})`,
                    value: `**Par:** ${moderator ? moderator : "Inconnu"}\n**Date:** <t:${timestamp}:R>\n**Raison:** ${data.reason}`,
                    inline: false
                });
            }

            embeds.push(embed);
        }
        
        createSimpleSlider(interaction, embeds, true);
    },

    get data() {
        return new SlashCommandBuilder()
            .setName(this.name)
            .setDescription(this.description);
    }
};

async function createSimpleSlider(message, embeds, isInteraction = false){
    let currentPage = 0;
    
    const fowardButton = new ButtonBuilder()
        .setStyle(2)
        .setLabel("▶")
        .setCustomId('next-page')
        .setDisabled(embeds.length > 1 ? false : true);

    const backButton = new ButtonBuilder()
        .setStyle(2)
        .setLabel("◀")
        .setCustomId('back-page')
        .setDisabled(embeds.length > 1 ? false : true);

    const interactiveButtons = new ActionRowBuilder().addComponents([backButton, fowardButton])
    const msg = isInteraction ? await message.reply({ components: embeds.length ? [interactiveButtons] : [], embeds: [embeds[0]] }) : await message.channel.send({ components: embeds.length ? [interactiveButtons] : [], embeds: [embeds[0]] });

    
    const collector = msg.createMessageComponentCollector();
    
    collector.on('end', () => msg.edit({ components: [] }).catch(() => null));
    collector.on('collect', b => {
        if (b.user.id !== (isInteraction ? message.user.id : message.author.id)) return b.reply({content: "Vous ne pouvez pas utiliser cette interaction", flags: 64})
        b.deferUpdate().catch(() => null);
        
        if (b.customId == 'next-page') {
            (currentPage + 1 == embeds.length ? currentPage = 0 : currentPage += 1);
            msg.edit({ embeds:[ embeds[currentPage]], components: [interactiveButtons] });
        }
        if (b.customId == 'back-page') {
            (currentPage - 1 < 0 ? currentPage = embeds.length - 1 : currentPage -= 1);
            msg.edit({ embeds: [embeds[currentPage]], components: [interactiveButtons] });
        }
    })
}
