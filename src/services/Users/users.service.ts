import axios from 'axios'
import type { User } from '@/types/user'

const API_URL = `https://fakestoreapi.com/users`

export const getUser = async (): Promise<User[]> =>{
    const respone = await axios.get<User[]>(API_URL)

    return respone.data
}