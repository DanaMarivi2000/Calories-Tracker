import { useState } from "react";
import type { menuItem, OrderItem } from "../types";

const useOrder = () => {
  
    const[order, setOrder]=useState<OrderItem[]>([])
    const [tip, setTip]=useState(0)  
    
    const addItem=(item:menuItem)=>{
        // console.log('agregando...')
        const itemFounded=order.find(orderItem=>orderItem.id===item.id)
        if(itemFounded){
            const updatedOrder=order.map(orderItem=>orderItem.id===item.id?{
                ...orderItem, quantity:orderItem.quantity+1
            }:orderItem)
            console.log(updatedOrder)
            setOrder(updatedOrder)
        }else{
            const newItem:OrderItem={...item, quantity:1}
            console.log(newItem)
            setOrder([...order, newItem])
        }
    }

        const removeItem=(item:OrderItem)=>{
            const findItem=order.find(orderItem=>orderItem.id===item.id)
            if(findItem){
                const updateItem=order.map(orderItem=>orderItem.id===item.id?
                    {...orderItem, quantity: orderItem.quantity>1?orderItem.quantity-1:0}:orderItem)
                    console.log(updateItem)
                    setOrder(updateItem.filter(item=>item.quantity>0))
            }
        }

        const placeOrder=()=>{
            console.log('Guardando')
            setOrder([])
            setTip(0)
        }
          
    return{
        addItem,
        order,
        removeItem,
        tip,
        setTip,
        placeOrder,
  }
}


export default useOrder
