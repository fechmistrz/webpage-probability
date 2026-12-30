# Katalog docelowy podaje zmienna środowiskowa DEPLOY_PROBABILITY.
# Bez niej strona trafia do ./public (podgląd lokalny, poza gitem).
OUT := $(if $(DEPLOY_PROBABILITY),$(DEPLOY_PROBABILITY),public)

PANDOC ?= pandoc

HTML   := $(patsubst tresc/%.md,$(OUT)/%.html,$(wildcard tresc/*.md))
STATIC := $(patsubst statyczne/%,$(OUT)/%,$(wildcard statyczne/*))

.PHONY: all
.DELETE_ON_ERROR:

all: $(HTML) $(STATIC)
	@echo "Strona gotowa: $(OUT)/index.html"

$(OUT)/%.html: tresc/%.md szablon.html Makefile | $(OUT)
	$(PANDOC) --from markdown-smart --to html5 --mathjax --fail-if-warnings \
		--template szablon.html --output $@ $<

$(STATIC): $(OUT)/%: statyczne/% | $(OUT)
	cp $< $@

$(OUT):
	mkdir -p $@
