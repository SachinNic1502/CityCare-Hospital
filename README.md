# Hospital Appointment System

A modern Next.js application built with TypeScript, featuring a comprehensive UI component library setup.

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Form Handling**: React Hook Form (via shadcn/ui)

## 📦 Dependencies

### Core Dependencies
- `next` - React framework
- `react` & `react-dom` - React library
- `typescript` - Type safety

### UI Libraries
- `@tailwindcss/postcss` - TailwindCSS integration
- `tailwindcss` - Utility-first CSS framework
- `lucide-react` - Beautiful icons
- `framer-motion` - Animation library
- `clsx` & `tailwind-merge` - Utility classes
- `class-variance-authority` - Component variants

### shadcn/ui Components
- Button, Card, Input, Label, Select, Textarea
- Dialog, Dropdown Menu, Sheet, Navigation Menu
- Badge, Avatar, Sonner (notifications)

## 🛠️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── globals.css        # Global styles with TailwindCSS
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── ui/                # shadcn/ui components
│   └── ui-components-showcase.tsx  # Demo components
└── lib/
    └── utils.ts           # Utility functions
```

## 🎨 UI Components Showcase

The homepage displays a comprehensive showcase of all installed UI components:

- **Navigation Menu**: Responsive navigation with dropdown items
- **Buttons**: Various variants (default, secondary, destructive, outline, ghost, link)
- **Form Elements**: Input fields, text areas, select dropdowns
- **Interactive Components**: Dialogs, dropdown menus, sheets
- **Badges & Avatars**: Status indicators and user avatars
- **Icon Actions**: Buttons with Lucide icons

## 🎯 Features

- ✅ TypeScript support for type safety
- ✅ Responsive design with TailwindCSS
- ✅ Dark mode support
- ✅ Smooth animations with Framer Motion
- ✅ Accessible UI components
- ✅ Modern development setup with ESLint
- ✅ Hot reload in development

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📚 Adding More Components

To add more shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add table tabs switch
```

## 🎨 Customization

- **Colors**: Modify `src/app/globals.css` for custom color schemes
- **Components**: Customize shadcn/ui components in `src/components/ui/`
- **Animations**: Adjust Framer Motion settings in component files

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
# CityCare-Hospital
