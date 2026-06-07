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

  watch: {
    busca() {
      this.paginaAtual = 1
    },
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
  <nav class="navbar navbar-dark bg-dark mb-4 rounded">
    <div class="container-fluid">
      <span class="navbar-brand mb-0 h1">
        ValorantDex
      </span>
    </div>
  </nav>
  <div class="container py-4">
    <h1 class="text-center mb-4 titulo">
      ValorantDex
    </h1>

    <div class="row justify-content-center mb-4">
      <div class="col-md-6">
        <input
          v-model="busca"
          placeholder="Pesquisar agente..."
          class="form-control busca"
        />
      </div>
    </div>

    <div class="row g-4">
      <div
        class="col-lg-3 col-md-4 col-sm-6"
        v-for="agent in agentesPaginados"
        :key="agent.uuid"
      >
        <AgentsCard :agent="agent" />
      </div>
    </div>

    <div
      class="d-flex justify-content-center align-items-center gap-3 mt-5"
    >
      <button
        class="btn btn-outline-danger"
        @click="paginaAnterior"
      >
        Anterior
      </button>

      <span>
        Página {{ paginaAtual }} de {{ totalPaginas }}
      </span>

      <button
        class="btn btn-danger"
        @click="proximaPagina"
      >
        Próxima
      </button>
    </div>
  </div>
</template>

<style scoped>
.busca {
  background-color: #1b2733;
  color: white;
  border: 1px solid #ff4655;
}

.busca::placeholder {
  color: #b0b0b0;
}
.container {
  min-height: 100vh;
  max-width: 1400px;
}

body {
  background-color: #0f1923;
}

.titulo {
  color: #ff4655;
  font-size: 4rem;
  font-weight: bold;
  letter-spacing: 4px;
}
</style>