const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

function toDataUri(publicPath) {
  const rel = publicPath.startsWith("/") ? publicPath.slice(1) : publicPath;
  const fullPath = path.join(__dirname, "..", "public", rel);
  if (!fs.existsSync(fullPath)) return publicPath;
  const ext = path.extname(fullPath).toLowerCase().slice(1);
  const mime = ext === "jpg" ? "jpeg" : ext;
  const base64 = fs.readFileSync(fullPath).toString("base64");
  return `data:image/${mime};base64,${base64}`;
}

const BLOG_POSTS = [
  {
    title: "Hope on the Streets: HHF x NAPSS, UNN",
    slug: "hope-on-the-streets-hhf-napss-unn",
    category: "Community Outreach",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-five.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-08-04T10:00:00Z"),
    content:
      "Hope begins with one act of kindness.\n\nHephzibah Humanitarian Foundation (HHF) x National Association of Political Science Students (NAPSS), UNN\n\nJoin us as we take compassion beyond words and into action through Hope on the Streets.\n\nTogether, we will reach out to vulnerable individuals across Nsukka with meals, care, encouragement, and the message that every life matters.\n\nLet us become instruments of hope, restoring dignity and spreading love—one person, one street, and one heart at a time.\n\nTogether, we are feeding hope and restoring dignity.",
  },
  {
    title: "Happy September: A Month of Fresh Starts & Hope",
    slug: "happy-september-month-of-fresh-starts",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-six.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-09-01T09:00:00Z"),
    content:
      "SEPTEMBER\n\nA month to reflect. A month to restrategize. A month to keep pushing.\n\nThis month is a month of fresh starts and new opportunities, time to set new goals, build good habits, and look ahead with hope and confidence.\n\nMay this month bring you joy, success, and meaningful progress in all that you do.\n\nHappy September!!\n— Hephzibah Humanitarian Foundation",
  },
  {
    title: 'Honoured by Academic Support for "Hope on the Streets"',
    slug: "honoured-by-academic-support-hope-on-the-streets",
    category: "Community Outreach",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-seven.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-09-17T10:00:00Z"),
    content:
      'Honoured by Academic Support for "Hope on the Streets" as True leadership extends beyond the lecture halls.\n\nWe are deeply grateful for the unwavering support shown by the Department of Political Science and Diplomacy at the University of Nigeria, Nsukka, during our recent "Hope on the Streets" outreach.\n\nA heartfelt thank you to the Head of Department, Prof. Peter O. Mbah, former HOD Prof. Jonah Onuoha, and Dr. Itoro Akpan for standing shoulder-to-shoulder with the students.\n\nTheir endorsement and presence reinforced our shared commitment to driving meaningful humanitarian impact within the community of Nsukka.\n\nTogether, we continue to extend hope where it is needed most!\n\nHope on the Streets || 21.08.2026',
  },
  {
    title: "Happy October & Nigeria's 66th Independence Anniversary",
    slug: "happy-october-nigerias-66th-independence-anniversary",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-ten.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-10-01T09:00:00Z"),
    content:
      "OCTOBER\n\nA new month, a new chapter, and a fresh opportunity to hope, grow, and make a difference.\n\nAs we celebrate Nigeria's 66th Independence Anniversary, may October bring renewed strength, peace, unity, and countless reasons to be grateful. May every closed door give way to greater possibilities, and may our nation continue to rise with courage, resilience, and purpose.\n\nFrom all of us at Hephzibah Humanitarian Foundation, we wish you a beautiful and fulfilling October.\n\nHappy New Month & Happy Independence Anniversary, Nigeria!",
  },
  {
    title: "2026 International Day of the Girl Child: End Child Marriage and Invest in Girls' Rights",
    slug: "international-day-of-the-girl-child-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-eleven.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-10-16T09:00:00Z"),
    content:
      "IT IS D-DAY! THE DAY IS HERE!\n\nToday, Hephzibah Humanitarian Foundation celebrates the 2026 International Day of the Girl Child under the theme: End Child Marriage and Invest in Girls' Rights.\n\nJoin us as we empower girls, champion their rights, and inspire a brighter future for every girl child.\n\nLocation: Owerre Nkwoji Secondary School, Imo State\nDate: Friday, 16th October 2026\n\nEvery girl deserves protection, education, and a future filled with possibilities!",
  },
  {
    title: "International Day of the Girl Child at Owerre Nkwoji Secondary School",
    slug: "international-day-of-the-girl-child-owerre-nkwoji-recap",
    category: "Community Outreach",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-twelve.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-10-18T10:00:00Z"),
    content:
      "Hephzibah Humanitarian Foundation successfully celebrated the 2026 International Day of the Girl Child at Owerre Nkwoji Secondary School, Imo State, under the theme: End Child Marriage and Invest in Girls' Rights.\n\nIt was a meaningful and inspiring engagement that empowered girls, promoted their rights, raised awareness against child marriage, and encouraged them to embrace a future filled with confidence, education, and endless possibilities.\n\nOur heartfelt appreciation goes to the school management, our distinguished guest speaker, Rev. Mrs. Ify Ugo-Okoye, and everyone who contributed to the success of this impactful programme.\n\nThrough this initiative, we reaffirm our commitment to protecting the girl child and creating a society where every girl is valued, supported, and empowered to thrive.\n\nTogether, we are not just changing stories; we are shaping futures!\n\nEach gift pack contains a sanitary pad, 80-leaves booklet, and a pen.\n\nAt Owerre-Nkwoji Secondary School, a time was had!",
  },
  {
    title: "HHF Courtesy Visit to HRH Eze Boniface Unogu of Owerre Nkwoji",
    slug: "hhf-courtesy-visit-to-hrh-eze-boniface-unogu-owerre-nkwoji",
    category: "Community Outreach",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-fifteen.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-10-24T10:00:00Z"),
    content:
      "PHOTO SPEAKS II\n\nPictures tell a story, this time it is that of HHF's visit to Owerre Nkwoji.\n\nIn support of Culture and Leadership, the Executive Officer HHF, Amb. Chinazaekpere Favour Umelo, JP, along with her entourage, paid a courtesy visit to the traditional ruler of the community after the outreach programme, His Royal Highness Eze Boniface Unogu, Agunaemeudo 1 of Owerre Nkwoji.\n\nHRH was so happy to see us, and he accepted us. It was a time of fatherly advice and blessings.\n\nIt was indeed a moment not worth forgetting as discussions towards her contribution to the social development of the society was appraised. He praised and commended her for a job well done for the people. He admonished her to keep up the good work of touching lives.\n\nAt the end he prayed for everyone present and wished us all well.\n\nHEPHZIBAH HUMANITARIAN FOUNDATION\nCompassion . Empowerment . Hope",
  },
  {
    title: "Hello, November! A Fresh Month & Beautiful New Beginnings",
    slug: "hello-november-fresh-grace-new-beginnings",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-seventeen.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-11-01T09:00:00Z"),
    content:
      "Hello, November!\n\nA fresh month, a fresh grace, and beautiful new beginnings!\n\nMay this November bring you peace, open doors, answered prayers, and countless reasons to smile.\n\nAt Hephzibah Humanitarian Foundation, we step into this month with hearts full of gratitude and a renewed commitment to spreading love, touching lives, and giving hope to those who need it most.\n\nMay your days be blessed, your dreams flourish, and your joy overflow!\n\nHappy New Month from HHF!\nCompassion . Empowerment . Hope",
  },
  {
    title: "Happy International Men's Day: The Future Is Everyone!",
    slug: "happy-international-mens-day-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-eighteen.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-11-19T09:00:00Z"),
    content:
      "HAPPY INTERNATIONAL MEN'S DAY!\n\nThe Future Is Everyone!\n\nToday, we celebrate the strength, sacrifices, contributions, and positive impact of men in our families and society.\n\nAt Hephzibah Humanitarian Foundation, we believe that supporting, empowering, and appreciating men is essential to building stronger families and a better future.\n\nTo every man making a difference, you are valued, appreciated, and celebrated!\n\nCompassion . Empowerment . Hope",
  },
  {
    title: "Happy World Children's Day: My Day, My Rights!",
    slug: "happy-world-childrens-day-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-nineteen.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-11-20T09:00:00Z"),
    content:
      "HAPPY WORLD CHILDREN'S DAY!\n\nMy Day, My Rights!\n\nEvery child deserves a childhood filled with love, laughter, safety, education, and endless possibilities. Every little dream matters, every voice deserves to be heard, and every child deserves the chance to shine.\n\nAt Hephzibah Humanitarian Foundation, we believe that protecting children today means securing a brighter tomorrow.\n\nBecause every child matters, every right counts, and every childhood deserves to bloom.\n\nCompassion . Empowerment . Hope",
  },
  {
    title: "Hello, December! A Fresh Breeze of Hope",
    slug: "hello-december-fresh-breeze-of-hope",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-twenty.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-12-01T09:42:00Z"),
    content:
      "HELLO, DECEMBER!\n\nA beautiful new month, a fresh breeze of hope, and another chance to embrace life!\n\nMay this December bring beautiful surprises, answered prayers, abundant blessings, and the kind of happiness that warms the heart.\n\nMay your home know peace, your heart know joy, and your days be filled with reasons to smile.\n\nAs we wrap up the year, may we finish stronger, happier, and more grateful than ever.\n\nHappy New Month from HHF!\nCompassion . Empowerment . Hope",
  },
  {
    title: "Happy International Volunteer Day: Every Contribution Matters!",
    slug: "happy-international-volunteer-day-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-twenty-one.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-12-05T11:18:00Z"),
    content:
      "HAPPY INTERNATIONAL VOLUNTEER DAY!\n\nSmall acts of kindness, big impacts, and hearts dedicated to service!\n\nToday, we celebrate the beautiful souls who give their time, energy, and compassion to make the world a better place.\n\nAt Hephzibah Humanitarian Foundation, we celebrate our amazing volunteers whose selflessness, dedication, and love for humanity continue to touch lives and inspire hope.\n\nTo every volunteer, remember: your contribution matters, your kindness counts, and your impact lives on.\n\nTheme: Every Contribution Matters!\nCompassion . Empowerment . Hope",
  },
  {
    title: "Happy International Human Rights Day!",
    slug: "happy-international-human-rights-day-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/pic-twenty-two.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-12-10T09:57:00Z"),
    content:
      "HAPPY INTERNATIONAL HUMAN RIGHTS DAY!\n\nEvery human being deserves dignity, justice, equality, and the freedom to live fully.\n\nToday, we stand for every voice that deserves to be heard, every child entitled to a safe future, and every person whose rights must be protected.\n\nAt Hephzibah Humanitarian Foundation, we believe that humanity thrives when dignity is respected, equality is upheld, and no one is left behind.\n\nHuman rights are not privileges; they are the birthright of every human being.\n\nLet us keep speaking up, standing together, and building a world where everyone matters.\n\nCompassion . Empowerment . Hope",
  },
  {
    title: "Merry Christmas from Hephzibah Humanitarian Foundation!",
    slug: "merry-christmas-from-hephzibah-humanitarian-foundation-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/i-one.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-12-25T11:00:00Z"),
    content:
      "MERRY CHRISTMAS FROM HEPHZIBAH HUMANITARIAN FOUNDATION!\n\nChristmas is a beautiful reminder of God's greatest gift to humanity, Jesus Christ, and the unconditional love, peace and hope His birth represents.\n\nAs we celebrate this special season, Hephzibah Humanitarian Foundation (HHF) encourages everyone to embrace the true essence of Christmas by extending kindness, showing compassion and sharing love with those around us, particularly those who need it most.\n\nMay this season renew our hearts with gratitude, strengthen our commitment to humanity and inspire us to become instruments of hope in our communities.\n\nFrom our family to yours, we wish you a joyful Christmas and a blessed New Year!\n\nCompassion . Empowerment . Hope",
  },
  {
    title: "Season of Love: Christmas Outreach at Mother Louisa Charity Home, Enugu",
    slug: "season-of-love-christmas-outreach-mother-louisa-charity-home-enugu",
    category: "Community Outreach",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/i-two.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-12-24T12:00:00Z"),
    content:
      "SEASON OF LOVE: SPREADING COMPASSION, SHARING HOPE.\n\nChristmas is a season of love, kindness, giving and the joy of touching lives. In the true spirit of the season, Hephzibah Humanitarian Foundation (HHF) took its Christmas Outreach Programme to Mother Louisa Charity Home, Enugu, a rehabilitation and therapeutic home providing care and support for children and adults.\n\nIt was a beautiful opportunity to share love, create moments of joy, extend kindness and remind the residents that they are valued, cherished and never forgotten.\n\nAt HHF, we believe that the true beauty of Christmas is not just in what we receive, but in the love we give, the smiles we create and the lives we touch.\n\nOur commitment remains to reach out to the vulnerable, uplift the less privileged and give hope where it is needed most.\n\nBecause love is best expressed through kindness, and compassion is best demonstrated through action.\n\nThis Christmas, we celebrate the joy of giving, the beauty of humanity and the power of love.\n\nHEPHZIBAH HUMANITARIAN FOUNDATION\nCompassion . Empowerment . Hope",
  },
  {
    title: "Happy Boxing Day: Beyond Christmas, The Spirit of Love Continues!",
    slug: "happy-boxing-day-2026",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/boxing.jpg",
    status: "PUBLISHED",
    createdAt: new Date("2026-12-26T10:01:00Z"),
    content:
      "BEYOND CHRISTMAS, THE SPIRIT OF LOVE CONTINUES!\n\nThe beauty of Boxing Day lies in the opportunity to share, give and extend the love that Christmas represents.\n\nAs we unwrap gifts and enjoy the blessings of the season, let us also remember the importance of reaching out to the vulnerable, supporting the less privileged and putting smiles on the faces of those around us.\n\nFor Hephzibah Humanitarian Foundation, humanitarian service is more than an activity; it is a commitment to making humanity better, one act of kindness at a time.\n\nMay our homes experience peace, our hearts overflow with gratitude and our hands never grow tired of giving.\n\nRemember: A gift can bring a smile, but an act of love can leave a lasting impact.\n\nHappy Boxing Day!\nHHF — Compassion . Empowerment . Hope",
  },
  {
    title: "Happy New Year 2027: A New Chapter of Hope & Impact!",
    slug: "happy-new-year-2027",
    category: "Observances",
    authorName: "Hephzibah Humanitarian Foundation",
    authorEmail: "info@hephzibahhumanitarianf.org",
    image: "/new.png",
    status: "PUBLISHED",
    createdAt: new Date("2027-01-01T09:00:00Z"),
    content:
      "HAPPY NEW YEAR 2027!\n\nAs we step into a brand new year, our hearts are filled with gratitude for every life touched, every community uplifted, and every partner and volunteer who stood with us throughout the past year.\n\nA new year brings fresh opportunities to extend compassion, champion education, deliver healthcare, and bring lasting hope to those who need it most.\n\nAt Hephzibah Humanitarian Foundation, we remain steadfast in our mission to build a kinder, stronger, and more empowered society—one act of service at a time.\n\nMay 2027 bring you and your loved ones peace, good health, joy, and abundant blessings.\n\nHappy New Year from all of us at HHF!\nCompassion . Empowerment . Hope",
  },
];

