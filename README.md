Developer Handover: Chuks Kitchen 🍲

Project Status: MVP Complete / Ready for Backend Integration

1. Project Overview

I built Chuks Kitchen to be more than just a menu; it’s a full-flow digital experience for a Nigerian food brand. It covers the entire user journey: from a high-impact landing page to an "Explore" menu with deep-linking, a customizable product modal, and a multi-step checkout process.
The goal was to make ordering "Swallow" or "Jollof" feel as premium and smooth as any global food delivery giant, specifically focusing on mobile-first users in Nigeria.

2. My Tech Stack (The "Why")

React (Vite): I went with Vite for the lightning-fast HMR. In a UI-heavy project like this, seeing changes instantly was key.

Tailwind CSS: I used Tailwind to keep the styling logic inside the components. It made implementing the responsive "Show More" logic and grid layouts much faster than writing custom CSS modules.

React Context API: Since the cart needs to persist across the Home, Explore, and Orders pages, I implemented a global CartProvider. It handles the math and the localStorage sync so you don't have to.

Lucide React: Chosen for its clean, thin-stroke icons that match the modern aesthetic of the Figma design.

3. Project Structure & Brain Centers

I’ve organized the folders so that logic and UI are easy to find:
<img width="1023" height="376" alt="image" src="https://github.com/user-attachments/assets/3d8163bf-1544-4de6-a80a-c7aa2248ac93" />

🧠 Key Files to Watch:
CartContext.jsx: If you need to change how items are grouped in the cart, look here. I used a uniqueId system (Product ID + Stringified Customizations) so that a "Jollof Rice with Beef" and a "Jollof Rice with Chicken" stay as separate line items.

ExplorePage.jsx: This uses useRef and scrollToView for navigation. If you add new categories, remember to update the menuSections array here.

4. Translating the Design (Figma → Code)
   
The Vision: The Figma design was clean, but static. I interpreted it by adding:

Responsive Truncation: On mobile, I limited lists to 3 items with a "Show More" button. This prevents "infinite scrolling fatigue."

Smooth Navigation: I added an intersection-aware navbar. When you're on the Home page, the navbar is transparent; it turns solid once you scroll or move to other pages.

Assumptions I Made:

Tax/Fees: The design didn't specify VAT. I assumed 7.5% (Nigerian standard) and added a flat ₦1,500 delivery fee and ₦500 service charge.

Customization Pricing: I assumed "Extras" (Sides/Proteins) add to the base price dynamically. The logic in ProductModal.jsx handles this calculation before the item hits the cart.

5. Limitations & Where You Can Take This

If I had another 24 hours, here is what I’d tackle next:

Form Validation: Currently, the DeliveryDetails.jsx form is "dumb"—it takes input but doesn't check if the phone number is valid or the address is empty.

Live Search: The search bar on the Hero section is purely aesthetic right now. It needs a filter function linked to the data.js file.

Real Backend: Everything is in localStorage for now. Connecting this to Firebase or a Node.js backend would be the logical next step.

Skeleton Loaders: Adding these would make the transition between "Explore" categories feel even smoother during data fetching.
