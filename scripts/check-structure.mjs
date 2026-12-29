import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { LIB_FOLDERS, findProjects, projectTags, readAliases, root, walk } from '../tools/architecture.mjs';

const problems = [];
const report = (file, message) => problems.push(`${file.startsWith(root) ? relative(root, file) : file}: ${message}`);

const aliases = readAliases();
const libraries = findProjects();
const registered = new Set(aliases.values());

for (const [alias, target] of aliases) {
  if (!existsSync(join(root, target, 'src', 'index.ts'))) report(alias, `points to a missing library ${target}`);
  const expected = `@${target.replace(/^libs\//, '').replace('/features/', '/')}`;
  if (alias !== expected) report(alias, `alias does not match its folder (expected ${expected})`);
}

const graph = new Map();
for (const library of [...libraries, 'apps/retro-90s']) {
  const project = join(root, library);
  const isLibrary = library.startsWith('libs/');
  if (!projectTags(library)) report(library, 'folder does not say what kind of library it is');
  if (isLibrary) {
    if (!existsSync(join(project, 'src', 'index.ts'))) report(library, 'has no src/index.ts barrel');
    if (!registered.has(library)) report(library, 'is not registered in tsconfig.base.json');
    for (const name of readdirSync(join(project, 'src', 'lib'))) {
      const path = join(project, 'src', 'lib', name);
      if (!statSync(path).isDirectory() || !LIB_FOLDERS.includes(name))
        report(path, 'is not one of the allowed layers');
    }
  }

  const eager = new Set();
  const lazy = new Set();
  for (const file of walk(join(project, 'src'))) {
    const name = file.split(sep).at(-1);
    const text = readFileSync(file, 'utf8');
    const inside = (folder) => file.includes(`${sep}${folder}${sep}`);
    if (isLibrary && name === 'index.ts' && file !== join(project, 'src', 'index.ts'))
      report(file, 'only one barrel per library');
    if (/^\s*\/\/(?!\/)/m.test(text) || /^\s*\/\*(?!\*)/m.test(text) || /<!--/.test(text))
      report(file, 'no comments, names explain');
    if (!name.endsWith('.ts')) continue;

    for (const [, from] of text.matchAll(/from '(@[^']+)'/g)) if (aliases.has(from)) eager.add(from);
    for (const [, from] of text.matchAll(/import\('(@[^']+)'\)/g)) if (aliases.has(from)) lazy.add(from);

    if (/@(Input|Output|HostBinding|HostListener)\(/.test(text))
      report(file, 'use signal inputs, outputs and host metadata');
    if (name.endsWith('.component.ts')) {
      const base = file.slice(0, -3);
      if (!existsSync(`${base}.html`) || !existsSync(`${base}.scss`))
        report(file, 'component needs its .html and .scss files');
      if (!/templateUrl:/.test(text) || !/styleUrl:/.test(text))
        report(file, 'component must use templateUrl and styleUrl');
      if (!/ChangeDetectionStrategy\.OnPush/.test(text)) report(file, 'component must be OnPush');
    }
    if (library.startsWith('libs/retro-pages') && /providedIn:\s*'root'/.test(text))
      report(file, 'services are provided by a component or provideRetroCore, not root');
    if (inside('types') && !name.endsWith('.interface.ts')) report(file, 'files in types/ end with .interface.ts');
    if (!inside('types') && /^(export )?(interface|type) \w/m.test(text))
      report(file, 'types and interfaces live only in types/');
    if (inside('data') && !name.endsWith('.data.ts')) report(file, 'files in data/ end with .data.ts');
    if (inside('services') && !name.endsWith('.service.ts')) report(file, 'files in services/ end with .service.ts');
    if (inside('functions') && !name.endsWith('.function.ts'))
      report(file, 'files in functions/ end with .function.ts');
    if (name.endsWith('.component.ts') && /^(export )?(const|let|function) \w/m.test(text))
      report(file, 'constants live in data/, functions in functions/');
  }
  for (const alias of lazy) if (eager.has(alias)) report(library, `imports ${alias} statically and lazily at once`);
  graph.set(
    library,
    [...eager].map((alias) => aliases.get(alias)),
  );
}

const state = new Map();
const visit = (library, path) => {
  if (state.get(library) === 'done') return;
  if (state.get(library) === 'open') {
    report(library, `circular dependency: ${[...path.slice(path.indexOf(library)), library].join(' → ')}`);
    return;
  }
  state.set(library, 'open');
  for (const next of graph.get(library) ?? []) visit(next, [...path, library]);
  state.set(library, 'done');
};
for (const library of graph.keys()) visit(library, []);

if (problems.length) {
  console.error(
    `Structure check failed (${problems.length}):\n${problems.map((problem) => `  - ${problem}`).join('\n')}`,
  );
  process.exit(1);
}
console.log(`Structure check passed: 1 app, ${libraries.length} libraries.`);
