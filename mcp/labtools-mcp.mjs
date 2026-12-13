#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const IGNORED_DIRS = new Set([
    '.git',
    'node_modules',
    'vendor',
    'storage',
    'bootstrap/cache',
    'public/build',
    'public/hot',
    '.idea',
    '.vscode',
]);

const TEXT_EXTENSIONS = new Set([
    '.php',
    '.ts',
    '.tsx',
    '.js',
    '.jsx',
    '.mjs',
    '.json',
    '.md',
    '.css',
    '.html',
    '.blade.php',
    '.env.example',
    '.xml',
    '.yaml',
    '.yml',
]);

function toPosix(relPath) {
    return relPath.split(path.sep).join('/');
}

function resolveSafePath(inputPath) {
    const cleaned = String(inputPath || '').replace(/^[/\\]+/, '');
    const resolved = path.resolve(PROJECT_ROOT, cleaned);
    const relative = path.relative(PROJECT_ROOT, resolved);

    if (relative.startsWith('..') || path.isAbsolute(relative)) {
        throw new Error(
            `Path outside project root is not allowed: ${inputPath}`,
        );
    }

    return {
        absolute: resolved,
        relative: toPosix(relative),
    };
}

function isIgnoredRelative(relPosix) {
    if (!relPosix) return false;
    const parts = relPosix.split('/');
    if (IGNORED_DIRS.has(parts[0])) return true;
    for (const ignored of IGNORED_DIRS) {
        if (relPosix === ignored || relPosix.startsWith(`${ignored}/`)) {
            return true;
        }
    }
    return false;
}

function isTextFile(filePath) {
    const lower = filePath.toLowerCase();
    for (const ext of TEXT_EXTENSIONS) {
        if (lower.endsWith(ext)) return true;
    }
    return false;
}

function walkFiles(baseDir = PROJECT_ROOT, maxFiles = 2000) {
    const results = [];

    function visit(currentDir) {
        if (results.length >= maxFiles) return;
        let entries;
        try {
            entries = fs.readdirSync(currentDir, { withFileTypes: true });
        } catch {
            return;
        }

        entries.sort((a, b) => a.name.localeCompare(b.name));

        for (const entry of entries) {
            if (results.length >= maxFiles) break;
            const fullPath = path.join(currentDir, entry.name);
            const relPosix = toPosix(path.relative(PROJECT_ROOT, fullPath));

            if (isIgnoredRelative(relPosix)) continue;

            if (entry.isDirectory()) {
                visit(fullPath);
            } else if (entry.isFile()) {
                results.push({
                    absolute: fullPath,
                    relative: relPosix,
                });
            }
        }
    }

    visit(baseDir);
    return results;
}

function readJsonSafe(relPath) {
    try {
        const { absolute } = resolveSafePath(relPath);
        return JSON.parse(fs.readFileSync(absolute, 'utf8'));
    } catch {
        return null;
    }
}

function readFileLines(relPath, startLine = 1, maxLines = 300) {
    const { absolute, relative } = resolveSafePath(relPath);
    if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
        throw new Error(`File not found: ${relative}`);
    }

    const raw = fs.readFileSync(absolute, 'utf8');
    const lines = raw.split(/\r?\n/);
    const start = Math.max(1, Number(startLine) || 1);
    const limit = Math.min(800, Math.max(1, Number(maxLines) || 300));
    const slice = lines.slice(start - 1, start - 1 + limit);
    const formatted = slice
        .map((line, idx) => `${start + idx}: ${line}`)
        .join('\n');

    const truncated = start - 1 + slice.length < lines.length;
    return {
        path: relative,
        totalLines: lines.length,
        shownRange: `${start}-${start - 1 + slice.length}`,
        truncated,
        content: formatted,
    };
}

