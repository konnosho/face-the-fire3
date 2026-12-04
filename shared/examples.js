// ─────────────────────────────────────────────────────────────
// Face the Fire — shared/examples.js
// Human-written, workshop-tested scenarios used as STYLE REFERENCES only.
// A random 4–6 are injected into the system prompt per request (favourites
// weighted). They are never sent to the browser.
//
// Text is kept verbatim from the facilitators' document on purpose — the
// value is the authentic voice. Notes:
//  - placeholders use single square brackets [like this]; the generator's
//    prompt tells the model its OUTPUT must use [[N:..]]-style markers instead
//  - TYPE 'expose' here maps to the app's 'misrepresentation'
//  - some examples skip the DEVELOPMENT stage (short workshops); the app
//    always emits all three stages
// ─────────────────────────────────────────────────────────────

const EXAMPLES = [
  {
    id: "S01",
    type: "misrepresentation",
    context: "an international gathering of LGBTI activists; the activists' groups back home come under pressure",
    favourite: false,
    background:
      "This morning, an investigation by OpenDemocracy reports that at a private meeting of an anti-gender network 'Divide & Conquer: How to resist the unholy woke alliance' was on the agenda and [this gathering] was cited by name as an example.",
    development: "", // skipped stage in the original workshop
    incident:
      "A [generic national anti-gender group] posts an image of [this gathering] on X with the text: \"We can reveal that [your organisation] here in our country was part of this meeting last week of an international conspiracy of gender ideologues. Can they deny that they are scheming with other activists trying to undermine our families, society and economy and expecting to use our tax money to do it? They must disavow the unholy woke alliance or we will defund them!\"",
    dilemma:
      "Do we pivot away from the international cooperation or be proud of it, and how do we deal with the funding threat?",
  },
  {
    id: "S02",
    type: "misrepresentation",
    context: "a country with strong regional differences; a national coalition attempting to cross regions",
    favourite: true,
    background:
      "It is mid-August. At the policy level there has continued to be noise around gender affirming healthcare for young people from media stories and parliamentary interventions by groups like [local far-right party] — but no significant developments on actual policy like the mooted independent investigation.\n\nPride season is almost over, passing without organised anti-gender protests, but because of some unrelated high profile direct actions by climate justice activists there has been renewed debate in general about regulating public protest and 'professional activists'.\n\nWith the intensified cost-of-living crisis pushing the government to search for ways to find room for more public spending, there has been a drive for the nationwide government to publish much more detail on funding activity level.",
    development:
      "A new 'woke watchdog' has published a website they call an 'investigative journalism portal' (some Freedom of Information requests, but mostly just existing publicly available data) listing various funding pots going to 'political activity by NGOs'. The information regarding coalition members is incomplete and largely out of date but the words '[coalition name]' are included in one line in the database. [known social conservative influencer] has published an 'expose' of guidance given to children under 12 on gender dysphoria and medical options to deal with it — no coalition members named but it looks similar to our material. A 'Vigilant Parents' group in [a neighbouring country which shares a language] has reposted it in [one of our official languages]. \"Mandatory education of young children on how to consume pornography, against heterosexuality, and (of course!) how to switch gender is not something taxpayers should be paying for.\"",
    incident:
      "The 'Woke watchdog' has now published a specific attack specifically pointing to [our Coalition], conflating salaries with project spending and conflating the coalition members with each other as \"€xxx,xxx of our taxpayers money in ideologically inspired subsidies to groups pushing to tell young boys to be girls, encourage sex and promote mastectomies in our primary schools\". [local far-right party] and [centre-right politician representing a regional constituency] have been amplifying it.\n\nThe X post getting particular traction is focusing on [two of our coalition members] both as orgs and individuals, conflating them with the coalition as a whole.",
    dilemma:
      "Mixes coalition and individual organisation interests, and blends advocacy, media and digital arenas; the coalition must decide how to defend member organisations without making the coalition itself the story.",
  },
  {
    id: "S03",
    type: "misrepresentation",
    context: "cross-regional collaboration across multiple countries; a working group of peers in different organisations",
    favourite: true,
    background:
      "It is [the week after important national elections in one part of the region], and you have organised a Zoom call to share the latest general updates from your working group's work as well as some specific analysis of the elections over the weekend with the rest of the international network and some invited external partners. An unfamiliar name tries to join the call but leaves immediately; you track the registration email down to \"[made up ADF consultant]\", whose LinkedIn profile says he is consulting for the Alliance Defending Freedom's European office on \"expanding ADF International's network in the [this region], including supporting opposition monitoring, narrative positioning and legislative responses.\"\n\nWhat risks does this situation pose, and what preventative preparation activities would you prioritise?",
    development: "", // skipped stage in the original workshop
    incident:
      "A series of Instagram reels or YouTube shorts have been posted by a variety of anti-gender online voices across [each of the countries in the region]. The posts are slightly different in each language and context but they all seem to have the same image (the agenda of the working group's learning meeting in Vienna) and a variation of a similar paragraph: \"An international conspiracy is gathering in Vienna to corrupt our country and our children — activist traitors from our nation have been invited to bring Western funding and ideas about the replacement of the traditional family, and sexual perversion of children, back here — we say we do not want them here and the funding and organising of this kind of activism must be stopped\".\n\nSome of the usual suspects who have attempted restrictions on civil society in each of our countries before are reposting it already, while some supportive politicians have reached out privately to ask how it would be helpful to respond and if we will be posting a response they can share. A civil society platform has invited us to brief a new fortnightly allies zoom call, and the producer for a Euronews segment which we had already agreed to have flagged they will ask about it.",
    dilemma:
      "Something which affects them as a group ('a cross-region international conspiracy exposed'); tests reliance on monitoring; an international opposition organisation (ADF International) amplified by national anti-gender influencers; general anti-gender rhetoric with civic space as the threat action.",
  },
  {
    id: "S04",
    type: "mistake",
    context: "a country that has not had such bad 'culture wars' yet; a national NGO",
    favourite: true,
    background:
      "It is October. While not anywhere near the top stories (foreign policy still dominates the political agenda), over the summer the quantity of media and social media mentions of 'woke' and 'anti-woke' has gradually risen. With the media looking forward to the last possible year of the 2022 government, a couple of articles on 'Possible top issues in the next election' have mentioned 'woke culture wars' as a possible flashpoint, while still being very vague on what that means.",
    development:
      "The Society for [national] Culture, a 'think tank' which had previously mostly been a blog, has launched a new website with much higher quality content and a new petition function, which is aiming to get signatures to petition the government to \"introduce a requirement that taxpayer-funded education must be politically neutral\". [Our national NGO] were not directly mentioned, but pro-CSE groups and influencers have already started reacting to defend CSE (praising [our] work) and attack the petition.",
    incident:
      "Yesterday afternoon [the think tank] posted on X an 'exposé' that quotes an unnamed 'concerned parent' who says that their eleven-year old child was in a session where a [NGO]-trained instructor said that 'playing with your gender identity is natural and good'. In the accompanying X thread they take some screenshots from the [NGO] website out of context and end with the call to action \"if you believe that teaching tiny children that they should be experimenting with sex and changing gender is not our schools job, join our campaign for politically neutral education\".\n\nBy this morning the post has been widely shared by the 'usual suspects' on the right-wing online ecosystem and so is attracting many views. So far the only decision makers to engage with it have been a couple of [far-right party] councillors, but allied NGOs have been asking whether [our NGO] will be responding on social media, a couple of partner schools have asked if you can brief them on response, and [national radio news show] has requested an interview.",
    dilemma:
      "The ingredients this scenario needed: 1) a CSE focus including a threat to the NGO's funding for CSE work; 2) an external threat that is ambiguous — a coordinated 'anti-gender movement' initiative like others spreading through Europe, or a 'homegrown' anti-SRHR effort; 3) an ally dilemma challenging how the NGO would be seen by others in the progressive/SRHR movement.",
  },
];

module.exports = { EXAMPLES };
