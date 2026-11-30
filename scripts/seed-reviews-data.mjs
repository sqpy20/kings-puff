const REVIEWERS = [
  { name: "Callum T.", city: "Manchester" },
  { name: "Hannah B.", city: "Bristol" },
  { name: "Dev P.", city: "London" },
  { name: "Sophie W.", city: "Leeds" },
  { name: "Liam K.", city: "Liverpool" },
  { name: "Maya R.", city: "Edinburgh" },
  { name: "Owen D.", city: "Cardiff" },
  { name: "Chloe M.", city: "Brighton" },
  { name: "Ethan S.", city: "Birmingham" },
  { name: "Freya H.", city: "Sheffield" },
  { name: "Noah G.", city: "Glasgow" },
  { name: "Amara O.", city: "Nottingham" },
  { name: "Theo W.", city: "Newcastle" },
  { name: "Zara N.", city: "Oxford" },
  { name: "Oliver C.", city: "Cambridge" },
  { name: "Isla J.", city: "York" },
  { name: "Tariq A.", city: "Leicester" },
  { name: "Georgia L.", city: "Bath" },
  { name: "Finlay R.", city: "Aberdeen" },
  { name: "Niamh P.", city: "Belfast" },
  { name: "Lucas B.", city: "Norwich" },
  { name: "Sienna F.", city: "Exeter" },
  { name: "Harvey K.", city: "Reading" },
  { name: "Jasmine T.", city: "Coventry" },
  { name: "Rory M.", city: "Dundee" },
  { name: "Amelia D.", city: "Chester" },
  { name: "Kieran W.", city: "Swansea" },
  { name: "Ruby H.", city: "Southampton" },
  { name: "Alistair G.", city: "Portsmouth" },
  { name: "Poppy V.", city: "Canterbury" },
  { name: "Benny C.", city: "Bournemouth" },
  { name: "Elena R.", city: "Plymouth" },
  { name: "Declan M.", city: "Derby" },
  { name: "Imogen S.", city: "Stoke-on-Trent" },
  { name: "Reece P.", city: "Sunderland" },
  { name: "Lydia B.", city: "Cheltenham" },
  { name: "Connor H.", city: "Wolverhampton" },
  { name: "Tessa W.", city: "Milton Keynes" },
  { name: "Nathaniel K.", city: "Durham" },
  { name: "Millie F.", city: "Lancaster" },
  { name: "Aaron J.", city: "Hull" },
  { name: "Phoebe C.", city: "Winchester" },
  { name: "Dylan R.", city: "Preston" },
  { name: "Clara B.", city: "Ipswich" },
  { name: "Samir M.", city: "Luton" },
  { name: "Harriet P.", city: "Lincoln" },
  { name: "Gavin L.", city: "Stirling" },
  { name: "Eva K.", city: "Gloucester" },
  { name: "Jake W.", city: "Peterborough" },
  { name: "Nadia H.", city: "Salisbury" },
  { name: "Charlie B.", city: "Worcester" },
  { name: "Keira M.", city: "Inverness" },
  { name: "Toby S.", city: "Guildford" },
  { name: "Lottie G.", city: "Warwick" },
  { name: "Morgan F.", city: "Colchester" },
  { name: "Holly C.", city: "Wakefield" },
  { name: "Marcus D.", city: "Blackpool" },
  { name: "Daisy R.", city: "Hereford" },
  { name: "Samira K.", city: "Watford" },
  { name: "Josh P.", city: "Swindon" },
  { name: "Grace M.", city: "Carlisle" },
  { name: "Lewis B.", city: "Truro" },
];

