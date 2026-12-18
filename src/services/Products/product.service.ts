import axios from 'axios'
import type { Product } from '@/types/product'

const API_URL = `https://fakestoreapi.com/products`

export const getProducts = async (): Promise<Product[]> => {
    const respone = await axios.get<Product[]>(API_URL)
    return respone.data
}