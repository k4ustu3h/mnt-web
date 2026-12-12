export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-inner">
				<div className="footer-top">
					<div className="footer-brand-wrap">
						<img
							alt="Material New Tab logo"
							height={32}
							src="/logo.svg"
							width={32}
						/>
						<span>Material New Tab</span>
					</div>

					<p className="footer-tagline">
						A modern, fluid, and customizable New Tab extension
						crafted around Material 3 Expressive.
					</p>
				</div>

				<div className="footer-bottom">
					<span className="footer-copy">
						© 2026 Material New Tab Contributors
					</span>
					<span className="footer-sep" aria-hidden="true">
						-
					</span>
					<a
						className="footer-link"
						href="https://github.com/k4ustu3h/mnt/blob/main/LICENSE"
						rel="noreferrer"
						target="_blank"
					>
						GPL-3.0 License
					</a>
				</div>
			</div>
		</footer>
	);
}
