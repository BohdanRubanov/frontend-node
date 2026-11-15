import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RegisterRequest, RegisterResponse } from "../types/auth";
import type { Product } from "../types/product";

export const baseAPI = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({
		baseUrl: "http://localhost:3000",
	}),
	endpoints: (builder) => ({
		getProducts: builder.query<Product[], void>({
			query: () => "/products",
		}),
		register: builder.mutation<RegisterResponse, RegisterRequest>({
			query: (data) => ({
				url: "/auth/register",
				method: "POST",
				body: data,
			}),
		}),
	}),
});
export const { useGetProductsQuery, useRegisterMutation } = baseAPI;
