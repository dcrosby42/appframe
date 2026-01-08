# BUGS

# S1. Search sidebar: typeahead search unresponsive somtimes

In the sidebar for the Search activity, typeahead search yields no results after HARD reload or switching activities... UNTIL I pop open the command palette then close it, at which point the search begins to work again.  appEvents onSearchInput and onSearchKeyDown are apparently not getting wired-up sometimes.  

Sometimes, "regular" page reload restores behavior.  Howver, a hard relood of the page SOMETIMEs breaks the functionality, SOMEtimes restores it.

This is a regression.  This worked before I started changing some code: Previously, all sidebar content was rendered to the DOM, with visibility controlled via css... my change introduces conditional rendering of html.

Given the randomness of the outcome of reloading the page I feel like there's an event wiring race somewhere but I can't really imagine where that would be.

## Fix

Codex added a document-level event listener for reef:render which directly manually wires up the event handlers for onSearchInput and onSearchKeyDown. 
This is non-great but it works for now.
