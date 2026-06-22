const siteConfig = {
  brand: "ABoStrona",
  location: "Online / Polska",
  responseTime: "Do 24h",
  logoPath: "",
  offerInquirySubject: "Wycena%20strony%20internetowej",
};

const packageConfigs = {
  "landing-24h": {
    name: "Static Page / Wizytówka / Landing Page",
    timeline: "24 godziny",
    price: "od 1 490 zł (cena promocyjna)",
  },
  "panel-7-dni": {
    name: "Strona z panelem administracyjnym",
    timeline: "7 dni",
    price: "od 6 900 zł",
  },
  "sklep-30-dni": {
    name: "Pełny sklep internetowy",
    timeline: "30 dni",
    price: "od 14 900 zł",
  },
  indywidualny: {
    name: "Strona personalizowana",
    timeline: "do ustalenia",
    price: "wycena indywidualna",
  },
};

function buildContactEmail() {
  const user = ["mic", "chowaniec"].join("");
  const domain = ["gmail", "com"].join(".");

  return `${user}@${domain}`;
}

function getBrandInitials(brand) {
  const tokens = brand
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length > 1) {
    return tokens
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }

  const uppercaseChars = [...brand].filter((char) => char >= "A" && char <= "Z");

  if (uppercaseChars.length >= 2) {
    return uppercaseChars.slice(0, 2).join("");
  }

  return brand.slice(0, 2).toUpperCase();
}

const contactEmail = buildContactEmail();
const offerMailHref = `mailto:${contactEmail}?subject=${siteConfig.offerInquirySubject}`;

const yearNodes = document.querySelectorAll("[data-year]");
const brandNodes = document.querySelectorAll("[data-brand]");
const brandInitialsNodes = document.querySelectorAll("[data-brand-initials]");
const brandLogoNodes = document.querySelectorAll("[data-brand-logo]");
const footerLogoNodes = document.querySelectorAll("[data-footer-logo]");
const emailLinks = document.querySelectorAll("[data-email-link]");
const offerLinks = document.querySelectorAll("[data-offer-link]");
const packageChoiceLinks = document.querySelectorAll("[data-package-choice]");
const locationNodes = document.querySelectorAll("[data-location]");
const responseTimeNodes = document.querySelectorAll("[data-response-time]");
const siteIcon = document.querySelector("[data-site-icon]");

function buildPackageMailHref(packageKey) {
  const selectedPackage = packageConfigs[packageKey];

  if (!selectedPackage) {
    return `mailto:${contactEmail}`;
  }

  const subject = encodeURIComponent(`Wybór pakietu - ${selectedPackage.name}`);
  const body = encodeURIComponent(
    `Dzień dobry,\n\nchcę wybrać pakiet: ${selectedPackage.name}.\nTermin realizacji: ${selectedPackage.timeline}.\nBudżet startowy: ${selectedPackage.price}.\n\nProszę o dalsze informacje dotyczące rozpoczęcia współpracy.\n`
  );

  return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

for (const node of yearNodes) {
  node.textContent = String(new Date().getFullYear());
}

for (const node of brandNodes) {
  node.textContent = siteConfig.brand;
}

for (const node of brandInitialsNodes) {
  node.textContent = getBrandInitials(siteConfig.brand);
}

for (const node of emailLinks) {
  node.href = `mailto:${contactEmail}`;
}

for (const node of offerLinks) {
  node.href = offerMailHref;
}

for (const node of packageChoiceLinks) {
  const packageKey = node.getAttribute("data-package-choice");

  node.href = buildPackageMailHref(packageKey);
}

for (const node of locationNodes) {
  node.textContent = siteConfig.location;
}

for (const node of responseTimeNodes) {
  node.textContent = siteConfig.responseTime;
}

if (siteConfig.logoPath) {
  const logoProbe = new Image();

  logoProbe.addEventListener("load", () => {
    for (const node of brandInitialsNodes) {
      node.hidden = true;
    }

    for (const node of brandLogoNodes) {
      node.src = siteConfig.logoPath;
      node.hidden = false;
    }

    for (const node of footerLogoNodes) {
      node.src = siteConfig.logoPath;
      node.hidden = false;
    }

    if (siteIcon) {
      siteIcon.href = siteConfig.logoPath;
    }
  });

  logoProbe.src = siteConfig.logoPath;
}