function buildProjectOverview() {
    const allFiles = walkFiles(PROJECT_ROOT);
    const pkg = readJsonSafe('package.json');
    const composer = readJsonSafe('composer.json');

    const groups = {
        controllers: [],
        models: [],
        middleware: [],
        services: [],
        actions: [],
        migrations: [],
        routes: [],
        pages: [],
        components: [],
        layouts: [],
        tests: [],
        docs: [],
    };

    for (const f of allFiles) {
        const r = f.relative;
        if (r.startsWith('app/Http/Controllers/')) groups.controllers.push(r);
        else if (r.startsWith('app/Models/')) groups.models.push(r);
        else if (r.startsWith('app/Http/Middleware/'))
            groups.middleware.push(r);
        else if (r.startsWith('app/Services/')) groups.services.push(r);
        else if (r.startsWith('app/Actions/')) groups.actions.push(r);
        else if (r.startsWith('database/migrations/'))
            groups.migrations.push(r);
        else if (r.startsWith('routes/')) groups.routes.push(r);
        else if (r.startsWith('resources/js/pages/')) groups.pages.push(r);
        else if (r.startsWith('resources/js/components/'))
            groups.components.push(r);
        else if (r.startsWith('resources/js/layouts/')) groups.layouts.push(r);
        else if (r.startsWith('tests/')) groups.tests.push(r);
        else if (r.endsWith('.md')) groups.docs.push(r);
    }

    return {
        projectRoot: toPosix(PROJECT_ROOT),
        stack: {
            php: composer?.require?.php ?? null,
            laravel: composer?.require?.['laravel/framework'] ?? null,
            inertiaLaravel:
                composer?.require?.['inertiajs/inertia-laravel'] ?? null,
            fortify: composer?.require?.['laravel/fortify'] ?? null,
            react: pkg?.dependencies?.react ?? null,
            inertiaReact: pkg?.dependencies?.['@inertiajs/react'] ?? null,
            tailwindcss: pkg?.dependencies?.tailwindcss ?? null,
            typescript: pkg?.dependencies?.typescript ?? null,
        },
        counts: Object.fromEntries(
            Object.entries(groups).map(([k, v]) => [k, v.length]),
        ),
        files: groups,
    };
}

function searchCodebase({
    query,
    scope = 'all',
    regex = false,
    caseSensitive = false,
    maxResults = 50,
}) {
    if (!query || !String(query).trim()) {
        throw new Error('Parameter "query" must not be empty.');
    }

    const scopePrefixes = {
        all: [''],
        backend: ['app/', 'routes/', 'database/', 'config/', 'bootstrap/'],
        frontend: ['resources/js/'],
        routes: ['routes/'],
        migrations: ['database/migrations/'],
        tests: ['tests/'],
    };

    const prefixes = scopePrefixes[scope] ?? [''];
    const allFiles = walkFiles(PROJECT_ROOT).filter((f) => {
        if (!isTextFile(f.relative)) return false;
        if (
            f.relative === 'package-lock.json' ||
            f.relative === 'pnpm-lock.yaml' ||
            f.relative === 'composer.lock'
        ) {
            return false;
        }
        return prefixes.some((p) => f.relative.startsWith(p));
    });

    const matcher = regex ? new RegExp(query, caseSensitive ? '' : 'i') : null;
    const needle = caseSensitive ? query : query.toLowerCase();

    const matches = [];
    const limit = Math.min(200, Math.max(1, Number(maxResults) || 50));

    for (const file of allFiles) {
        if (matches.length >= limit) break;
        let raw;
        try {
            raw = fs.readFileSync(file.absolute, 'utf8');
        } catch {
            continue;
        }
        const lines = raw.split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const hit = matcher
                ? matcher.test(line)
                : (caseSensitive ? line : line.toLowerCase()).includes(needle);
            if (hit) {
                matches.push({
                    file: file.relative,
                    line: i + 1,
                    text: line.trim().slice(0, 240),
                });
                if (matches.length >= limit) break;
            }
        }
    }

    return {
        query,
        scope,
        totalMatches: matches.length,
        matches,
    };
}