const CURATED_FLAGSHIP = [
  {
    product_id: "momo-soda-lish",
    author_name: "Callum T.",
    author_email: "callum.t@example.co.uk",
    rating: 5,
    title: "Sharp fizzy grapefruit all day",
    body: "Proper crisp raspberry and pink grapefruit soda profile without getting sickly after a couple of tanks. Arrived next morning to Manchester.",
    status: "approved",
    verified_purchase: true,
    admin_reply: "Cheers Callum — glad Soda-lish landed quickly and hit the spot.",
    daysAgo: 18,
  },
  {
    product_id: "kuro-momo-fuji",
    author_name: "Hannah B.",
    author_email: "hannah.b@example.co.uk",
    rating: 5,
    title: "Clean 5mg white peach smoothness",
    body: "Hard to find balanced 5mg nic salts in the UK that don't mute the apple finish. Super smooth on a 0.8 ohm pod.",
    status: "approved",
    verified_purchase: true,
    admin_reply: "",
    daysAgo: 22,
  },
  {
    product_id: "momo-expod-pro-cola-gummy",
    author_name: "Dev P.",
    author_email: "dev.p@example.co.uk",
    rating: 4,
    title: "Tastes just like fizzy cola bottles",
    body: "Consistent draw right down to the end of the 2 ml pod and zero leaking in my pocket. Great travel backup.",
    status: "approved",
    verified_purchase: false,
    admin_reply: "",
    daysAgo: 29,
  },
  {
    product_id: "blue-raspberry-rings",
    author_name: "Sophie W.",
    author_email: "sophie.w@example.co.uk",
    rating: 5,
    title: "Accurate 10mg dosing per ring",
    body: "Clearly labelled pack and genuinely even potency across every ring. Easy to halve when you want a lighter evening.",
    status: "approved",
    verified_purchase: true,
    admin_reply:
      "Thanks Sophie! Clear piece-by-piece dosing is a priority across our whole gummies line.",
    daysAgo: 14,
  },
  {
    product_id: "og-kush-reserve",
    author_name: "Liam K.",
    author_email: "liam.k@example.co.uk",
    rating: 5,
    title: "Loud pine aroma straight out the pouch",
    body: "Dense cure with fresh pine and citrus terpenes. Packed tight and dispatched the same afternoon before 2PM.",
    status: "approved",
    verified_purchase: true,
    admin_reply: "",
    daysAgo: 16,
  },
  {
    product_id: "purple-kush",
    author_name: "Maya R.",
    author_email: "maya.r@example.co.uk",
    rating: 5,
    title: "Rich grape earthiness & heavy frost",
    body: "Trim is spot on and the 26% batch hits with deep sweet grape notes and a smooth finish.",
    status: "approved",
    verified_purchase: false,
    admin_reply: "",
    daysAgo: 20,
  },
  {
    product_id: "lemon-kush",
    author_name: "Owen D.",
    author_email: "owen.d@example.co.uk",
    rating: 4,
    title: "Zesty daytime 7g bag",
    body: "Bright lemon rind smell right as you break a nug open. Great value 7 g pouch.",
    status: "pending",
    verified_purchase: true,
    admin_reply: "",
    daysAgo: 3,
  },
];

function extractDetail(details, matcher, fallback = "") {
  if (!Array.isArray(details)) return fallback;
  const hit = details.find(
    (d) =>
      d &&
      typeof d.label === "string" &&
      matcher.test(d.label) &&
      typeof d.value === "string" &&
      d.value.trim(),
  );
  return hit ? hit.value.trim() : fallback;
}

function shortProductName(name) {
  return name.split(" — ")[0].trim();
}

function makeCategoryCopy(product, slot, city, rating) {
  const shortName = shortProductName(product.name);
  const metaParts = (product.meta || "")
    .split("·")
    .map((s) => s.trim())
    .filter(Boolean);
  const specSummary = metaParts.join(", ");
  const flavour = extractDetail(
    product.details,
    /flavour|flavor|terpene|strain|lineup|profile/i,
    metaParts[metaParts.length - 1] || shortName,
  );
  const strength = extractDetail(
    product.details,
    /potency|nicotine|strength|extract/i,
    metaParts[0] || "clean strength",
  );
  const format = extractDetail(
    product.details,
    /weight|net weight|volume|packaging|format|hardware|display|includes|piece/i,
    metaParts[0] || "factory-sealed pack",
  );

  if (product.category_slug === "vapes") {
    const titles = [
      `Clean pull & crisp flavour on ${shortName}`,
      `${flavour} holds strong from start to finish`,
      `Smooth ${strength} hit, fast ${city} delivery`,
      rating === 3
        ? `Solid build quality, milder sweetness`
        : `Consistent vapour and zero harsh throat hit`,
    ];
    const bodies = [
      `Ordered ${product.name} before the 2PM UK cutoff and it reached ${city} the very next morning. The ${flavour} profile stays bright and balanced with no burnt aftertaste.`,
      `Been rotating ${shortName} (${specSummary || format}) all week. Smooth airflow, clean finish, and accurate ${strength} labelling right on the box.`,
      `Great consistency throughout the ${format}. Hits cleanly without flooding or leaking, and packaging arrived factory-sealed and discreet.`,
      rating === 3
        ? `Well finished hardware and quick UK dispatch to ${city}. Personally I prefer slightly stronger ice, though the ${flavour} notes are still very clean.`
        : `Picked up ${shortName} alongside my regular order and it easily beats standard shop blends. Clean draw, proper aroma, and dependable battery/seal.`,
    ];
    return { title: titles[slot % titles.length], body: bodies[slot % bodies.length] };
  }

  if (product.category_slug === "gummies") {
    const titles = [
      `Consistent dosing on ${shortName}`,
      `Soft chew & bright ${flavour} taste`,
      `Fast tracked UK delivery to ${city}`,
      rating === 3
        ? `Decent ${format} pack, sweet sugar coating`
        : `Even onset and clear pack labelling`,
    ];
    const bodies = [
      `Really rate how predictable ${product.name} is (${specSummary || strength}). Clean ${flavour} flavour without heavy hempy bitterness, and simple to pace.`,
      `Arrived neatly sealed in ${city} after ordering before 2PM. Each gummy tastes fresh with soft texture and clearly marked dosing on the pouch.`,
      `Bought ${shortName} for weekend relaxation — onset sets in steadily within an hour and lasts nicely. Always consistent between batches.`,
      rating === 3
        ? `Good reliable potency and sealed pouch freshness, though a touch tangy on the finish if you do not like sour sugar dust.`
        : `Zero guesswork on dosage with ${shortName}. Great texture, fresh fruity aroma, and solid value for UK adult buyers.`,
    ];
    return { title: titles[slot % titles.length], body: bodies[slot % bodies.length] };
  }

  // kush category
  const titles = [
    `Dense cure & loud ${flavour} nose on ${shortName}`,
    `Fresh-sealed ${format} arrived fast in ${city}`,
    `Clean ash and rich ${strength} potency`,
    rating === 3
      ? `Well cured ${format} buds, compact trim`
      : `Proper small-batch terpenes and tight seal`,
  ];
  const bodies = [
    `${product.name} came double-sealed and super fresh into ${city}. Dense, frosted buds with unmistakable ${flavour} terpenes straight on opening.`,
    `Ordered the ${format} batch (${specSummary || strength}) and the trim quality is top drawer. Burns clean and smooth with rich herbal-kush depth.`,
    `Consistent moisture cure out of the ${format} pack — not overly dry or leafy at all. Same-day UK dispatch before 2PM worked like a charm.`,
    rating === 3
      ? `Good heavy effect at ${strength} and discreet odour-proof UK delivery, though I slightly prefer sweeter berry phenotypes over classic gas.`
      : `Spot-on cure and weighty trichomes on ${shortName}. Holds its aroma nicely in storage and clearly beats typical UK flower drops.`,
  ];
  return { title: titles[slot % titles.length], body: bodies[slot % bodies.length] };
}

