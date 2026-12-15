import type { Template } from 'tinacms';
import type { ProjectItem } from '../../lib/data';

export const projectsBlockSchema: Template = {
	name: 'projects',
	label: 'Projects',
	fields: [
		{ type: 'string', label: 'Headline', name: 'headline' },
		{ type: 'string', label: 'Intro', name: 'intro' },
		{
			type: 'object', label: 'Projects', name: 'projects', list: true,
			description: 'Shown in this order. Featured projects get a larger tile, so keep them first.',
			ui: { itemProps: (i: ProjectItem) => ({ label: i?.title ?? '' }), defaultItem: { title: 'New project', featured: false } },
			fields: [
				{ type: 'string', label: 'Title', name: 'title' },
				{ type: 'string', label: 'Description', name: 'description', ui: { component: 'textarea' } },
				{ type: 'string', label: 'Site URL', name: 'url' },
				{ type: 'string', label: 'Source URL', name: 'source', description: 'Leave empty to hide the Source link.' },
				{
					type: 'object', label: 'Screenshot', name: 'image', description: '1280 × 800 px (16:10). Other shapes are cropped from the top left.',
					fields: [
						{ name: 'src', label: 'Image Source', type: 'image' },
						{ name: 'alt', label: 'Alt Text', type: 'string' },
					],
				},
				{ type: 'boolean', label: 'Featured (larger tile)', name: 'featured' },
			],
		},
	],
	ui: {
		defaultItem: {
			headline: 'Projects',
			projects: [{ title: 'New project', description: 'What it does, in one sentence.', url: 'https://example.com/', featured: false }],
		},
	},
};