const GALLERY_IMAGES = [
  { url: "/image-three.png", album: "Outreaches" },
  { url: "/pic-seven.jpg", album: "Outreaches" },
  { url: "/pic-eight.jpg", album: "Outreaches" },
  { url: "/pic-nine.jpg", album: "Outreaches" },
  { url: "/image-five.png", album: "Outreaches" },
  { url: "/pic-twelve.jpg", album: "Outreaches" },
  { url: "/pic-thirteen.jpg", album: "Outreaches" },
  { url: "/pic-fourteen.jpg", album: "Outreaches" },
  { url: "/pic-fifteen.jpg", album: "Outreaches" },
  { url: "/pic-sixteen.jpg", album: "Outreaches" },
  { url: "/image-one.png", album: "Outreaches" },
  { url: "/image-four.png", album: "Outreaches" },
  { url: "/i-two.jpg", album: "Outreaches" },
  { url: "/i-three.jpg", album: "Outreaches" },
  { url: "/i-four.jpg", album: "Outreaches" },
  { url: "/i-five.png", album: "Outreaches" },
  { url: "/i-six.png", album: "Outreaches" },
  { url: "/i-seven.png", album: "Outreaches" },
];

const EVENTS = [
  {
    title: "Hope on the Streets: HHF x NAPSS, UNN",
    description:
      "Community outreach in collaboration with the National Association of Political Science Students (NAPSS), UNN, reaching vulnerable individuals across Nsukka with meals, care, and encouragement.",
    date: new Date("2026-08-21T10:00:00Z"),
    venue: "Nsukka, Enugu State",
    image: "/pic-five.jpg",
    status: "PAST",
    registrationRequired: false,
  },
  {
    title: "2026 International Day of the Girl Child Outreach",
    description:
      "School outreach and sensitization programme under the theme 'End Child Marriage and Invest in Girls' Rights', featuring guest speaker Rev. Mrs. Ify Ugo-Okoye and distribution of gift packs.",
    date: new Date("2026-10-16T10:00:00Z"),
    venue: "Owerre Nkwoji Secondary School, Nkwerre, Imo State",
    image: "/pic-eleven.jpg",
    status: "PAST",
    registrationRequired: false,
  },
  {
    title: "Season of Love: Christmas Outreach at Mother Louisa Charity Home",
    description:
      "Christmas Outreach Programme at Mother Louisa Charity Home, Enugu, sharing love, kindness, and support with children and adults at the rehabilitation and therapeutic home.",
    date: new Date("2026-12-24T12:00:00Z"),
    venue: "Mother Louisa Charity Home, Enugu",
    image: "/i-two.jpg",
    status: "PAST",
    registrationRequired: false,
  },
];

