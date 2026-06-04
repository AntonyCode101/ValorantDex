<script lang="ts">
import axios from 'axios'

export default {
  name: 'InfoAgent',

  data() {
    return {
      agent: null as any,
    }
  },

  async mounted() {
    await this.buscarDetalhes()
  },

  methods: {
    async buscarDetalhes() {
      try {
        const id = this.$route.params.id

        const response = await axios.get(
          `https://valorant-api.com/v1/agents/${id}`
        )

        this.agent = response.data.data
      } catch (error) {
        console.error(error)
      }
    },
  },
}
</script>

<template>
  <div v-if="agent" class="container">
    <button @click="$router.back()">
      Voltar
    </button>

    <h1>{{ agent.displayName }}</h1>

    <img
      :src="agent.fullPortrait"
      :alt="agent.displayName"
      class="imagem"
    />

    <p>{{ agent.description }}</p>

    <h2>Função</h2>

    <p>
      {{ agent.role?.displayName }}
    </p>

    <h2>Habilidades</h2>

    <ul>
      <li
        v-for="ability in agent.abilities"
        :key="ability.slot"
      >
        {{ ability.displayName }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.container {
  padding: 2rem;
}

.imagem {
  width: 350px;
}
</style>