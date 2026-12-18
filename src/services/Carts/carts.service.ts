import axios from "axios";
import type { Cart } from "@/types/cart";

const API_URL = `https://fakestoreapi.com/carts`

export const getCart = async (): Promise<Cart[]> => {
    const respone = await axios.get<Cart[]>(API_URL)
    return respone.data
}
