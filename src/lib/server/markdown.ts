import { posix } from 'node:path';
import type { Element, Root, RootContent } from 'hast';
import rehypePrism from 'rehype-prism-plus';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import remarkCjkFriendly from 'remark-cjk-friendly';
import remarkCjkFriendlyGfmStrikethrough from 'remark-cjk-friendly-gfm-strikethrough';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import type { VFile } from 'vfile';

const assetUrls = import.meta.glob<string>('/content/**/*.{png,jpg,gif,svg,pdf}', {
	eager: true,
	query: '?url',
	import: 'default'
});

const RELATIVE_URL = /^\.\//;
const URL_ATTRIBUTES: Record<string, string> = { img: 'src', a: 'href' };

function walk(node: Root | RootContent, visit: (element: Element) => void) {
	if (node.type === 'element') visit(node);
	if ('children' in node) for (const child of node.children) walk(child, visit);
}

function resolveRelativeAssets() {
	return (tree: Root, file: VFile) => {
		const dir = posix.dirname(file.path);

		walk(tree, (element) => {
			const attribute = URL_ATTRIBUTES[element.tagName];
			const url = attribute && element.properties[attribute];
			if (typeof url !== 'string' || !RELATIVE_URL.test(url)) return;

			const path = posix.join(dir, url.split('/').map(decodeURIComponent).join('/'));
			if (assetUrls[path]) element.properties[attribute] = assetUrls[path];
		});
	};
}

const CODE_TITLE = /title=(?:"([^"]*)"|'([^']*)')/;

const LANGUAGE_TITLES: Record<string, string> = {
	python: 'Python',
	py: 'Python',
	javascript: 'JavaScript',
	js: 'JavaScript',
	typescript: 'TypeScript',
	ts: 'TypeScript',
	jsx: 'JSX',
	tsx: 'TSX',
	bash: 'Bash',
	shell: 'Shell',
	sh: 'Shell',
	zsh: 'Zsh',
	sql: 'SQL',
	css: 'CSS',
	scss: 'SCSS',
	html: 'HTML',
	xml: 'XML',
	json: 'JSON',
	yaml: 'YAML',
	yml: 'YAML',
	markdown: 'Markdown',
	md: 'Markdown',
	cpp: 'C++',
	c: 'C',
	csharp: 'C#',
	java: 'Java',
	kotlin: 'Kotlin',
	swift: 'Swift',
	dart: 'Dart',
	go: 'Go',
	rust: 'Rust',
	php: 'PHP',
	dockerfile: 'Dockerfile',
	gdscript: 'GDScript',
	diff: 'Diff'
};

function codeLanguage(code: Element) {
	const classNames = Array.isArray(code.properties.className) ? code.properties.className : [];
	const found = classNames.find(
		(name): name is string => typeof name === 'string' && name.startsWith('language-')
	);
	return found?.slice('language-'.length).toLowerCase();
}

function codeBlockTitle() {
	const visit = (parent: Root | Element) => {
		parent.children.forEach((child, index) => {
			if (child.type !== 'element') return;
			if (child.tagName !== 'pre') return visit(child);

			const code = child.children.find(
				(node): node is Element => node.type === 'element' && node.tagName === 'code'
			);
			if (!code) return;

			const meta = String(code.data?.meta ?? code.properties.metastring ?? '');
			const match = CODE_TITLE.exec(meta);

			let title: string | undefined;
			if (match) {
				title = match[1] ?? match[2];
				const rest = meta.replace(CODE_TITLE, '').trim();
				if (code.data) code.data.meta = rest;
				if (typeof code.properties.metastring === 'string') code.properties.metastring = rest;
			} else {
				const language = codeLanguage(code);
				title = language ? LANGUAGE_TITLES[language] : undefined;
			}
			if (title === undefined) return;

			parent.children[index] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['code-block'] },
				children: [
					{
						type: 'element',
						tagName: 'div',
						properties: { className: ['code-title'] },
						children: [{ type: 'text', value: title }]
					},
					child
				]
			};
		});
	};

	return (tree: Root) => visit(tree);
}

const processor = unified()
	.use(remarkParse)
	.use(remarkGfm, { singleTilde: false })
	.use(remarkCjkFriendly)
	.use(remarkCjkFriendlyGfmStrikethrough, { singleTilde: false })
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(codeBlockTitle)
	.use(rehypeRaw)
	.use(resolveRelativeAssets)
	.use(rehypePrism, { ignoreMissing: true })
	.use(rehypeStringify);

export async function renderMarkdown(path: string, markdown: string) {
	return String(await processor.process({ path, value: markdown }));
}
