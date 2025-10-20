---

**Project Title:** Interactive Diwali Firework Website

**Project Goal:** To create a simple, engaging web page that allows users to launch animated firework rockets by clicking/touching the screen, culminating in a beautiful burst effect at the interaction point. The site should have a festive Diwali theme.

---

### I. Core Functionality Requirements

1.  **Canvas-Based Animation:**
    *   The entire animation will take place within an HTML5 `canvas` element.
    *   The canvas should dynamically size to cover the full viewport (100% width, 100% height) and be responsive to browser resizing.

2.  **Rocket Launch on User Interaction:**
    *   **Event Listener:** A `click` event listener (for desktop) and a `touchstart` event listener (for mobile) should be attached to the `canvas` element.
    *   **Launch Point:** Each rocket animation must originate from the exact bottom-center of the viewport.
    *   **Target Point:** The rocket's destination (where it will burst) will be the precise coordinates of the user's click/touch.
    *   **Multiple Rockets:** The system should support launching multiple rockets concurrently. Each interaction should create a new, independent rocket animation.

3.  **Rocket Animation (`Rocket` Class/Object):**
    *   **Visual:** A simple visual representation for the rocket (e.g., a small circle or triangle) with a trailing "tail" effect (e.g., a faint line or small, quickly fading particles behind it).
    *   **Movement:** The rocket should travel in a straight line from its launch point to the target point.
    *   **Speed:** A consistent, moderate speed.
    *   **Color:** Each rocket should have a randomly assigned vibrant color (e.g., using HSL for hue variation).
    *   **Lifespan:** The rocket exists only until it reaches its target.

4.  **Firework Burst Animation (`Particle` Class/Object):**
    *   **Trigger:** Upon reaching its target point, the rocket should disappear and immediately trigger a burst of particles.
    *   **Visual:** A circular explosion of numerous small, glowing particles.
    *   **Color:** Particles should inherit the color of the rocket that burst.
    *   **Movement:** Particles should spread outwards from the burst point with varying speeds and angles, creating a circular pattern.
    *   **Gravity:** Particles should gradually fall downwards, simulating realistic firework physics.
    *   **Fading/Shrinking:** Particles should gradually shrink and fade out over a short lifespan, creating a transient effect.

5.  **Animation Loop:**
    *   Utilize `requestAnimationFrame` for a smooth and efficient animation loop.
    *   The canvas should be partially cleared in each frame (e.g., using `rgba(0,0,0,0.1)` for a dark background) to create a subtle "trail" effect and prevent previous frames from completely disappearing instantly.

---

### II. Visual Design Requirements

1.  **Overall Theme:** Festive Diwali celebration.
2.  **Background:**
    *   A dark, rich background color (e.g., deep indigo, dark purple, or black) to make the fireworks stand out.
    *   Consider subtle, static background elements that evoke Diwali, such as faint distant fireworks, small glowing diyas (lamps) at the bottom, or string lights along the edges. These should be purely decorative and not interactive.
        *   **Example Visual:** 
		Fig 1
*   **Central Text:** "Happy Diwali!" in a festive, elegant font.
*   **Instructional Text:** A subtle instruction like "Touch the screen to launch a firecracker!" (or similar).

3.  **Rocket Visuals:**
    *   Simple, glowing streak as it ascends.
    *   **Example Visual:** 
		Fig 2
**Example Visual (Mobile):** 
		Fig 3
*   The tail should have a slight fading effect as the rocket moves.

4.  **Burst Visuals:**
    *   Vibrant, circular spread of particles.
    *   Particles should emit a soft glow.
    *   **Example Visual:** 
		Fig 4
*   The fading effect for particles should be graceful.

---

### III. Technical Implementation Details

1.  **File Structure:**
    *   `index.html`
    *   `style.css` (for basic body/canvas styling, and background elements)
    *   `script.js` (all animation logic)

2.  **HTML (`index.html`):**
    ```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Happy Diwali!</title>
        <link rel="stylesheet" href="style.css">
    </head>
    <body>
        <div class="diwali-container">
            <h1 class="diwali-title">Happy Diwali!</h1>
            <p class="diwali-instruction">Touch or click anywhere to launch a firecracker!</p>
            <canvas id="fireworkCanvas"></canvas>
            <!-- Optional: Add static background elements here or via CSS -->
            <div class="bottom-diyas"></div> <!-- Example placeholder for diyas -->
            <div class="top-garlands"></div> <!-- Example placeholder for garlands -->
        </div>
        <script src="script.js"></script>
    </body>
    </html>
    ```

3.  **CSS (`style.css`):**
    *   Reset default margins/paddings.
    *   `body`: `overflow: hidden;`
    *   `canvas`: `display: block; position: absolute; top: 0; left: 0; z-index: 1;`
    *   `.diwali-container`: `position: relative; width: 100vw; height: 100vh; background-color: #0d0d26; /* Deep Indigo */ background-image: url('path/to/subtle-diwali-pattern.png'); /* Optional background pattern */`
    *   `.diwali-title`, `.diwali-instruction`: Positioned with `z-index` higher than canvas, centered, festive font.

4.  **JavaScript (`script.js`):**
    *   Implement the `Rocket` and `Particle` classes as described in the conceptual code.
    *   Ensure proper cleanup of `rockets` and `particles` arrays to prevent memory leaks (using `filter` as shown).
    *   Handle `resize` events to adjust `canvas.width` and `canvas.height`.
    *   Consider different color schemes for rockets/particles beyond just `hsl`.

---

### IV. Potential Enhancements (Future Considerations - Optional for initial build)

1.  **Sound Effects:**
    *   "Whoosh" sound on rocket launch.
    *   "Bang" or "Crackle" sound on firework burst.
    *   Ensure sounds are optimized for web and gracefully handled (e.g., preventing too many overlapping sounds).

2.  **More Firework Varieties:**
    *   Introduce different types of bursts (e.g., larger bursts, double bursts, star-shaped patterns).
    *   Different rocket shapes or sprites.

3.  **Performance Optimization:**
    *   For very high particle counts, consider techniques like offscreen canvas rendering or WebGL if needed (unlikely for this scale, but good to keep in mind).

4.  **Accessibility:**
    *   Consider adding a "reduce motion" option for users who prefer fewer animations.

---

**Deliverables:**
*   A fully functional `index.html`, `style.css`, and `script.js` file.
*   Any necessary image assets for background decorations.
*   The code should be clean, well-commented, and easily understandable.

---