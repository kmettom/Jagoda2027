import {ImagesIcon} from '@sanity/icons/Images'
import {defineField, defineType} from 'sanity'

const LAYOUTS = [
  {title: 'Three images side by side', value: 'three'},
  {title: 'One wide image (middle + right column)', value: 'wide'},
  {title: 'One image in the left column', value: 'left'},
  {title: 'One image in the middle column', value: 'middle'},
  {title: 'One image in the right column', value: 'right'},
]

/** Section: a row of images on the page's 3-column grid (Figma "Img"). */
export const projectImagesBlock = defineType({
  name: 'projectImagesBlock',
  title: 'Images',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {list: LAYOUTS, layout: 'radio'},
      initialValue: 'three',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{type: 'projectImage'}],
      options: {layout: 'grid'},
      description: 'Three images for "side by side", one for the other layouts.',
      validation: (rule) =>
        rule.custom((images, context) => {
          const layout = (context.parent as {layout?: string} | undefined)?.layout
          const count = Array.isArray(images) ? images.length : 0
          if (layout === 'three' && count !== 3) return 'Add exactly 3 images for this layout'
          if (layout && layout !== 'three' && count > 1) return 'This layout shows 1 image'
          return true
        }),
    }),
  ],
  preview: {
    select: {layout: 'layout', images: 'images', media: 'images.0'},
    prepare({layout, images, media}) {
      const count = images ? Object.keys(images).length : 0
      const label = LAYOUTS.find((l) => l.value === layout)?.title ?? 'Images'
      return {
        title: label,
        subtitle: `Images · ${count} added`,
        media: media ?? ImagesIcon,
      }
    },
  },
})
