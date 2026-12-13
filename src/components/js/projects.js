const {
  VITE_ECORENEW_URL,
  VITE_CHEMPE_URL,
  VITE_MOOVEE_URL,
  VITE_OAUTH_API_URL,
  VITE_FILE_UPLOAD_URL,
  VITE_DEX_AGGREGATOR_URL
} = import.meta.env

export const projects = [
  {
    url: VITE_ECORENEW_URL || "https://ecorenew.com.ng",
    image: "/images/projects/ecorenew.svg",
    title: "Ecorenew",
    description:
      "A Nigerian community initiative working to reduce plastic pollution through education and materials recovery."
  },
  {
    url: VITE_CHEMPE_URL || "https://www.chem-pe.com",
    image: "/images/projects/chempe.svg",
    title: "Chem-Pe",
    description:
      "Ordering software for restaurants, from menu browsing and order choices to mobile payment."
  },
  {
    url: VITE_MOOVEE_URL || "https://github.com/Dev-Tams/Moovee",
    image: "/images/projects/moove.svg",
    title: "Moove",
    description:
      "A transport service concept for coordinating moves and deliveries for people and businesses."
  },
  {
    url: VITE_OAUTH_API_URL || "https://github.com/Dev-Tams/OAUTH-API",
    image: "/images/projects/oauth.svg",
    title: "OAuth API",
    description:
      "A Laravel API experiment connecting Google sign-in and token-based access with Socialite."
  },
  {
    url: VITE_FILE_UPLOAD_URL || "https://dev-tams.github.io/file-upload-page/",
    image: "/images/projects/file-upload.svg",
    title: "File Upload",
    description:
      "A Go REST API for uploading, managing, and restoring user files, built with Gin and GORM."
  },
  {
    url: VITE_DEX_AGGREGATOR_URL || "https://github.com/Dev-Tams/celo-tutorials-101-building-Dex-Aggregator-celo-coding-tutorial-from-scratch",
    image: "/images/projects/dex-aggregator.svg",
    title: "Building Dex Aggregator",
    description:
      "An experiment in comparing exchange prices and routing a trade toward the strongest available rate."
  }
]
