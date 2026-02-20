import { Errors } from "../../shared/http/error";
import { OrderRepo } from "./orders.repo";


export interface IOrdersServiceDeps {
    repo: OrderRepo
}

export const ordersService = ({ repo }: IOrdersServiceDeps) => ({
    async getAllOrders(params: { page: number; limit: number; search?: string }) {
        if (!params.page || !params.limit) {
            throw Errors.BadRequest("Page and limit are required");
        }

        return repo.findAll(params);
    },

    async updateOrder(id: number, data: {price?: number; size?: string; color?: string;}) {
        const order = await repo.findById(id);
        if (!order) {
            throw Errors.NotFound("Order not found");
        }
        const updatedOrder = await repo.update(id, data);
        return updatedOrder;
    },

    async deleteOrder(id: number) {
        const order = await repo.findById(id);
        if (!order) {
            throw Errors.NotFound("Order not found");
        }
        await repo.delete(id);
        return { message: "Order deleted successfully" };
    }
})