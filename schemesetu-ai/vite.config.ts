import {defineConfig} from "vite";import react from "@vitejs/plugin-react";import tw from "@tailwindcss/vite";
export default defineConfig({root:"client",plugins:[react(),tw()],server:{proxy:{"/api":"http://localhost:3001"}}});
