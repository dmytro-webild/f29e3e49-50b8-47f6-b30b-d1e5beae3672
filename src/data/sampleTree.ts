export interface SampleMember {
  id: string;
  name: string;
  shortName: string;
  years: string;
  relationship: string;
  generation: "Elders" | "Parents" | "Grandchildren";
  imageSrc: string;
  imageAlt: string;
  storyPrompt: string;
  storyText: string;
  x: number;
  y: number;
}

export const SAMPLE_FAMILY_MEMBERS: SampleMember[] = [
  {
    id: "sipho",
    name: "Mkhulu Sipho Maseko",
    shortName: "Sipho",
    years: "1935 – 2019",
    relationship: "Patriarch",
    generation: "Elders",
    imageSrc: "photo://warm dignified portrait of an older South African Black grandfather in a wool jacket",
    imageAlt: "Portrait of Mkhulu Sipho Maseko (fictional sample)",
    storyPrompt: "“What did your father teach you about building a home?”",
    storyText: "“He told me to plant the umbrella thorn before laying the first brick. Shade belongs to the children who have not arrived yet.”",
    x: 345,
    y: 118,
  },
  {
    id: "thandi",
    name: "Gogo Thandi Maseko",
    shortName: "Thandi",
    years: "b. 1938",
    relationship: "Matriarch",
    generation: "Elders",
    imageSrc: "photo://warm smiling portrait of an older South African Black grandmother wearing a neat headscarf",
    imageAlt: "Portrait of Gogo Thandi Maseko (fictional sample)",
    storyPrompt: "“Who gave you your name?”",
    storyText: "“My grandmother named me Thandiwe because the rains returned on the morning I was born. Every Sunday at dusk we still sing her welcome verse before supper.”",
    x: 655,
    y: 114,
  },
  {
    id: "mandla",
    name: "Mandla Maseko",
    shortName: "Mandla",
    years: "b. 1962",
    relationship: "Eldest son",
    generation: "Parents",
    imageSrc: "photo://warm natural portrait of a middle-aged South African Black man in a collared shirt",
    imageAlt: "Portrait of Mandla Maseko (fictional sample)",
    storyPrompt: "“What memory do you hope your children keep?”",
    storyText: "“The sound of the radio humming low on Saturday mornings while Gogo ironed school shirts and asked us to spell the names of our cousins in Ladysmith.”",
    x: 190,
    y: 296,
  },
  {
    id: "lindiwe",
    name: "Lindiwe Maseko-Dlamini",
    shortName: "Lindiwe",
    years: "b. 1965",
    relationship: "Daughter",
    generation: "Parents",
    imageSrc: "photo://warm serene portrait of a middle-aged South African Black woman smiling softly",
    imageAlt: "Portrait of Lindiwe Maseko-Dlamini (fictional sample)",
    storyPrompt: "“Which family recipe carries home for you?”",
    storyText: "“Baked samp and beans in the heavy iron pot. Nothing written down — just watching the steam and listening to Mama say when it is ready.”",
    x: 500,
    y: 302,
  },
  {
    id: "nomsa",
    name: "Nomsa Maseko",
    shortName: "Nomsa",
    years: "b. 1969",
    relationship: "Youngest daughter",
    generation: "Parents",
    imageSrc: "photo://warm studio portrait of a South African Black woman in her fifties wearing warm earth tones",
    imageAlt: "Portrait of Nomsa Maseko (fictional sample)",
    storyPrompt: "“What keeps the cousins close today?”",
    storyText: "“We keep a single voice note thread where someone records a greeting for every birthday, even from Cape Town or London. You never forget a laugh when you keep it.”",
    x: 810,
    y: 296,
  },
  {
    id: "thabo",
    name: "Thabo Maseko",
    shortName: "Thabo",
    years: "b. 1994",
    relationship: "Grandson",
    generation: "Grandchildren",
    imageSrc: "photo://warm friendly portrait of a young South African Black man in casual linen shirt",
    imageAlt: "Portrait of Thabo Maseko (fictional sample)",
    storyPrompt: "“What question would you ask Mkhulu again?”",
    storyText: "“I would ask him to say the full line of our elders again so I could learn every pause. Writing it down is one thing; remembering how it sounded is another.”",
    x: 335,
    y: 476,
  },
  {
    id: "lerato",
    name: "Lerato Maseko",
    shortName: "Lerato",
    years: "b. 1997",
    relationship: "Granddaughter",
    generation: "Grandchildren",
    imageSrc: "photo://warm gentle portrait of a young South African Black woman smiling in soft daylight",
    imageAlt: "Portrait of Lerato Maseko (fictional sample)",
    storyPrompt: "“Why did you gather these portraits together?”",
    storyText: "“So my younger cousins grow up seeing the faces behind the stories we tell around the table. Every branch deserves to stay visible.”",
    x: 665,
    y: 472,
  },
];
