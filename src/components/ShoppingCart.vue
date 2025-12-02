<template>
    <div class="shopping-cart">
        <div class="cart-header">
            <h2>🛒 Keranjang Belanja</h2>
            <div class="cart-summary">
                <span>{{ totalItems }} item</span>
                <span>Rp {{ formatPrice(totalPrice) }}</span>
            </div>
        </div>

        <div class="cart-items" v-if="cart.length > 0">
            <div v-for="item in cart" :key="item.product.id" class="cart-item">
                <div class="cart-item-image">
                    <img :src="item.product.image" :alt="item.product.name">
                </div>
                <div class="cart-item-info">
                    <h4>{{ item.product.name }}</h4>
                    <p class="item-price">Rp {{ formatPrice(item.product.price) }}</p>
                    <div class="item-quantity-control">
                        <button @click="decreaseQuantity(item.product.id)" :disabled="item.quantity <= 1">
                            −
                        </button>
                        <input type="number" v-model.number="item.quantity" min="1"
                            @change="updateItemQuantity(item.product.id, item.quantity)">
                        <button @click="increaseQuantity(item.product.id)">+</button>
                        <button class="remove-item" @click="removeItem(item.product.id)">
                            🗑️
                        </button>
                    </div>
                </div>
                <div class="cart-item-total">
                    Rp {{ formatPrice(item.product.price * item.quantity) }}
                </div>
            </div>
        </div>

        <div class="empty-cart" v-else>
            <div class="empty-cart-icon">🛒</div>
            <p>Keranjang belanja kosong</p>
            <p class="empty-cart-hint">Tambahkan produk dari daftar di samping</p>
        </div>

        <div class="cart-footer" v-if="cart.length > 0">
            <div class="cart-totals">
                <div class="total-row">
                    <span>Subtotal</span>
                    <span>Rp {{ formatPrice(totalPrice) }}</span>
                </div>
                <div class="total-row">
                    <span>Pajak (10%)</span>
                    <span>Rp {{ formatPrice(tax) }}</span>
                </div>
                <div class="total-row grand-total">
                    <span>Total</span>
                    <span>Rp {{ formatPrice(grandTotal) }}</span>
                </div>
            </div>

            <div class="cart-actions">
                <button class="clear-cart-btn" @click="$emit('clear-cart')">
                    Kosongkan Keranjang
                </button>
                <button class="checkout-btn" @click="onCheckout">
                    Checkout
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CartItem } from '../types'

interface Props {
    cart: CartItem[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
    'update-quantity': [productId: number, quantity: number]
    'remove-item': [productId: number]
    'clear-cart': []
    'checkout': []
}>()

const totalItems = computed(() => {
    return props.cart.reduce((total, item) => total + item.quantity, 0)
})

const totalPrice = computed(() => {
    return props.cart.reduce((total, item) => {
        return total + (item.product.price * item.quantity)
    }, 0)
})

const tax = computed(() => {
    return totalPrice.value * 0.1
})

const grandTotal = computed(() => {
    return totalPrice.value + tax.value
})

const formatPrice = (price: number) => {
    return price.toLocaleString('id-ID')
}

const updateItemQuantity = (productId: number, quantity: number) => {
    emit('update-quantity', productId, quantity)
}

const increaseQuantity = (productId: number) => {
    const item = props.cart.find(item => item.product.id === productId)
    if (item) {
        emit('update-quantity', productId, item.quantity + 1)
    }
}

const decreaseQuantity = (productId: number) => {
    const item = props.cart.find(item => item.product.id === productId)
    if (item && item.quantity > 1) {
        emit('update-quantity', productId, item.quantity - 1)
    }
}

const removeItem = (productId: number) => {
    emit('remove-item', productId)
}

const onCheckout = () => {
    emit('checkout');
    alert("Checkout berhasil! Terima kasih telah berbelanja 😊");
}


</script>

<style scoped>
.shopping-cart {
    background: white;
    border-radius: 12px;
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
    padding: 1.5rem;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.cart-header {
    border-bottom: 2px solid #f0f0f0;
    padding-bottom: 1rem;
    margin-bottom: 1.5rem;
}

.cart-header h2 {
    color: #2c3e50;
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
}

.cart-summary {
    display: flex;
    justify-content: space-between;
    color: #666;
    font-weight: 600;
}

.cart-items {
    flex: 1;
    overflow-y: auto;
    max-height: 400px;
    padding-right: 0.5rem;
}

.cart-item {
    display: flex;
    padding: 1rem 0;
    border-bottom: 1px solid #f5f5f5;
    gap: 1rem;
}

.cart-item:last-child {
    border-bottom: none;
}

.cart-item-image {
    width: 80px;
    height: 80px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
}

.cart-item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.cart-item-info {
    flex: 1;
}

.cart-item-info h4 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
}

.item-price {
    color: #666;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
}

.item-quantity-control {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.item-quantity-control button {
    width: 30px;
    height: 30px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.item-quantity-control button:hover:not(:disabled) {
    background: #f5f5f5;
}

.item-quantity-control button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.item-quantity-control input {
    width: 50px;
    height: 30px;
    border: 1px solid #ddd;
    border-radius: 4px;
    text-align: center;
}

.remove-item {
    margin-left: 1rem;
    padding: 0.25rem 0.75rem;
    background: #ff4757;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85rem;
}

.remove-item:hover {
    background: #ff3742;
}

.cart-item-total {
    font-weight: 700;
    color: #2c3e50;
    font-size: 1.1rem;
    min-width: 100px;
    text-align: right;
}

.empty-cart {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    color: #999;
}

.empty-cart-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.5;
}

.empty-cart p {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
}

.empty-cart-hint {
    font-size: 0.9rem;
    opacity: 0.7;
}

.cart-footer {
    border-top: 2px solid #f0f0f0;
    padding-top: 1.5rem;
    margin-top: 1rem;
}

.cart-totals {
    margin-bottom: 1.5rem;
}

.total-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    color: #666;
}

.total-row.grand-total {
    font-size: 1.3rem;
    font-weight: 700;
    color: #2c3e50;
    border-top: 2px solid #f0f0f0;
    padding-top: 0.75rem;
    margin-top: 0.75rem;
}

.cart-actions {
    display: flex;
    gap: 1rem;
}

.clear-cart-btn,
.checkout-btn {
    flex: 1;
    padding: 1rem;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.3s;
}

.clear-cart-btn {
    background: #f8f9fa;
    color: #666;
    border: 2px solid #e0e0e0;
}

.clear-cart-btn:hover {
    background: #e9ecef;
}

.checkout-btn {
    background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
    color: white;
}

.checkout-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(106, 17, 203, 0.3);
}

@media (max-width: 768px) {
    .cart-item {
        flex-direction: column;
    }

    .cart-item-total {
        text-align: left;
    }

    .cart-actions {
        flex-direction: column;
    }
}
</style>