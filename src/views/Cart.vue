<template>
  <div class="container py-5">
    <h2 class="mb-4 text-center">
      <i class="bi bi-cart4 text-warning"></i>
      Your Cart
    </h2>
    <div v-if="cart.length > 0">
      <table class="table table-bordered align-middle">
        <thead class="table-light">
          <tr>
            <th>Product</th>
            <th class="text-end">Price</th>
            <th class="text-center">Quantity</th>
            <th class="text-end">Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, idx) in cart" :key="idx">
            <td>{{ item.name }}</td>
            <td class="text-end">${{ item.price }}</td>
            <td class="text-center">
              <button class="btn btn-sm btn-outline-secondary me-1" @click="decrement(idx)">-</button>
              {{ item.quantity }}
              <button class="btn btn-sm btn-outline-secondary ms-1" @click="increment(idx)">+</button>
            </td>
            <td class="text-end">${{ (item.price * item.quantity).toFixed(2) }}</td>
            <td class="text-center">
              <button class="btn btn-danger btn-sm" @click="remove(idx)">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="text-end fw-bold fs-5">
        Total: ${{ total.toFixed(2) }}
      </div>
    </div>
    <div v-else class="text-center text-muted py-5">
      <i class="bi bi-cart-x fs-1"></i>
      <div>Your cart is empty.</div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      cart: []
    }
  },
  computed: {
    total() {
      return this.cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
    }
  },
  created() {
    // Ensure each item has a quantity property
    const stored = JSON.parse(localStorage.getItem('cart') || '[]')
    this.cart = stored.map(item => ({
      ...item,
      quantity: item.quantity ? item.quantity : 1
    }))
  },
  methods: {
    remove(idx) {
      this.cart.splice(idx, 1)
      localStorage.setItem('cart', JSON.stringify(this.cart))
    },
    increment(idx) {
      this.cart[idx].quantity++
      localStorage.setItem('cart', JSON.stringify(this.cart))
    },
    decrement(idx) {
      if (this.cart[idx].quantity > 1) {
        this.cart[idx].quantity--
        localStorage.setItem('cart', JSON.stringify(this.cart))
      }
    }
  }
}
</script>