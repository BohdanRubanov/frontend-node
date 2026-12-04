import { ApiProvider } from "@reduxjs/toolkit/query/react";
import {BrowserRouter} from "react-router"
import { baseAPI } from "../../shared/api/baseApi";
import type { ReactNode } from "react";

interface AppProvidersProps {
    children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps){
    return (
        <ApiProvider api={baseAPI}>
            <BrowserRouter>{children}</BrowserRouter>
        </ApiProvider>
    )
}