import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const ALLOWED_TYPES = {
  app: ['shell', 'shared', 'ui', 'util'],
  shell: ['shell', 'feature', 'shared', 'ui', 'util'],
  feature: ['shared', 'ui', 'util'],
  shared: ['shared', 'ui', 'util'],
  ui: ['ui', 'util'],
  util: ['util'],
};

export const ALLOWED_SCOPES = {
  retro: ['retro', 'shared'],
  shared: ['shared'],
};

export const LIB_FOLDERS = ['modules', 'services', 'types', 'data', 'functions', 'providers', 'routes'];

export function projectTags(projectPath) {
  const parts = projectPath.split('/');
  if (parts[0] === 'apps') return { type: 'app', scope: 'retro' };
  if (parts[1] === 'core-utils') return { type: 'util', scope: 'shared' };
  if (parts[1] === 'ui-kit') return { type: 'ui', scope: 'shared' };
  if (parts[2] === 'shared') return { type: 'shared', scope: 'retro' };
  if (parts.at(-2) === 'features') return { type: 'feature', scope: 'retro' };
  if (parts.at(-1) === 'shell') return { type: 'shell', scope: 'retro' };
  return null;
}

export function projectOf(file) {
  const parts = relative(root, file).split(sep);
  if (parts[0] === 'apps') return parts.slice(0, 2).join('/');
  const source = parts.indexOf('src');
  return parts[0] === 'libs' && source > 0 ? parts.slice(0, source).join('/') : null;
}

export function readAliases() {
  const { compilerOptions } = JSON.parse(readFileSync(join(root, 'tsconfig.base.json'), 'utf8'));
  return new Map(
    Object.entries(compilerOptions.paths).map(([alias, [target]]) => [
      alias,
      target.replace(/^\.\//, '').replace(/\/src\/index\.ts$/, ''),
    ]),
  );
}

export function walk(directory, files = []) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

export function findProjects(directory = join(root, 'libs'), found = []) {
  if (existsSync(join(directory, 'src'))) {
    found.push(relative(root, directory).split(sep).join('/'));
    return found;
  }
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) findProjects(path, found);
  }
  return found;
}

export function boundaryProblem(from, to) {
  const source = projectTags(from);
  const target = projectTags(to);
  if (!source || !target) return `unknown kind of project: ${source ? to : from}`;
  if (!ALLOWED_TYPES[source.type].includes(target.type))
    return `type:${source.type} (${from}) must not depend on type:${target.type} (${to})`;
  if (!ALLOWED_SCOPES[source.scope].includes(target.scope))
    return `scope:${source.scope} (${from}) must not depend on scope:${target.scope} (${to})`;
  return null;
}
