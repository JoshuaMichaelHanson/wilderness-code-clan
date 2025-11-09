# Header.tsx - Detailed Code Documentation

## Overview
This file implements a sophisticated, scroll-responsive header component for a Next.js application. The header features a dynamic avatar that scales on scroll (on homepage only), theme switching, and responsive navigation.

---

## File Structure

### Lines 1-17: Imports and Setup

**Line 1**: `'use client'`
- Marks this as a Client Component in Next.js 13+ App Router
- Required because this component uses React hooks and browser APIs (scroll events, DOM manipulation)

**Line 3**: React Hooks Import
- `useEffect`: For side effects (scroll listeners, DOM manipulation)
- `useRef`: For accessing DOM elements and persisting values between renders
- `useState`: For managing component state (theme mounting)

**Line 4-6**: Next.js Imports
- `Image`: Optimized image component with automatic lazy loading and sizing
- `Link`: Client-side navigation without full page reloads
- `usePathname`: Hook to get current route path

**Line 7**: Theme Management
- `useTheme` from `next-themes`: Provides theme state and switching functionality

**Lines 8-13**: Headless UI Components
- `Popover`: Unstyled popover component for mobile menu
- `PopoverButton`: Button that toggles the popover
- `PopoverBackdrop`: Dark overlay behind the mobile menu
- `PopoverPanel`: The actual menu content panel

**Line 14**: `clsx`
- Utility for conditionally constructing className strings
- Makes it easier to toggle CSS classes based on conditions

**Line 16**: Container Component
- Custom component (presumably for consistent page width/padding)

**Line 17**: Avatar Image
- Imports the profile picture used in the header

---

## Icon Components

### Lines 19-32: CloseIcon Component
- **Purpose**: "X" icon for closing the mobile menu
- **Line 19**: Accepts all standard SVG props via spread operator
- **Line 21**: `aria-hidden="true"` - Hidden from screen readers (button label provides context)
- **Lines 22-29**: Two diagonal lines forming an X shape
- **Stroke attributes**:
  - `currentColor`: Inherits text color from parent
  - `strokeWidth="1.5"`: Line thickness
  - `strokeLinecap="round"`: Rounded line ends
  - `strokeLinejoin="round"`: Rounded corners at intersections

### Lines 34-46: ChevronDownIcon Component
- **Purpose**: Downward-pointing arrow for the mobile menu button
- **Line 36**: Small 8×6 viewBox for a compact icon
- **Lines 37-43**: Single V-shaped path representing a downward chevron

### Lines 48-65: SunIcon Component
- **Purpose**: Sun icon for light theme (visible in dark mode to switch to light)
- **Lines 50-56**: SVG setup with stroke styling
- **Line 58**: Center circle of the sun (4.25 unit radius)
- **Lines 59-62**: Eight rays extending from the center (top, bottom, left, right, and diagonals)

### Lines 67-78: MoonIcon Component
- **Purpose**: Moon icon for dark theme (visible in light mode to switch to dark)
- **Lines 70-75**:
  - Crescent moon shape (main curved path)
  - Small decorative stars beside the moon

---

## Mobile Navigation Components

### Lines 80-94: MobileNavItem Component
- **Purpose**: Individual navigation link in mobile menu
- **Parameters**:
  - `href`: Destination URL
  - `children`: Link text content
- **Line 89**: `PopoverButton as={Link}`
  - Polymorphic component: renders as Next.js Link but behaves as PopoverButton
  - Automatically closes the popover when clicked
- **Styling**: Block display with vertical padding for touch-friendly targets

### Lines 96-134: MobileNavigation Component
- **Purpose**: Complete mobile menu implementation (visible on screens < md breakpoint)
- **Line 97**: Accepts all Popover component props via spread

