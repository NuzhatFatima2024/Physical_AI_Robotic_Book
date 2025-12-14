# Custom Theme and Styling for AI Robotics Book

This directory contains customizations for the Docusaurus theme and styling for the Physical AI & Humanoid Robotics book.

## Custom CSS

The `src/css/custom.css` file contains:

- Custom color scheme with robotics-themed colors
- Enhanced typography and layout styling
- Custom components for admonitions, cards, and diagrams
- Responsive design improvements
- Dark mode support
- Accessibility enhancements

## Custom Components

The `src/components/` directory contains:

- `HomepageFeatures.js` - Custom component for displaying book features on the homepage
- `HomepageFeatures.module.css` - Associated CSS module for the homepage features

## Key Customizations

1. **Color Scheme**: Changed to robotics-themed colors (blues, greens, accent colors)
2. **Typography**: Enhanced for better readability of technical content
3. **Layout**: Improved spacing and visual hierarchy
4. **Components**: Custom styling for admonitions, tables, code blocks, etc.
5. **Dark Mode**: Optimized for comfortable reading in low-light conditions
6. **Responsive Design**: Mobile-friendly layout adjustments

## Deployment

The custom styling will be deployed along with the rest of the site when the GitHub Actions workflow runs. See `.github/workflows/deploy.yml` for deployment configuration.