import type { User } from "../../../entities/user/model/types";
import { baseAPI } from "../../../shared/api/baseApi";

interface AuthRequest {
	email: string;
	password: string;
}

const authApi = baseAPI.injectEndpoints({
	endpoints: (builder) => ({
		register: builder.mutation<User, AuthRequest>({
			query: (data) => ({
				url: "/auth/register",
				method: "POST",
				body: data,
			}),
		}),
		login: builder.mutation<void, AuthRequest>({
			query: (data) => ({
				url: "/auth/login",
				method: "POST",
				body: data,
			}),
			invalidatesTags: ["Me"],
		}),
	}),
});

export const { useRegisterMutation, useLoginMutation } = authApi;
