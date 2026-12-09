import {TextIcon} from '@sanity/icons/Text'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Section: a heading + text in one column (Figma "Text": Challenge, Research…).
 * The text editor has a "Subheading" style for small bold titles and Bold
 * for lead-ins. Empty lines between paragraphs are added automatically.
 */
export const projectTextBlock = defineType({
  name: 'projectTextBlock',
  title: 'Text',
  type: 'object',
  icon: TextIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown in bold above the text, and in the contents list.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Paragraph', value: 'normal'},
            {title: 'Subheading', value: 'h3'},
          ],
          lists: [],
          marks: {
            decorators: [{title: 'Bold', value: 'strong'}],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Web address',
                    type: 'url',
                    validation: (rule) =>
                      rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'column',
      title: 'Column',
      type: 'string',
      options: {
        list: [
          {title: 'Middle', value: 'middle'},
          {title: 'Right', value: 'right'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'middle',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'showContents',
      title: 'Show the contents list next to this text',
      type: 'boolean',
      description:
        'Lists every text heading on the page in the left column, each one a link to its section. Usually turned on for the first text only.',
      initialValue: false,
    }),
  ],
  preview: {
    select: {heading: 'heading', column: 'column', showContents: 'showContents'},
    prepare({heading, column, showContents}) {
      return {
        title: heading || 'Text',
        subtitle: ['Text', column === 'right' ? 'right column' : 'middle column', showContents && 'with contents list']
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
