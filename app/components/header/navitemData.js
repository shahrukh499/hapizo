import CategoryIcon from "@mui/icons-material/Category";
export const navData = [
    {
      name: "Men",
      icon: <CategoryIcon />,
      dropItem: [
        { name: "SEO Services", link: "/men/seo-services" },
        { name: "SMO Services", link: "/men/smo-services" },
        { name: "Branding", link: "/men/branding" },
      ],
    },
    {
      name: "Women",
      icon: <CategoryIcon />,
      dropItem: [
        { name: "SEO Services", link: "/women/seo-services" },
        { name: "SMO Services", link: "/women/smo-services" },
        { name: "Branding", link: "/women/branding" },
      ],
    },
    {
      name: "Kids",
      icon: <CategoryIcon />,
      dropItem: [
        { name: "SEO Services", link: "/kids/seo-services" },
        { name: "SMO Services", link: "/kids/smo-services" },
        { name: "Branding", link: "/kids/branding" },
      ],
    },
    {
      name: "Others",
      icon: <CategoryIcon />,
      dropItem: [],
    },
  ];