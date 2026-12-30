# Katalog docelowy podaje zmienna środowiskowa DEPLOY_PROBABILITY.
# Bez niej strona trafia do ./public (podgląd lokalny, poza gitem).
#
# Działa z GNU make i BSD make (FreeBSD), dlatego całość robi zwykłe sh.

PANDOC ?= pandoc

.PHONY: all
all:
	@set -e; \
	out="$${DEPLOY_PROBABILITY:-public}"; \
	command -v $(PANDOC) >/dev/null || { echo "Brakuje programu: $(PANDOC)" >&2; exit 1; }; \
	mkdir -p "$$out"; \
	cp statyczne/* "$$out/"; \
	for md in tresc/*.md; do \
		$(PANDOC) --from markdown-smart --to html5 --mathjax --fail-if-warnings \
			--template szablon.html --output "$$out/$$(basename "$$md" .md).html" "$$md"; \
	done; \
	echo "Strona gotowa: $$out/index.html"
