export type LanguageCode = "en" | "pcm" | "ha" | "yo" | "ig";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "pcm", label: "Pidgin", nativeLabel: "Naija Pidgin" },
  { code: "ha", label: "Hausa", nativeLabel: "Hausa" },
  { code: "yo", label: "Yoruba", nativeLabel: "Yorùbá" },
  { code: "ig", label: "Igbo", nativeLabel: "Igbo" },
];

export interface VotingStep {
  step: number;
  title: string;
  description: string;
}

export interface LocalizedContent {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  countdownTitle: string;
  presidentialLabel: string;
  governorshipLabel: string;
  locatorTitle: string;
  locatorSubtitle: string;
  guideTitle: string;
  guideSubtitle: string;
  steps: VotingStep[];
  pvcTitle: string;
  pvcTips: string[];
  rightsTitle: string;
  rightsList: string[];
}

export const VOTER_CONTENT: Record<LanguageCode, LocalizedContent> = {
  en: {
    heroBadge: "2027 Nigeria General Elections Civic Guide",
    heroTitle: "Find Your Polling Unit. Know Your Vote.",
    heroSubtitle:
      "A non-partisan tool to help Nigerian voters locate polling units, verify Permanent Voter Card steps, and follow official election day procedures.",
    countdownTitle: "Scheduled 2027 Election Dates",
    presidentialLabel: "Presidential & National Assembly",
    governorshipLabel: "Governorship & State Assembly",
    locatorTitle: "Polling Unit Locator",
    locatorSubtitle:
      "Filter by state, local government, or ward to preview polling unit details and save your unit for election day.",
    guideTitle: "Step-by-Step Voting Day Guide",
    guideSubtitle: "Standard INEC accreditation and voting procedure.",
    steps: [
      {
        step: 1,
        title: "Bring Your Original PVC",
        description:
          "No Permanent Voter Card, no voting. Temporary slips or photocopies are not accepted at the polling unit.",
      },
      {
        step: 2,
        title: "Arrive Early (8:30 AM - 2:30 PM)",
        description:
          "Accreditation and voting run concurrently. Anyone in the queue before 2:30 PM is entitled to vote.",
      },
      {
        step: 3,
        title: "BVAS Accreditation",
        description:
          "An INEC official verifies your PVC using the Bimodal Voter Accreditation System via fingerprint or facial scan.",
      },
      {
        step: 4,
        title: "Mark Your Ballot in Secret",
        description:
          "Collect stamped, signed ballot papers. Enter the voting cubicle, press your inked thumb inside one party box, and fold lengthwise.",
      },
      {
        step: 5,
        title: "Cast & Observe Counting",
        description:
          "Drop the folded ballot into the matching box. You may stay at a safe distance to watch counting and Form EC8A posting.",
      },
    ],
    pvcTitle: "PVC & Registration Checklist",
    pvcTips: [
      "New voters who turn 18 before registration closes can register during INEC Continuous Voter Registration.",
      "Moving residence? Apply for a voter transfer on the INEC CVR portal rather than registering twice.",
      "Double registration is an offence under the Electoral Act and invalidates your record.",
      "Check your PVC collection centre at your LGA INEC office before election week.",
    ],
    rightsTitle: "Your Rights & Electoral Offences",
    rightsList: [
      "Elderly citizens, pregnant women, nursing mothers, and persons with disabilities have priority access in the queue.",
      "Visually impaired voters can request a Braille ballot guide or bring a trusted person to assist them.",
      "Vote buying, selling, ballot box snatching, and campaigning at the polling unit are criminal offences.",
      "Verify official results on the INEC Result Viewing portal (IReV) rather than unverified social media posts.",
    ],
  },
  pcm: {
    heroBadge: "2027 Naija Election Civic Guide",
    heroTitle: "Find Your Polling Unit. Sabi How To Vote.",
    heroSubtitle:
      "Neutral civic tool wey dey help Naija people check dia polling unit, sabi PVC matter, and follow correct INEC rules for election day.",
    countdownTitle: "2027 Election Dates Wey Dem Set",
    presidentialLabel: "Presidential & National Assembly",
    governorshipLabel: "Governor & State Assembly",
    locatorTitle: "Polling Unit Finder",
    locatorSubtitle:
      "Choose your state, LGA, or ward to check polling unit details and save your own for election day.",
    guideTitle: "How To Vote Step by Step",
    guideSubtitle: "Correct INEC step for accreditation and voting.",
    steps: [
      {
        step: 1,
        title: "Carry Your Original PVC",
        description:
          "If you no get original PVC, you no fit vote. Dem no dey collect photocopy or temporary slip.",
      },
      {
        step: 2,
        title: "Reach Ground Early (8:30 AM - 2:30 PM)",
        description:
          "Accreditation and voting dey happen together. Anybody wey don enter line before 2:30 PM go still vote.",
      },
      {
        step: 3,
        title: "BVAS Machine Check",
        description:
          "INEC staff go use BVAS machine check your PVC with your thumbprint or face.",
      },
      {
        step: 4,
        title: "Thumbprint Inside Secret Place",
        description:
          "Collect ballot paper wey get stamp and signature. Enter cubicle, put thumbprint inside one party box, then fold am well.",
      },
      {
        step: 5,
        title: "Drop Ballot & Watch Counting",
        description:
          "Put your paper inside the right box. You fit wait peacefully make dem count votes and paste Form EC8A.",
      },
    ],
    pvcTitle: "PVC & Registration Matter",
    pvcTips: [
      "If you don reach 18 years, register during INEC Continuous Voter Registration.",
      "If you pack go new area, apply for transfer on INEC CVR portal. No register two times.",
      "To register two times na offence wey fit cancel your voter record.",
      "Go collect your PVC for INEC LGA office before election week.",
    ],
    rightsTitle: "Your Rights & Wetin Be Offence",
    rightsList: [
      "Old people, belle women, nursing mothers, and people with disability get front-line priority.",
      "People wey no dey see well fit ask for Braille guide or bring person wey dem trust.",
      "To buy or sell vote, scatter ballot box, or do campaign for polling unit na crime.",
      "Check real results for INEC IReV portal instead of fake news for social media.",
    ],
  },
  ha: {
    heroBadge: "Jagoran Zaben Najeriya na 2027",
    heroTitle: "Nemo Rumfar Zabinka. San Hakkin Ka.",
    heroSubtitle:
      "Kayan aiki na jama'a don taimaka wa masu zabe a Najeriya su gano rumfunan zabe, su tabbatar da katin PVC, da bin ka'idojin INEC.",
    countdownTitle: "Ranekun Zaben 2027",
    presidentialLabel: "Zaben Shugaban Kasa da Majalisar Tarayya",
    governorshipLabel: "Zaben Gwamna da Majalisar Jiha",
    locatorTitle: "Mai Nemo Rumfar Zabe",
    locatorSubtitle:
      "Zabi jiha, karamar hukuma, ko gunduma don duba rumfar zabe da adana naka.",
    guideTitle: "Matakan Zabe Daya Bayan Daya",
    guideSubtitle: "Ka'idojin INEC na tantancewa da jefa kuri'a.",
    steps: [
      {
        step: 1,
        title: "Kawo Asalin Katin PVC",
        description:
          "Ba a yarda da kwafi ko takardar wucin gadi ba. Dole ne a zo da asalin katin PVC.",
      },
      {
        step: 2,
        title: "Iso Da Wuri (8:30 AM - 2:30 PM)",
        description:
          "Ana tantancewa da jefa kuri'a a lokaci guda. Duk wanda ke kan layi kafin 2:30 PM zai yi zabe.",
      },
      {
        step: 3,
        title: "Tantancewar BVAS",
        description:
          "Jami'in INEC zai duba katin PVC dinka da na'urar BVAS ta hanyar yatsa ko fuska.",
      },
      {
        step: 4,
        title: "Jefa Kuri'a a Sirri",
        description:
          "Karbi takardar zabe mai hatimi. Shiga rumfar sirri, sanya yatsa a akwatin jam'iyya daya, sannan ka nade.",
      },
      {
        step: 5,
        title: "Saka a Akwati & Kalli Kidaya",
        description:
          "Jefa takardar a akwatin da ya dace. Za ka iya tsayawa nesa kadan don kallon kidaya da manna Form EC8A.",
      },
    ],
    pvcTitle: "Bayanan Katin PVC da Rajista",
    pvcTips: [
      "Wadanda suka kai shekaru 18 za su iya yin rajista yayin ci gaban rajistar masu zabe ta INEC.",
      "Idan ka canza wurin zama, nemi canjin rumfa a shafin INEC CVR maimakon yin rajista sau biyu.",
      "Yin rajista sau biyu laifi ne a karkashin dokar zabe.",
      "Karbi katin PVC dinka a ofishin INEC na karamar hukuma kafin makon zabe.",
    ],
    rightsTitle: "Hakkokin Masu Zabe da Laifuka",
    rightsList: [
      "Tsofaffi, mata masu juna biyu, masu shayarwa, da nakasassu suna da fifiko a layi.",
      "Masu matsalar gani za su iya neman jagorar Braille ko su zo da wanda suka amince da shi.",
      "Saye ko sayar da kuri'a, sace akwatin zabe, da yakin neman zabe a rumfar zabe laifi ne.",
      "Tabbatar da sakamako a shafin INEC IReV maimakon jita-jitar kafafen sada zumunta.",
    ],
  },
  yo: {
    heroBadge: "Atọ́ka Ìdìbò Nàìjíríà 2027",
    heroTitle: "Wá Ibùdó Ìdìbò Rẹ. Mọ Ẹ̀tọ́ Rẹ.",
    heroSubtitle:
      "Ohun èlò ìlú láti ran àwọn olùdìbò Nàìjíríà lọ́wọ́ láti wá ibùdó ìdìbò, ṣàyẹ̀wò káàdì PVC, kí wọ́n sì tẹ̀lé ìlànà INEC.",
    countdownTitle: "Àwọn Ọjọ́ Ìdìbò 2027",
    presidentialLabel: "Ààrẹ & Ilé Aṣòfin Àgbà",
    governorshipLabel: "Gómìnà & Ilé Aṣòfin Ìpínlẹ̀",
    locatorTitle: "Olùwá Ibùdó Ìdìbò",
    locatorSubtitle:
      "Yan ìpínlẹ̀, ìjọba ìbílẹ̀, tàbí wọ́ọ̀dù rẹ láti rí ibùdó ìdìbò rẹ kí o sì fi pamọ́.",
    guideTitle: "Ìlànà Ìdìbò Lẹ́sẹẹsẹ",
    guideSubtitle: "Ìlànà INEC fún ìfọwọ́sowọ́pọ̀ àti ìdìbò.",
    steps: [
      {
        step: 1,
        title: "Mú Káàdì PVC Gidi Rẹ Dání",
        description:
          "Kò sí PVC gidi, kò sí ìdìbò. A kò gba fọ́tòkọ́pì tàbí ìwé ìgbà díẹ̀.",
      },
      {
        step: 2,
        title: "Dé Ibùdó Ní Àkókò (8:30 AM - 2:30 PM)",
        description:
          "Ìfọwọ́sowọ́pọ̀ àti ìdìbò ń lọ lẹ́ẹ̀kan náà. Ẹnikẹ́ni tó bá ti wà lórí ìlà ṣáájú 2:30 PM yóò dìbò.",
      },
      {
        step: 3,
        title: "Ìfọwọ́sowọ́pọ̀ BVAS",
        description:
          "Òṣìṣẹ́ INEC yóò fi ẹ̀rọ BVAS yẹ káàdì PVC rẹ wò pẹ̀lú ìka ọwọ́ tàbí ojú rẹ.",
      },
      {
        step: 4,
        title: "Dìbò Ní Ìkọ̀kọ̀",
        description:
          "Gba ìwé ìdìbò tó ní òǹtẹ̀. Wọ ibi ìkọ̀kọ̀, tẹ ìka rẹ sínú àpótí ẹgbẹ́ kan, kí o sì ká a.",
      },
      {
        step: 5,
        title: "Fi Sínú Àpótí & Wo Ìkà",
        description:
          "Fi ìwé ìdìbò sínú àpótí tó yẹ. O lè dúró lọ́ọ̀ọ́kán láti wo ìkà ìbò àti ìlẹ̀mọ́ Form EC8A.",
      },
    ],
    pvcTitle: "Àkọsílẹ̀ PVC & Ìforúkọsílẹ̀",
    pvcTips: [
      "Àwọn ọ̀dọ́ tó bá ti pé ọmọ ọdún 18 lè forúkọsílẹ̀ ní àkókò ìforúkọsílẹ̀ INEC.",
      "Tí o bá ṣí ibùgbé, béèrè fún ìyípadà ibùdó lórí ìkànnì INEC CVR dípò kí o forúkọsílẹ̀ lẹ́ẹ̀mejì.",
      "Ìforúkọsílẹ̀ lẹ́ẹ̀mejì jẹ́ ẹ̀ṣẹ̀ lábẹ́ òfin ìdìbò.",
      "Gba káàdì PVC rẹ ní ọ́fíìsì INEC ìjọba ìbílẹ̀ rẹ ṣáájú ọ̀sẹ̀ ìdìbò.",
    ],
    rightsTitle: "Àwọn Ẹ̀tọ́ Rẹ & Ẹ̀ṣẹ̀ Ìdìbò",
    rightsList: [
      "Àwọn àgbàlagbà, aláboyún, ìyá ọmọ ọwọ́, àti àwọn aláìlera ní àǹfààní àkọ́kọ́ lórí ìlà.",
      "Àwọn aláìríran lè béèrè fún ìtọ́sọ́nà Braille tàbí kí wọ́n mú ẹni tí wọ́n fọkàn tán wá.",
      "Ríra tàbí títà ìbò, jíjí àpótí ìbò, àti ìpolongo ní ibùdó ìdìbò jẹ́ ẹ̀ṣẹ̀.",
      "Ṣàyẹ̀wò èsì ìdìbò gidi lórí ìkànnì INEC IReV dípò ìròyìn èké.",
    ],
  },
  ig: {
    heroBadge: "Nduzi Ntuliaka Naijiria 2027",
    heroTitle: "Chọta Ebe Ntuliaka Gị. Mara Ikike Gị.",
    heroSubtitle:
      "Ngwaọrụ obodo iji nyere ndị Naijiria aka ịchọta ebe ntuliaka ha, lelee usoro kaadị PVC, ma soro iwu INEC.",
    countdownTitle: "Ụbọchị Ntuliaka 2027",
    presidentialLabel: "Onyeisiala & Nzukọ Mba",
    governorshipLabel: "Gọvanọ & Nzukọ Steeti",
    locatorTitle: "Nchọta Ebe Ntuliaka",
    locatorSubtitle:
      "Họrọ steeti gị, gọọmentị ime obodo, maọbụ wadụ iji hụ ebe ntuliaka gị ma chekwaa ya.",
    guideTitle: "Usoro Ntuliaka Nzọụkwụ n'Nzọụkwụ",
    guideSubtitle: "Usoro INEC maka nkwenye na ntuliaka.",
    steps: [
      {
        step: 1,
        title: "Weta Kaadị PVC Gị",
        description:
          "Enweghị kaadị PVC, enweghị ntuliaka. A naghị anabata mpempe akwụkwọ nwa oge maọbụ foto.",
      },
      {
        step: 2,
        title: "Bịa N'oge (8:30 AM - 2:30 PM)",
        description:
          "Nkwenye na ntuliaka na-aga n'otu oge. Onye ọbụla nọ n'ahịrị tupu 2:30 PM ga-atụ vootu.",
      },
      {
        step: 3,
        title: "Nkwenye BVAS",
        description:
          "Onye ọrụ INEC ga-eji igwe BVAS lelee PVC gị site na mkpịsị aka maọbụ ihu gị.",
      },
      {
        step: 4,
        title: "Tụọ Vootu na Nzuzo",
        description:
          "Were akwụkwọ ntuliaka nwere stampụ. Banye n'ebe nzuzo, tinye mkpịsị aka n'otu igbe otu pati, ma tụọ ya.",
      },
      {
        step: 5,
        title: "Tinye n'Igbe & Hụ Ngụta",
        description:
          "Tinye akwụkwọ n'igbe kwesịrị ekwesị. Ị nwere ike ichere n'ebe dị nchebe iji hụ ngụta vootu na Form EC8A.",
      },
    ],
    pvcTitle: "Ndepụta PVC na Ndebanye Aha",
    pvcTips: [
      "Ndị ruru afọ 18 nwere ike ịdebanye aha n'oge ndebanye aha INEC.",
      "Ọ bụrụ na ị kwagara ebe ọhụrụ, rịọ maka mbufe na webụsaịtị INEC CVR kama ịdebanye aha ugboro abụọ.",
      "Ideba aha ugboro abụọ bụ mpụ n'okpuru Iwu Ntuliaka.",
      "Buru PVC gị n'ọfịs INEC dị na gọọmentị ime obodo gị tupu izu ntuliaka.",
    ],
    rightsTitle: "Ikike Gị na Mpụ Ntuliaka",
    rightsList: [
      "Ndị agadi, ụmụ nwanyị dị ime, ndị nne na-enye nwa ara, na ndị nwere nkwarụ nwere ikike ịga n'ihu n'ahịrị.",
      "Ndị na-adịghị ahụ ụzọ nwere ike ịrịọ maka ntuziaka Braille maọbụ weta onye ha tụkwasịrị obi.",
      "Ịzụta maọbụ ire vootu, izuru igbe ntuliaka, na ịkpa mkpọsa n'ebe ntuliaka bụ mpụ.",
      "Lelee nsonaazụ eziokwu na webụsaịtị INEC IReV kama akụkọ ụgha na soshal midia.",
    ],
  },
};
