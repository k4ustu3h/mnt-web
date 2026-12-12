import { M3eAppBar } from "@m3e/react/app-bar";
import { M3eHeading } from "@m3e/react/heading";

export default function NavBar() {
	return (
		<M3eAppBar>
			<div className="hero-brand" slot="leading">
				<img
					alt="Material New Tab logo"
					height={48}
					src="/logo.svg"
					width={48}
				/>
				<M3eHeading
					className="hero-title"
					emphasized
					level={1}
					size="small"
					variant="display"
				>
					Material New Tab
				</M3eHeading>
			</div>
		</M3eAppBar>
	);
}
