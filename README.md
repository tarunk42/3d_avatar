# 3D Avatar Creator & Customization Platform

A powerful web application for designing, customizing, and downloading high-quality 3D avatars powered by the Ready Player Me platform. Create personalized avatars for use in virtual worlds, games, social platforms, and metaverse applications.

## Technology Stack

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![Ready Player Me](https://img.shields.io/badge/Ready_Player_Me-000000?style=for-the-badge&logo=readyplayerme&logoColor=white)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Using the Avatar Creator](#using-the-avatar-creator)
- [Customizing the Application](#customizing-the-application)
- [Tech Stack](#tech-stack)
- [License](#license)
- [Acknowledgments](#acknowledgments)

## Overview

This project delivers a seamless, interactive platform for creating photorealistic 3D avatars with extensive customization options. Built with React and TypeScript and powered by the Ready Player Me Avatar Creator SDK, it provides an intuitive interface for designing personalized digital representations. Users can create, customize, and instantly download their avatars as industry-standard GLB files compatible with Unity, Unreal Engine, Three.js, and most modern 3D platforms.

## Features

- **Interactive Avatar Creation**: Customize your avatar's appearance with an extensive range of options
- **Full-body Avatar Support**: Create complete full-body 3D avatars
- **Automatic Downloads**: Avatars are automatically downloaded after creation
- **Fallback UI**: Additional download button for cases when automatic download fails
- **High-quality Exports**: GLB files optimized for web and 3D applications

## Project Structure

```
3d_avatar/
├── avatars/               # Sample avatar GLB files
│   ├── annika.glb
│   ├── annika_warrior.glb
│   ├── fairy.glb
│   ├── poison_eve.glb
│   └── ...
├── sandbox/               # Main application code
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── App.tsx        # Main application component
│       ├── index.css      # Global styles
│       └── main.tsx       # Entry point
└── README.md              # This file
```

## Prerequisites

- Node.js (v14 or newer)
- npm or yarn

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd 3d_avatar
   ```

2. Install dependencies:
   ```bash
   cd sandbox
   npm install
   # or
   yarn
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Using the Avatar Creator

1. **Create Your Avatar**: Use the interactive interface to customize your avatar's features, including face, hair, body type, clothing, and accessories.

2. **Complete the Creation**: When you're satisfied with your avatar, click the "Done" or "Complete" button (depending on the Ready Player Me interface version).

3. **Download**: Your avatar will be automatically downloaded as a GLB file. If the automatic download doesn't work, use the backup download button that appears in the bottom-right corner.

4. **Use Your Avatar**: The downloaded GLB file can be used in various 3D applications, game engines, or metaverse platforms that support glTF/GLB formats.

## Customizing the Application

### Changing the Ready Player Me Subdomain

By default, the application uses the "demo" subdomain, which includes watermarks and API limitations. For production use, replace the subdomain with your own from Ready Player Me Studio:

```tsx
<AvatarCreator
  subdomain="your-subdomain-here"  // Replace "demo" with your subdomain
  config={editorConfig}
  style={iframeStyle}
  onAvatarExported={handleOnAvatarExported}
/>
```

### Modifying Avatar Export Options

You can adjust the quality, pose, and level of detail of the downloaded avatars by modifying the `downloadAvatar` function in `App.tsx`:

```tsx
url.searchParams.set("quality", "high"); // Options: low | medium | high
url.searchParams.set("pose", "T");       // Options: A | T
url.searchParams.set("lod", "0");        // Options: 0 | 1 | 2 (Level of Detail)
```

### Changing Body Type

To switch between full-body and half-body avatars, modify the `bodyType` property in the `editorConfig`:

```tsx
const editorConfig: AvatarCreatorConfig = {
  bodyType: "halfbody", // Options: "fullbody" | "halfbody"
  // ...other options
};
```

## Tech Stack Details

- **React**: A JavaScript library for building user interfaces, providing component-based architecture and efficient DOM updates
- **TypeScript**: A strongly typed programming language that builds on JavaScript, adding static type definitions for enhanced code quality and developer experience
- **Vite**: A modern frontend build tool that provides a faster and leaner development experience for modern web projects
- **Three.js**: A cross-browser JavaScript library/API used to create and display animated 3D computer graphics in a web browser
- **Ready Player Me SDK**: A comprehensive platform for creating and integrating 3D avatars, with extensive customization options

## License

[Specify your license here, e.g., MIT, GPL, etc.]

## Acknowledgments

- [Ready Player Me](https://readyplayer.me/) for their Avatar Creator SDK
- [Three.js](https://threejs.org/) (used by RPM for 3D rendering)

---

*Note: This project uses the Ready Player Me platform. To remove watermarks and API limitations, sign up for an account at [Ready Player Me Studio](https://studio.readyplayer.me/) and replace the "demo" subdomain with your own.*
