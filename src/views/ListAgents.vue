<script lang="ts">
import axios from 'axios'
import AgentsCard from '@/components/AgentsCard.vue'

export default {
  name: 'ListAgents',

  components: {
    AgentsCard,
  },

  data() {
    return {
      agents: [] as any[],
      busca: '',
      paginaAtual: 1,
      itensPorPagina: 10,
    }
  },

  async mounted() {
    await this.listarAgents()
  },

  computed: {
    agentesFiltrados() {
      if (!this.busca) {
        return this.agents
      }

      return this.agents.filter(agent =>
        agent.displayName
          .toLowerCase()
          .includes(this.busca.toLowerCase())
      )
    },

    totalPaginas() {
      return Math.ceil(
        this.agentesFiltrados.length / this.itensPorPagina
      )
    },

    agentesPaginados() {
      const inicio =
        (this.paginaAtual - 1) * this.itensPorPagina

      const fim = inicio + this.itensPorPagina

      return this.agentesFiltrados.slice(inicio, fim)
    },
  },

  methods: {
    async listarAgents() {
      try {
        const response = await axios.get(
          'https://valorant-api.com/v1/agents?isPlayableCharacter=true'
        )

        this.agents = response.data.data
      } catch (error) {
        console.error(error)
      }
    },

    proximaPagina() {
      if (this.paginaAtual < this.totalPaginas) {
        this.paginaAtual++
      }
    },

    paginaAnterior() {
      if (this.paginaAtual > 1) {
        this.paginaAtual--
      }
    },
  },
}
</script>

<template>
  <div class="container">
    <h1>ValorantDex</h1>

    <input
      v-model="busca"
      placeholder="Pesquisar agente..."
      class="busca"
    />

    <div class="grid">
      <AgentsCard
        v-for="agent in agentesPaginados"
        :key="agent.uuid"
        :agent="agent"
      />
    </div>

    <div class="paginacao">
      <button @click="paginaAnterior">
        Anterior
      </button>

      <span>
        Página {{ paginaAtual }} de {{ totalPaginas }}
      </span>

      <button @click="proximaPagina">
        Próxima
      </button>
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 2rem;
}

.busca {
  width: 300px;
  padding: 10px;
  margin-bottom: 20px;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.paginacao {
  margin-top: 20px;
  display: flex;
  gap: 20px;
  align-items: center;
}
</style>