# Agent Instructions for Kihlströms Campaign Pages

This document provides guidelines for maintaining and improving the campaign landing pages for Kihlströms, specifically focusing on the IVECO Daily campaign.

## 1. Code Structure & Philosophy

- **Single File Approach:** All campaign pages are designed to be self-contained within a single `index.html` file. All CSS (via Tailwind) and JavaScript must be embedded directly in the file. This ensures portability and simplifies deployment.
- **Static First:** The primary content of the page, especially product information, must be statically rendered in the HTML. This is crucial for SEO and immediate page load functionality. JavaScript should only be used for interactivity (e.g., modals, filters) and not for rendering core content.
- **Mobile-First Responsive Design:** All styling must be responsive and optimized for an excellent user experience on mobile devices. Use Tailwind's responsive prefixes (e.g., `sm:`, `md:`, `lg:`) to adjust layouts, font sizes, and spacing.

## 2. Structured Data (Schema.org) for Google Merchant Center

Accurate and detailed structured data is critical for this project's success in search results and Google Merchant Center (GMC).

### **Core Principles:**

- **Use JSON-LD:** All `schema.org` data must be implemented using a `<script type="application/ld+json">` tag in the `<head>` of the `index.html` file.
- **Maintain `ItemList`:** The primary schema should be an `ItemList` that contains a `ListItem` for each vehicle model displayed on the page.
- **Detailed `Car` Schema:** Each `ListItem` must contain a `Car` object with, at a minimum, the following attributes:
    - `@type`: "Car"
    - `name`: The full, descriptive name of the model (e.g., "IVECO Daily Skåpbil 9m³").
    - `image`: A high-quality, direct URL to the primary product image.
    - `brand`: An object with `@type`: "Brand" and `name`: "IVECO".
    - `model`: The specific model number (e.g., "Daily 35S14A8V").
    - `offers`: An `Offer` object with `price` and `priceCurrency`.

### **Mandatory Attributes for 2025 (and beyond):**

Based on the latest GMC guidelines, the following attributes are critical. When adding or updating vehicle models, ensure these are present and accurate:

- `id` or `sku`: A unique identifier for the product.
- `title` or `name`: The product's name.
- `description`: A detailed description of the product.
- `link`: A direct URL to the product page (or an anchor link on the campaign page).
- `image_link`: URL of the main product image.
- `availability`: (e.g., "InStock", "OutOfStock").
- `price`: The vehicle's price.
- `brand`: The vehicle's brand (e.g., "IVECO").

### **Future Enhancement:**

- **Dynamic Data Feeds:** While the page is currently static, a future improvement would be to generate the `ItemList` JSON-LD dynamically from a server-side script or a build process. This would ensure that the structured data always matches the live inventory.
- **More Granular Attributes:** For even better performance, consider adding more specific attributes to the `Car` schema, such as `vehicleEngine`, `fuelType`, `cargoVolume`, `seatingCapacity`, etc., where available.

## 3. Verification and Testing

- **Always Verify Frontend Changes:** Before committing, all visual changes must be verified using the Playwright script (`jules-scratch/verification/verify_page.py`).
    - The script should be updated to reflect the current state of the page.
    - New screenshots must be generated and reviewed.
- **Clean Up:** Remember to remove the `jules-scratch` directory before submitting your final work.