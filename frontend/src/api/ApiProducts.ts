import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})
export default {
  getProducts: () => api.get('/product'),
  getProductById: (id: number) => api.get('/product/' + id),
  getCategories: () => api.get('/category'),
  getProductByCategory: (categoryId: number) => api.get('/product/category/' + categoryId),
}
