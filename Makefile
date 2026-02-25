# Tools
GO_BIN := $(shell which go)
BUN_BIN := $(shell which bun)
FSWATCH_BIN := $(shell which watchman)
AIR_BIN := $(shell which air)
TW_BIN    := $(shell which tailwindcss)

# Project info
PROJECT_NAME := $(shell basename $(CURDIR))
STATIC_DIR := ui/assets
BUILD_DIR := bin

# Simple color scheme
CYAN := \033[36m
DIM := \033[2m
RESET := \033[0m

# Basic symbols
CHECK := ✓
ARROW := →
WARN := ⚠

.PHONY: build css  dev clean test help 


build:
	@printf "\n$(CYAN)Building project$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@env GOOS=linux CGO_ENABLED=0 $(GO_BIN) build -o  $(BUILD_DIR)/$(PROJECT_NAME) $(MAIN_GO)
	@printf "$(CHECK) Build complete\n"

build-windows:
	@printf "\n$(CYAN)Building for Windows$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@env GOOS=windows GOARCH=amd64 CGO_ENABLED=0 $(GO_BIN) build -o $(BUILD_DIR)/$(PROJECT_NAME).exe ./cmd/web/
	@printf "$(CHECK) Windows build complete\n"

build-mac:
	@printf "\n$(CYAN)Building for macOS$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@env GOOS=darwin GOARCH=amd64 CGO_ENABLED=0 $(GO_BIN) build -o $(BUILD_DIR)/$(PROJECT_NAME)-mac ./cmd/web/
	@printf "$(CHECK) macOS build complete\n"

# build all platforms at once
build-all: build build-windows build-mac
	@printf "\n$(CHECK) All platform builds complete\n"

css:
	@printf "\n$(CYAN)Generating CSS$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@$(TW_BIN) -i $(STATIC_DIR)/css/input.css -o $(STATIC_DIR)/css/main.css --minify
	@printf "$(CHECK) CSS generated\n"

# Development with hot reloading using Air
# dev: air-config templ css
dev:
	@printf "\n$(CYAN)Starting development server$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@if [ -z "$(AIR_BIN)" ]; then \
		printf "$(WARN) Air not found. Install with: go install github.com/air-verse/air@latest\n"; \
		exit 1; \
	fi
	@printf "$(CHECK) Visit http://localhost:8090 (Air proxy)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@# Run CSS watcher and Air in parallel, kill both on Ctrl+C
	@trap 'kill 0' INT; \
		$(TW_BIN) -i $(STATIC_DIR)/css/input.css -o $(STATIC_DIR)/css/main.css --watch --minify & \
		air & \
		wait

clean:
	@printf "\n$(CYAN)Cleaning build files$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@rm -rf $(BUILD_DIR)
	@rm -rf tmp
	@rm -f build-errors.log
	@printf "$(CHECK) Clean complete\n"


test:
	@printf "\n$(CYAN)Running tests$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@$(GO_BIN) test -v -count=1 -cover ./...


help:
	@printf "\n$(CYAN)Available commands$(RESET)\n"
	@printf "$(DIM)────────────────────────────────────$(RESET)\n"
	@printf "  make build$(RESET)         $(ARROW) Build project\n"
	@printf "  make build-windows$(RESET)  $(ARROW) Build for Windows (.exe)\n"
	@printf "  make build-mac$(RESET)      $(ARROW) Build for macOS\n"
	@printf "  make build-all$(RESET)      $(ARROW) Build for all platforms\n"
	@printf "  make css$(RESET)           $(ARROW) Generate CSS\n"
	@printf "  make clean$(RESET)         $(ARROW) Clean build files\n"
	@printf "  make test$(RESET)          $(ARROW) Run tests\n\n"
	@printf "$(CYAN)Development workflow:$(RESET)\n"
	@printf "  make dev$(RESET)           $(ARROW) Start development\n\n"
	@printf "  Browser$(RESET)         $(ARROW) Visit http://localhost:8081\n\n"
