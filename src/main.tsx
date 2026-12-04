import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./app/styles/index.css";

import { AppProviders } from "./app/providers/AppProviders.tsx";
import { AppRouter } from "./app/router/AppRouter.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<AppProviders>
			<AppRouter></AppRouter>
		</AppProviders>
	</StrictMode>,
);
