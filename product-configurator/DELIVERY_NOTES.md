## Part 2

## OverView

- **What you have built**
    - I built a simple product configuration panel for a “Custom Office Chair” using React. The interface allows users to select different options such as color, material, and warranty, and based on these selections, the total price updates dynamically.
    - The goal was to create a clean and easy-to-understand UI that can be used during a demo to quickly show how product customization affects pricing. I also included an image preview section to make the UI more interactive and closer to a real product experience.
    - This feature helps simulate a real-world product configuration scenario where users can explore different combinations and instantly see the impact on the final price.

- **What problem this feature solves**
    - In many product demos or early-stage applications, backend APIs or full systems are not always ready. This feature helps simulate a real product configuration experience on the frontend itself.
    - It allows users to select different options and instantly see how those choices affect the final price, without needing any backend integration.
    - This makes it useful for client demos, quick prototyping, and validating UI/UX flows before full development.


## Key Technical Decisions

- **State structure**
    - I used a simple state object to store selected options like color, material, and warranty. 
    - This keeps the state easy to manage and update.

- **Price calculation logic**
    - Base price comes from `productData.basePrice`.
    - I find the selected option in each category and sum their `price`, then add it to the base price.

- **Component organization**
    - I used an atomic-style structure: small UI parts (atoms) → grouped inputs (molecules) → full sections (organisms) → page.
    - The page mainly handles the layout, while the logic is managed separately to keep the code clean and organized.

- **Trade-offs (time constraints)**
    - I used React Context instead of Redux because the state is small and local to this page.
    - I kept the UI styling simple and handled responsiveness with CSS media queries only.


## Known Limitations

- **No real “Add to Cart” flow**
    - Currently, it is only a demo action and does not connect to any backend or store data.
    - This was deprioritized because the main focus of the task was product configuration and price calculation.
    - I prioritized building a stable and clear configurator UI within the given time.


### Production Readiness

- **Backend Integration**
    - The configurator should be connected to backend APIs to fetch product data and handle actions like saving configurations or adding items to cart.

- **Validation & Error Handling**
    - Proper validation should be added to ensure all required options are selected, along with handling edge cases and unexpected inputs.

- **State Management Improvement**
    - For a larger application, state management can be structured better to support scalability and reuse across multiple pages.

- **UI/UX Enhancements**
    - The UI can be improved with better styling, loading states, and small interactions to enhance user experience.

- **Testing**
    - Unit tests and basic integration tests should be added to ensure the feature works reliably and prevents regressions.




### Part 3

- **Client Change Request**
    - If the client asks to add an “Armrest Type” option during the demo, I would first quickly understand what exactly they want.
    - Since the current setup already supports options like color, material, and warranty, I would try to add a basic version of  this new option using the same structure so it works with the price calculation.
    - If time is too limited, I would not try to make it perfect. I would just show a simple working version and explain that a more complete version can be improved after the demo.


- **Bug During Demo**
    - If I notice a price mismatch during the demo, I would not ignore it. I would pause for a moment, check the selected options, and explain that there seems to be a small issue in the calculation.
    - I would avoid going too deep into fixing it during the demo and instead focus on keeping the flow smooth. I would let the client know that I will review the logic and correct it right after the demo.
    - The main goal would be to stay calm, be transparent, and not let the issue affect the overall presentation.

- **Scope Reduction**
    - If the time is reduced further, I would focus only on the core functionality of the feature.
    - I would keep the product name, option selection (color, material, warranty), and the dynamic price calculation. These are the main parts needed to demonstrate the feature.
    - I would remove or simplify secondary things like image gallery, extra styling, and any non-essential UI improvements.
    - The goal would be to deliver a minimal but stable version that clearly shows how the configuration and pricing work.


## Self-Review

- **Most Challenging Part**
    - The challenging part for me was managing the UI and keeping everything in sync, especially making sure the selected options correctly update the price and summary.

- **Trade-off Due to Time Pressure**
  - Due to limited time, I focused more on making the core functionality work properly. I kept the UI simple and did not spend much time on extra improvements.

- **Improvement in Communication**
  - I feel I could have explained my decisions in a more structured way. Next time, I would try to document things more clearly while building the solution.
  
