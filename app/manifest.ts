import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Mohd Rafey · Software Engineer",
        short_name: "Mohd Rafey",
        description: "Portfolio of Mohd Rafey, Software Engineer at Ethara AI and founder of StudentSenior.",
        start_url: "/",
        display: "standalone",
        background_color: "#0e0c0c",
        theme_color: "#0e0c0c",
        icons: [
            {
                src: "/favicon.ico",
                sizes: "any",
                type: "image/x-icon",
            },
            {
                src: "/android-chrome-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/android-chrome-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
