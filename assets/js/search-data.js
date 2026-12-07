// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Work on autonomous driving, computer vision, and multi-agent intelligence.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-service-amp-teaching",
          title: "Service &amp; Teaching",
          description: "Academic service, teaching, and research experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, experience, and research background.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Recent research and publication updates.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-quantv2x-a-fully-quantized-multi-agent-system-for-cooperative-perception-was-accepted-to-eccv-2026",
          title: 'QuantV2X: A Fully Quantized Multi-Agent System for Cooperative Perception was accepted to ECCV...',
          description: "",
          section: "News",},{id: "news-four-papers-were-accepted-to-iros-2026-fleetagent-omniv2x-vilad-and-efficient-and-explainable-end-to-end-autonomous-driving-via-masked-vision-language-action-diffusion",
          title: 'Four papers were accepted to IROS 2026: FleetAgent, OmniV2X, ViLaD, and Efficient and...',
          description: "",
          section: "News",},{id: "news-vlm-dc-vision-language-model-for-automotive-data-collection-was-accepted-for-publication-in-the-ieee-internet-of-things-journal",
          title: 'VLM-DC: Vision Language Model for Automotive Data Collection was accepted for publication in...',
          description: "",
          section: "News",},{id: "news-i-was-selected-as-a-neurips-2026-top-reviewer",
          title: 'I was selected as a NeurIPS 2026 Top Reviewer. 🎉',
          description: "",
          section: "News",},{id: "news-i-passed-my-preliminary-exam-and-am-now-a-ph-d-candidate-in-purdue-ece",
          title: 'I passed my preliminary exam and am now a Ph.D. candidate in Purdue...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_Juntong.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%75%6E%74%6F%6E%67%70%65%6E%67@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/juntongpeng", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=govlUiQAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
