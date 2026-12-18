export interface User{
    id:number
    email:string
    username:string
    password:string
    name:Name

    phone:number
    address:Address
}
export interface Address{
    city: string
    street:string
    number:number
    zipcode:number
    geolocation:Geolocation

}

export interface Geolocation{
    lat:string
    lang:string
}

export interface Name{
    firstname:string
    lastname:string
}