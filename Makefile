.PHONY: update-proto

update-proto:
	@echo "Forcing update of @chaty-app/proto..."
	cd packages/chaty-app && pnpm uninstall @chaty-app/proto && pnpm add @chaty-app/proto@latest
	cd packages/chaty-client && pnpm uninstall @chaty-app/proto && pnpm add @chaty-app/proto@latest
	@echo "Done."

compile-client: 
	@echo "Compiling chaty client"
	cd packages/chaty-client && tsc
