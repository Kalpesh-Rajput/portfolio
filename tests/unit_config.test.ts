/**
 * Self-contained unit test for portfolio metadata and site links configuration.
 */

interface SiteConfig {
  title: string;
  author: string;
  email: string;
  site: string;
  githubUsername: string;
  githubRepo: string;
  social: {
    linkedin: string;
    github: string;
  };
}

const mockConfig: SiteConfig = {
  title: "Kalpesh Rajput | AI/ML Engineer",
  author: "Kalpesh Rajput",
  email: "kr342803@gmail.com",
  site: "https://kalpeshrajput.dev",
  githubUsername: "Kalpesh-Rajput",
  githubRepo: "portfolio",
  social: {
    linkedin: "https://www.linkedin.com/in/kalpesh-rajput",
    github: "https://github.com/Kalpesh-Rajput",
  },
};

// 1. Author and email validation
if (!mockConfig.author || mockConfig.author.length < 3) {
  throw new Error("Author name missing or too short");
}
if (!mockConfig.email.includes("@") || !mockConfig.email.includes(".")) {
  throw new Error(`Invalid email address: ${mockConfig.email}`);
}

// 2. HTTPS URL validation
for (const [platform, url] of Object.entries(mockConfig.social)) {
  if (!url.startsWith("https://")) {
    throw new Error(`Insecure or invalid social link for ${platform}: ${url}`);
  }
}

// 3. Site URL canonical format
if (!mockConfig.site.startsWith("https://kalpeshrajput.dev")) {
  throw new Error(`Site URL mismatch: ${mockConfig.site}`);
}

console.log("All portfolio config unit assertions passed successfully!");
