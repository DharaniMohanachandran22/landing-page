export default {
  name: 'hero',
  type: 'document',
  title: 'Hero',
  fields: [
    { name: 'heading', type: 'string', title: 'Heading' },
    { name: 'subheading', type: 'string', title: 'Italic Subheading' },
    { name: 'description', type: 'text', title: 'Description' },
    { name: 'highlightWord', type: 'string', title: 'Bold Highlight Word' },
    { name: 'ctaLabel', type: 'string', title: 'CTA Button Label' },
    { name: 'signinLabel', type: 'string', title: 'Sign In Label' },
  ],
}
