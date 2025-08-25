// schemas/blockContent.js

export default {
  title: 'Block Content',
  name: 'blockContent',
  type: 'array',
  of: [
    {
      type: 'block',
    },
    {
      type: 'image',
      options: { hotspot: true },
    },
    {
      type: 'object',
      title: 'Code Block',
      name: 'codeBlock',
      fields: [
        {
          name: 'language',
          type: 'string',
          title: 'Language',
        },
        {
          name: 'code',
          type: 'text',
          title: 'Code',
        },
      ],
    },
  ],
}
