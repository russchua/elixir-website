const pathwayContent = {
  customers: {
    eyebrow: "For customers",
    title: "Make wellness feel simple, credible, and giftable.",
    body:
      "Browse premium functional foods by benefit, ingredient, or occasion. The site can grow into e-commerce, subscription replenishment, gift bundles, and educational product pages.",
  },
  retail: {
    eyebrow: "For retail partners",
    title: "Shelf-ready health foods with a regional story.",
    body:
      "Retail buyers can quickly understand product range, category fit, supply relationships, brand positioning, and how Elixir supports displays, launches, and education.",
  },
  corporate: {
    eyebrow: "For corporate buyers",
    title: "Wellness gifting and pantry programs that feel premium.",
    body:
      "HR teams, office managers, hotels, and event organizers can source healthier gifts, functional beverages, and workshop-led wellness packages from one partner.",
  },
  investors: {
    eyebrow: "For investors",
    title: "A platform for brands, distribution, and regional wellness demand.",
    body:
      "Investors can see the market framing, management depth, corporate structure, product expansion paths, and the logic behind Elixir's premium health-food positioning.",
  },
};

const pathway = document.querySelector("#pathway");
const tabs = document.querySelectorAll(".audience-tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    const content = pathwayContent[tab.dataset.audience];
    pathway.innerHTML = `
      <div>
        <p class="eyebrow">${content.eyebrow}</p>
        <h2>${content.title}</h2>
      </div>
      <p>${content.body}</p>
    `;
  });
});

const filters = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");

    const selected = filter.dataset.filter;
    productCards.forEach((card) => {
      const categories = card.dataset.category || "";
      card.classList.toggle("hidden", selected !== "all" && !categories.includes(selected));
    });
  });
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Enquiry Noted";
  setTimeout(() => {
    button.textContent = "Send Enquiry";
  }, 2200);
});
