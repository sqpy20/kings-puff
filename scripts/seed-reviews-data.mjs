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
  { name: "Aiden N.", city: "Middlesbrough" },
  { name: "Scarlett E.", city: "Huddersfield" },
  { name: "Callum F.", city: "Doncaster" },
  { name: "Bethany G.", city: "Warrington" },
  { name: "Fraser M.", city: "Perth" },
  { name: "Maisie T.", city: "Chichester" },
  { name: "Caleb R.", city: "Blackburn" },
  { name: "Evie L.", city: "St Albans" },
  { name: "Jordan C.", city: "Stockport" },
  { name: "Tamsin B.", city: "Harrogate" },
  { name: "Rhys O.", city: "Newport" },
  { name: "Nora H.", city: "Stratford" },
  { name: "Kian S.", city: "Bolton" },
  { name: "Lyla K.", city: "Woking" },
  { name: "Matteo P.", city: "Salford" },
  { name: "Eleanor V.", city: "Taunton" },
  { name: "Zac W.", city: "Southend" },
  { name: "Mila D.", city: "Northampton" },
  { name: "Sebastian J.", city: "Kingston" },
  { name: "Lois G.", city: "Lichfield" },
  { name: "Bryn T.", city: "Wrexham" },
  { name: "Anaya B.", city: "Slough" },
  { name: "Elliot F.", city: "Burnley" },
  { name: "Cora M.", city: "Shrewsbury" },
  { name: "Jude H.", city: "Hastings" },
  { name: "Rosie N.", city: "Maidstone" },
  { name: "Rohan P.", city: "Harrow" },
  { name: "Esme R.", city: "Bedford" },
  { name: "Logan W.", city: "Carlisle" },
  { name: "Anya C.", city: "Weymouth" },
  { name: "Tomasz K.", city: "Crewe" },
  { name: "Darcy L.", city: "Gillingham" },
  { name: "Hamza S.", city: "Bradford" },
  { name: "Orla B.", city: "Derry" },
  { name: "Milo G.", city: "Eastbourne" },
  { name: "Heidi F.", city: "Kendal" },
  { name: "Archie P.", city: "Basingstoke" },
  { name: "Tilly R.", city: "Scarborough" },
  { name: "Zakariyya A.", city: "Oldham" },
  { name: "Nieve M.", city: "Bangor" },
  { name: "Rex H.", city: "Torquay" },
  { name: "Saffron D.", city: "Falmouth" },
];

