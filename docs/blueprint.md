# **App Name**: GearUp Events

## Core Features:

- Real-time Availability: Display real-time availability of rental equipment, preventing double bookings and ensuring accurate scheduling.
- Automated Shipping Cost: Calculate shipping costs dynamically based on user input, using Cloud Functions to interface with shipping APIs.
- Admin Inventory Management: Enable admin to efficiently manage inventory levels, add new items, and update product details via a dashboard.
- Smart Booking System: Allow users to select rental dates, with the system automatically blocking unavailable items based on Firestore data.
- Damage Report Tool: Enable admins to document equipment damages using a straightforward form with photo uploads to Cloud Storage; LLM-powered tool assesses the entered details and assists admins in determining repair costs by referencing historical data and vendor information. This helps streamline the damage assessment process and ensure fair pricing for repairs.
- Payment Integration: Integrate secure payment gateway (Midtrans, Xendit) for seamless transaction processing handled by Cloud Functions.
- Admin Order Overview: Provide a dashboard for admins to view incoming orders with detailed statuses, including payment details and shipping information.

## Style Guidelines:

- Primary color: Slate Blue (#708090) for a professional and reliable feel.
- Background color: Light Gray (#D3D3D3) for a clean and neutral backdrop.
- Accent color: Sky Blue (#87CEEB) to highlight interactive elements and important information.
- Headline font: 'Space Grotesk' sans-serif for a tech-forward headline, and 'Inter' sans-serif for body text.
- Use clear, outlined icons to represent different equipment categories.
- Design a grid-based layout to ensure consistency and easy navigation across the site.
- Incorporate subtle animations on interactive elements such as button hovers and loading states to enhance user experience.