app_name = "ui_app"
app_title = "Ui App"
app_publisher = "sivakumar"
app_description = "This is for UI Customization"
app_email = "sivakumar@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "ui_app",
# 		"logo": "/assets/ui_app/logo.png",
# 		"title": "Ui App",
# 		"route": "/ui_app",
# 		"has_permission": "ui_app.api.permission.has_app_permission",
# 	}
# ]

# The dock, the rail down the left of the desk, is a document rather than a hook. Author it in
# Manage Dock on a developer-mode site and press Export to App, and it is written to
# `ui_app/dock/ui_app/ui_app.json` for git to carry. An app that ships none has no
# rail: its sidebar gets a switcher in the header instead.
#
# A companion app, one that extends a host app rather than standing on its own, says so with
# `mount_on` on that same record, and its entries are appended to the host's rail. Mounting keeps
# the companion off the apps screen, so it takes precedence over any add_to_apps_screen above.

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_js loads only on logged-in desk pages (not the login page),
# referenced by bare bundle name so `bench build` compiles it and hashes
# the output filename automatically.
app_include_js = "desk_page.bundle.js"

# include js, css files in header of web template
# login_page.bundle.css is a 3-line anti-flash guard only (#page-login
# opacity hide/reveal) — it has to be a real stylesheet so the browser
# treats it as render-blocking in <head>; a <style> injected by JS at the
# bottom of <body> can't prevent a paint that already happened. All real
# design/theme rules stay in login_page.bundle.js.
# These are referenced by bare bundle name (not a literal /assets/ path),
# which is what tells `bench build` to compile them and gives each build
# a fresh content hash in the output filename automatically — no manual
# ?v= cache-busting needed, ever. Run `bench build --app ui_app` after
# editing either file for the change to take effect.
web_include_css = "login_page.bundle.css"
web_include_js = "login_page.bundle.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "ui_app/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_kanban_js = {"doctype" : "public/js/doctype_kanban.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "ui_app/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# automatically load and sync documents of this doctype from downstream apps
# importable_doctypes = [doctype_1]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "ui_app.utils.jinja_methods",
# 	"filters": "ui_app.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "ui_app.install.before_install"
# after_install = "ui_app.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "ui_app.uninstall.before_uninstall"
# after_uninstall = "ui_app.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "ui_app.utils.before_app_install"
# after_app_install = "ui_app.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "ui_app.utils.before_app_uninstall"
# after_app_uninstall = "ui_app.utils.after_app_uninstall"

# Migration
# ------------------
# Runs on every `bench migrate` (not a one-time patch). Sets the Rexora
# brand mark as both the site favicon and the login/navbar app logo via
# Website Settings.
after_migrate = [
	"ui_app.setup.favicon_update.execute",
	"ui_app.setup.logo_update.execute",
]

# Build
# ------------------
# To hook into the build process

# after_build = "ui_app.build.after_build"

# To hook into the build process of other apps
# The list of apps being built is passed as an argument

# after_app_build = "ui_app.build.after_app_build"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "ui_app.notifications.get_notification_config"

# Awesome Bar
# -----------
# Extra search results: list of dicts with label, description, route, index.
# route: ["List", "ToDo"], "/desk/docs/some/page", or "https://example.com"
# awesomebar_search = ["ui_app.search.awesomebar_results"]

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"ui_app.tasks.all"
# 	],
# 	"daily": [
# 		"ui_app.tasks.daily"
# 	],
# 	"hourly": [
# 		"ui_app.tasks.hourly"
# 	],
# 	"weekly": [
# 		"ui_app.tasks.weekly"
# 	],
# 	"monthly": [
# 		"ui_app.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "ui_app.install.before_tests"

# Extend DocType Class
# ------------------------------
#
# Specify custom mixins to extend the standard doctype controller.
# extend_doctype_class = {
# 	"Task": "ui_app.custom.task.CustomTaskMixin"
# }

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "ui_app.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "ui_app.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["ui_app.utils.before_request"]
# after_request = ["ui_app.utils.after_request"]

# Job Events
# ----------
# before_job = ["ui_app.utils.before_job"]
# after_job = ["ui_app.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"ui_app.auth.validate"
# ]

# on_social_login = "ui_app.auth.on_social_login"

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []
