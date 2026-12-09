import {ProjectsIcon} from '@sanity/icons/Projects'
import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

/**
 * A project page (Figma "Project / Website Example", 2086:209).
 * - "Details" fill the intro at the top of the page and the project lists.
 * - "Sections" are the blocks below it: add, remove and drag them into any order.
 * - Drag projects in the Projects list to set their order on the site.
 */
export const project = defineType({
  name: 'project',
  title: 'Project',
  icon: ProjectsIcon,
  type: 'document',
  orderings: [orderRankOrdering],
  groups: [
    {name: 'details', title: 'Details', default: true},
    {name: 'sections', title: 'Sections'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Project name',
      type: 'string',
      description: 'Shown in bold at the start of the project row, e.g. "Vondels".',
      validation: (rule) => rule.required(),
      group: 'details',
    }),
    defineField({
      name: 'slug',
      title: 'Page address',
      type: 'slug',
      description: 'The end of the link: /projects/your-text. Click "Generate" to make it from the name.',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
      group: 'details',
    }),
    defineField({
      name: 'client',
      title: 'Client',
      type: 'string',
      description: 'Only needed if it differs from the project name.',
      group: 'details',
    }),
    defineField({
      name: 'services',
      title: 'Services',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'e.g. "UI/UX Redesign". Type and press Enter to add one.',
      validation: (rule) => rule.required().min(1),
      group: 'details',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'e.g. "2026" or "2024 - 2026".',
      validation: (rule) => rule.required(),
      group: 'details',
    }),
    defineField({
      name: 'context',
      title: 'Worked with',
      type: 'string',
      description: 'e.g. "GoodKarma Agency" or "Freelance".',
      group: 'details',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 6,
      description:
        'Shown at the top right of the project page. Leave an empty line between paragraphs.',
      validation: (rule) => rule.required(),
      group: 'details',
    }),
    defineField({
      name: 'website',
      title: 'Website button',
      type: 'object',
      description: 'Optional button under the description, e.g. "Visit website".',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'label', title: 'Button text', type: 'string', initialValue: 'Visit website'}),
        defineField({
          name: 'url',
          title: 'Web address',
          type: 'url',
          validation: (rule) => rule.uri({scheme: ['http', 'https']}),
        }),
      ],
      group: 'details',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'projectImage',
      description: 'Used when the page is shared on social media and in project lists.',
      group: 'details',
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      description: 'The blocks under the intro, in this order. Drag to reorder.',
      of: [{type: 'projectImagesBlock'}, {type: 'projectTextBlock'}],
      group: 'sections',
    }),
    defineField({
      name: 'seoTitle',
      title: 'Page title',
      type: 'string',
      description: 'Shown in the browser tab and in Google. Leave empty to use "Project name – Jagoda Kondratiuk".',
      validation: (rule) => rule.max(70).warning('Google shows about 60 characters'),
      group: 'seo',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Page description',
      type: 'text',
      rows: 3,
      description: 'Shown under the title in Google. Leave empty to use the start of the short description.',
      validation: (rule) => rule.max(170).warning('Google shows about 155 characters'),
      group: 'seo',
    }),
    orderRankField({type: 'project'}),
  ],
  preview: {
    select: {title: 'title', services: 'services', year: 'year', media: 'coverImage'},
    prepare({title, services, year, media}) {
      return {
        title,
        subtitle: [services?.join(', '), year].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