**Lines 101-104: Menu Button**
- Rounded pill button with "Menu" text and chevron icon
- **Styling breakdown**:
  - `rounded-full`: Fully rounded corners (pill shape)
  - `bg-white/90`: White background with 90% opacity
  - `shadow-lg ring-1`: Large drop shadow with thin border ring
  - `backdrop-blur-sm`: Subtle blur effect on content behind
  - `dark:bg-zinc-800/90`: Dark mode: dark gray with 90% opacity
  - `dark:ring-white/10`: Dark mode: semi-transparent white border
- **Line 103**: Chevron icon that changes color on hover

**Lines 105-108: PopoverBackdrop**
- Dark overlay that appears when menu opens
- **Line 106**: `transition` - Enables smooth fade in/out
- **Line 107**:
  - `fixed inset-0 z-50`: Covers entire viewport at high z-index
  - `data-closed:opacity-0`: Invisible when closed (Headless UI state attribute)
  - `data-enter/leave`: Animation easing functions

**Lines 109-131: PopoverPanel**
- The actual menu panel containing navigation links
- **Line 110**: `focus` - Traps focus inside panel when open (accessibility)
- **Line 112**:
  - `fixed inset-x-4 top-8`: Fixed positioning, 1rem from left/right, 2rem from top
  - `origin-top`: Transform origin at top center
  - `data-closed:scale-95`: Slightly smaller when closed (zoom animation)

**Lines 114-121: Panel Header**
- **Line 114**: `flex-row-reverse`: Reverses order (close button appears on right)
- **Lines 115-117**: Close button with CloseIcon
- **Lines 118-120**: "Navigation" heading for context

**Lines 122-130: Navigation List**
- **Line 123**:
  - `-my-2`: Negative margin to compensate for item padding
  - `divide-y`: Horizontal dividers between items
  - `divide-zinc-100`: Light gray dividers (subtle separation)
- **Lines 124-128**: Five navigation items (About, Articles, Projects, Speaking, Uses)

---

## Desktop Navigation Components

### Lines 136-163: NavItem Component
- **Purpose**: Individual navigation link for desktop menu with active state indicator
- **Line 143**: `usePathname()` - Gets current route to determine if link is active
- **Line 143**: `isActive` - True when current page matches this link's href

**Lines 147-161: Link Rendering**
- **Line 149**: `clsx()` - Conditionally applies classes based on active state
- **Lines 151-153**:
  - Active links: Teal color
  - Inactive links: Default color that turns teal on hover
- **Line 156**: Renders link text (children)
- **Lines 157-159**: Active indicator (only visible when `isActive` is true)
  - `absolute inset-x-1 -bottom-px h-px`: Horizontal line at bottom of link
  - `bg-linear-to-r`: Gradient background (fades at edges)
  - `from-teal-500/0 via-teal-500/40 to-teal-500/0`: Gradient stops (transparent → semi-transparent → transparent)
  - Creates a subtle underline effect that's brighter in the middle

### Lines 165-177: DesktopNavigation Component
- **Purpose**: Horizontal navigation bar for desktop screens (≥ md breakpoint)
- **Line 167**: `<nav>` element with spread props
- **Line 168**:
  - `flex`: Horizontal layout
  - `rounded-full`: Pill-shaped container
  - `bg-white/90`: Semi-transparent white (glass morphism effect)
  - `shadow-lg ring-1`: Drop shadow with subtle border
  - `backdrop-blur-sm`: Blurs content behind (frosted glass effect)
- **Lines 169-173**: Five NavItem components with same links as mobile menu

---

## Theme Toggle Component

### Lines 179-199: ThemeToggle Component
- **Purpose**: Button to switch between light and dark themes

**Line 180**: Theme Hook
- `resolvedTheme`: Current active theme ('light' or 'dark')
- `setTheme`: Function to change theme

**Line 181**: Calculate Opposite Theme
- If current is 'dark', other is 'light', and vice versa

**Lines 182-186**: Mount State Management
- **Problem**: `next-themes` doesn't know the theme on initial server render
- **Solution**: Track when component mounts on client
- **Line 182**: Start with `mounted = false`
- **Lines 184-186**: Set to `true` after first render
- **Purpose**: Prevents hydration mismatches between server and client

