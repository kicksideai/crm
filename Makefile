.PHONY: build ui-kit ui-lock check-deps lockrefresh test
# Every CRM surface lives in ui/src and builds with the standard Wippy Vue
# toolchain into the checked-in static package artifacts.
build: ui-kit
	cd ui && npm ci --no-audit --no-fund && npm run build
# @kickside/ui-kit is a build input: ui/build-inputs/wippy.lock pins it and this
# target materializes the locked artifact into ui/.wippy for npm to link.
ui-kit:
	cd ui/build-inputs && wippy install
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	wippy artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy
ui-lock: ui-kit
	cd ui && npm install --package-lock-only --no-audit --no-fund
check-deps:
	./scripts/check_dependency_versions.sh
	! grep -q '^version:' wippy.yaml || { echo 'wippy.yaml must not pin a release version; Hub selects the next version'; exit 1; }
test:
	cd test && bash ./run.sh $(WIPPY_TEST_ARGS)
lockrefresh:
	cd test && ./prepare.sh && wippy update $(WIPPY_UPDATE_ARGS)
