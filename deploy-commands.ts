import { REST, Routes, SlashCommandBuilder } from 'discord.js'
import 'dotenv/config'

const commands = [
  new SlashCommandBuilder()
    .setName('creator')
    .setDescription('Shows the creator name')
    .toJSON(),
]

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN!)

;(async () => {
  try {
    console.log('Registering slash command...')
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID!), {
      body: commands,
    })
    console.log('Command registered.')
  } catch (error) {
    console.error(error)
  }
})()
