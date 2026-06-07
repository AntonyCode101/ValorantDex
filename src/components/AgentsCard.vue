<script lang="ts">
export default {
  name: 'AgentsCard',

  props: {
    agent: {
      type: Object,
      required: true,
    },
  },

  methods: {
    detalhes() {
      this.$router.push({
        name: 'info-agent',
        params: {
          id: this.agent.uuid,
        },
      })
    },
  },
}
</script>

<template>
  <div class="card h-100 shadow border-0">
    <img
      :src="agent.displayIcon"
      :alt="agent.displayName"
      class="card-img-top imagem"
    />

    <div class="card-body text-center">
      <h5 class="card-title text-white">
        {{ agent.displayName }}
      </h5>

      <p class="card-text text-light">
        {{ agent.role?.displayName }}
      </p>

      <button
        class="btn btn-danger"
        @click="detalhes"
      >
        Ver detalhes
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  width: 100%;
  background: #16202b;
  color: white;
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-10px);
}

.imagem {
  height: 180px;
  object-fit: contain;
  padding: 10px;
}

.card-title {
  font-weight: bold;
  color: white;
}

.card-text {
  color: #d1d5db;
}
</style>