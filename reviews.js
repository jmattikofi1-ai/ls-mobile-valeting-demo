// Verified against the Google listing's business name, website and telephone.
const REVIEW_LINK = "https://search.google.com/local/writereview?placeid=ChIJm8ZoXNU4dkgRu1elKjS1-Mw";

// Replace each entry with a genuine review, preserving its actual rating and wording.
// Use only the reviewer's first name. Set placeholder to false after verification.
const reviews = [
  { firstName: "[First name]", rating: 5, text: "Placeholder: add a genuine Google review about the exterior finish here.", placeholder: true },
  { firstName: "[First name]", rating: 5, text: "Placeholder: add a genuine Google review about an interior valet here.", placeholder: true },
  { firstName: "[First name]", rating: 5, text: "Placeholder: add a genuine Google review about the mobile service here.", placeholder: true },
  { firstName: "[First name]", rating: 5, text: "Placeholder: add a genuine Google review about detailing and paintwork here.", placeholder: true },
  { firstName: "[First name]", rating: 5, text: "Placeholder: add a genuine Google review about a full valet here.", placeholder: true },
  { firstName: "[First name]", rating: 5, text: "Placeholder: add a genuine Google review from a returning customer here.", placeholder: true }
];

const reviewGrid = document.getElementById("review-grid");
const reviewLink = document.getElementById("review-link");

if (reviewLink) {
  const destination = new URL(REVIEW_LINK);
  if (destination.protocol !== "https:") {
    throw new Error("REVIEW_LINK must be an HTTPS Google review or business listing URL.");
  }
  reviewLink.href = destination.href;
}

if (reviewGrid) {
  reviews.forEach((review) => {
    if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5 ||
        typeof review.firstName !== "string" || !review.firstName.trim() ||
        typeof review.text !== "string" || !review.text.trim() ||
        typeof review.placeholder !== "boolean") {
      throw new Error("Every review needs a first name, text, a 1-5 integer rating and a placeholder flag.");
    }

    const card = document.createElement("article");
    card.className = "review-card";
    const top = document.createElement("div");
    top.className = "review-top";
    const stars = document.createElement("span");
    stars.className = "review-stars";
    stars.setAttribute("role", "img");
    stars.setAttribute("aria-label", `${review.placeholder ? "Sample rating: " : ""}${review.rating} out of 5 stars`);
    stars.textContent = "\u2605".repeat(review.rating) + "\u2606".repeat(5 - review.rating);
    const google = document.createElement("img");
    google.src = "./assets/google.svg";
    google.alt = "Google";
    google.className = "google-mark";
    google.width = 21;
    google.height = 21;
    top.append(stars, google);

    const label = document.createElement("span");
    label.className = "placeholder-tag";
    label.textContent = review.placeholder ? "Demo placeholder / not a real review" : "Google review";
    const quote = document.createElement("blockquote");
    quote.textContent = review.text;
    const person = document.createElement("div");
    person.className = "review-person";
    const avatar = document.createElement("span");
    avatar.className = "review-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = review.placeholder ? "?" : review.firstName.charAt(0).toUpperCase();
    const name = document.createElement("p");
    name.className = "review-name";
    name.textContent = review.firstName;
    const source = document.createElement("span");
    source.className = "review-source";
    source.textContent = review.placeholder ? "Name & rating to be replaced" : "Shared on Google";
    name.append(source);
    person.append(avatar, name);
    card.append(top, label, quote, person);
    reviewGrid.append(card);
  });

  // A second, non-interactive set makes the visual loop seamless without repeating it to assistive technology.
  [...reviewGrid.children].forEach((card) => {
    const copy = card.cloneNode(true);
    copy.dataset.reviewCopy = "";
    copy.setAttribute("aria-hidden", "true");
    copy.inert = true;
    reviewGrid.append(copy);
  });
}
