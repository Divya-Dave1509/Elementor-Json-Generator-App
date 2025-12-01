# Elementor JSON Builder

A modern, visual tool for creating Elementor page layouts and generating compatible JSON code with site settings support.

## Features

-  Visual drag-and-drop builder interface
-  Multiple column layouts (1-4 columns)
-  Widget support (Heading, Text, Image, Button, Slider)
-  Real-time JSON generation
-  Site Settings generator from CSS variables
-  Download JSON files for direct Elementor import
-  Modern, gradient-based UI design

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Deploy to Vercel

The easiest way to deploy this application is using Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_REPO_URL)

Or manually:

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts to complete deployment

### Environment Variables

No environment variables required for basic functionality.

## Usage

### Building Layouts

1. Click "Add Section" from the sidebar
2. Choose your column structure (1-4 columns)
3. Add widgets to each column using the widget selector
4. View generated JSON in the right panel
5. Copy or download the JSON for use in Elementor

### Site Settings

1. Switch to "Site Settings" tab
2. Paste your CSS `:root` variables
3. Click "Parse CSS" to extract colors and fonts
4. Add your logo URL (optional)
5. Download the Elementor site settings JSON

## Project Structure

```
src/
 app/
    page.tsx              # Main application page
 components/
    Builder/
       WidgetSelector.tsx
       CodeOutput.tsx
    SiteSettings/
        SettingsPanel.tsx
 types/
    elementor.ts          # TypeScript interfaces
 utils/
     generator.ts          # JSON generation logic
     cssParser.ts          # CSS parsing utilities
```

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions, please open an issue on GitHub.
