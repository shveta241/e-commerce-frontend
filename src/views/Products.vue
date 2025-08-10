<template>
  <div class="container mt-5">
    <h2 class="mb-4 text-center">
      <i class="bi bi-box-seam text-info"></i>
      Products
    </h2>
    <div class="row">
      <div v-for="product in products" :key="product.id" class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img
          :src="product.image || 'https://placehold.co/400x180?text=Product+Image'"
          class="card-img-top"
          alt="Product Image"
          style="object-fit:cover; height:180px;"
        />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ product.name }}</h5>
            <p class="card-text text-muted">{{ product.description }}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <span class="badge bg-success fs-6">${{ product.price }}</span>
              <button class="btn btn-primary btn-sm" @click="addToCart(product)">
                <i class="bi bi-cart-plus"></i> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
      <div v-if="products.length === 0" class="text-center text-muted py-5">
        <i class="bi bi-emoji-frown"></i> No products available.
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  data() {
    return {
      products: []
    }
  },
  async created() {
    const token = localStorage.getItem('token')
    try {
      const res = await axios.get('http://localhost:8000/api/products', {
        headers: { Authorization: `Bearer ${token}` }
      })
      this.products = res.data
    } catch (err) {
      this.$router.push('/login')
    }
  },
  methods: {
    addToCart(product) {
      let cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const idx = cart.findIndex(item => item.id === product.id)
      if (idx !== -1) {
        cart[idx].quantity += 1
      } else {
        cart.push({ ...product, quantity: 1 })
      }
      localStorage.setItem('cart', JSON.stringify(cart))
      alert('Added to cart!')
    }
  }
}
</script>