**Lines 189-198: Button**
- **Line 191**: Accessible label
  - Before mount: Generic "Toggle theme" (can't determine current theme yet)
  - After mount: Specific "Switch to [light/dark] theme"
- **Line 193**: Click handler switches to opposite theme

**Line 195**: Sun Icon
- **Visible**: In light mode (default), dark mode with light system preference
- **Styling**:
  - `dark:hidden`: Hidden when dark mode active
  - `[@media(prefers-color-scheme:dark)]`: Special styles when user's system prefers dark
  - `group-hover:`: Changes on button hover (parent has `group` class)
  - Fill and stroke colors change on hover for interactive feedback

**Line 196**: Moon Icon
- **Visible**: In dark mode
- **Styling**:
  - `hidden dark:block`: Only visible in dark mode
  - `not-[@media_(prefers-color-scheme:dark)]`: Special styles when system prefers light

---

## Utility Functions

### Lines 201-205: clamp Function
- **Purpose**: Constrains a number within a range
- **Parameters**:
  - `number`: Value to clamp
  - `a`: One boundary
  - `b`: Other boundary
- **Logic**:
  - **Line 202**: Find minimum of a and b
  - **Line 203**: Find maximum of a and b
  - **Line 204**: Return number constrained between min and max
- **Example**: `clamp(150, 0, 100)` returns `100`
- **Use case**: Prevents scroll calculations from exceeding valid ranges

---

## Avatar Components

### Lines 207-220: AvatarContainer Component
- **Purpose**: Decorative border/ring around avatar image
- **Lines 212-217**:
  - `h-10 w-10 rounded-full`: Circular container (2.5rem diameter)
  - `bg-white/90`: Semi-transparent white background
  - `p-0.5`: Small padding (creates visible border effect)
  - `shadow-lg ring-1`: Shadow and subtle border ring
  - `backdrop-blur-sm`: Frosted glass effect

### Lines 222-248: Avatar Component
- **Purpose**: Profile picture that links to homepage
- **Parameters**:
  - `large`: Boolean for size variant (default false)
  - Standard Link props (except href, which is always '/')
- **Line 226**: TypeScript: Omit href from Link props, add optional large prop

**Lines 230-247: Implementation**
- **Line 230**: Wraps in Link component (always goes to homepage)
- **Line 232**: `aria-label="Home"` - Accessibility label for screen readers
- **Lines 236-245**: Next.js Image component
  - **Line 237**: Uses imported avatar image
  - **Line 238**: Empty alt (decorative image, logo provides context)
  - **Line 239**: `sizes` prop for responsive images:
    - Large: 4rem (64px)
    - Regular: 2.25rem (36px)
  - **Lines 240-243**: Conditional sizing classes
  - **Line 244**: `priority` - Loads immediately (above fold, important image)

---

## Main Header Component

### Lines 250-448: Header Component
The most complex component in the file, featuring scroll-based animations.

### Lines 251-255: Setup
- **Line 251**: `isHomePage` - True when on root route ('/')
- **Line 253**: `headerRef` - Reference to header DOM element (for measuring position)
- **Line 254**: `avatarRef` - Reference to avatar container (for scroll calculations)
- **Line 255**: `isInitial` - Tracks if this is the first render (persists across renders)

### Lines 257-355: useEffect - Scroll Animation Logic
This is the most complex part of the file. It creates smooth scroll animations.

**Lines 258-259: Timing Constants**
- `downDelay`: Scroll distance before header starts shrinking (avatar's distance from top)
- `upDelay`: Fixed delay of 64px for upward scroll animations

**Lines 261-267: CSS Custom Property Helpers**
- **`setProperty`**: Sets CSS variables on document root (accessible globally)
- **`removeProperty`**: Removes CSS variables
- **Purpose**: Allows dynamic styling that responds to scroll position

**Lines 269-308: updateHeaderStyles Function**
This function runs on every scroll and calculates header positioning.

- **Lines 270-272**: Early return if header not mounted
- **Line 274**: Get header's position and dimensions
- **Lines 275-279**: Calculate scroll position, clamped to valid range
  - Prevents negative values or values beyond page height

**Lines 281-283**: Initial State
- On first render, set header position to sticky

**Line 285**: Content Offset
- Sets offset for content below header (prevents overlap)

**Lines 287-297**: Header Height Calculations (Three states)
1. **Lines 287-289**: Near top (scrollY < downDelay)
   - Header at full height (avatar visible)
   - Negative margin compensates for large header
2. **Lines 290-293**: Scrolled far down (header top out of view)
   - Shrink header to minimum size
   - Adjust margin to prevent content jump
3. **Lines 294-297**: Header stuck at top
   - Smoothly transition between expanded and collapsed

**Lines 299-307**: Fixed Positioning Toggle
- **Lines 299-302**: When scrolled past threshold
  - Switch inner header to fixed positioning
  - Remove top offsets (header "sticks")
- **Lines 303-307**: When near top or scrolling up
  - Return to normal positioning
  - Reset top values

**Lines 310-339: updateAvatarStyles Function**
Handles avatar scale and position animation on homepage.

- **Lines 311-313**: Only runs on homepage

**Lines 315-318: Animation Parameters**
- `fromScale`: 1 (full size at top)
- `toScale`: 36/64 = 0.5625 (smaller when scrolled)
- `fromX`: 0 (centered at top)
- `toX`: 2/16 = 0.125rem (shifts right when scrolled)

**Lines 320-331: Avatar Transform Calculation**
- **Line 320**: Calculate remaining scroll distance before threshold
- **Lines 322-323**: Linear interpolation for scale value
  - Formula: `(scrollY * (from - to)) / delay + to`
  - Clamp to prevent overshoot
- **Lines 325-326**: Same calculation for X offset
- **Lines 328-331**: Apply transform to avatar image
  - Uses `translate3d` (GPU-accelerated) and `scale`

**Lines 333-339: Avatar Border Transform**
- The border around the avatar needs inverse scaling to maintain size
- **Line 333**: Calculate inverse scale (compensates for avatar shrinking)
- **Line 334**: Adjust X position for border
- **Lines 335-338**: Apply transform and control opacity
  - Border only visible when avatar fully scaled down

**Lines 341-345: updateStyles Function**
- Calls both update functions
- Sets `isInitial` to false after first run

**Lines 347-354: Event Listeners**
- **Line 347**: Run immediately on mount
- **Line 348**: Listen to scroll events
  - `{ passive: true }`: Performance optimization (tells browser this won't call preventDefault)
- **Line 349**: Listen to resize events (recalculate on window size change)
- **Lines 351-354**: Cleanup function (removes listeners on unmount)

**Line 355**: Dependency Array
- Re-run effect if `isHomePage` changes

### Lines 357-447: JSX Render

**Lines 358-365: Header Element**
- **Line 360**:
  - `pointer-events-none`: Allows clicks to pass through header
  - `relative z-50`: High z-index to stay on top
  - `flex-none flex-col`: Vertical flex layout, doesn't grow/shrink
- **Lines 361-364**: Inline styles using CSS variables
  - Height and margin set dynamically by scroll handler

**Lines 366-403: Homepage Avatar (Conditional)**
Only rendered when `isHomePage` is true.

- **Lines 368-371**: Avatar reference div
  - `ref={avatarRef}`: Used for scroll calculations
  - `order-last`: Flexbox order (appears after other header content)
  - Positioned with margin

- **Lines 372-401**: Avatar container and image
  - **Lines 373-378**: Container with dynamic positioning
  - **Lines 379-385**: Inner wrapper with position control
  - **Lines 386-393**: AvatarContainer with border (animated)
    - Opacity and transform controlled by CSS variables
  - **Lines 394-399**: Large Avatar image (animated)
    - Transform controlled by CSS variable

**Lines 404-438: Main Header Bar**
- **Lines 405-411**: Header ref div
  - Contains the navigation and theme toggle
  - Fixed height (4rem), top padding (1.5rem)
  - Position controlled by CSS variable

- **Lines 412-437**: Container with three-column layout
  - **Lines 419-426**: Left column (Avatar on non-homepage)
    - `flex flex-1`: Takes up available space
    - Only shows small avatar when not on homepage
  - **Lines 427-430**: Center column (Navigation)
    - Mobile menu on small screens
    - Desktop navigation on medium+ screens
  - **Lines 431-435**: Right column (Theme toggle)
    - `justify-end md:flex-1`: Aligned right, takes space on desktop

**Lines 440-445: Content Offset Spacer (Homepage only)**
- Invisible div that pushes content down
- Height matches avatar height
- Prevents content from overlapping with large avatar on homepage

---

## Key Concepts and Patterns

### 1. Client Component Architecture
- Uses 'use client' directive for interactivity
- Manages state with hooks (useState, useEffect, useRef)
- Direct DOM manipulation via refs

### 2. Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Separate mobile (Popover) and desktop (horizontal nav) navigation
- Conditional rendering based on screen size

### 3. Theme System
- Integrated with next-themes package
- Handles server/client hydration carefully
- Smooth transitions between themes

### 4. Scroll-Based Animation
- CSS custom properties for dynamic styling
- RAF-free scroll handling (passive listeners)
- Complex calculations for smooth transforms
- GPU-accelerated transforms (translate3d)

### 5. Accessibility
- Proper ARIA labels
- Focus management in popovers
- Semantic HTML elements
- Keyboard navigation support

### 6. Performance Optimizations
- Passive scroll listeners
- GPU-accelerated transforms
- Next.js Image optimization
- Conditional rendering
- Early returns in effects

### 7. Glass Morphism Design
- Semi-transparent backgrounds (`bg-white/90`)
- Backdrop blur effects (`backdrop-blur-sm`)
- Subtle shadows and borders
- Creates modern, layered appearance

---

## CSS Variables Used

The scroll animations rely heavily on CSS custom properties:

- `--header-height`: Dynamic header height
- `--header-mb`: Negative margin to compensate for header size
- `--header-position`: 'sticky' or 'static'
- `--header-inner-position`: 'fixed' or undefined
- `--header-top`: Top offset for header
- `--avatar-top`: Top offset for avatar
- `--content-offset`: Space for content below header
- `--avatar-image-transform`: Transform for avatar image
- `--avatar-border-transform`: Transform for avatar border
- `--avatar-border-opacity`: Show/hide avatar border

These variables are set in JavaScript and consumed in inline styles.

---

## Modification Guidelines

### To change navigation links:
- Update both `MobileNavigation` (lines 124-128) and `DesktopNavigation` (lines 169-173)
- Keep the same links in both menus for consistency

### To adjust scroll animation timing:
- Modify `downDelay` (line 258) and `upDelay` (line 259)
- Adjust scale values (`fromScale`, `toScale`) on lines 315-316

### To change avatar size:
- Update `large` prop sizing in Avatar component (line 242)
- Adjust `toScale` calculation (line 316) to match new size ratio

### To modify theme toggle behavior:
- Edit ThemeToggle component (lines 179-199)
- Customize icon appearance or add new theme options

### To add new icons:
- Follow the pattern of existing icon components (lines 19-78)
- Accept `React.ComponentPropsWithoutRef<'svg'>` props
- Include `aria-hidden="true"` attribute

### To customize glass morphism effect:
- Adjust opacity values (`/90` suffix)
- Change `backdrop-blur-sm` to `backdrop-blur-md` or `backdrop-blur-lg`
- Modify shadow and ring utilities
