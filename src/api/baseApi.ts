import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RegisterRequest, RegisterResponse } from "../types/auth";
import type { Product } from "../types/product";

type LoginRequest = {
	email: string;
	password: string;
};

type UserResponse = {
	id: number;
	email: string;
};

export const baseAPI = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({
		baseUrl: "http://localhost:3000",
		credentials: "include",
	}),
	tagTypes: ["Me"],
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
		login: builder.mutation<void, LoginRequest>({
			query: (data) => ({
				url: "/auth/login",
				method: "POST",
				body: data,
			}),
			invalidatesTags: ["Me"],
		}),
		getMe: builder.query<UserResponse, void>({
			query: () => "/auth/me",
			providesTags: ["Me"],
		}),
	}),
});
export const {
	useGetProductsQuery,
	useRegisterMutation,
	useLoginMutation,
	useGetMeQuery,
} = baseAPI;
