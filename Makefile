.PHONY: run-core run-dashboard clean help

help:
	@echo "LCHI Project Commands:"
	@echo "  make run-core      - Start the LCHI Orchestrator"
	@echo "  make run-dashboard - Start the tactical dashboard server"
	@echo "  make clean         - Remove temporary files"

run-core:
	@echo "[*] Starting LCHI Core..."
	python3 -m core.main

run-dashboard:
	@echo "[*] Starting LCHI Dashboard on http://localhost:8080"
	python3 dashboard/server.py

clean:
	find . -type d -name "__pycache__" -exec rm -rf {} +
	@echo "[*] Cleaned up __pycache__."
