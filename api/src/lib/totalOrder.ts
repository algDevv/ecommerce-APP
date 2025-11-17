import { OrderItem } from "../models";

export function getTotal(order_items: OrderItem[]) {
    const total = order_items.reduce((acc, item) => {
        return acc + Number(item.price) * item.qty
    }, 0)
    return total
}

export function getTotalVat(order_items: OrderItem[], vat: number) {
    const totalVat = order_items.reduce((acc, item) => {
        return acc + (Number(item.price) * item.qty);
    }, 0)
    return totalVat + vat;
}