# GlobalStore — Demo E-commerce Website

A responsive static storefront built with HTML, CSS and vanilla JavaScript for the Global E-commerce Website Deployment on AWS capstone.

## Run locally
1. Extract the project folder.
2. Open `index.html` in a browser, or open the folder in VS Code.
3. Recommended: use the VS Code Live Server extension and click **Go Live**.

No build step, package installation, backend, database or payment integration is required.

## Features
- Responsive storefront layout
- Product search, category filters and sorting
- Add-to-cart, quantity controls, remove item and subtotal
- Demo-only checkout notice

## Notes
- Product images load from Unsplash, so an internet connection is needed for those images.
- This is a front-end demonstration. Cart data is held in browser memory and is not saved after a refresh.
- No real checkout, payments, user accounts or order processing are implemented.
- Replace sample product information and images as needed.

## Planned AWS deployment
The static files can later be copied to an EC2 instance and served by Apache. CloudFront, AWS WAF, Route 53 and AWS Certificate Manager will be configured as separate infrastructure steps.
