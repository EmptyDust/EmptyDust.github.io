"use strict";

// Keep TeX out of Markdown's emphasis, table and backslash parsing. Restore it
// before hexo-filter-mathjax (priority 5) renders the imported study logs.
const fragments = /(`{3,}|~{3,})[^\n]*\n[\s\S]*?\1|(`+)[^\n]*?\2|\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|(?<!\\)\$(?!\$)(?:\\.|[^$\\\n])+\$/g;
const escapeHtml = value => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

hexo.extend.filter.register("before_post_render", data => {
  if (!data.study_log) return data;
  data._studyLogTex = [];
  data.content = data.content.replace(fragments, fragment => {
    if (/^[`~]/.test(fragment)) return fragment;
    const display = fragment.startsWith("$$") || fragment.startsWith("\\[");
    const width = fragment.startsWith("$") && !display ? 1 : 2;
    const formula = escapeHtml(fragment.slice(width, -width));
    const token = `STUDYLOGTEX${data._studyLogTex.length}END`;
    data._studyLogTex.push({ token, formula, display });
    return display ? `\n\n${token}\n\n` : token;
  });
  return data;
}, 5);

hexo.extend.filter.register("after_post_render", data => {
  for (const { token, formula, display } of data._studyLogTex || []) {
    const math = display ? `\\[${formula}\\]` : `\\(${formula}\\)`;
    data.content = data.content.replace(`<p>${token}</p>`, token).replaceAll(token, math);
  }
  delete data._studyLogTex;
  return data;
}, 1);
