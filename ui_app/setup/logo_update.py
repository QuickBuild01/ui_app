# Copyright (c) 2026, sivakumar and contributors
# License: MIT

import frappe

MARK_URL = "/assets/ui_app/images/rexora_mark.svg"


def execute():
	"""Set the Rexora brand mark as the app logo (Website Settings) shown
	above "Sign In" on the login page, and in the navbar.

	Runs on every `bench migrate` via the after_migrate hook in hooks.py.
	Only the app_logo field is touched here.
	"""
	frappe.db.set_single_value("Website Settings", "app_logo", MARK_URL)
