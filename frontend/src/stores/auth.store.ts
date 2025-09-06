import { defineStore } from 'pinia'
import apiAuth from '../api/ApiAuth.ts'
import type { RegisterType } from '../components/types/RegisterType.ts'
import router from '../router'
import { ProductStore } from './product.store.ts'

export type AuthStoreState = {
  isAuthenticated: boolean
  registerType: RegisterType
  email: string
  password: string
  showUserMenu: boolean
}

export const AuthStore = defineStore('AuthStore', {
  state: (): AuthStoreState => ({
    isAuthenticated: false,
    email: '',
    password: '',
    registerType: {
      firstname: '',
      lastname: '',
      email: '',
      password: '',
      password_confirmation: '',
    },
    showUserMenu: false,
  }),
  actions: {
    async checkAuth() {
      try {
        await apiAuth.meAuth()
        this.isAuthenticated = true
      } catch {
        this.isAuthenticated = false
        console.log('вы не авторизованы')
      }
    },
    async register(registerType: RegisterType) {
      try {
        await apiAuth.register(registerType)
        await router.push('/login')
        const productStore = ProductStore()
        await productStore.successWin('Вы успешно зарегистрировались, пожалуйста, авторизуйтесь')
      } catch (error) {
        console.error('Ошибка при регистрации:', error)
      }
    },

    async login(email: string, password: string) {
      try {
        await apiAuth.login(email, password)
        this.isAuthenticated = true
        await router.push('/home')
        const productStore = ProductStore()
        await productStore.successWin('Вы успешно авторизовались')
      } catch (error) {
        console.log(error)
      }
    },
    async refreshToken() {
      try {
        await apiAuth.refreshToken()
      } catch (error) {
        console.log('Не получилось обновить access токен((', error)
      }
    },
    async toggleUserMenu() {
      this.showUserMenu = !this.showUserMenu
    },
  },
  getters: {},
})