function makeSlugEmail(name) {
  return `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@example.co.uk`.replace(
    /\.@/g,
    "@",
  );
}

/**
 * Generates 3–4 unique SEO-compatible 3–5 star reviews for every product in the catalog,
 * preserving the curated flagship entries (including the 1 pending review on lemon-kush).
 */
export function buildProductReviews(products) {
  const results = [...CURATED_FLAGSHIP];
  const existingApprovedByProduct = new Map();
  const usedAuthorsByProduct = new Map();

  for (const r of CURATED_FLAGSHIP) {
    if (!usedAuthorsByProduct.has(r.product_id)) {
      usedAuthorsByProduct.set(r.product_id, new Set());
    }
    usedAuthorsByProduct.get(r.product_id).add(r.author_name);
    if (r.status === "approved") {
      existingApprovedByProduct.set(
        r.product_id,
        (existingApprovedByProduct.get(r.product_id) ?? 0) + 1,
      );
    }
  }

  const repliesPool = [
    "Appreciate the UK feedback — glad your order reached you fast!",
    "Thanks for the review! Always proud to keep freshness and labelling clear.",
    "Cheers for picking up with Momo Eliquid — thanks for sharing your notes.",
  ];

  // Deterministic rating sequences strictly between 3 and 5 stars
  const ratingPatterns = [
    [5, 5, 4, 5],
    [5, 4, 5],
    [5, 4, 3, 5],
    [4, 5, 5],
    [5, 3, 5, 4],
  ];

  products.forEach((product, pIdx) => {
    const targetApproved = pIdx % 3 === 0 ? 4 : 3;
    const alreadyApproved = existingApprovedByProduct.get(product.id) ?? 0;
    const needed = Math.max(0, targetApproved - alreadyApproved);
    const usedAuthors = usedAuthorsByProduct.get(product.id) ?? new Set();
    const pattern = ratingPatterns[pIdx % ratingPatterns.length];

    let offset = 0;
    for (let slot = 0; slot < needed; slot++) {
      let reviewer = REVIEWERS[(pIdx * 5 + slot + offset) % REVIEWERS.length];
      while (usedAuthors.has(reviewer.name) && offset < REVIEWERS.length) {
        offset++;
        reviewer = REVIEWERS[(pIdx * 5 + slot + offset) % REVIEWERS.length];
      }
      usedAuthors.add(reviewer.name);

      const rating = pattern[(alreadyApproved + slot) % pattern.length];
      const { title, body } = makeCategoryCopy(
        product,
        alreadyApproved + slot,
        reviewer.city,
        rating,
      );
      const verified_purchase = (pIdx + slot) % 4 !== 2;
      const admin_reply =
        slot === 0 && pIdx % 5 === 1
          ? repliesPool[pIdx % repliesPool.length]
          : "";
      const daysAgo = 10 + ((pIdx * 7 + slot * 19) % 115);

      results.push({
        product_id: product.id,
        author_name: reviewer.name,
        author_email: makeSlugEmail(reviewer.name),
        rating,
        title,
        body,
        status: "approved",
        verified_purchase,
        admin_reply,
        daysAgo,
      });
    }
  });

  return results;
}