export const CURATED_FLAGSHIP = [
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

function hashString(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic target approved review count between 15 and 25 inclusive per product. */
export function getTargetReviewCount(productId) {
  return 15 + (hashString(productId) % 11);
}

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

function buildTemplates(product, city) {
  const shortName = shortProductName(product.name);
  const fullName = product.name;
  const metaParts = (product.meta || "")
    .split("·")
    .map((s) => s.trim())
    .filter(Boolean);
  const spec = metaParts.join(", ") || shortName;
  const flavour = extractDetail(
    product.details,
    /flavour|flavor|terpene|strain|lineup|profile/i,
    metaParts[metaParts.length - 1] || shortName,
  );
  const strength = extractDetail(
    product.details,
    /potency|nicotine|strength|extract/i,
    metaParts[0] || "balanced strength",
  );
  const format = extractDetail(
    product.details,
    /weight|net weight|volume|packaging|format|hardware|display|includes|piece/i,
    metaParts[0] || "sealed pack",
  );

  if (product.category_slug === "vapes") {
    const titles = [
      `Clean pull & crisp flavour on ${shortName}`,
      `${flavour} holds strong from start to finish`,
      `Smooth ${strength} hit, fast ${city} delivery`,
      `Consistent vapour and zero harsh throat hit`,
      `Best ${flavour} profile in my UK rotation`,
      `Reliable ${format} with punchy taste`,
      `Ordered before 2PM, arrived next day in ${city}`,
      `Zero leaks and full flavour through the tank`,
      `Worth adding to every basket — ${shortName}`,
      `Clean coil performance on ${shortName}`,
      `Balanced sweetness without any chemical finish`,
      `Factory-sealed box and crystal clear labels`,
      `Punchy ${strength} clarity all week`,
      `Smooth draw even in cold UK weather`,
      `Third repeat order of ${shortName}`,
      `Stands out cleanly from high-street vapes`,
      `True-to-description ${flavour} notes`,
      `Solid everyday carry for commutes in ${city}`,
      `Great aroma and steady vapour density`,
      `Crisp finish right down to the final puff`,
      `Neatly packed with zero messy residue`,
      `Easy recommendation for flavour-first vapers`,
      `Clean terpene balance on ${shortName}`,
      `Smooth inhale and clean exhale every session`,
      `Dependable quality from Momo Eliquid`,
      `Good daily driver — solid overall score`,
    ];

    const bodies = [
      `Ordered ${fullName} before the 2PM UK cutoff and it reached ${city} the next morning. The ${flavour} profile stays crisp with zero burnt aftertaste.`,
      `Been rotating ${shortName} (${spec}) all week. Smooth airflow, balanced finish, and clear ${strength} labelling on the box.`,
      `Great consistency throughout the ${format}. Hits cleanly without flooding or spitting, and arrived factory-sealed in discreet packaging.`,
      `Picked up ${fullName} alongside my usual order and it outperforms standard UK shop blends. Clean draw and dependable hardware.`,
      `The ${flavour} notes come through properly without being syrupy. Really steady cloud production and smooth throat feel.`,
      `Dispatched same working day to ${city} and everything checked out fresh with clear batch info printed on the pack.`,
      `Really impressed with how clean ${shortName} tastes after days of steady use — flavour hasn't dropped off at all.`,
      `Smooth ${strength} formulation that suits relaxed evening sessions just as well as daytime puffs.`,
      `Packaged cleanly in ${format} with clear UK labelling. Zero gurgling or dry hits from first draw onwards.`,
      `My second time ordering ${fullName} directly from Momo Eliquid. Same-day dispatch and spot-on consistency between batches.`,
      `If you like layered ${flavour} profiles without artificial chill overpowering the taste, ${shortName} hits the mark cleanly.`,
      `Arrived quickly in ${city} well cushioned inside the parcel. Very tidy build and crisp inhalation response.`,
      `Held rich aroma right until the end of the ${format}. Easy five stars for reliability alone.`,
      `Clean vapour, accurate ${strength} feel, and no lingering metallic taste whatsoever.`,
      `Tried ${shortName} on a friend's recommendation in ${city} and ended up adding two more to my next order.`,
      `Well calibrated draw resistance — effortless pull and clean flavour separation on every puff.`,
      `Momo Eliquid never misses on fruit clarity. ${fullName} tastes fresh, punchy, and well rounded.`,
      `Zero leakage in coat pockets during commuting across ${city}. Very solid Everyday ${format}.`,
      `Clear labelling made it easy to compare strength before ordering. Delivered exactly what the spec promised.`,
      `Smooth exhale with zero harshness. Easily holds its own against pricier imports.`,
      `Noticeably cleaner extract/blend quality than high-street options — crisp taste right down to empty.`,
      `Good balanced sweetness on ${flavour}; pairs well even for sensitive throats.`,
      `Fast Royal Mail/tracked delivery to ${city} and genuine sealed ${format} finish.`,
      `Consistent batch quality as expected from Momo Eliquid since 2016. Already lined up a refill.`,
      `Clean sensory profile — tastes freshly blended rather than sitting on a shelf for months.`,
      `Reliable all-day performer in the ${shortName} range; clean build and prompt UK fulfilment.`,
    ];

    const fallback3 = `Well finished hardware and quick UK dispatch to ${city}. Personally I prefer slightly stronger punch, though the ${flavour} notes in ${shortName} are still very clean.`;
    return { titles, bodies, fallback3 };
  }

  if (product.category_slug === "gummies") {
    const titles = [
      `Consistent dosing on ${shortName}`,
      `Soft chew & bright ${flavour} taste`,
      `Fast tracked UK delivery to ${city}`,
      `Even onset and clear pack labelling`,
      `Zero bitter aftertaste — genuine ${flavour}`,
      `Exact potency across every single piece`,
      `Resealable pouch keeps gummies soft`,
      `Great evening pacing with ${shortName}`,
      `Second order to ${city} — identical batch`,
      `Clean ingredients and accurate ${strength}`,
      `Delicious sugar-coated finish`,
      `Best clearly dosed UK edibles I have tried`,
      `Smooth body unwind within the hour`,
      `Fresh chew even weeks after opening`,
      `Reliable strength without harsh hempy bite`,
      `Spot-on fruit tang on ${shortName}`,
      `Arrived discreetly and right on time`,
      `Perfectly calibrated ${format} pack`,
      `Easy to split or pace cleanly`,
      `Vibrant texture — never melted or stuck`,
      `Always trust Momo Eliquid batch labels`,
      `Rich ${flavour} aroma on opening`,
      `Worth stocking up in bulk orders`,
      `Smooth long-lasting weekend calm`,
      `Great value for accurately dosed ${strength}`,
      `Dependable gummy quality every single batch`,
    ];

    const bodies = [
      `Really rate how predictable ${fullName} is (${spec}). Clean ${flavour} flavour without heavy hempy bitterness, and simple to pace.`,
      `Arrived neatly sealed in ${city} after ordering before 2PM. Each piece tastes fresh with soft chew and clearly printed dosing.`,
      `Bought ${shortName} for weekend relaxation — steady onset around 60–75 minutes and super smooth duration.`,
      `Zero guesswork on strength with ${fullName}. Great texture, bright fruit aroma, and solid value for UK adult buyers.`,
      `The dosing consistency between pieces in ${format} is noticeably better than random unlabelled edibles.`,
      `Sweet-tart ${flavour} coating hides any herbal edge nicely. Very clean, soft texture straight from the pouch.`,
      `My third batch ordered to ${city} and every pouch matches the exact ${strength} potency on the label.`,
      `Fast same-day dispatch and protective packaging so the gummies arrived completely separate and intact.`,
      `Great option when you want an odour-free evening wind down. Clear instructions right on the pack.`,
      `Re-ordered ${shortName} alongside vapes to hit the order minimum smoothly — zero regrets at all.`,
      `Measured strength makes pacing straightforward; halves neatly if you only want a lighter midweek dose.`,
      `Fresh tangy ${flavour} taste and smooth finish. Easily beats sticky low-grade sweets elsewhere.`,
      `Discreet UK parcel landed in ${city} inside 24 hours. Reseal zip stays airtight inside a dark cupboard.`,
      `Calibrated ${strength} hits cleanly and evenly without next-morning grogginess.`,
      `Every batch carries clear ingredient and mg-per-piece info, which gives real peace of mind.`,
      `Picked up ${fullName} based on reviews and the texture + flavour clarity completely lived up to the hype.`,
      `Soft bite, generous sugar crystal finish, and genuinely relaxing evening profile.`,
      `Clean labelling and reliable UK stock — definitely a staple in my Momo Eliquid baskets.`,
      `Noticeably bright ${flavour} taste compared with darker resin gummies. Easy recommend.`,
      `Kept cool and dark, the last gummy in the ${format} chewed just as fresh as the first.`,
      `Balanced, calming lift with steady duration across the evening.`,
      `Super tidy presentation and clear 18+ compliance throughout checkout and UK delivery.`,
      `Delivered on time to ${city} with zero damage; accurate ${strength} punch every single time.`,
      `Smooth, approachable texture — you actually enjoy the taste rather than rushing it down.`,
      `Consistently dependable batches from Momo Eliquid. Will be picking up another pack soon.`,
      `Well balanced ${flavour} notes and tidy dosing across the whole ${format}.`,
    ];

    const fallback3 = `Reliable potency on ${shortName} and tightly sealed UK delivery to ${city}, though the sugar coating leans slightly sharper/sweeter than I usually grab.`;
    return { titles, bodies, fallback3 };
  }

  // kush category
  const titles = [
    `Dense cure & loud ${flavour} nose on ${shortName}`,
    `Fresh-sealed ${format} arrived fast in ${city}`,
    `Clean ash and rich ${strength} potency`,
    `Proper small-batch terpenes and tight seal`,
    `Heavy trichome frost across every bud`,
    `Spot-on humidity right out of the ${format}`,
    `Strong aroma without any dry crumble`,
    `Zero shake — tight hand-trimmed flower`,
    `Classic Kush structure on ${shortName}`,
    `Discreet odour-proof delivery to ${city}`,
    `Noticeably terpy ${flavour} finish`,
    `Consistent ${strength} punch batch after batch`,
    `Well cured slow burn from start to end`,
    `Sticky, resinous buds packed cleanly`,
    `Great weight & moisture preservation`,
    `Stands out cleanly in the Kush collection`,
    `Ordered before 2PM and landed next day`,
    `Fresh herbal-pine depth and clean flavour`,
    `Zero stalky trim — solid nug density`,
    `Reliable vault quality from Momo Eliquid`,
    `Cleanest small-batch cure shipped in the UK`,
    `Rich aroma fills the room once opened`,
    `Smooth flavourful draw all the way through`,
    `Sealed tight for long-term storage`,
    `Easily worth a spot in the regular rotation`,
    `Good balanced Kush finish and tidy weight`,
  ];

  const bodies = [
    `${fullName} came double-sealed and super fresh into ${city}. Dense, frosted buds with unmistakable ${flavour} terpenes straight on opening.`,
    `Ordered the ${format} batch (${spec}) and the trim quality is top drawer. Burns clean and smooth with rich herbal-kush depth.`,
    `Consistent moisture cure out of the ${format} pack — not bone-dry or leafy at all. Same-day UK dispatch before 2PM worked seamlessly.`,
    `Spot-on cure and weighty trichomes on ${shortName}. Holds its aroma nicely in storage and clearly beats standard flower drops.`,
    `Broken open under light, the crystal coverage on ${fullName} is heavy. True ${strength} punch with very clean smoke.`,
    `Landed in ${city} completely smell-proof and sealed tight. Exact weight checked on the nose with plump, dense buds.`,
    `Rich ${flavour} profile comes through smoothly without harsh throat catch. Very tidy hand trim.`,
    `Great humidity inside the ${format} — grinds fluffy and burns evenly to clean pale ash.`,
    `My second time grabbing ${shortName} and the batch consistency is locked in. Fresh terpenes from top nug to bottom.`,
    `Discreet UK tracked parcel arrived next afternoon in ${city}. Zero squished buds inside the rigid/sealed packing.`,
    `Deep classic Kush notes that remind you why small-batch cold curing matters. Super clean finish.`,
    `Calibrated ${strength} hits evenly — strong calming weight without tasting over-dried or stalky.`,
    `Heavy resin ring and bright terpene snap when broken apart. Clearly handled with care from cure to pack.`,
    `Picked up ${fullName} for weekend relaxation in ${city} and it easily outperformed expectations at this price.`,
    `Hermetic seal preserves full aroma until the moment you pop the ${format}. Zero hay smell whatsoever.`,
    `Clean flavour transition on every pull — pine, sweet earth, and crisp spice staying clear.`,
    `Well trimmed buds with hardly any stem weight. Genuine top-shelf feel across the entire batch.`,
    `Trusted UK source since 2016 and it shows in how cleanly ${shortName} is cured and stored.`,
    `Ordered alongside gummies for UK express delivery — arrived ahead of schedule and packed like a vault.`,
    `Even the smaller buds inside the ${format} pack massive trichome density and loud ${flavour} aroma.`,
    `Smooth, lingering flavour without bitterness. Easy five stars for aroma and trim alone.`,
    `Solid weighty structure and balanced curing moisture. Burns slow and even.`,
    `Fresh harvest aroma held intact inside ${format}. Definitely ordering this strain again.`,
    `Reliable potency and transparent THC percentage on the pouch — zero guesswork.`,
    `Top-tier small-batch craft in ${city} without any hassle. Consistently clean from Momo Eliquid.`,
    `Tidy hand-trimmed buds and punctual UK dispatch; solid choice in the ${shortName} line.`,
  ];

  const fallback3 = `Good ${strength} finish and completely odour-proof UK delivery to ${city}, though personally I lean toward sweeter dessert profiles over classic gas in ${shortName}.`;
  return { titles, bodies, fallback3 };
}

function makeSlugEmail(name) {
  return `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@example.co.uk`.replace(
    /\.@/g,
    "@",
  );
}

const REPLIES_POOL = [
  "Appreciate the UK feedback — glad your order reached you fast!",
  "Thanks for the review! Always proud to keep freshness and labelling clear.",
  "Cheers for picking up with Momo Eliquid — thanks for sharing your notes.",
  "Thank you for taking the time to review! Glad the dispatch and quality hit the mark.",
];

/**
 * Generates candidate 3–5 star SEO reviews for every product so each product can reach
 * its randomized 15–25 approved review target idempotently.
 */
export function buildProductReviews(products) {
  const curatedByProduct = new Map();
  for (const r of CURATED_FLAGSHIP) {
    if (!curatedByProduct.has(r.product_id)) {
      curatedByProduct.set(r.product_id, []);
    }
    curatedByProduct.get(r.product_id).push(r);
  }

  // Organic 3–5 star pool (~65% 5★, ~27% 4★, ~8% 3★ -> natural 4.4★–4.9★ averages)
  const RATING_DECK = [
    5, 5, 4, 5, 5, 4, 5, 5, 3, 5, 4, 5, 5, 4, 5, 5, 4, 3, 5, 5, 4, 5, 5, 4, 5,
    5, 4, 5, 3,
  ];

  const groups = [];

  products.forEach((product, pIdx) => {
    const pHash = hashString(product.id);
    const targetApproved = getTargetReviewCount(product.id);
    const curated = curatedByProduct.get(product.id) ?? [];
    const candidates = [...curated];

    const usedAuthors = new Set(curated.map((c) => c.author_name));
    const startOffset = pHash % REVIEWERS.length;
    const stride = 3 + (pHash % 7);

    // Generate 28 unique candidate approved reviews per product so filling up to 25
    // stays collision-free even if earlier seed runs left 3–4 rows in Postgres.
    for (let slot = 0; slot < 28; slot++) {
      let idx = (startOffset + slot * stride) % REVIEWERS.length;
      while (usedAuthors.has(REVIEWERS[idx].name)) {
        idx = (idx + 1) % REVIEWERS.length;
      }
      const reviewer = REVIEWERS[idx];
      usedAuthors.add(reviewer.name);

      const rating = RATING_DECK[(pHash + slot * 5) % RATING_DECK.length];
      const { titles, bodies, fallback3 } = buildTemplates(
        product,
        reviewer.city,
      );
      const title = titles[(slot + (pHash % 5)) % titles.length];
      const body =
        rating === 3 && slot % 2 === 0
          ? fallback3
          : bodies[(slot + (pHash % 7)) % bodies.length];

      const verified_purchase = (pIdx + slot) % 4 !== 2;
      const admin_reply =
        slot > 0 && slot % 7 === 0
          ? REPLIES_POOL[(pIdx + slot) % REPLIES_POOL.length]
          : "";
      const daysAgo = 5 + ((pHash + slot * 13) % 330);

      candidates.push({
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

    groups.push({
      productId: product.id,
      targetApproved,
      candidates,
    });
  });

  return groups;
}
