import { baseAPI } from "../../../shared/api/baseApi";
import type { User } from "../model/types";

const userApi = baseAPI.injectEndpoints({
	endpoints: (builder) => ({
		getMe: builder.query<User, void>({
			query: () => "/auth/me",
			providesTags: ["Me"],
		}),
	}),
});

export const { useGetMeQuery } = userApi;