function inspectLaravelRoutes({ filter = '', source = 'artisan' } = {}) {
    const result = {
        routeFiles: {},
        registeredRoutes: null,
    };

    for (const rf of [
        'routes/web.php',
        'routes/settings.php',
        'routes/console.php',
    ]) {
        try {
            const { absolute } = resolveSafePath(rf);
            if (fs.existsSync(absolute)) {
                result.routeFiles[rf] = fs.readFileSync(absolute, 'utf8');
            }
        } catch {
            // ignore
        }
    }

    if (source === 'artisan') {
        try {
            const output = execFileSync(
                'php',
                ['artisan', 'route:list', '--json'],
                {
                    cwd: PROJECT_ROOT,
                    encoding: 'utf8',
                    timeout: 8000,
                },
            );
            let parsed = JSON.parse(output);
            if (filter) {
                const q = filter.toLowerCase();
                parsed = parsed.filter(
                    (r) =>
                        String(r.uri ?? '')
                            .toLowerCase()
                            .includes(q) ||
                        String(r.name ?? '')
                            .toLowerCase()
                            .includes(q) ||
                        String(r.action ?? '')
                            .toLowerCase()
                            .includes(q),
                );
            }
            result.registeredRoutes = parsed.map((r) => ({
                method: r.method,
                uri: r.uri,
                name: r.name,
                action: r.action,
                middleware: r.middleware,
            }));
        } catch (err) {
            result.artisanError =
                err instanceof Error ? err.message : String(err);
        }
    }

    return result;
}

function inspectDatabaseSchema({ includeLiveCounts = true } = {}) {
    const migrationFiles = walkFiles(
        path.join(PROJECT_ROOT, 'database', 'migrations'),
    ).filter((f) => f.relative.endsWith('.php'));

    const migrations = migrationFiles.map((f) => ({
        file: f.relative,
        content: fs.readFileSync(f.absolute, 'utf8'),
    }));

    let liveSqlite = null;
    if (includeLiveCounts) {
        const dbFile = path.join(PROJECT_ROOT, 'database', 'database.sqlite');
        if (fs.existsSync(dbFile)) {
            try {
                const phpScript = `
$pdo = new PDO('sqlite:' . $argv[1]);
$tables = $pdo->query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")->fetchAll(PDO::FETCH_COLUMN);
$out = [];
foreach ($tables as $t) {
    $cols = $pdo->query('PRAGMA table_info("' . str_replace('"', '""', $t) . '")')->fetchAll(PDO::FETCH_ASSOC);
    $count = (int) $pdo->query('SELECT COUNT(*) FROM "' . str_replace('"', '""', $t) . '"')->fetchColumn();
    $out[$t] = [
        'row_count' => $count,
        'columns' => array_map(fn($c) => [
            'name' => $c['name'],
            'type' => $c['type'],
            'notnull' => (bool)$c['notnull'],
            'default' => $c['dflt_value'],
            'pk' => (bool)$c['pk'],
        ], $cols),
    ];
}
echo json_encode($out, JSON_PRETTY_PRINT);
`;
                const out = execFileSync('php', ['-r', phpScript, dbFile], {
                    cwd: PROJECT_ROOT,
                    encoding: 'utf8',
                    timeout: 5000,
                });
                liveSqlite = JSON.parse(out);
            } catch (err) {
                liveSqlite = {
                    error: err instanceof Error ? err.message : String(err),
                };
            }
        }
    }

    return {
        migrationsCount: migrations.length,
        liveSqlite,
        migrations,
    };
}

