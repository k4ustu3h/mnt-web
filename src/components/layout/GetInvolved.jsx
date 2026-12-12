import {
	BugReport,
	Code,
} from "@nine-thirty-five/material-symbols-react/rounded";

import CardSection from "@/components/cards/CardSection";
import { GitHubSponsorsIcon } from "@/components/Icons";

const COMMUNITY_OPTIONS = [
	{
		title: "Sponsor Us",
		description:
			"Support ongoing development, maintenance, and new Material 3 Expressive widgets via GitHub Sponsors.",
		cta: "Become a Sponsor",
		href: "https://github.com/sponsors/k4ustu3h",
		Icon: GitHubSponsorsIcon,
	},
	{
		title: "Contribute",
		description:
			"Explore the React + M3E codebase, open pull requests, or help refine components and themes.",
		cta: "View Repository",
		href: "https://github.com/k4ustu3h/mnt",
		Icon: Code,
	},
	{
		title: "Feedback & Bugs",
		description:
			"Request new search providers, wallpaper sources, or report bugs directly on the GitHub issue tracker.",
		cta: "Open Issues",
		href: "https://github.com/k4ustu3h/mnt/issues",
		Icon: BugReport,
	},
];

export default function GetInvolved() {
	return (
		<CardSection
			items={COMMUNITY_OPTIONS}
			title="Get Involved"
			tone="tertiary"
		/>
	);
}
