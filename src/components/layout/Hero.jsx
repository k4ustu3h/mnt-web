import { useEffect, useState } from "react";

import { M3eButton } from "@m3e/react/button";
import { M3eShape } from "@m3e/react/shape";
import {
	Download,
	OpenInNew,
} from "@nine-thirty-five/material-symbols-react/rounded";

import { GitHubIcon } from "@/components/Icons";
import NavBar from "@/components/surfaces/NavBar";

const SHAPE_PAIRS = [
	["4-leaf-clover", "hexagon"],
	["7-sided-cookie", "sunny"],
	["puffy", "9-sided-cookie"],
	["8-leaf-clover", "soft-burst"],
	["flower", "gem"],
	["6-sided-cookie", "very-sunny"],
];

export default function Hero() {
	const [shapeIndex, setShapeIndex] = useState(0);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return undefined;
		}

		const timer = window.setInterval(() => {
			setShapeIndex((current) => (current + 1) % SHAPE_PAIRS.length);
		}, 3000);

		return () => window.clearInterval(timer);
	}, []);

	const [primaryShape, accentShape] = SHAPE_PAIRS[shapeIndex];

	return (
		<section className="hero-section">
			<NavBar />
			<div className="hero-inner">
				<div className="hero-preview">
					<div className="hero-preview-frame">
						<img
							alt="Material New Tab preview showing Good Afternoon greeting, Google searchbar, Scallop Clock, Weather widget, and wallpaper attribution"
							className="hero-preview-image"
							src="/images/screen.png"
						/>
					</div>
				</div>

				<div className="hero-content">
					<div aria-hidden="true" className="hero-shapes">
						<M3eShape
							className="hero-shape--primary"
							name={primaryShape}
						/>
						<M3eShape
							className="hero-shape--accent"
							name={accentShape}
						/>
					</div>

					<p className="hero-description">
						A modern, fluid, and customizable New Tab extension
						built with Material 3 Expressive — featuring dynamic
						Monet theming, customizable search, and modular widgets.
					</p>

					<div className="hero-actions">
						<M3eButton href="#download" variant="filled">
							<Download slot="icon" />
							Download
						</M3eButton>
						<M3eButton
							href="https://github.com/k4ustu3h/mnt"
							rel="noreferrer"
							target="_blank"
							variant="tonal"
						>
							<GitHubIcon size={18} slot="icon" />
							GitHub
						</M3eButton>
						<M3eButton
							href="#live-preview"
							onClick={(e) => e.preventDefault()}
							title="Live preview coming soon"
							variant="outlined"
						>
							<OpenInNew slot="icon" />
							Live Preview
						</M3eButton>
					</div>
				</div>
			</div>
		</section>
	);
}
