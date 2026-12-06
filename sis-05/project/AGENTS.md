# Tempo: instructions for coding agents

## Purpose

Tempo is a local demo time tracker. Python's standard library serves a vanilla JS UI and stores timers in SQLite.

## Architecture

`Tracker` in `app.py` owns state, validation and UTC reports; its HTTP handler translates requests and responses. `static/` has the UI. `test_app.py` covers domain and HTTP behavior.

## Setup

Use Python 3.11+ and SQLite with RETURNING support, Node 22+ for JS behavior and syntax checks.

## Safe commands

Run `make test test-js check-js` from project. To try locally, point `python3 app.py --db /tmp/tempo-demo.sqlite3` at fictional test data and keep the loopback bind. There is no separate build.

## Coding conventions

Keep Python dependencies at zero, API responses compatible, UI and report ranges in UTC, and SQL parameterized.

## Test expectations

Prefer a focused diff and a test that fails before the fix. Report what you actually ran.

## Forbidden actions

Do not read or write secrets or use real employee data. Do not deploy to production or expose this app on the network. Do not run destructive commands or remove existing user data. Do not add or upgrade dependencies without human review. Do not run publish.sh for this assignment. Stop for user review before a push or any public release. Never merge a branch or pull request without explicit human approval.
