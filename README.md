# AI & Robotics Summer Workshop Landing Page

Production-quality React + TypeScript landing page with an Express TypeScript enquiry API.

## Project Folder Structure

```text
src/
  components/
    common/          Shared UI primitives
    layout/          Navbar and footer
    sections/        Page sections
  data/              Workshop content and FAQ data
  hooks/             Reusable interaction hooks
  services/          API calls
  types/             Frontend TypeScript contracts
server/
  controllers/       Request handlers
  middleware/        Validation middleware
  routes/            Express routers
  types/             Backend TypeScript contracts
  server.ts          Express app entry
```

## Component Architecture

- `App` composes the landing page sections.
- Section components own layout and content mapping.
- Common components handle repeated UI patterns such as reveal animation, badges, section headings, and toast.
- Form logic is isolated in `RegistrationForm` using React Hook Form.
- API submission is isolated in `services/enquiryApi.ts`.

## Design System

- Rounded but restrained cards with soft shadows.
- High-contrast typography with compact section headers.
- Warm EdTech palette balanced with teal, saffron, cream, coral, and deep ink.
- Interaction states include focus rings, hover lift, accordion animation, loading state, and success toast.

## Color Palette

- Ink: `#102033`
- Muted: `#607086`
- Cream: `#FFF8EE`
- Saffron: `#FFB43B`
- Coral: `#FF6F61`
- Aqua: `#20C6B7`
- Violet: `#7367F0`
- Sky: `#EAF8FF`

## Responsive Strategy

- Mobile-first Tailwind utilities.
- Single-column flow on phones, two-column hero and card grids on tablets and desktop.
- CTAs remain visible and tappable with minimum 44px target sizes.
- Cards use intrinsic spacing and grid auto-fit patterns to prevent clipping.

## Run Locally

```bash
npm install
npm run dev
npm run server:dev
```

Frontend runs on `http://localhost:5173`. API runs on `http://localhost:4000`.
