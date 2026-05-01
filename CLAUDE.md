# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A minimal static web application used as a Claude Code practice project. UI text is in Japanese.

## Running

Open `index.html` directly in a browser, or serve it with a static server:

```sh
python -m http.server
```

No build step, no dependencies, no package manager.

## Architecture

Single file: `index.html` contains all markup, styles (embedded `<style>`), and logic (embedded `<script>`). There is no backend, no bundler, and no external libraries. DOM interaction is handled with plain `getElementById` / `addEventListener`.
