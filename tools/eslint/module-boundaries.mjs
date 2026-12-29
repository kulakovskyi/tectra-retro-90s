import { dirname, resolve } from 'node:path';
import { boundaryProblem, projectOf, readAliases } from '../architecture.mjs';

const OWN_ALIAS = /^@(core-utils|ui-kit|retro-pages)\//;

const rule = {
  meta: { type: 'problem', schema: [], messages: { boundary: '{{ text }}' } },
  create(context) {
    const project = projectOf(context.filename);
    if (!project) return {};
    const aliases = readAliases();
    const report = (node, text) => context.report({ node, messageId: 'boundary', data: { text } });
    const check = (node) => {
      const name = node?.value;
      if (typeof name !== 'string') return;
      if (name.startsWith('.')) {
        if (projectOf(resolve(dirname(context.filename), name)) !== project)
          report(node, 'relative import leaves the library, use its alias');
        return;
      }
      if (!OWN_ALIAS.test(name)) return;
      const target = aliases.get(name);
      if (!target) return report(node, `${name} is not a registered alias, import the library barrel`);
      if (target === project)
        return report(node, 'a library imports its own files by relative path, not through its alias');
      const problem = boundaryProblem(project, target);
      if (problem) report(node, problem);
    };
    return {
      ImportDeclaration: (node) => check(node.source),
      ImportExpression: (node) => check(node.source),
      ExportAllDeclaration: (node) => check(node.source),
      ExportNamedDeclaration: (node) => check(node.source),
    };
  },
};

export default { rules: { 'module-boundaries': rule } };
