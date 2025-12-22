# Appframe: A Workbench Application Template

## Overview

I'd a low-rider HTML/JS/CSS app template to use as the basis for quick, usually-local single-page apps that may or may not have an API backend.  Rather than being super-general, I'd like to assume the apps built on this framework are about viewing, organizing and editing data and/or documents, ie, a personal note-taking app, a transcript browser, etc.

# UI aspects

What I want in the UI out-of-the-box: A document-editor-style framework, think: IDEs like vscode

* An thin vertical activity bar on the left as the utmost navigation
* A collapsable left bar that contains N accordian panels, for navigating lists, trees, viewing metadata, searching etc.
* A tabbed document work area
* A collapsable bottom panel for debugging, command entry, etc.
* A pop-up command palette for stuff like type-ahead fuzzy finding of commands, documents etc.

# Project / code aspects

* 0-build: I want this written in HTML, JS and CSS.  No sass, no typescript, no bundlers etc.
* To run the app should require nothing more than starting a simple web server in the same dir as index.html
* App root in index.html, paired with subdirs js/ and css/

# Tools / Dependencies

Required tools:

* REQUIRED: reef.js - Minimal reactive rendering and web components
* REQUIRED: navigo.js - For single-page "hash link" navigation
* REQUIRED: mitt - Tiny event bus for app-wide state changes
* CHOSEN: pico.css - Minimal, semantic CSS framework

Optional / desired:

* tinykeys - convenient programmatic keybindings, 
* flexsearch - in-memory search index
* lodash - general programming goodness, 
* external uuid generator if needed

# Asthetics

* Modern and sleek, but...
* Be conscientious of the need to be efficient with work space: don't go overboard with lots of big flashy headers, open space and rounded everything
* Dark and Light mode.  Configurable by user but default to system style.

# Demo App

* The template should be in the form of a working demo app
* Let's roll with a simple text editor application
* Data source is an pre-fab in-mem db of text documents keyed by filename
* Activity icon 1: a big "E" for File Explorer sidebar
* Activity icon 2: a big "S" for Search
* Tabbed editors with a few already-opened text files from the faux doc database.
* Text file db should be loaded from data/text-docs.json
