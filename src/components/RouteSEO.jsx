import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.growthnesttechsolution.in";
const SITE_NAME = "GrowthNest Tech Solution";

const ROUTE_META = {
  "/": {
    title: "Software Company & IT Training in Tirunelveli | GrowthNest",
    description:
      "GrowthNest Tech Solution offers website development, mobile apps, custom software, IT training and internship opportunities in Tirunelveli, Tamil Nadu.",
    breadcrumb: "Home",
  },
  "/service": {
    title: "IT Services & Software Development | GrowthNest Tech Solution",
    description:
      "Explore web development, mobile app engineering, cloud DevOps, UI/UX design, and custom software services by GrowthNest Tech Solution in Tirunelveli.",
    breadcrumb: "Services",
  },
  "/about": {
    title: "About Us | GrowthNest Tech Solution",
    description:
      "Learn about GrowthNest Tech Solution — our mission, vision, leadership team, and software engineering hub in Tirunelveli, Tamil Nadu.",
    breadcrumb: "About",
  },
  "/it-project": {
    title: "IT Solutions & Enterprise Software Projects | GrowthNest",
    description:
      "Discover our IT capabilities in custom web platforms, mobile apps, ERP automation, AI & computer vision, and cloud architecture across industries.",
    breadcrumb: "IT Solutions",
  },
  "/non-it-work": {
    title: "Non IT Jobs, Data Entry & AI Annotation | GrowthNest",
    description:
      "Explore Non-IT career opportunities at GrowthNest including data entry operations, AI image analysis, healthcare records processing, and quality audit.",
    breadcrumb: "Non IT",
  },
  "/it-career": {
    title: "Job Seeker & Careers | GrowthNest Tech Solution",
    description:
      "Find IT and Non-IT job openings, fresher roles, and software internships at GrowthNest Tech Solution in Tirunelveli. Apply online today.",
    breadcrumb: "Job Seeker",
  },
  "/courses": {
    title: "IT Training & Courses | GrowthNest Tech Solution",
    description:
      "Hands-on IT training courses, live project mentorship, and industry-ready engineering programs by GrowthNest Tech Solution.",
    breadcrumb: "Courses",
  },
  "/events": {
    title: "Events, Hackathons & Workshops | GrowthNest Tech Solution",
    description:
      "Join GrowthNest's 7-day foundation programs, weekly tech hackathons, weekend innovation meets, and college MoU workshops.",
    breadcrumb: "Events",
  },
  "/faq": {
    title: "Frequently Asked Questions (FAQ) | GrowthNest Tech Solution",
    description:
      "Get answers to common questions about GrowthNest's software services, IT & Non-IT hiring process, internships, and college partnerships.",
    breadcrumb: "FAQ",
  },
  "/getintouch": {
    title: "Contact Us | GrowthNest Tech Solution",
    description:
      "Contact GrowthNest Tech Solution in Tirunelveli for custom software development, mobile apps, IT consulting, and free project estimates.",
    breadcrumb: "Contact Us",
  },
  "/meet": {
    title: "Schedule a Meeting | GrowthNest Tech Solution",
    description:
      "Book a consultation call with the GrowthNest Tech Solution team to discuss your software project or career inquiry.",
    breadcrumb: "Schedule a Meeting",
  },
};

const NOINDEX_PREFIXES = [
  "/admin",
  "/dashboard",
  "/student-login",
  "/student-dashboard",
  "/student/course",
  "/registerpage",
  "/applyjob",
];

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
    return;
  }
  el.setAttribute("content", attrs.content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function updateBreadcrumbSchema(pathname, label) {
  const scriptId = "breadcrumb-jsonld";
  const existing = document.getElementById(scriptId);

  if (pathname === "/" || !label) {
    if (existing) existing.remove();
    return;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: `${SITE_URL}${pathname}`,
      },
    ],
  };

  let script = existing;
  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export default function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;

    const canonicalPath = normalizedPath === "/career" ? "/it-career" : normalizedPath;
    const isCourseDetail = canonicalPath.startsWith("/course/");
    const meta = ROUTE_META[canonicalPath] || {
      title: isCourseDetail
        ? `Course Details | ${SITE_NAME}`
        : `${SITE_NAME} | Software Company in Tirunelveli`,
      description: ROUTE_META["/"].description,
      breadcrumb: null,
    };

    const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;
    const shouldNoIndex = NOINDEX_PREFIXES.some((prefix) =>
      canonicalPath.startsWith(prefix)
    );

    document.title = meta.title;
    upsertMeta('meta[name="description"]', {
      name: "description",
      content: meta.description,
    });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: shouldNoIndex ? "noindex, nofollow" : "index, follow",
    });

    upsertLink("canonical", canonicalUrl);

    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: meta.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: meta.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: meta.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: meta.description,
    });

    updateBreadcrumbSchema(canonicalPath, shouldNoIndex ? null : meta.breadcrumb);
  }, [pathname]);

  return null;
}
