/* Style direction: Olive Noir Editorial — each category is documented like a considered production archive, using concise metadata and purposefully paced image sequences. */

const galleryAssetSrc = (file: string) => `/assets/gallery/${file.replace(/\.[^.]+$/, ".webp")}`;

export type GalleryImage = {
  src: string;
  alt: string;
  frame?: "portrait" | "portrait-tall" | "landscape";
  href?: string;
  mediaType?: "image" | "video";
};

export type GalleryCategory = {
  number: string;
  slug: "behind-the-scenes" | "model-shots" | "social-media-designs" | "video-editing";
  navLabel: string;
  titleMain: string;
  titleAccent: string;
  note: string;
  description: string;
  coverImage: GalleryImage;
  images: GalleryImage[];
};

export const galleryCategories: GalleryCategory[] = [
  {
    number: "01",
    slug: "behind-the-scenes",
    navLabel: "Behind the Scenes",
    titleMain: "Behind the",
    titleAccent: "scenes.",
    note: "On-set moments / production process / creative direction",
    description: "The frames between the final frames: direction, set-building, lighting, styling, and the working rhythm behind every Prime production.",
    coverImage: { src: "/assets/covers/prime-shot-behind-the-scenes-olive-noir.webp", alt: "Prime Shot studio lighting setup behind the scenes" },
    images: [
      { src: "/assets/bts/bts-studio-camera-team.webp", alt: "Prime Shot team preparing a studio camera setup", frame: "portrait" },
      { src: "/assets/bts/bts-gimbal-team.webp", alt: "Prime Shot crew working with a gimbal during production", frame: "portrait-tall" },
      { src: "/assets/bts/bts-studio-directing.webp", alt: "Prime Shot studio production and creative direction", frame: "portrait" },
      { src: "/assets/bts/bts-outdoor-camera.webp", alt: "Prime Shot outdoor camera setup", frame: "landscape" },
      { src: "/assets/bts/bts-outdoor-monitor.webp", alt: "Prime Shot team reviewing an outdoor production monitor", frame: "landscape" },
      { src: "/assets/bts/bts-red-studio.webp", alt: "Prime Shot red studio lighting setup", frame: "portrait-tall" },
      { src: "/assets/bts/bts-creative-shoot.webp", alt: "Prime Shot creative shoot preparation", frame: "portrait" },
      { src: "/assets/bts/bts-lighting-brief.webp", alt: "Prime Shot lighting and creative brief on set", frame: "portrait" },
      { src: "/assets/bts/bts-smoke-lighting-landscape.webp", alt: "Prime Shot crew working through a smoke-lit behind-the-scenes set", frame: "landscape" },
    ],
  },
  {
    number: "02",
    slug: "model-shots",
    navLabel: "Model Shots",
    titleMain: "Model",
    titleAccent: "shots.",
    note: "Studio portraits / campaign frames / fashion studies",
    description: "Portrait-led campaign work shaped by light, gesture, casting, and a clear point of view.",
    coverImage: { src: "/assets/covers/prime-shot-model-shots-cover-olive-noir.webp", alt: "Genoa model portrait in Prime Shot Olive Noir editorial styling" },
    images: [
      ["1V.webp", "Studio model detail of beige trousers and black shoes"], ["2V.webp", "Studio model in a black leather jacket and beige trousers"], ["3V.webp", "Seated studio model in a burgundy shirt"], ["20.2.png", "Genoa model campaign frame"], ["19.2.png", "Genoa model campaign frame"], ["18.1.png", "Genoa model campaign frame"], ["11.1.png", "Genoa model campaign frame"], ["10.1.png", "Genoa model campaign frame"], ["10-heda-model.png", "Heda model studio portrait"], ["5.5.png", "Genoa model campaign frame"], ["4.4.png", "Genoa model campaign frame"], ["3.3.png", "Genoa model campaign frame"], ["2.4.png", "Genoa model campaign frame"], ["8.1.png", "Genoa model campaign frame"], ["7.png", "Weekend Club model campaign design"], ["12.png", "Weekend Club group campaign frame"],
    ].map(([file, alt]) => ({ src: galleryAssetSrc(file), alt })),
  },
  {
    number: "03",
    slug: "social-media-designs",
    navLabel: "Social Media Designs",
    titleMain: "Social media",
    titleAccent: "designs.",
    note: "Content systems / promotional layouts / social-first creative",
    description: "Social-first visual systems made to carry a campaign across formats while preserving its graphic character.",
    coverImage: { src: "/assets/covers/prime-shot-social-media-designs-general-cover.webp", alt: "Prime Shot Olive Noir editorial still life representing social media design systems" },
    images: [
      ...[
        ["Te2.png", "Genoa graphic campaign composition"], ["Cover2.jpeg", "Genoa group campaign composition"], ["2.png", "Weekend Club social media design"], ["5.png", "Heda social media design"], ["3.png", "Heda social media design"],
      ].map(([file, alt]) => ({ src: galleryAssetSrc(file), alt })),
      { src: "/assets/social/molton-floor-cleaner-campaign.webp", alt: "Molton floor-cleaner social media campaign" },
      { src: "/assets/social/crown-wax-polish-campaign.webp", alt: "Crown wax shoe-polish social media campaign" },
      { src: "/assets/social/crown-self-shining-sponges-campaign.webp", alt: "Crown self-shining sponges social media campaign" },
      { src: "/assets/social/veliaa-lavender-cream-ingredients.webp", alt: "Veliaa Care lavender moisturizing cream ingredients design" },
      { src: "/assets/social/veliaa-big-day-care-box.webp", alt: "Veliaa Care gift box design for a complete care routine" },
      { src: "/assets/social/veliaa-self-care-priority.webp", alt: "Veliaa Care self-care campaign featuring a mother and her children" },
    ],
  },
  {
    number: "04",
    slug: "video-editing",
    navLabel: "Video Editing",
    titleMain: "Video",
    titleAccent: "editing.",
    note: "Cuts / color / motion finishing / campaign films",
    description: "A new moving-image archive for campaign films, social edits, rhythm-led cuts, and the final polish that turns footage into a point of view.",
    coverImage: { src: "/assets/covers/prime-shot-video-editing-cover.webp", alt: "Cinematic video editing workstation in Olive Noir studio lighting" },
    images: [
      { src: "https://drive.google.com/thumbnail?id=1SlgxLlXn7d0FPo04_TyUowVObGLKwgMi&sz=w1600", href: "https://drive.google.com/file/d/1SlgxLlXn7d0FPo04_TyUowVObGLKwgMi/preview", alt: "Prime Shot video edit 04", mediaType: "video", frame: "landscape" },
      { src: "https://drive.google.com/thumbnail?id=1aK1Ch3iSjzX96zZ5tJmhEeELrRk_oLxy&sz=w1600", href: "https://drive.google.com/file/d/1aK1Ch3iSjzX96zZ5tJmhEeELrRk_oLxy/preview", alt: "Prime Shot video edit 08", mediaType: "video", frame: "landscape" },
      { src: "https://drive.google.com/thumbnail?id=1os4DM6T6h5W909ISLywYbgezL4KN8CXm&sz=w1600", href: "https://drive.google.com/file/d/1os4DM6T6h5W909ISLywYbgezL4KN8CXm/preview", alt: "Prime Shot video edit 14", mediaType: "video", frame: "landscape" },
      { src: "https://drive.google.com/thumbnail?id=1m-NNU_R99m1isL2NIxDWS4cXnbZT4gsX&sz=w1600", href: "https://drive.google.com/file/d/1m-NNU_R99m1isL2NIxDWS4cXnbZT4gsX/preview", alt: "Genoa video edit 05", mediaType: "video", frame: "landscape" },
      { src: "https://drive.google.com/thumbnail?id=1p3Hh2HxkV4qp-t_O8-474KJcLxmwGZCA&sz=w1600", href: "https://drive.google.com/file/d/1p3Hh2HxkV4qp-t_O8-474KJcLxmwGZCA/preview", alt: "Genoa video edit 07", mediaType: "video", frame: "landscape" },
      { src: "https://drive.google.com/thumbnail?id=1akx3zJToTGu6sToyer9412ZSlGPhZzMB&sz=w1600", href: "https://drive.google.com/file/d/1akx3zJToTGu6sToyer9412ZSlGPhZzMB/preview", alt: "Genoa video edit 08", mediaType: "video", frame: "landscape" },
    ],
  },
];

export const getGalleryCategory = (slug: string) => galleryCategories.find((category) => category.slug === slug);
