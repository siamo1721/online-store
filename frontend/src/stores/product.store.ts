import { defineStore } from 'pinia'
import type { ProductType } from '../components/types/ProductType.ts'
import ApiProducts from '../api/ApiProducts.ts'
import type { CategoryType } from '../components/types/CategoryType.ts'

type ProductStoreState = {
  product: ProductType[]
  productsInCategory: ProductType[]
  favorites: number[]
  cart: number[]
  categories: CategoryType[]
  categoryId: number
  isLoading: boolean
  visible: boolean
  message: string
  searchProducts: string
}

export const ProductStore = defineStore('ProductStore', {
  state: (): ProductStoreState => ({
    categoryId: 0,
    productsInCategory: [],
    product: [],
    favorites: [],
    cart: [],
    categories: [],
    isLoading: false,
    visible: false,
    message: '',
    searchProducts: '',
  }),
  actions: {
    async loadProducts() {
      this.isLoading = true
      try {
        const response = await ApiProducts.getProducts()
        this.product = response.data
      } catch (error) {
        console.log(error)
      } finally {
        this.isLoading = false
      }
    },
    async getProduct(id: number) {
      this.isLoading = true
      try {
        const response = await ApiProducts.getProductById(id)
        return response.data
      } catch (error) {
        console.log(error)
      } finally {
        this.isLoading = false
      }
    },
    async addToFavorite(id: number) {
      if (this.favorites.includes(id)) {
        this.favorites = this.favorites.filter((favId) => favId != id)
      } else {
        this.favorites.push(id)
      }
    },
    async addToCart(id: number) {
      if (this.cart.includes(id)) {
        await this.successWin('Товар уже есть в корзине')
      } else {
        this.cart.push(id)
        await this.successWin('Товар успешно добавлен в корзину')
      }
    },
    async successWin(message: string) {
      this.visible = true
      this.message = message
      setTimeout(() => {
        this.visible = false
        this.message = ''
      }, 2000)
    },
    async removeFromCart(id: number) {
      this.cart = this.cart.filter((cartId) => cartId != id)
    },
    async getCategories() {
      try {
        const response = await ApiProducts.getCategories()
        this.categories = response.data
      } catch (error) {
        console.log(error)
      }
    },
    async getProductByCategory(categoryId: number) {
      this.isLoading = true
      try {
        const response = await ApiProducts.getProductByCategory(categoryId)
        this.productsInCategory = response.data
      } catch (error) {
        console.log(error)
      } finally {
        this.isLoading = false
      }
    },
    async changeCategory() {
      if (!this.categoryId) {
        await this.loadProducts()
      } else {
        await this.getProductByCategory(this.categoryId)
      }
    },
  },
  getters: {
    isFavoriteProduct(state: ProductStoreState): ProductType[] {
      return state.product.filter((p) => state.favorites.includes(p.id))
    },
    isCartProduct(state: ProductStoreState): ProductType[] {
      return state.product.filter((p) => state.cart.includes(p.id))
    },
    isProductFavorite:
      (state: ProductStoreState) =>
      (id: number): boolean => {
        return state.favorites.includes(id)
      },
    filterProducts(state: ProductStoreState): ProductType[] {
      return state.product.filter(
        (product) =>
          product.description.toLowerCase().includes(state.searchProducts.toLowerCase()) ||
          product.title.toLowerCase().includes(state.searchProducts.toLowerCase()),
      )
    },
  },
})
