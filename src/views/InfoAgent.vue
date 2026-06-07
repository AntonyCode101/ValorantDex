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
  <div v-if="agent" class="container py-5">
    <button
      class="btn btn-outline-light mb-4"
      @click="$router.back()"
    >
      ← Voltar
    </button>

    <div class="card bg-dark text-white border-0 shadow-lg">
      <div class="row g-0">
        <div class="col-lg-5 d-flex justify-content-center align-items-center">
          <img
            :src="agent.fullPortrait"
            :alt="agent.displayName"
            class="imagem"
          />
        </div>

        <div class="col-lg-7">
          <div class="card-body p-4">
            <h1 class="nome">
              {{ agent.displayName }}
            </h1>

            <span class="badge bg-danger fs-6 mb-3">
              {{ agent.role?.displayName }}
            </span>

            <p class="descricao">
              {{ agent.description }}
            </p>

            <h3 class="mt-4">
              Habilidades
            </h3>

            <div class="row">
              <div
                v-for="ability in agent.abilities"
                :key="ability.slot"
                class="col-md-6 mb-3"
              >
                <div class="habilidade">
                  <img
                    v-if="ability.displayIcon"
                    :src="ability.displayIcon"
                    :alt="ability.displayName"
                    class="icone"
                  />

                  <h5>
                    {{ ability.displayName }}
                  </h5>

                  <small>
                    {{ ability.description }}
                  </small>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  min-height: 100vh;
}

.card {
  background: #16202b !important;
  border-radius: 20px;
}

.imagem {
  width: 100%;
  max-width: 550px;
  height: 700px;
  object-fit: contain;
  display: block;
  margin: 0 auto;
}

.nome {
  color: #ff4655;
  font-size: 3rem;
  font-weight: bold;
  text-transform: uppercase;
}

.descricao {
  color: #d1d5db;
  font-size: 1.1rem;
}

.habilidade {
  background: #1f2d3a;
  padding: 15px;
  border-radius: 12px;
  height: 100%;
}

.icone {
  width: 50px;
  height: 50px;
  margin-bottom: 10px;
}

small {
  color: #cbd5e1;
}

</style>