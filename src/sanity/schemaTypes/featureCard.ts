export default {
  name: 'featureCard',
  type: 'document',
  title: 'Feature Card',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'description', type: 'text', title: 'Description' },
    {
      name: 'iconColor',
      type: 'string',
      title: 'Icon Color Theme',
      options: {
        list: [
          { title: 'Green', value: 'green' },
          { title: 'Blue', value: 'blue' },
          { title: 'Red', value: 'red' },
        ],
      },
    },
    { name: 'order', type: 'number', title: 'Display Order' },
  ],
}
