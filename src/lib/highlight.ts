import { createCssVariablesTheme, createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import type { Snippet } from "@/data/snippets";

/** The colours are the --code-* variables in globals.css. */
const theme = createCssVariablesTheme({ name: "portfolio", variablePrefix: "--code-" });

const highlighter = createHighlighterCore({
  themes: [theme],
  langs: [
    import("shiki/langs/python.mjs"),
    import("shiki/langs/java.mjs"),
    import("shiki/langs/tsx.mjs"),
    import("shiki/langs/javascript.mjs"),
  ],
  engine: createJavaScriptRegexEngine(),
});

/** Runs on the server only, so none of the highlighter reaches the browser. */
export async function highlight({ code, language }: Snippet) {
  return (await highlighter).codeToHtml(code, { lang: language, theme: "portfolio" });
}
