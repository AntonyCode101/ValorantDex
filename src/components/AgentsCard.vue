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
  <div class="card">
    <img
      :src="agent.displayIcon"
      :alt="agent.displayName"
      class="imagem"
    />

    <h3>{{ agent.displayName }}</h3>

    <p>
      {{ agent.role?.displayName }}
    </p>

    <button @click="detalhes">
      Ver detalhes
    </button>
  </div>
</template>

<style scoped>
.card {
  width: 220px;
  border: 1px solid #ccc;
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
}

.imagem {
  width: 120px;
  height: 120px;
  object-fit: contain;
}
</style>