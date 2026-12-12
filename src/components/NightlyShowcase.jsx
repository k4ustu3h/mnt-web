import { M3eButton } from "@m3e/react/button";
import { M3eChip } from "@m3e/react/chips";
import { M3eHeading } from "@m3e/react/heading";
import {
	Download,
	Science,
} from "@nine-thirty-five/material-symbols-react/rounded";

export default function NightlyShowcase() {
	return (
		<section className="section-band nightly-section">
			<M3eChip className="nightly-chip" variant="outlined">
				PRE-RELEASE
			</M3eChip>

			<Science className="nightly-icon" size={64} />

			<M3eHeading
				className="section-title"
				level={2}
				size="medium"
				variant="display"
			>
				Want Nightly Builds?
			</M3eHeading>

			<p className="lead-copy nightly-copy">
				Try the latest builds straight from main before they land in
				browser extension stores.
			</p>

			<div className="nightly-actions">
				<M3eButton
					href="https://nightly.link/k4ustu3h/mnt/workflows/build_nightly/main/dist-nightly-artifact"
					rel="noreferrer"
					size="medium"
					target="_blank"
					variant="filled"
				>
					<Download slot="icon" />
					Download Nightly
				</M3eButton>
				<M3eButton
					href="https://github.com/k4ustu3h/mnt/releases/tag/nightly"
					rel="noreferrer"
					size="medium"
					target="_blank"
					variant="tonal"
				>
					Nightly Releases
				</M3eButton>
			</div>
		</section>
	);
}
