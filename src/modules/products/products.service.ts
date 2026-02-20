import { Errors } from "../../shared/http/error";
import { ProductRepo } from "./products.repo"


export interface IProductsServiceDeps {
    repo: ProductRepo
}

export const productsService = ({ repo }: IProductsServiceDeps) => ({
    async getAllProducts(params: { page: number; limit: number; search?: string }) {
        if (!params.page || !params.limit) {
            throw Errors.BadRequest("Page and limit are required");
        }

        return repo.findAll(params);
    },

    async getProductById(id: number) {
        // console.log("Getting product by id:", typeof id === 'string');
        const product = await repo.findById(id);
        // console.log("Product found:", product);

        if (!product) {
            console.log("Product not found with id:", id);
            throw Errors.NotFound("Product not found");
        }
        return product;
    },

    async updateProduct(id: number, data: { name?: string; price?: number; color?: string }) {
        const product = await repo.findById(id);
        if (!product) {
            throw Errors.NotFound("Product not found");
        }
        const updatedProduct = await repo.update(id, data);
        return updatedProduct;
    },

    async deleteProduct(id: number) {
        const product = await repo.findById(id);
        if (!product) {
            throw Errors.NotFound("Product not found");
        }
        await repo.delete(id);
        return { message: "Product deleted successfully" };
    }
})