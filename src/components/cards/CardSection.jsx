import { M3eButton } from "@m3e/react/button";
import { M3eCard } from "@m3e/react/card";
import { M3eHeading } from "@m3e/react/heading";

export default function CardSection({ id, items, title, tone }) {
	const sectionClass = tone
		? `section-band section-band--${tone}`
		: "section-band";

	return (
		<section className={sectionClass} id={id}>
			<M3eHeading
				className="section-title"
				level={2}
				size="medium"
				variant="display"
			>
				{title}
			</M3eHeading>

			<div className="card-grid">
				{items.map(
					({ cta, description, href, Icon, title: cardTitle }) => (
						<M3eCard
							className="info-card"
							key={cardTitle}
							variant="elevated"
						>
							<div className="card-content" slot="content">
								<div className="card-header">
									<span className="card-icon">
										<Icon size={48} />
									</span>
									<M3eHeading
										emphasized
										level={3}
										size="medium"
										variant="headline"
									>
										{cardTitle}
									</M3eHeading>
								</div>
								<p className="card-description">
									{description}
								</p>
							</div>
							{cta && href && (
								<div end="" slot="actions">
									<M3eButton
										href={href}
										rel="noreferrer"
										target="_blank"
										variant="filled"
									>
										{cta}
									</M3eButton>
								</div>
							)}
						</M3eCard>
					),
				)}
			</div>
		</section>
	);
}
