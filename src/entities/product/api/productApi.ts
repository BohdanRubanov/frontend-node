import { baseAPI } from "../../../shared/api/baseApi";
import type { Product } from "../model/types";

const productApi = baseAPI.injectEndpoints({
	endpoints: (builder) => ({
		getProducts: builder.query<Product[], void>({
			query: () => "/products",
		}),
	}),
});

export const { useGetProductsQuery } = productApi;
