export const nav = {
  links: [
    {
      label: 'Home',
      href: '/',
      dropdown: [
        { label: 'Home One', href: '/' },
        { label: 'Home Two', href: '/home-two' },
      ],
    },
    { label: 'About Us', href: '/about-us' },
    { label: 'Features', href: '/features' },
    {
      label: 'Pages',
      href: '#',
      megaMenu: {
        // panels[0] = left column, panels[1] = right column
        // each panel is an array of { heading, links } groups stacked vertically
        panels: [
          [
            {
              heading: 'Pages',
              links: [
                { label: 'Integration', href: '/integrations' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Blog', href: '/blog-grid' },
                { label: 'Contact Us', href: '/contact-us' },
                { label: 'Sign Up', href: '/user-authentication/sign-up' },
                { label: 'Sign In', href: '/user-authentication/sign-in' },
                { label: 'Forgot Password', href: '/user-authentication/forgot-password' },
              ],
            },
            {
              heading: 'Utility Pages',
              links: [
                { label: 'Password Protected', href: '/401' },
                { label: '404 Page', href: '/404' },
              ],
            },
          ],
          [
            {
              heading: 'CMS Pages',
              links: [
                { label: 'Blog Details', href: '/blog/12-powerful-integrations-addons-to-grow-your-business' },
                { label: 'Integration Details', href: '/integrations/buildo' },
                { label: 'Case Study Details', href: '/case-studies/leveraging-analytics-to-drive-growth-and-improve-experience' },
              ],
            },
            {
              heading: 'Template Info',
              links: [
                { label: 'Style Guide', href: '/template-info/style-guide' },
                { label: 'Licenses', href: '/template-info/licenses' },
                { label: 'Changelog', href: '/template-info/changelog' },
              ],
            },
          ],
        ],
      },
    },
    { label: 'Pricing', href: '/pricing' },
  ],
  cta: {
    label: 'Contact Us',
    href: '/contact-us',
  },
};
