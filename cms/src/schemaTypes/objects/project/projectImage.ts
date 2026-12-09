import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

/**
 * An image with alt text, used everywhere on project pages.
 * Hotspot lets you choose which part stays visible when the image is cropped
 * to its box on the site.
 */
export const projectImage = defineType({
  name: 'projectImage',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description:
        'Describe what the image shows, for people using screen readers and for search engines.',
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as {asset?: {_ref?: string}} | undefined
          return parent?.asset?._ref && !alt ? 'Please add alt text' : true
        }),
    }),
  ],
})
