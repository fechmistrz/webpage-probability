# Katalog docelowy podaje zmienna środowiskowa DEPLOY_PROBABILITY.
# Bez niej strona trafia do ./public (podgląd lokalny, poza gitem).
OUT := $(if $(DEPLOY_PROBABILITY),$(DEPLOY_PROBABILITY),public)

PANDOC ?= pandoc
PYTHON ?= python3

HTML    := $(patsubst tresc/%.md,$(OUT)/%.html,$(wildcard tresc/*.md))
WYKRESY := $(patsubst %,$(OUT)/wykresy/%.svg,$(shell $(PYTHON) wykresy.py))
STATIC  := $(patsubst statyczne/%,$(OUT)/%,$(wildcard statyczne/*))

.PHONY: all
.DELETE_ON_ERROR:

all: $(HTML) $(WYKRESY) $(STATIC)
	@echo "Strona gotowa: $(OUT)/index.html"

$(OUT)/%.html: tresc/%.md szablon.html Makefile | $(OUT)
	$(PANDOC) --from markdown-smart --to html5 --mathjax --fail-if-warnings \
		--template szablon.html --output $@ $<

$(OUT)/wykresy/%.svg: wykresy.py | $(OUT)/wykresy
	$(PYTHON) wykresy.py $* > $@

$(STATIC): $(OUT)/%: statyczne/% | $(OUT)
	cp $< $@

$(OUT) $(OUT)/wykresy:
	mkdir -p $@
