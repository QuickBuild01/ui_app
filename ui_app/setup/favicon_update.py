# Copyright (c) 2026, sivakumar and contributors
# License: MIT

import frappe

MARK_URL = "/assets/ui_app/images/rexora_mark.svg"


def execute():
	"""Set the Rexora brand mark as the site favicon (Website Settings).

	Runs on every `bench migrate` via the after_migrate hook in hooks.py.
	Only the favicon field is touched here.
	"""
	frappe.db.set_single_value("Website Settings", "favicon", MARK_URL)
