# How to Host Your Digital Twin Project (Free)

Since we switched to a **Serverless Architecture**, your project is now separated into two parts:

1.  **The Website (Frontend):** Hosts the visualization and 3D model.
2.  **The Data Source (Publisher):** Sends the sensor data (simulating a factory machine).

You can host the Website for **FREE** on platforms like Vercel or Netlify. The Data Source will run on your local computer (or any computer simulating the factory).

---

## Option 1: Vercel (Recommended)

1.  **Push your code to GitLab** (You already did this).
2.  Go to [Vercel.com](https://vercel.com/) and sign up.
3.  Click **"Add New..."** -> **"Project"**.
4.  Select **"Import from Git"** and choose your `factory-digital-twin` repository.
5.  Vercel will auto-detect it's an Angular project.
    *   **Build Command:** `ng build` (or `npm run build`)
    *   **Output Directory:** `dist/fusion-angular-tailwind-starter/browser`
6.  Click **Deploy**.

**That's it!** Your website is now online worldwide.

---

## Option 2: Netlify

1.  Go to [Netlify.com](https://www.netlify.com/) and sign up.
2.  Click **"Add new site"** -> **"Import from an existing project"**.
3.  Connect to GitLab and choose your repository.
4.  **Build Settings:**
    *   **Build Command:** `npm run build`
    *   **Publish directory:** `dist/fusion-angular-tailwind-starter/browser`
5.  Click **Deploy**.

---

## How to Feed Data to Your Live Site

Now that your website is hosted (e.g., `https://my-factory.vercel.app`), it needs data!

1.  Open your terminal on your computer.
2.  Run the publisher script:
    ```bash
    node mqtt-sample-publisher.js
    ```
3.  Open your **hosted website URL** in your browser.
4.  You will see the 3D model spinning and charts updating in real-time!

**Why this works:**
Your local computer talks to the **Public Cloud Broker** (HiveMQ). Your hosted website *also* talks to that same Cloud Broker. They don't need to be on the same network to talk to each other!
