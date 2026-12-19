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
		".dock-item { color: rgba(255,255,255,.72) !important; transition: transform .18s ease, background .18s ease, color .18s ease; border-radius: var(--rx-radius-md); }",
		".dock-item:hover { color: #fff !important; background: rgba(255,255,255,.1) !important; transform: translateY(-1px); }",
		".dock-item.active, .dock-item[aria-current='page'] { background: rgba(255,255,255,.16) !important; color: #fff !important; }",

		/* Sidebar */
		".body-sidebar { background: #fff; border-right: 1px solid var(--rx-border); }",
		".body-sidebar .sidebar-header { border-bottom: 1px solid var(--rx-border); }",
		".standard-sidebar-item { border-radius: var(--rx-radius-md); transition: background .18s ease, color .18s ease; }",
		".standard-sidebar-item:hover { background: var(--rx-blue-50) !important; }",
		".standard-sidebar-item.active-sidebar { background: var(--rx-blue-100) !important; }",
		".standard-sidebar-item.active-sidebar .item-anchor, .standard-sidebar-item.active-sidebar .sidebar-item-label { color: var(--rx-blue-700) !important; font-weight: 600; }",
		".standard-sidebar-item.active-sidebar .sidebar-item-icon svg { color: var(--rx-blue-700) !important; }",
		".sidebar-item-icon svg { color: var(--rx-blue-600); }",

		/* Navbar / page head */
		".navbar, .shell-header { background: #fff !important; border-bottom: 1px solid var(--rx-border); }",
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

		/* Form controls */
		".form-control:focus, .frappe-control input:focus, .frappe-control textarea:focus, .frappe-control select:focus { border-color: var(--rx-blue-500) !important; box-shadow: 0 0 0 3px var(--rx-blue-100) !important; }",

		/* Indicators */
		".indicator-pill.blue, .indicator.blue { background: var(--rx-blue-100) !important; color: var(--rx-blue-700) !important; }",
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

	injectStyle();

	function run() {
		injectCustomMarkup();
	}

	if (window.frappe && frappe.ready) {
		frappe.ready(run);
	} else {
		document.addEventListener("DOMContentLoaded", run);
	}
})();
