import { Public } from "@nine-thirty-five/material-symbols-react/rounded";

import CardSection from "@/components/cards/CardSection";
import {
	ChromeWebStoreIcon,
	FirefoxIcon,
	GitHubIcon,
} from "@/components/Icons";

const DOWNLOAD_OPTIONS = [
	{
		title: "Chrome Web Store",
		description:
			"Install Material New Tab directly on Google Chrome, Brave, and other Chromium browsers.",
		cta: "Get on Chrome",
		href: "https://chromewebstore.google.com/detail/material-new-tab/oenppeijibmgkmefjjmpifpgokkdmann",
		Icon: ChromeWebStoreIcon,
	},
	{
		title: "Microsoft Edge",
		description:
			"Install the official add-on directly from Microsoft Edge Add-ons with automatic updates.",
		cta: "Get on Edge",
		href: "https://microsoftedge.microsoft.com/addons/detail/mhcfdnepkmhgokodieknmcbfnchmomfh",
		Icon: Public,
	},
	{
		title: "Mozilla Add-ons",
		description:
			"Install the signed extension natively on Mozilla Firefox from the official Add-ons store.",
		cta: "Get on Firefox",
		href: "https://addons.mozilla.org/en-US/firefox/addon/mnt/",
		Icon: FirefoxIcon,
	},
	{
		title: "GitHub Releases",
		description:
			"Download the latest compiled .zip package or build Material New Tab locally from source.",
		cta: "Download Latest",
		href: "https://github.com/k4ustu3h/mnt/releases/latest",
		Icon: GitHubIcon,
	},
];

export default function Downloads() {
	return (
		<CardSection id="download" items={DOWNLOAD_OPTIONS} title="Downloads" />
	);
}