const TEAM_MEMBERS = [
  {
    name: "CHINEDU FREEDOM AFAMEFUNA",
    role: "Information Communication Manager",
    bio: "Leads digital strategy, public communications, and media outreach at HH Foundation, amplifying our humanitarian impact and connecting communities with our mission.",
    image: "/spark.png",
    phone: "08158051119",
    email: "chinedufreedom10@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=61581282795396",
    order: 5,
  },
];

async function main() {
  for (const post of BLOG_POSTS) {
    const data = { ...post, image: toDataUri(post.image) };
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: data,
      create: data,
    });
  }

  for (const img of GALLERY_IMAGES) {
    const dataUri = toDataUri(img.url);
    const existing = await prisma.galleryImage.findFirst({
      where: { OR: [{ url: img.url }, { url: dataUri }] },
    });
    if (existing) {
      await prisma.galleryImage.update({
        where: { id: existing.id },
        data: { url: dataUri, album: img.album },
      });
    } else {
      await prisma.galleryImage.create({
        data: { url: dataUri, album: img.album },
      });
    }
  }

  for (const ev of EVENTS) {
    const data = { ...ev, image: toDataUri(ev.image) };
    const existing = await prisma.event.findFirst({
      where: { title: ev.title },
    });
    if (existing) {
      await prisma.event.update({ where: { id: existing.id }, data });
    } else {
      await prisma.event.create({ data });
    }
  }

  for (const member of TEAM_MEMBERS) {
    const data = { ...member, image: toDataUri(member.image) };
    const existing = await prisma.teamMember.findFirst({
      where: { name: member.name },
    });
    if (existing) {
      await prisma.teamMember.update({ where: { id: existing.id }, data });
    } else {
      await prisma.teamMember.create({ data });
    }
  }

  await prisma.testimonial.updateMany({
    where: { name: { in: ["Alhaji Musa Ibrahim", "Uwakwe Obinna Livinus"] } },
    data: {
      name: "Uwakwe Obinna Livinus",
      role: "Head Of Operations, Enugu Outreach",
      image: toDataUri("/obinna.png"),
    },
  });

  await prisma.testimonial.updateMany({
    where: { name: { in: ["Mark Harrison", "Onah David Bright"] } },
    data: {
      name: "Onah David Bright",
      image: toDataUri("/bright.jpeg"),
    },
  });

  await prisma.testimonial.updateMany({
    where: { name: { in: ["Tunde Folawiyo", "Ezema Chinagorom Loveline"] } },
    data: {
      name: "Ezema Chinagorom Loveline",
      image: toDataUri("/mom.png"),
    },
  });

  await prisma.testimonial.updateMany({
    where: { name: { in: ["Chinyere Okeke", "Chinedu Kindness"] } },
    data: {
      name: "Chinedu Kindness",
      image: toDataUri("/kind.png"),
    },
  });

  await prisma.testimonial.updateMany({
    where: { name: { in: ["Dr. Amara Williams", "Ugwuanyi Christian Chiedozie"] } },
    data: {
      name: "Ugwuanyi Christian Chiedozie",
      image: toDataUri("/chriss.png"),
    },
  });

  // Convert any remaining relative /path images in the DB to base64 data URIs
  const remainingGallery = await prisma.galleryImage.findMany({
    where: { url: { startsWith: "/" } },
  });
  for (const img of remainingGallery) {
    const dataUri = toDataUri(img.url);
    if (dataUri.startsWith("data:")) {
      await prisma.galleryImage.update({
        where: { id: img.id },
        data: { url: dataUri },
      });
    }
  }

  const remainingBlogs = await prisma.blogPost.findMany({
    where: { image: { startsWith: "/" } },
  });
  for (const post of remainingBlogs) {
    const dataUri = toDataUri(post.image);
    if (dataUri.startsWith("data:")) {
      await prisma.blogPost.update({
        where: { id: post.id },
        data: { image: dataUri },
      });
    }
  }

  console.log(`Synced ${BLOG_POSTS.length} blog posts, ${GALLERY_IMAGES.length} gallery images, ${EVENTS.length} events, and ${TEAM_MEMBERS.length} team members. Converted ${remainingGallery.length} remaining gallery images and ${remainingBlogs.length} remaining blog images.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
