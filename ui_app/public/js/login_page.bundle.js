// =====================================================================
// Rexora — Custom Login Theme (Blue / Professional)
// App: ui_app
// Single-file theme: injects its own CSS (no separate stylesheet) and
// restructures the stock Frappe login page into a two-column layout
// (brand hero + form) with field icons — without touching the
// authentication logic that already lives in login.js.
// =====================================================================

(function () {
	"use strict";

	var STYLE_ID = "rx-login-theme-style";

	var CSS = [
		"#page-login {",
		"  --rx-blue-900: #05215c;",
		"  --rx-blue-800: #0a3384;",
		"  --rx-blue-700: #0f4bb5;",
		"  --rx-blue-600: #1559d6;",
		"  --rx-blue-500: #2970f0;",
		"  --rx-blue-400: #4f8cff;",
		"  --rx-blue-100: #e8f0ff;",
		"  --rx-blue-50: #f4f8ff;",
		"  --rx-ink: #0f1b33;",
		"  --rx-muted: #64748b;",
		"  --rx-border: #e4ebf7;",
		"  --rx-radius-lg: 22px;",
		"  --rx-radius-md: 14px;",
		"  --rx-shadow: 0 30px 60px -20px rgba(10,51,132,.28), 0 10px 25px -10px rgba(10,51,132,.15);",
		"  height: 100vh;",
		"  overflow: hidden;",
		"  background: var(--rx-blue-50);",
		"  font-family: 'Inter','Segoe UI',-apple-system,BlinkMacSystemFont,Roboto,Helvetica,Arial,sans-serif;",
		"}",
		/* Safe unconditional: this whole stylesheet is only ever injected
		   (by injectStyle, below) once we have already confirmed #page-login
		   exists, so html/body only get this rule on the login page itself. */
		"html, body { height: 100%; overflow: hidden; margin: 0; }",

		/* NOTE: the #page-login opacity hide/reveal rule (the anti-flash
		   guard) now lives in login_page.bundle.css, loaded as a render-blocking
		   stylesheet in <head>. It has to be a real <link rel="stylesheet">
		   to take effect before first paint — a <style> added by this
		   script (which only runs at the bottom of <body>) cannot prevent
		   paints that already happened. Everything else (actual design)
		   stays here. */

		/* Page skeleton */
		"#page-login .page-content-wrapper { height: 100%; display: flex; align-items: stretch; padding: 0; max-width: 100%; overflow: hidden; }",
		"#page-login .page-breadcrumbs { display: none !important; }",
		"#page-login main.container { max-width: 100% !important; width: 100%; height: 100%; padding: 0 !important; margin: 0 !important; }",
		"#page-login .page-header-wrapper { display: none !important; }",
		"#page-login .page_content { width: 100%; }",
		"#page-login .rx-shell { display: flex; height: 100%; width: 100%; align-items: stretch; }",

		/* Left hero / branding panel */
		"#page-login .rx-hero { position: relative; flex: 1 1 48%; overflow: hidden; display: flex; flex-direction: column; justify-content: center; box-sizing: border-box; height: 100%; padding: clamp(16px,5vh,56px) clamp(24px,4vw,56px); color: #fff; background: radial-gradient(640px circle at var(--mx,72%) var(--my,18%), rgba(255,255,255,.16), transparent 60%), linear-gradient(145deg, var(--rx-blue-900) 0%, var(--rx-blue-700) 52%, var(--rx-blue-500) 100%); transition: background-position .1s linear; isolation: isolate; }",
		"#page-login .rx-hero::before, #page-login .rx-hero::after { content: ''; position: absolute; border-radius: 50%; z-index: -1; background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.22), rgba(255,255,255,0) 70%); }",
		"#page-login .rx-hero::before { width: 420px; height: 420px; top: -140px; right: -140px; animation: rx-drift-1 9s ease-in-out infinite; }",
		"#page-login .rx-hero::after { width: 320px; height: 320px; bottom: -120px; left: -100px; background: radial-gradient(circle at 70% 70%, rgba(79,140,255,.35), rgba(79,140,255,0) 70%); animation: rx-drift-2 11s ease-in-out infinite; }",
		"#page-login .rx-hero-grid { position: absolute; inset: -44px; z-index: -1; opacity: .12; background-image: linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px); background-size: 44px 44px; mask-image: radial-gradient(ellipse at 20% 20%, black 0%, transparent 70%); animation: rx-grid-pan 14s linear infinite; }",
		"#page-login .rx-hero-badge { display: inline-flex; align-items: center; gap: 8px; width: fit-content; padding: 5px 13px; border-radius: 999px; font-size: 15px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: #fff; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.28); backdrop-filter: blur(6px); margin-bottom: clamp(8px,2vh,20px); animation: rx-fade-up .6s ease both; animation-play-state: paused; }",
		"#page-login .rx-hero-badge svg { width: 14px; height: 14px; stroke: #bfe0ff; }",
		"#page-login .rx-hero h1 { color: #fff; font-size: clamp(32px, 4.3vw, 50px); line-height: 1.12; font-weight: 700; letter-spacing: -.01em; margin: 0 0 clamp(6px,1.5vh,14px); max-width: 560px; animation: rx-fade-up .6s .05s ease both; animation-play-state: paused; }",
		"#page-login .rx-hero h1 span { background: linear-gradient(90deg, #bfe0ff, #ffffff 70%); -webkit-background-clip: text; background-clip: text; color: transparent; }",
		"#page-login .rx-hero p.rx-hero-sub { font-size: clamp(16px, 1.35vw, 19px); line-height: 1.5; color: rgba(255,255,255,.85); max-width: 490px; margin: 0 0 clamp(10px,2.2vh,24px); animation: rx-fade-up .6s .1s ease both; animation-play-state: paused; }",
		"#page-login .rx-feature-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: clamp(6px,1.2vh,12px); max-width: 460px; margin-bottom: clamp(12px,2.5vh,26px); animation: rx-fade-up .6s .15s ease both; animation-play-state: paused; }",
		"#page-login .rx-feature { display: flex; align-items: center; gap: 10px; padding: clamp(7px,1.2vh,11px) clamp(10px,1.5vw,13px); border-radius: var(--rx-radius-md); background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); transition: transform .25s ease, background .25s ease; }",
		"#page-login .rx-feature:hover { transform: translateY(-2px); background: rgba(255,255,255,.14); }",
		"#page-login .rx-feature .rx-feature-icon { flex: none; width: 28px; height: 28px; border-radius: 9px; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,.18); transition: transform .3s ease, background .25s ease; }",
		"#page-login .rx-feature:hover .rx-feature-icon { transform: rotate(-8deg) scale(1.12); background: rgba(255,255,255,.3); }",
		"#page-login .rx-feature .rx-feature-icon svg { width: 15px; height: 15px; stroke: #fff; }",
		"#page-login .rx-feature span.rx-feature-label { font-size: 16px; font-weight: 500; color: #eef4ff; letter-spacing: .01em; }",
		"#page-login .rx-hero-stats { display: flex; gap: clamp(16px,3vw,28px); padding-top: clamp(10px,2vh,20px); border-top: 1px solid rgba(255,255,255,.18); max-width: 460px; animation: rx-fade-up .6s .2s ease both; animation-play-state: paused; }",
		"#page-login .rx-hero-stats .rx-stat b { display: block; font-size: clamp(22px,2.3vw,28px); font-weight: 700; color: #fff; }",
		"#page-login .rx-hero-stats .rx-stat span { font-size: 14px; color: rgba(255,255,255,.7); }",

		/* Right form panel */
		"#page-login .rx-form-panel { flex: 1 1 52%; display: flex; align-items: center; justify-content: center; box-sizing: border-box; height: 100%; padding: clamp(14px,4vh,40px) clamp(16px,3vw,32px); background: radial-gradient(640px circle at 88% -8%, rgba(41,112,240,.07) 0%, transparent 60%), radial-gradient(520px circle at -8% 108%, rgba(41,112,240,.06) 0%, transparent 55%), #ffffff; position: relative; overflow-y: auto; }",
		/* frappe's own login.bundle.scss already sets `.for-signup, .for-forgot,
		 * .for-login-with-email-link, .for-email-login { display: none; }` by
		 * default — only login.js's reset_sections()/toggle(true) reveals one of
		 * them, on demand. Our own rule here used to list all four sections with
		 * `display: flex`, which (being more specific: #page-login + section +
		 * class vs. frappe's plain class selector) WON over frappe's `display:
		 * none` and undid it, so every non-default section rendered visible the
		 * instant this stylesheet applied — before login.js got a chance to hide
		 * them again — reading as a flash of the signup/forgot card. Scoping the
		 * flex layout to `.for-login` only (the one section with no default
		 * `display: none` to fight) leaves frappe's hiding intact; the outer
		 * .rx-form-panel flex wrapper centers whichever section becomes visible
		 * later same as it always did. */
		"#page-login section.for-login { width: 100%; display: flex; justify-content: center; align-items: center; }",
		"#page-login section.for-signup, #page-login section.for-forgot, #page-login section.for-login-with-email-link { width: 100%; }",
		/* The entrance pop (rx-card-in) is scoped to the initial .for-login card only.
		 * Every section (.for-login, .for-forgot, .for-signup, .for-login-with-email-link)
		 * has its own separate .page-card sitting in the DOM the whole time, just
		 * hidden/shown on navigation — so giving every one of them the same
		 * opacity-0-to-1 entrance animation made switching to "Forgot password?"
		 * replay that animation from scratch the first time it's revealed, reading
		 * as a flash/flicker instead of a smooth instant swap. */
		"#page-login .login-content.page-card { position: relative; width: 100%; max-width: 400px; max-height: 100%; box-sizing: border-box; background: #fff; border-radius: var(--rx-radius-lg); box-shadow: var(--rx-shadow); border: 1px solid var(--rx-border); padding: clamp(18px,4vh,32px) clamp(18px,3vw,32px); animation: rx-glow-pulse 3.5s .55s ease-in-out infinite; animation-play-state: paused; transition: transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease; will-change: transform; transform-style: preserve-3d; }",
		"#page-login section.for-login .login-content.page-card { animation: rx-card-in .55s cubic-bezier(.16,1,.3,1) both, rx-glow-pulse 3.5s .55s ease-in-out infinite; animation-play-state: paused, running; }",
		"#page-login .login-content.page-card:hover, #page-login .login-content.page-card.rx-tilting { box-shadow: var(--rx-shadow), 0 0 44px 8px rgba(41,112,240,.3) !important; }",
		"#page-login .page-card-head { align-items: flex-start; gap: 14px !important; }",
		"#page-login .page-card-head .app-logo { width: 46px; height: 46px; border-radius: 12px; padding: 6px; background: var(--rx-blue-50); box-shadow: 0 0 0 1px var(--rx-border); animation: rx-logo-float 3.2s ease-in-out infinite; }",
		"#page-login .page-card-head-text h4 { font-size: 23px !important; font-weight: 700 !important; color: var(--rx-ink) !important; letter-spacing: -.01em; }",
		"#page-login .page-card-subtitle { color: var(--rx-muted) !important; font-size: 13.5px !important; }",

		/* Form fields */
		"#page-login .form-group label { font-weight: 600 !important; color: var(--rx-ink) !important; font-size: 12.8px !important; text-transform: uppercase; letter-spacing: .03em; }",
		"#page-login .email-field, #page-login .password-field { position: relative; }",
		"#page-login .rx-input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); display: flex; pointer-events: none; color: var(--rx-muted); z-index: 2; transition: transform .2s ease, color .2s ease; }",
		"#page-login .email-field:focus-within .rx-input-icon, #page-login .password-field:focus-within .rx-input-icon { transform: translateY(-50%) scale(1.18); color: var(--rx-blue-500); }",
		"#page-login .rx-input-icon svg { width: 16px; height: 16px; stroke: currentColor; }",
		"#page-login .email-field .form-control, #page-login .password-field .form-control { padding-left: 40px !important; }",
		"#page-login .password-field .toggle-password { z-index: 2; }",
		"#page-login .form-control { height: 46px; border-radius: var(--rx-radius-md) !important; border: 1.5px solid var(--rx-border) !important; background: var(--rx-blue-50) !important; font-size: 14.5px; color: var(--rx-ink); transition: border-color .2s ease, box-shadow .2s ease, background .2s ease; }",
		"#page-login .form-control::placeholder { color: #9aa7bf; }",
		"#page-login .form-control:focus { border-color: var(--rx-blue-500) !important; background: #fff !important; box-shadow: 0 0 0 4px var(--rx-blue-100) !important; outline: none; transform: translateY(-1px); }",
		"#page-login .field-error { font-size: 12px !important; font-weight: 500; }",
		"#page-login .form-group.invalid .form-control { border-color: #e03636 !important; background: #fff5f5 !important; }",
		"#page-login .form-group.invalid .rx-input-icon { color: #e03636; }",
		"#page-login a[href='#forgot'] { color: var(--rx-blue-600) !important; font-weight: 600 !important; font-size: 13px !important; }",
		"#page-login a[href='#forgot']:hover { text-decoration: underline; }",

		/* Buttons */
		"#page-login .es-button { border-radius: var(--rx-radius-md) !important; height: 46px; font-weight: 600 !important; font-size: 14.5px !important; transition: transform .15s ease, box-shadow .2s ease, filter .2s ease; }",
		"#page-login .es-button[data-variant='solid'] { position: relative; overflow: hidden; background: linear-gradient(135deg, var(--rx-blue-600), var(--rx-blue-500)) !important; border: none !important; box-shadow: 0 10px 22px -8px rgba(21,89,214,.55); }",
		"#page-login .es-button[data-variant='solid']::after { content: ''; position: absolute; top: 0; left: -60%; width: 40%; height: 100%; background: linear-gradient(120deg, transparent, rgba(255,255,255,.35), transparent); transform: skewX(-20deg); transition: left .6s ease; }",
		"#page-login .es-button[data-variant='solid']:hover::after { left: 130%; }",
		"#page-login .rx-ripple { position: absolute; border-radius: 50%; background: rgba(255,255,255,.55); transform: scale(0); opacity: .6; pointer-events: none; animation: rx-ripple-anim .6s ease-out forwards; }",
		"#page-login .es-button[data-variant='solid']:hover { transform: translateY(-1px); filter: brightness(1.06); box-shadow: 0 14px 28px -8px rgba(21,89,214,.6); }",
		"#page-login .es-button[data-variant='solid']:active { transform: translateY(0); }",
		"#page-login .es-button:not([data-variant='solid']) { background: #fff !important; border: 1.5px solid var(--rx-border) !important; color: var(--rx-ink) !important; }",
		"#page-login .es-button:not([data-variant='solid']):hover { border-color: var(--rx-blue-400) !important; color: var(--rx-blue-600) !important; background: var(--rx-blue-50) !important; }",
		"#page-login .es-button[aria-busy='true'] { opacity: .85; pointer-events: none; display: flex; align-items: center; justify-content: center; }",
		"#page-login .es-spinner { width: 18px; height: 18px; border-radius: 50%; border: 2.5px solid rgba(255,255,255,.4); border-top-color: #fff; display: inline-block; animation: rx-spin .7s linear infinite; }",

		/* Alerts / banners */
		"#page-login .es-alert { border-radius: var(--rx-radius-md) !important; border: 1px solid transparent !important; font-size: 13.3px !important; padding: 12px 14px !important; }",
		"#page-login .es-alert[data-theme='red'] { background: #fff1f1 !important; border-color: #ffd4d4 !important; color: #b42318 !important; }",
		"#page-login .es-alert[data-theme='green'] { background: #effaf3 !important; border-color: #c9ecd6 !important; color: #0f7a40 !important; }",
		"#page-login .invalid-login { animation: rx-shake .4s ease; }",

		/* Signup disabled / resend link / footer */
		"#page-login .signup-disabled-message .indicator { border-radius: 999px; padding: 4px 12px; }",
		"#page-login .sign-up-message a, #page-login .resend-link a { color: var(--rx-blue-600) !important; font-weight: 600; }",
		"#page-login .page-footer { display: none !important; }",
		"body > footer.web-footer, body > .web-footer { display: none !important; }",

		/* Animations */
		"@keyframes rx-fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }",
		"@keyframes rx-card-in { from { opacity: 0; transform: translateY(18px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }",
		"@keyframes rx-spin { to { transform: rotate(360deg); } }",
		"@keyframes rx-shake { 10%, 90% { transform: translateX(-1px); } 20%, 80% { transform: translateX(2px); } 30%, 50%, 70% { transform: translateX(-4px); } 40%, 60% { transform: translateX(4px); } }",
		"@keyframes rx-drift-1 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-18px, 14px); } }",
		"@keyframes rx-drift-2 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(16px, -12px); } }",
		"@keyframes rx-grid-pan { from { background-position: 0 0, 0 0; } to { background-position: 44px 44px, 44px 44px; } }",
		"@keyframes rx-glow-pulse { 0%, 100% { box-shadow: var(--rx-shadow), 0 0 0 0 rgba(41,112,240,0); } 50% { box-shadow: var(--rx-shadow), 0 0 30px 2px rgba(41,112,240,.18); } }",
		"@keyframes rx-logo-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }",
		"@keyframes rx-ripple-anim { to { transform: scale(2.6); opacity: 0; } }",

		/* Responsive */
		"@media (max-width: 991px) { #page-login .rx-hero { display: none; } #page-login .rx-form-panel { flex: 1 1 100%; } }",
		"#page-login.rx-ready .rx-hero-badge, #page-login.rx-ready .rx-hero h1, #page-login.rx-ready .rx-hero p.rx-hero-sub, #page-login.rx-ready .rx-feature-grid, #page-login.rx-ready .rx-hero-stats { animation-play-state: running; }",
		"#page-login.rx-ready .login-content.page-card { animation-play-state: running; }",
		"#page-login.rx-ready section.for-login .login-content.page-card { animation-play-state: running, running; }",

		"@media (max-width: 575.98px) { #page-login .login-content.page-card { min-height: auto !important; height: auto !important; border-radius: 18px !important; border: 1px solid var(--rx-border) !important; padding: 28px 20px !important; } #page-login section.for-login, #page-login section.for-signup, #page-login section.for-forgot, #page-login section.for-login-with-email-link { padding: 16px 0; } #page-login .rx-form-panel { padding: 24px 16px; } }",
	].join("\n");

	function injectStyle() {
		if (document.getElementById(STYLE_ID)) return;
		var style = document.createElement("style");
		style.id = STYLE_ID;
		style.type = "text/css";
		style.appendChild(document.createTextNode(CSS));
		// Must land in <head> *before* any paint of #page-login happens.
		// Since this script executes synchronously at its position in the
		// body, document.head still exists and is the right target.
		(document.head || document.documentElement).appendChild(style);
	}

	function run() {
		var pageLogin = document.getElementById("page-login");
		if (!pageLogin || pageLogin.dataset.rxThemed === "1") return;
		pageLogin.dataset.rxThemed = "1";

		injectStyle();
		buildHero(pageLogin);
		addFieldIcons(pageLogin);
		addInteractivity(pageLogin);

		// Reveal the themed page. Done synchronously, in the same tick the
		// style was injected and markup restructured, so the browser never
		// gets a chance to paint the pre-theme layout.
		pageLogin.classList.add("rx-ready");
	}

	// -------------------------------------------------------------
	// Left branding / hero panel
	// -------------------------------------------------------------
	function buildHero(pageLogin) {
		var pageContent = pageLogin.querySelector(".page_content");
		if (!pageContent || !pageContent.parentNode) return;

		var shell = document.createElement("div");
		shell.className = "rx-shell";

		var hero = document.createElement("div");
		hero.className = "rx-hero";
		hero.innerHTML = heroMarkup();

		var formPanel = document.createElement("div");
		formPanel.className = "rx-form-panel";

		pageContent.parentNode.insertBefore(shell, pageContent);
		formPanel.appendChild(pageContent);
		shell.appendChild(hero);
		shell.appendChild(formPanel);
	}

	function heroMarkup() {
		var features = [
			{ icon: "icon-store", label: "Retail & E-commerce" },
			{ icon: "icon-factory", label: "Manufacturing" },
			{ icon: "icon-stethoscope", label: "Healthcare" },
			{ icon: "icon-graduation-cap", label: "Education" },
			{ icon: "icon-banknote", label: "Finance & Accounts" },
			{ icon: "icon-truck", label: "Logistics & Supply" },
		];

		var featureHtml = features
			.map(function (f) {
				return (
					'<div class="rx-feature">' +
					'<span class="rx-feature-icon">' +
					iconSvg(f.icon) +
					"</span>" +
					'<span class="rx-feature-label">' +
					f.label +
					"</span>" +
					"</div>"
				);
			})
			.join("");

		return (
			'<div class="rx-hero-grid"></div>' +
			'<span class="rx-hero-badge">' +
			iconSvg("icon-sparkles") +
			" Unified Business Platform</span>" +
			"<h1>One platform to run <span>every industry</span> you operate in</h1>" +
			'<p class="rx-hero-sub">Rexora brings sales, inventory, finance, HR and operations ' +
			"together in a single secure workspace built for multi-industry enterprises.</p>" +
			'<div class="rx-feature-grid">' +
			featureHtml +
			"</div>" +
			'<div class="rx-hero-stats">' +
			'<div class="rx-stat"><b>12+</b><span>Industries served</span></div>' +
			'<div class="rx-stat"><b>99.9%</b><span>Platform uptime</span></div>' +
			'<div class="rx-stat"><b>24/7</b><span>Support &amp; monitoring</span></div>' +
			"</div>"
		);
	}

	function iconSvg(id) {
		return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"></use></svg>';
	}

	// -------------------------------------------------------------
	// Leading icons inside the email / password fields
	// -------------------------------------------------------------
	function addFieldIcons(pageLogin) {
		pageLogin.querySelectorAll(".email-field").forEach(function (wrap) {
			if (wrap.querySelector(".rx-input-icon")) return;
			wrap.insertAdjacentHTML("afterbegin", '<span class="rx-input-icon">' + iconSvg("icon-mail") + "</span>");
		});
		pageLogin.querySelectorAll(".password-field").forEach(function (wrap) {
			if (wrap.querySelector(".rx-input-icon")) return;
			wrap.insertAdjacentHTML("afterbegin", '<span class="rx-input-icon">' + iconSvg("icon-lock") + "</span>");
		});
	}

	// -------------------------------------------------------------
	// Interactive animations: cursor-follow spotlight on the hero,
	// a subtle 3D tilt on the login card, and a ripple on button clicks.
	// All guarded by prefers-reduced-motion.
	// -------------------------------------------------------------
	function addInteractivity(pageLogin) {
		var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduceMotion) return;

		var hero = pageLogin.querySelector(".rx-hero");
		var card = pageLogin.querySelector(".login-content.page-card");
		var ticking = false;
		var pendingEvent = null;

		function applyHeroSpotlight(evt) {
			var rect = hero.getBoundingClientRect();
			var x = ((evt.clientX - rect.left) / rect.width) * 100;
			var y = ((evt.clientY - rect.top) / rect.height) * 100;
			hero.style.setProperty("--mx", x + "%");
			hero.style.setProperty("--my", y + "%");
			ticking = false;
		}

		if (hero) {
			hero.addEventListener("mousemove", function (evt) {
				pendingEvent = evt;
				if (!ticking) {
					ticking = true;
					window.requestAnimationFrame(function () {
						if (pendingEvent) applyHeroSpotlight(pendingEvent);
					});
				}
			});
			hero.addEventListener("mouseleave", function () {
				hero.style.removeProperty("--mx");
				hero.style.removeProperty("--my");
			});
		}

		if (card) {
			var tiltTicking = false;
			var tiltEvent = null;

			function applyTilt(evt) {
				var rect = card.getBoundingClientRect();
				var px = (evt.clientX - rect.left) / rect.width - 0.5;
				var py = (evt.clientY - rect.top) / rect.height - 0.5;
				var rotateY = px * 8;
				var rotateX = py * -8;
				card.style.transform =
					"perspective(900px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg) translateY(-2px)";
				tiltTicking = false;
			}

			card.addEventListener("mouseenter", function () {
				card.classList.add("rx-tilting");
			});
			card.addEventListener("mousemove", function (evt) {
				tiltEvent = evt;
				if (!tiltTicking) {
					tiltTicking = true;
					window.requestAnimationFrame(function () {
						if (tiltEvent) applyTilt(tiltEvent);
					});
				}
			});
			card.addEventListener("mouseleave", function () {
				card.classList.remove("rx-tilting");
				card.style.transform = "";
			});
		}

		pageLogin.addEventListener("click", function (evt) {
			var btn = evt.target.closest(".es-button[data-variant='solid']");
			if (!btn) return;
			var rect = btn.getBoundingClientRect();
			var size = Math.max(rect.width, rect.height) * 1.4;
			var ripple = document.createElement("span");
			ripple.className = "rx-ripple";
			ripple.style.width = ripple.style.height = size + "px";
			ripple.style.left = evt.clientX - rect.left - size / 2 + "px";
			ripple.style.top = evt.clientY - rect.top - size / 2 + "px";
			btn.appendChild(ripple);
			window.setTimeout(function () {
				ripple.remove();
			}, 650);
		});
	}

	// Run immediately: this <script> tag is placed after all of the login
	// markup in the page source, so by the time the browser parses and
	// executes it, #page-login and its children already exist in the DOM.
	// Waiting for frappe.ready()/DOMContentLoaded here would delay the
	// restructuring until *after* the browser has already painted the
	// original layout, causing a visible flash/jump — so we deliberately
	// do NOT wait for those.
	run();

	// Safety nets only, in case this script is ever loaded with defer/async
	// or injected before the login markup exists.
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", run);
	}
	document.addEventListener("login_rendered", run);
})();
