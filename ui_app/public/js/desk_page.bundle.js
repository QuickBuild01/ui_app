// Rexora desk theme — blue theme for the logged-in desk shell
// (navbar, dock/sidebar, buttons, scrollbars), matching login_page.bundle.js.
// Loaded via app_include_js, so it runs in <head> before the desk DOM
// exists — the <style> tag is injected immediately (CSS applies lazily
// as matching elements appear), and any markup/DOM work waits for
// frappe.ready().

(function () {
	"use strict";

	var CSS = [
		":root {",
		"  --rx-blue-900: #05215c;",
		"  --rx-blue-800: #0a3384;",
		"  --rx-blue-700: #0f4bb5;",
		"  --rx-blue-600: #1559d6;",
		"  --rx-blue-500: #2970f0;",
		"  --rx-blue-400: #4f8cff;",
		"  --rx-blue-100: #e8f0ff;",
		"  --rx-blue-50: #f4f8ff;",
		"  --rx-ink: #192734;",
		"  --rx-border: #e4ebf7;",
		"  --rx-radius-lg: 18px;",
		"  --rx-radius-md: 10px;",
		"  --rx-shadow: 0 16px 36px -14px rgba(10,51,132,.22), 0 6px 14px -6px rgba(10,51,132,.12);",
		"}",

		/* Scrollbars */
		"::-webkit-scrollbar { width: 10px; height: 10px; }",
		"::-webkit-scrollbar-track { background: transparent; }",
		"::-webkit-scrollbar-thumb { background: var(--rx-blue-100); border-radius: 10px; border: 2px solid transparent; background-clip: padding-box; }",
		"::-webkit-scrollbar-thumb:hover { background: var(--rx-blue-400); background-clip: padding-box; }",

		/* App dock / rail */
		".dock { background: linear-gradient(180deg, var(--rx-blue-900), var(--rx-blue-700)); transition: background .3s ease; }",
		/* .dock-logo's own light-grey divider (frappe's stock border, meant to be a
		 * near-invisible hairline on the original white dock) reads as a stray line
		 * once the dock itself is dark — recolor it to the same translucent-white
		 * divider used under the sidebar header instead of just hiding it. */
		".dock-logo { border-bottom-color: rgba(255,255,255,.14) !important; }",
		".dock-item { color: rgba(255,255,255,.72) !important; transition: transform .18s ease, background .18s ease, color .18s ease; border-radius: var(--rx-radius-md); }",
		".dock-item:hover { color: #fff !important; background: rgba(255,255,255,.1) !important; transform: translateY(-1px); }",
		".dock-item.active, .dock-item[aria-current='page'] { background: rgba(255,255,255,.16) !important; color: #fff !important; }",

		/* Sidebar */
		".body-sidebar { background: linear-gradient(180deg, var(--rx-blue-900), var(--rx-blue-700)) !important; border-right: 1px solid rgba(255,255,255,.1); }",
		".body-sidebar .sidebar-header { border-bottom: 1px solid rgba(255,255,255,.14); }",
		".body-sidebar .sidebar-item-label, .body-sidebar .item-anchor, .body-sidebar .sidebar-header, .body-sidebar .sidebar-header *, .body-sidebar h6, .body-sidebar .text-muted { color: rgba(255,255,255,.8) !important; }",
		".standard-sidebar-item { border-radius: var(--rx-radius-md); transition: background .18s ease, color .18s ease; }",
		".standard-sidebar-item:hover { background: rgba(255,255,255,.1) !important; }",
		".standard-sidebar-item:hover .item-anchor, .standard-sidebar-item:hover .sidebar-item-label { color: #fff !important; }",
		".standard-sidebar-item.active-sidebar { background: rgba(255,255,255,.16) !important; }",
		".standard-sidebar-item.active-sidebar .item-anchor, .standard-sidebar-item.active-sidebar .sidebar-item-label { color: #fff !important; font-weight: 600; }",
		".standard-sidebar-item.active-sidebar .sidebar-item-icon svg { color: #fff !important; }",
		".sidebar-item-icon svg { color: rgba(255,255,255,.75); }",

		/* Navbar / page head
		 * This install has no horizontal navbar on regular desk pages at all — only
		 * `/app/desktop` has one, and its real class is `.desktop-navbar`, not
		 * `.navbar` (which matches nothing here) or `.shell-header` (that's actually
		 * the small logo link inside the dock rail's `.dock-logo` — styling it as a
		 * navbar previously left a stray border line under the dock's logo tile,
		 * on top of never actually coloring the real top bar). */
		".desktop-navbar { background: linear-gradient(135deg, var(--rx-blue-900), var(--rx-blue-700)) !important; border-bottom: 1px solid rgba(255,255,255,.12); }",
		".desktop-navbar svg, .desktop-navbar .icon { color: rgba(255,255,255,.85); }",
		".desktop-navbar .search-bar { background: rgba(255,255,255,.12) !important; border-color: rgba(255,255,255,.2) !important; }",
		".desktop-navbar .search-bar input, .desktop-navbar .search-bar ::placeholder { color: rgba(255,255,255,.85) !important; }",
		".desktop-navbar .search-widget-shortcut { color: rgba(255,255,255,.6); }",
		".page-head { background: #fff; border-bottom: 1px solid var(--rx-border); }",
		".page-title .title-text, .title-area h1 { color: var(--rx-ink); }",
		"a { color: var(--rx-blue-600); }",
		"a:hover { color: var(--rx-blue-700); }",

		/* Buttons */
		".btn-primary, .es-button[data-variant='solid'] { background: linear-gradient(135deg, var(--rx-blue-600), var(--rx-blue-500)) !important; border: none !important; box-shadow: 0 8px 18px -8px rgba(21,89,214,.5); transition: transform .15s ease, box-shadow .2s ease, filter .2s ease; }",
		".btn-primary:hover, .es-button[data-variant='solid']:hover { filter: brightness(1.05); transform: translateY(-1px); box-shadow: 0 10px 22px -8px rgba(21,89,214,.6); }",
		".btn-default, .es-button:not([data-variant='solid']) { border: 1.5px solid var(--rx-border) !important; transition: border-color .2s ease, color .2s ease, background .2s ease; }",
		".btn-default:hover, .es-button:not([data-variant='solid']):hover { border-color: var(--rx-blue-400) !important; color: var(--rx-blue-600) !important; background: var(--rx-blue-50) !important; }",

		/* Cards / widgets */
		".widget, .dashboard-card, .form-dashboard-section .form-dashboard-section-body { border-radius: var(--rx-radius-lg); border: 1px solid var(--rx-border); transition: box-shadow .2s ease, transform .2s ease; }",
		".widget:hover { box-shadow: var(--rx-shadow); }",

		/* Form controls — same soft, rounded look as the login screen's fields */
		".form-control, .frappe-control input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='color']), .frappe-control textarea, .frappe-control select { background: var(--rx-blue-50) !important; border: 1.5px solid var(--rx-border) !important; border-radius: var(--rx-radius-md) !important; transition: border-color .2s ease, box-shadow .2s ease, background .2s ease; }",
		".form-control::placeholder, .frappe-control input::placeholder, .frappe-control textarea::placeholder { color: #9aa7b7 !important; }",
		".form-control:focus, .frappe-control input:focus, .frappe-control textarea:focus, .frappe-control select:focus { background: #fff !important; border-color: var(--rx-blue-500) !important; box-shadow: 0 0 0 3px var(--rx-blue-100) !important; }",

		/* Indicators */
		".indicator-pill.blue, .indicator.blue { background: var(--rx-blue-100) !important; color: var(--rx-blue-700) !important; }",

		/* -----------------------------------------------------------------
		 * Apps screen ("/app/desktop") — same two-column idea as the login
		 * page (hero on the left, content on the right), but here the right
		 * side is the real app icon grid instead of a form.
		 * ----------------------------------------------------------------- */
		"body.desktop-page .desktop-container { align-items: stretch !important; }",
		"body.desktop-page .rx-desktop-shell { display: flex; align-items: stretch; width: 100%; min-height: calc(100vh - var(--desktop-navbar-height, 49px)); }",
		"body.desktop-page .rx-desktop-hero { position: relative; flex: 1 1 50%; max-width: 50%; overflow: hidden; display: flex; flex-direction: column; justify-content: center; box-sizing: border-box; padding: clamp(24px,6vh,56px) clamp(24px,4vw,48px); color: #fff; background: radial-gradient(640px circle at var(--mx,72%) var(--my,18%), rgba(255,255,255,.16), transparent 60%), linear-gradient(145deg, var(--rx-blue-900) 0%, var(--rx-blue-700) 52%, var(--rx-blue-500) 100%); transition: background-position .1s linear; isolation: isolate; }",
		"body.desktop-page .rx-desktop-hero::before, body.desktop-page .rx-desktop-hero::after { content: ''; position: absolute; border-radius: 50%; z-index: -1; background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.22), rgba(255,255,255,0) 70%); }",
		"body.desktop-page .rx-desktop-hero::before { width: 340px; height: 340px; top: -120px; right: -120px; animation: rxd-drift-1 9s ease-in-out infinite; }",
		"body.desktop-page .rx-desktop-hero::after { width: 260px; height: 260px; bottom: -100px; left: -80px; background: radial-gradient(circle at 70% 70%, rgba(79,140,255,.35), rgba(79,140,255,0) 70%); animation: rxd-drift-2 11s ease-in-out infinite; }",
		"body.desktop-page .rx-desktop-grid-bg { position: absolute; inset: -44px; z-index: -1; opacity: .12; background-image: linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px); background-size: 44px 44px; mask-image: radial-gradient(ellipse at 20% 20%, black 0%, transparent 70%); animation: rxd-grid-pan 14s linear infinite; }",
		"body.desktop-page .rx-desktop-badge { display: inline-flex; align-items: center; gap: 8px; width: fit-content; padding: 6px 15px; border-radius: 999px; font-size: 14px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: #fff; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.28); backdrop-filter: blur(6px); margin-bottom: clamp(10px,2vh,20px); animation: rxd-fade-up .6s ease both; }",
		"body.desktop-page .rx-desktop-hero h1 { color: #fff; font-size: clamp(46px, 5.2vw, 68px); line-height: 1.12; font-weight: 700; letter-spacing: -.01em; margin: 0 0 clamp(8px,1.5vh,14px); animation: rxd-fade-up .6s .05s ease both; }",
		"body.desktop-page .rx-desktop-hero h1 span { background: linear-gradient(90deg, #bfe0ff, #ffffff 70%); -webkit-background-clip: text; background-clip: text; color: transparent; }",
		"body.desktop-page .rx-desktop-hero p.rx-desktop-sub { font-size: 21px; line-height: 1.5; color: rgba(255,255,255,.85); max-width: 480px; margin: 0 0 clamp(16px,3vh,28px); animation: rxd-fade-up .6s .1s ease both; }",
		"body.desktop-page .rx-desktop-meta { display: flex; gap: 20px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.18); animation: rxd-fade-up .6s .15s ease both; }",
		"body.desktop-page .rx-desktop-meta .rx-meta-item b { display: block; font-size: 26px; font-weight: 700; color: #fff; }",
		"body.desktop-page .rx-desktop-meta .rx-meta-item span { font-size: 14px; color: rgba(255,255,255,.7); }",
		"body.desktop-page .rx-desktop-apps { flex: 1 1 50%; max-width: 50%; min-width: 0; background: linear-gradient(180deg, var(--rx-blue-50), transparent 260px); overflow-y: auto; }",
		"body.desktop-page .rx-desktop-apps .icons-container { margin-top: 0; padding-top: clamp(24px,5vh,44px) !important; }",
		"body.desktop-page .rx-desktop-apps-header { display: flex; align-items: baseline; justify-content: flex-end; padding: 0 20px; margin-bottom: 18px; animation: rxd-fade-up .5s ease both; }",
		"body.desktop-page .rx-desktop-apps-count { font-size: 14px; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; color: var(--rx-blue-600); background: var(--rx-blue-100); padding: 5px 13px; border-radius: 999px; }",
		"body.desktop-page .rx-desktop-apps .icons { gap: 18px !important; }",
		"body.desktop-page .rx-desktop-apps .desktop-icon { border-radius: var(--rx-radius-lg) !important; background: #fff; border: 1px solid var(--rx-border) !important; box-shadow: 0 2px 6px -3px rgba(10,51,132,.1); transition: transform .2s cubic-bezier(.2,.9,.3,1.2), box-shadow .2s ease, border-color .2s ease; animation: rxd-fade-up .5s ease both; }",
		"body.desktop-page .rx-desktop-apps .desktop-icon:hover { transform: translateY(-4px); box-shadow: var(--rx-shadow); border-color: var(--rx-blue-100) !important; z-index: 1; }",
		"body.desktop-page .rx-desktop-apps .icon-container:has(.icon) { background: var(--rx-blue-50); transition: background .2s ease; }",
		"body.desktop-page .rx-desktop-apps .icon-container svg { color: var(--rx-blue-600); transition: color .2s ease; }",
		"body.desktop-page .rx-desktop-apps .desktop-icon:hover .icon-container { background: var(--rx-blue-100) !important; }",
		"body.desktop-page .rx-desktop-apps .desktop-icon:hover .icon-container svg { color: var(--rx-blue-700); }",
		"body.desktop-page .rx-desktop-apps .desktop-icon:hover .icon-title { color: var(--rx-blue-700); }",
		"@media (max-width: 991px) { body.desktop-page .rx-desktop-hero { display: none; } body.desktop-page .rx-desktop-apps { flex: 1 1 100%; } }",
		"@keyframes rxd-fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }",
		"@keyframes rxd-drift-1 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-16px, 12px); } }",
		"@keyframes rxd-drift-2 { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(14px, -10px); } }",
		"@keyframes rxd-grid-pan { from { background-position: 0 0, 0 0; } to { background-position: 44px 44px, 44px 44px; } }",
	].join("\n");

	function injectStyle() {
		if (document.getElementById("rx-desk-theme-style")) return;
		var style = document.createElement("style");
		style.id = "rx-desk-theme-style";
		style.textContent = CSS;
		document.head.appendChild(style);
	}

	// -------------------------------------------------------------------
	// Place any custom HTML/markup you want injected into the desk shell
	// here. This runs once the desk DOM is ready, so selectors like
	// document.querySelector(".navbar") will resolve correctly.
	// -------------------------------------------------------------------
	function injectCustomMarkup() {
		// Example:
		// var el = document.querySelector(".navbar-home");
		// if (el) el.insertAdjacentHTML("beforeend", "<span>Your HTML here</span>");
	}

	// -------------------------------------------------------------------
	// Apps screen ("/app/desktop", the icon grid shown when a user has
	// more than one app, or no default workspace). frappe's DesktopPage
	// rebuilds `.desktop-container` from scratch on every render and then
	// fires a "desktop_screen" event on `document` once the icon grid and
	// navbar are wired up (frappe/desk/page/desktop/desktop.js, setup()).
	// That's the one point after which the icons exist in the DOM but
	// before the user sees the page, so restructuring here can't cause a
	// visible flash/reflow the user would notice.
	// -------------------------------------------------------------------
	function greeting() {
		var hour = new Date().getHours();
		var user = window.frappe && frappe.session && frappe.session.user;
		var name = user && user !== "Administrator" && frappe.boot && frappe.boot.user ? frappe.boot.user.first_name : "";
		var time = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
		return name ? time + ", " + name : time;
	}

	function buildDesktopHero($container, appCount) {
		var greetingText = greeting();
		var today = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

		var hero = document.createElement("div");
		hero.className = "rx-desktop-hero";
		hero.innerHTML =
			'<div class="rx-desktop-grid-bg"></div>' +
			'<span class="rx-desktop-badge">' +
			iconSvg("icon-sparkles") +
			" Rexora Workspace</span>" +
			"<h1>" + escapeHtml(greetingText).replace(/, (.+)$/, ", <span>$1</span>") + "</h1>" +
			'<p class="rx-desktop-sub">Pick up where you left off, or jump into any module on the right to get started.</p>' +
			'<div class="rx-desktop-meta">' +
			'<div class="rx-meta-item"><b>' + appCount + "</b><span>Module" + (appCount === 1 ? "" : "s") + " available</span></div>" +
			'<div class="rx-meta-item"><b>' + today.split(" ")[0].replace(",", "") + "</b><span>" + today.substring(today.indexOf(" ") + 1) + "</span></div>" +
			"</div>";

		var apps = document.createElement("div");
		apps.className = "rx-desktop-apps";
		apps.innerHTML =
			'<div class="rx-desktop-apps-header">' +
			'<span class="rx-desktop-apps-count">' + appCount + " Module" + (appCount === 1 ? "" : "s") + "</span>" +
			"</div>";
		apps.appendChild($container[0]);
		staggerIconFadeIn(apps);

		var shell = document.createElement("div");
		shell.className = "rx-desktop-shell";
		shell.appendChild(hero);
		shell.appendChild(apps);

		return { shell: shell, hero: hero };
	}

	function staggerIconFadeIn(apps) {
		var icons = apps.querySelectorAll(".desktop-icon");
		for (var i = 0; i < icons.length; i++) {
			icons[i].style.animationDelay = Math.min(i * 0.03, 0.4) + "s";
		}
	}

	function iconSvg(id) {
		return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"></use></svg>';
	}

	function escapeHtml(str) {
		return String(str).replace(/[&<>"']/g, function (c) {
			return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
		});
	}

	function addHeroSpotlight(hero) {
		var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduceMotion) return;
		var ticking = false;
		var pendingEvent = null;
		function apply(evt) {
			var rect = hero.getBoundingClientRect();
			var x = ((evt.clientX - rect.left) / rect.width) * 100;
			var y = ((evt.clientY - rect.top) / rect.height) * 100;
			hero.style.setProperty("--mx", x + "%");
			hero.style.setProperty("--my", y + "%");
			ticking = false;
		}
		hero.addEventListener("mousemove", function (evt) {
			pendingEvent = evt;
			if (!ticking) {
				ticking = true;
				window.requestAnimationFrame(function () {
					if (pendingEvent) apply(pendingEvent);
				});
			}
		});
		hero.addEventListener("mouseleave", function () {
			hero.style.removeProperty("--mx");
			hero.style.removeProperty("--my");
		});
	}

	// Collapses the desktop avatar menu down to just "Logout". DesktopPage.setup()
	// (frappe/desk/page/desktop/desktop.js) fires the "desktop_screen" event before
	// calling this.setup_avatar(), so patching the prototype from our handler for
	// that same event — which runs synchronously during the trigger() call — lands
	// before the original method would have run, with no flash of the full menu.
	function patchAvatarMenu() {
		if (!window.frappe || !frappe.ui || !frappe.ui.DesktopPage) return;
		var proto = frappe.ui.DesktopPage.prototype;
		if (proto.setup_avatar && proto.setup_avatar.__rxPatched) return;

		function setup_avatar() {
			var $ = window.jQuery || window.$;
			$(".desktop-avatar").html(frappe.avatar(frappe.session.user, "avatar-medium"));
			new frappe.ui.Dropdown({
				trigger: $(".desktop-avatar"),
				align: "end",
				options: [
					{
						icon: "log-out",
						label: "Logout",
						onclick: function () {
							frappe.app.logout();
						},
					},
				],
			});
		}
		setup_avatar.__rxPatched = true;
		proto.setup_avatar = setup_avatar;
	}

	// Rexora's brand mark, swapped in for Frappe's default logo purely client-side.
	// The navbar logo (#brand-logo) normally comes from Navbar Settings -> App Logo,
	// falling back to frappe's own app_logo_url hook (frappe/desk/page/desktop/desktop.py);
	// the "Framework" tile's icon comes from that same app_logo_url. Swapping both here
	// keeps the customization entirely inside ui_app instead of editing frappe's hooks.py
	// or any site data.
	var REXORA_LOGO = "/assets/ui_app/images/rexora_mark.svg";

	// Every one of these three spots gets rebuilt by frappe on navigation —
	// #brand-logo and the dock's .header-logo are re-rendered on essentially every
	// route change (some async), and the desktop screen's app tile is torn down
	// and rebuilt each time /app/desktop is (re)entered. A one-shot swap (even a
	// polling one) only survives until the next rebuild, which is exactly what
	// was happening: fixed once, then reverted to the stock cube the moment the
	// user navigated away and back. A single persistent MutationObserver re-swaps
	// all three on every DOM change instead of chasing each rebuild path.
	function applyAllLogos() {
		var $ = window.jQuery || window.$;
		if (!$) return;
		$("#brand-logo, .dock-logo .header-logo img, img.app-icon[alt='Framework']").each(function () {
			if (this.getAttribute("src") !== REXORA_LOGO) this.setAttribute("src", REXORA_LOGO);
		});
	}

	function watchAllLogos() {
		applyAllLogos();
		var scheduled = false;
		var observer = new MutationObserver(function () {
			if (scheduled) return;
			scheduled = true;
			window.requestAnimationFrame(function () {
				scheduled = false;
				applyAllLogos();
			});
		});
		observer.observe(document.body, { childList: true, subtree: true });
	}

	function themeDesktopScreen() {
		var $ = window.jQuery || window.$;
		if (!$ || !document.body.classList.contains("desktop-page")) return;

		patchAvatarMenu();

		var $container = $(".desktop-container");
		var $icons = $container.find(".icons-container");
		if (!$container.length || !$icons.length) return;

		var appCount = $icons.find(".desktop-icon").length;
		var built = buildDesktopHero($icons.detach(), appCount);

		$container.empty().append(built.shell);
		addHeroSpotlight(built.hero);
		applyAllLogos();
	}

	injectStyle();

	function run() {
		injectCustomMarkup();
		watchAllLogos();
		if (window.jQuery || window.$) {
			(window.jQuery || window.$)(document).on("desktop_screen", themeDesktopScreen);
		}
		// The first render on a fresh page load may already have fired
		// "desktop_screen" before this listener attached (frappe.ready can
		// resolve after on_page_show), so also run once directly.
		themeDesktopScreen();
	}

	if (window.frappe && frappe.ready) {
		frappe.ready(run);
	} else {
		document.addEventListener("DOMContentLoaded", run);
	}
})();
