<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card shadow">
          <div class="card-body text-center">
            <h2 class="card-title mb-3">
              <i class="bi bi-bag-heart-fill text-primary"></i>
              Welcome to E-Commerce!
            </h2>
            <p class="card-text">
              Enjoy shopping with our interactive and modern interface.
            </p>
            <button class="btn btn-success mb-3" @click="increment">
              <i class="bi bi-hand-thumbs-up"></i>
              Like <span class="badge bg-light text-dark">{{ count }}</span>
            </button>
            <div v-if="showAlert" class="alert alert-success alert-dismissible fade show" role="alert">
              Thanks for liking!
              <button type="button" class="btn-close" @click="showAlert = false"></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
const showAlert = ref(false)

function increment() {
  count.value++
  showAlert.value = true
}
</script>

<style scoped>
.card {
  transition: box-shadow 0.3s;
}
.card:hover {
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}
</style>