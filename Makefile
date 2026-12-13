# install and install-immutable run yarn directly. Every other target runs
# tools/<target>.sh, where ordering and flags live.
.PHONY: install install-immutable check-deps setup-dev setup-worktree

install:
	yarn install

# CI installation with lockfile validation
install-immutable:
	yarn install --immutable

check-deps setup-dev setup-worktree:
	@./tools/$@.sh
