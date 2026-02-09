//este es el que interactua con nuestra api

import { safeParse } from "valibot";
import { DraftProductSchema, ProductSchema, ProductsSchema, type Product } from "../types"
import axios from "axios";
import { toBoolean } from "../utils";


type ProductData = {
    [k: string]: FormDataEntryValue;
}

export async function appProduct(data : ProductData) {
    //console.log(data)
    try {
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: +data.price
        })
        //console.log(result)
        if(result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products`
            await axios.post(url, {
                name: result.output.name,
                price: result.output.price
            })
         
        } else {
            throw new Error('Datos no validos')
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProducts() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const { data } = await axios(url)
        const result = safeParse(ProductsSchema, data.data)
        if(result.success) {
            return result.output
        } else {
            throw new Error('Hubo un error...')
        }
        //console.log(result)
    } catch (error) {
        console.log(error)
    }
}

export async function getProductById(id : Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        const { data } = await axios(url)
        const result = safeParse(ProductSchema, data.data)
        console.log(result)
        if(result.success) {
            return result.output
        } else {
            throw new Error('Hubo un error...')
        }
        //console.log(result)
    } catch (error) {
        console.log(error)
    }
}

export async function updateProduct(data : ProductData, id : Product['id']) {
    try {
        //forma mas avanzada de validar el precio, lo que hace es forzar a que entre un dato y lo convierta a numero
        const price = Number(data.price)
        if(Number.isNaN(price)) {
            throw new Error('Precio invalido')
        }

        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price,
            availability: toBoolean(data.availability.toString())
        })
        //console.log(result)
        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
            await axios.put(url, result.output)
        }
    } catch (error) {
        console.log(error)
    }
}

export async function deleteProduct(id: Product['id']){
    // console.log(id)
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.delete(url)
    } catch (error) {
        console.log(error)
    }
}

export async function updateProductAvailability(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.patch(url)
    } catch (error) {
        console.log(error)
    }
}