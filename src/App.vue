<template>
  <div class="app">
    <header class="header">
      <h1>Cart System</h1>
      <p>Sistem Keranjang Belanja dengan TypeScript</p>
    </header>
    
    <div class="container">
      <main class="main-content">
        <ProductList 
          :products="products" 
          @add-to-cart="addToCart" 
        />
      </main>
      
      <aside class="sidebar">
        <ShoppingCart 
          :cart="cart" 
          @update-quantity="updateQuantity"
          @remove-item="removeItem"
          @clear-cart="clearCart"
        />
      </aside>
    </div>
    
    <footer class="footer">
      <p>Total Item: {{ totalItems }} | Total Harga: Rp {{ formatPrice(cartTotal) }}</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import ProductList from './components/ProductList.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import type { Product, CartItem } from './types'


const products = ref<Product[]>([
  {
    id: 1,
    name: 'Laptop Gaming',
    description: 'Laptop dengan processor i7 dan GPU RTX 4060',
    price: 15000000,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400',
    category: 'Elektronik'
  },
  {
    id: 2,
    name: 'Smartphone',
    description: 'Smartphone dengan kamera 108MP dan baterai 5000mAh',
    price: 8000000,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w-400',
    category: 'Elektronik'
  },
  {
    id: 3,
    name: 'Headset Wireless',
    description: 'Headset Bluetooth dengan noise cancellation',
    price: 1200000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Aksesoris'
  },
  {
    id: 4,
    name: 'Mouse Gaming',
    description: 'Mouse dengan DPI 16000 dan RGB lighting',
    price: 750000,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
    category: 'Aksesoris'
  },
  {
    id: 5,
    name: 'Keyboard Mechanical',
    description: 'Keyboard mechanical dengan switch Red',
    price: 1500000,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
    category: 'Aksesoris'
  },
  {
    id: 6,
    name: 'Monitor 27"',
    description: 'Monitor IPS 144Hz dengan resolusi 2K',
    price: 5000000,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400',
    category: 'Elektronik'
  }
])


const cart = ref<CartItem[]>([])

const cartTotal = computed(() => {
  return cart.value.reduce((total, item) => {
    return total + (item.product.price * item.quantity)
  }, 0)
})

const totalItems = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0)
})

const formatPrice = (price: number) => {
  return price.toLocaleString('id-ID')
}

const addToCart = (product: Product) => {
  const existingItem = cart.value.find(item => item.product.id === product.id)
  
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.value.push({
      product,
      quantity: 1
    })
  }
}

const updateQuantity = (productId: number, quantity: number) => {
  const item = cart.value.find(item => item.product.id === productId)
  if (item) {
    if (quantity <= 0) {
      removeItem(productId)
    } else {
      item.quantity = quantity
    }
  }
}

const removeItem = (productId: number) => {
  cart.value = cart.value.filter(item => item.product.id !== productId)
}

const clearCart = () => {
  cart.value = []
}

const saveCartToStorage = () => {
  localStorage.setItem('vue-cart', JSON.stringify(cart.value))
}

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem('vue-cart')
  if (savedCart) {
    cart.value = JSON.parse(savedCart)
  }
}

import { watch } from 'vue'
watch(cart, () => {
  saveCartToStorage()
}, { deep: true })

onMounted(() => {
  loadCartFromStorage()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  line-height: 1.6;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.header h1 {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
  text-align: left;
}

.header p {
  opacity: 0.9;
  font-size: 1.1rem;
  text-align: left;
}

.container {
  display: flex;
  flex: 1;
  padding: 1.5rem;
  gap: 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.main-content {
  flex: 3;
}

.sidebar {
  flex: 1;
  min-width: 350px;
}

.footer {
  background-color: #2c3e50;
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}

@media (max-width: 1024px) {
  .container {
    flex-direction: column;
  }
  
  .sidebar {
    min-width: 100%;
  }
}
</style>