function extractPhpClassSummary(content) {
    const classMatch = content.match(/\b(?:class|trait|interface)\s+(\w+)/);
    const methods = [
        ...content.matchAll(
            /\b(?:public|protected|private)\s+(?:static\s+)?function\s+(\w+)\s*\(([^)]*)\)/g,
        ),
    ].map((m) => `${m[1]}(${m[2].replace(/\s+/g, ' ').trim()})`);
    const fillableMatch = content.match(
        /#\[Fillable\(\s*\[([\s\S]*?)\]\s*\)\]/,
    );

    return {
        symbol: classMatch ? classMatch[1] : null,
        fillable: fillableMatch
            ? fillableMatch[1]
                  .split(',')
                  .map((s) => s.trim().replace(/['"]/g, ''))
                  .filter(Boolean)
            : undefined,
        methods,
    };
}

function extractTsxSummary(content) {
    const exports = [
        ...content.matchAll(
            /export\s+(?:default\s+)?(?:function|const|type|interface)\s+(\w+)/g,
        ),
    ].map((m) => m[1]);
    const inertiaRoutes = [
        ...content.matchAll(
            /['"`](\/(?:users|items|tools|transactions|apriori-rules|loans|my-loans|dashboard|login|register)[^'"`]*)/g,
        ),
    ].map((m) => m[1]);
    return {
        exports: [...new Set(exports)],
        referencedRoutes: [...new Set(inertiaRoutes)],
    };
}

function inspectSymbolsMap({ target = 'all' } = {}) {
    const allFiles = walkFiles(PROJECT_ROOT);
    const summary = {};

    const matchTarget = (key) => target === 'all' || target === key;

    if (matchTarget('models')) {
        summary.models = allFiles
            .filter((f) => f.relative.startsWith('app/Models/'))
            .map((f) => ({
                file: f.relative,
                ...extractPhpClassSummary(fs.readFileSync(f.absolute, 'utf8')),
            }));
    }

    if (matchTarget('controllers')) {
        summary.controllers = allFiles
            .filter((f) => f.relative.startsWith('app/Http/Controllers/'))
            .map((f) => ({
                file: f.relative,
                ...extractPhpClassSummary(fs.readFileSync(f.absolute, 'utf8')),
            }));
    }

    if (matchTarget('services')) {
        summary.services = allFiles
            .filter(
                (f) =>
                    f.relative.startsWith('app/Services/') ||
                    f.relative.startsWith('app/Actions/') ||
                    f.relative.startsWith('app/Http/Middleware/'),
            )
            .map((f) => ({
                file: f.relative,
                ...extractPhpClassSummary(fs.readFileSync(f.absolute, 'utf8')),
            }));
    }

    if (matchTarget('pages')) {
        summary.pages = allFiles
            .filter((f) => f.relative.startsWith('resources/js/pages/'))
            .map((f) => ({
                file: f.relative,
                ...extractTsxSummary(fs.readFileSync(f.absolute, 'utf8')),
            }));
    }

    if (matchTarget('components')) {
        summary.components = allFiles
            .filter(
                (f) =>
                    f.relative.startsWith('resources/js/components/') &&
                    !f.relative.startsWith('resources/js/components/ui/'),
            )
            .map((f) => ({
                file: f.relative,
                ...extractTsxSummary(fs.readFileSync(f.absolute, 'utf8')),
            }));
    }

    return summary;
}

const FEATURE_SLICES = {
    auth: [
        'config/fortify.php',
        'app/Providers/FortifyServiceProvider.php',
        'app/Actions/Fortify/CreateNewUser.php',
        'app/Http/Middleware/EnsureUserAccountIsVerified.php',
        'app/Models/User.php',
        'resources/js/pages/auth/login.tsx',
        'resources/js/pages/auth/register.tsx',
        'resources/js/pages/auth/verify-email.tsx',
    ],
    users: [
        'app/Http/Controllers/UserController.php',
        'app/Models/User.php',
        'app/Http/Middleware/EnsureUserAccountIsVerified.php',
        'app/Http/Middleware/EnsureUserIsAdmin.php',
        'database/migrations/2026_12_04_000001_add_account_verification_to_users_table.php',
        'resources/js/pages/users/index.tsx',
    ],
    tools: [
        'app/Http/Controllers/ToolController.php',
        'app/Services/AprioriService.php',
        'resources/js/pages/welcome.tsx',
        'resources/js/pages/tools/index.tsx',
        'resources/js/pages/tools/show.tsx',
        'resources/js/components/tool-card.tsx',
        'resources/js/components/borrow-cart-sheet.tsx',
        'resources/js/context/cart-context.tsx',
    ],
    loans: [
        'app/Http/Controllers/LoanController.php',
        'app/Models/Transaction.php',
        'app/Models/TransactionDetail.php',
        'resources/js/pages/loans/index.tsx',
        'resources/js/components/borrow-cart-sheet.tsx',
    ],
    items: [
        'app/Http/Controllers/ItemController.php',
        'app/Models/Item.php',
        'resources/js/pages/items/index.tsx',
        'resources/js/pages/items/show.tsx',
        'resources/js/pages/items/create.tsx',
        'resources/js/pages/items/edit.tsx',
    ],
    transactions: [
        'app/Http/Controllers/TransactionController.php',
        'app/Http/Controllers/TransactionDetailController.php',
        'app/Models/Transaction.php',
        'app/Models/TransactionDetail.php',
        'resources/js/pages/transactions/index.tsx',
        'resources/js/pages/transactions/show.tsx',
    ],
    apriori: [
        'app/Services/AprioriService.php',
        'app/Http/Controllers/AprioriRuleController.php',
        'app/Models/AprioriRule.php',
        'routes/console.php',
        'resources/js/pages/apriori-rules/index.tsx',
    ],
    dashboard: [
        'app/Http/Controllers/DashboardController.php',
        'app/Http/Middleware/HandleInertiaRequests.php',
        'resources/js/pages/dashboard.tsx',
        'resources/js/components/app-sidebar.tsx',
    ],
    layout: [
        'resources/js/app.tsx',
        'resources/js/layouts/app-layout.tsx',
        'resources/js/layouts/app/app-sidebar-layout.tsx',
        'resources/js/components/app-sidebar.tsx',
        'resources/js/components/nav-main.tsx',
        'resources/js/types/auth.ts',
        'resources/js/types/navigation.ts',
    ],
};

function inspectFeatureSlice({ feature, maxLinesPerFile = 250 }) {
    const fileList = FEATURE_SLICES[feature];
    if (!fileList) {
        throw new Error(
            `Unknown feature "${feature}". Available: ${Object.keys(FEATURE_SLICES).join(', ')}`,
        );
    }

    const files = [];
    for (const rel of fileList) {
        try {
            files.push(readFileLines(rel, 1, maxLinesPerFile));
        } catch (err) {
            files.push({
                path: rel,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }

    return {
        feature,
        fileCount: files.length,
        files,
    };
}

const TOOLS = [
    {
        name: 'project_overview',
        description:
            'Get the entire labToolsSmk Laravel + React project map, tech stack versions, and categorized file tree in a single call instead of listing directories one by one.',
        inputSchema: {
            type: 'object',
            properties: {},
            additionalProperties: false,
        },
    },
    {
        name: 'read_files_batch',
        description:
            'Read multiple project files in one single batch call with line numbers. Ideal for inspecting controllers, models, migrations, and React pages together.',
        inputSchema: {
            type: 'object',
            properties: {
                paths: {
                    type: 'array',
                    items: { type: 'string' },
                    description:
                        'List of relative file paths from the project root (max 20 files per call).',
                },
                start_line: {
                    type: 'integer',
                    description: 'Optional starting line number (default 1).',
                },
                max_lines_per_file: {
                    type: 'integer',
                    description:
                        'Maximum lines to return per file (default 300, max 800).',
                },
            },
            required: ['paths'],
            additionalProperties: false,
        },
    },
    {
        name: 'search_codebase',
        description:
            'Search across project source files (excluding vendor, node_modules, storage, public/build) and return matching lines with file paths and line numbers.',
        inputSchema: {
            type: 'object',
            properties: {
                query: {
                    type: 'string',
                    description: 'Text or regex pattern to search for.',
                },
                scope: {
                    type: 'string',
                    enum: [
                        'all',
                        'backend',
                        'frontend',
                        'routes',
                        'migrations',
                        'tests',
                    ],
                    description: 'Optional folder scope filter (default all).',
                },
                regex: {
                    type: 'boolean',
                    description: 'Treat query as a regular expression.',
                },
                case_sensitive: {
                    type: 'boolean',
                    description:
                        'Whether search is case-sensitive (default false).',
                },
                max_results: {
                    type: 'integer',
                    description:
                        'Maximum matches to return (default 50, max 200).',
                },
            },
            required: ['query'],
            additionalProperties: false,
        },
    },
    {
        name: 'inspect_laravel_routes',
        description:
            'Inspect all Laravel routes from routes/*.php and live `php artisan route:list --json` output in one call.',
        inputSchema: {
            type: 'object',
            properties: {
                filter: {
                    type: 'string',
                    description:
                        'Optional substring filter applied to URI, route name, or controller action.',
                },
                source: {
                    type: 'string',
                    enum: ['artisan', 'files'],
                    description:
                        'Include live artisan route:list JSON ("artisan", default) or only route files ("files").',
                },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'inspect_database_schema',
        description:
            'Inspect all migration files AND live SQLite database table columns & row counts in a single call.',
        inputSchema: {
            type: 'object',
            properties: {
                include_live_counts: {
                    type: 'boolean',
                    description:
                        'Query live database/database.sqlite schema and row counts (default true).',
                },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'inspect_symbols_map',
        description:
            'Extract classes, fillable attributes, controller methods, React page exports, and referenced routes across the entire codebase in one call.',
        inputSchema: {
            type: 'object',
            properties: {
                target: {
                    type: 'string',
                    enum: [
                        'all',
                        'models',
                        'controllers',
                        'services',
                        'pages',
                        'components',
                    ],
                    description: 'Which codebase layer to index (default all).',
                },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'inspect_feature_slice',
        description:
            'Read all related backend and frontend files for a whole application feature in one single call (auth, users, tools, loans, items, transactions, apriori, dashboard, layout).',
        inputSchema: {
            type: 'object',
            properties: {
                feature: {
                    type: 'string',
                    enum: Object.keys(FEATURE_SLICES),
                    description: 'Feature slice name to inspect.',
                },
                max_lines_per_file: {
                    type: 'integer',
                    description:
                        'Max lines to read per file in the slice (default 250, max 800).',
                },
            },
            required: ['feature'],
            additionalProperties: false,
        },
    },
];

const RESOURCES = [
    {
        uri: 'labtools://overview',
        name: 'LabTools Project Overview',
        description: 'Tech stack, counts, and complete source file map.',
        mimeType: 'application/json',
    },
    {
        uri: 'labtools://schema',
        name: 'LabTools Database Schema & Migrations',
        description: 'All migrations and live SQLite table schemas/counts.',
        mimeType: 'application/json',
    },
    {
        uri: 'labtools://routes',
        name: 'LabTools Laravel Routes',
        description: 'Registered application routes and route source files.',
        mimeType: 'application/json',
    },
    {
        uri: 'labtools://symbols',
        name: 'LabTools Codebase Symbols Index',
        description:
            'Models, controllers, services, pages, and components map.',
        mimeType: 'application/json',
    },
];

function handleToolCall(name, args = {}) {
    switch (name) {
        case 'project_overview':
            return buildProjectOverview();
        case 'read_files_batch': {
            const paths = Array.isArray(args.paths)
                ? args.paths.slice(0, 20)
                : [];
            if (paths.length === 0) {
                throw new Error(
                    'Parameter "paths" must contain at least one relative file path.',
                );
            }
            return {
                files: paths.map((p) => {
                    try {
                        return readFileLines(
                            p,
                            args.start_line,
                            args.max_lines_per_file,
                        );
                    } catch (err) {
                        return {
                            path: p,
                            error:
                                err instanceof Error
                                    ? err.message
                                    : String(err),
                        };
                    }
                }),
            };
        }
        case 'search_codebase':
            return searchCodebase({
                query: args.query,
                scope: args.scope,
                regex: args.regex,
                caseSensitive: args.case_sensitive,
                maxResults: args.max_results,
            });
        case 'inspect_laravel_routes':
            return inspectLaravelRoutes({
                filter: args.filter,
                source: args.source,
            });
        case 'inspect_database_schema':
            return inspectDatabaseSchema({
                includeLiveCounts: args.include_live_counts ?? true,
            });
        case 'inspect_symbols_map':
            return inspectSymbolsMap({
                target: args.target ?? 'all',
            });
        case 'inspect_feature_slice':
            return inspectFeatureSlice({
                feature: args.feature,
                maxLinesPerFile: args.max_lines_per_file ?? 250,
            });
        default:
            throw new Error(`Unknown tool: ${name}`);
    }
}

function handleReadResource(uri) {
    switch (uri) {
        case 'labtools://overview':
            return JSON.stringify(buildProjectOverview(), null, 2);
        case 'labtools://schema':
            return JSON.stringify(
                inspectDatabaseSchema({ includeLiveCounts: true }),
                null,
                2,
            );
        case 'labtools://routes':
            return JSON.stringify(
                inspectLaravelRoutes({ source: 'artisan' }),
                null,
                2,
            );
        case 'labtools://symbols':
            return JSON.stringify(
                inspectSymbolsMap({ target: 'all' }),
                null,
                2,
            );
        default:
            throw new Error(`Unknown resource URI: ${uri}`);
    }
}

function sendResponse(message) {
    process.stdout.write(`${JSON.stringify(message)}\n`);
}

function sendResult(id, result) {
    sendResponse({
        jsonrpc: '2.0',
        id,
        result,
    });
}

function sendError(id, code, message) {
    sendResponse({
        jsonrpc: '2.0',
        id,
        error: { code, message },
    });
}

const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
});

rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let msg;
    try {
        msg = JSON.parse(trimmed);
    } catch {
        sendError(null, -32700, 'Parse error');
        return;
    }

    const { id, method, params } = msg;

    // Notifications have no id
    if (id === undefined || id === null) {
        return;
    }

    try {
        switch (method) {
            case 'initialize': {
                const clientVersion = params?.protocolVersion || '2024-11-05';
                sendResult(id, {
                    protocolVersion: clientVersion,
                    capabilities: {
                        tools: { listChanged: false },
                        resources: { subscribe: false, listChanged: false },
                    },
                    serverInfo: {
                        name: 'labtools-smk-mcp',
                        version: '1.0.0',
                    },
                });
                break;
            }
            case 'ping':
                sendResult(id, {});
                break;
            case 'tools/list':
                sendResult(id, { tools: TOOLS });
                break;
            case 'tools/call': {
                try {
                    const data = handleToolCall(
                        params?.name,
                        params?.arguments,
                    );
                    sendResult(id, {
                        content: [
                            {
                                type: 'text',
                                text:
                                    typeof data === 'string'
                                        ? data
                                        : JSON.stringify(data, null, 2),
                            },
                        ],
                        isError: false,
                    });
                } catch (err) {
                    sendResult(id, {
                        content: [
                            {
                                type: 'text',
                                text:
                                    err instanceof Error
                                        ? err.message
                                        : String(err),
                            },
                        ],
                        isError: true,
                    });
                }
                break;
            }
            case 'resources/list':
                sendResult(id, { resources: RESOURCES });
                break;
            case 'resources/read': {
                const uri = params?.uri;
                const text = handleReadResource(uri);
                sendResult(id, {
                    contents: [
                        {
                            uri,
                            mimeType: 'application/json',
                            text,
                        },
                    ],
                });
                break;
            }
            default:
                sendError(id, -32601, `Method not found: ${method}`);
        }
    } catch (err) {
        sendError(id, -32603, err instanceof Error ? err.message : String(err));
    }
});
