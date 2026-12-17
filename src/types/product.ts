// Array of Object
export interface Product{
    id: number;
    title:string;
    price:number;
    description:string;
    category:string;
    image:string;
    rating:Rating;
}
export interface Rating{
    rate:number;
    count:number
}

// Nested Object
// export interface Product {
//     id: number;
//     title: string;
//     price: number;
//     description: string;
//     category: string;
//     image: string;

//     rating: {
//         rate: number;
//         count: number;
//     };
// }