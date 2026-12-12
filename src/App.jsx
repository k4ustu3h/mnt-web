import { createPortal } from "react-dom";

import { M3eTheme } from "@m3e/react/theme";

import Downloads from "@/components/Downloads";
import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/layout/Footer";
import GetInvolved from "@/components/layout/GetInvolved";
import Hero from "@/components/layout/Hero";
import NightlyShowcase from "@/components/NightlyShowcase";

export default function App() {
	return (
		<>
			{createPortal(
				<M3eTheme
					color="#2962ff"
					motion="expressive"
					scheme="auto"
					variant="expressive"
				/>,
				document.body,
			)}
			<main>
				<Hero />
				<FeatureGrid />
				<Downloads />
				<GetInvolved />
				<NightlyShowcase />
			</main>
			<Footer />
		</>
	);
}
