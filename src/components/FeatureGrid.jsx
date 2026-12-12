import {
	Apps,
	Contrast,
	Palette,
	Schedule,
	Search,
	Shapes,
	TextFields,
	Wallpaper,
} from "@nine-thirty-five/material-symbols-react/rounded";

import CardSection from "@/components/cards/CardSection";

const FEATURES = [
	{
		title: "Dynamic Monet Theming",
		description:
			"Automatically extracts prominent colors from image and video wallpapers to dynamically tint the entire New Tab theme.",
		Icon: Palette,
	},
	{
		title: "M3 Expressive (MD3E)",
		description:
			"Built around the latest Material Design 3 Expressive guidelines with spring motion tokens, container shapes, and responsive layouts.",
		Icon: Shapes,
	},
	{
		title: "Variable Typography",
		description:
			"Native Google Sans Flex with dynamic width, weight, and rounded axis controls for crisp, scalable headings and widgets.",
		Icon: TextFields,
	},
	{
		title: "Multiple Wallpapers",
		description:
			"Personalize your backdrop using Lorem Picsum (New Tab, Hourly, or Daily), NASA APOD images & videos, or custom local uploads.",
		Icon: Wallpaper,
	},
	{
		title: "Customizable Searchbar",
		description:
			"Search directly from your New Tab with a toggleable, clearable M3E searchbar supporting Google, DuckDuckGo, Bing, YouTube, and Wikipedia.",
		Icon: Search,
	},
	{
		title: "Scallop Clock & Weather",
		description:
			"A 12-sided geometric Scallop Clock paired with live geolocation-driven weather forecasts powered by Open-Meteo.",
		Icon: Schedule,
	},
	{
		title: "Google Apps Container",
		description:
			"A clean drawer housing custom monochrome iconography for Google apps with selectable Material 3 Expressive container shapes.",
		Icon: Apps,
	},
	{
		title: "Accessibility & Contrast",
		description:
			"Fine-tune UI legibility with Light, Dark, or System themes and adjustable Standard, Medium, and High contrast levels.",
		Icon: Contrast,
	},
];

export default function FeatureGrid() {
	return <CardSection items={FEATURES} title="Features" tone="primary" />;
}
