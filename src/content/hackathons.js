// Hackathons organized or powered by Inglorious Coderz.
// After the event, fill in `winner` to feature the Founder's Choice project:
//
//   winner: {
//     project: "Project name",
//     teamName: "Team name",
//     team: ["Alice", "Bob"],
//     description: { en: "...", it: "..." },
//     links: [{ label: "Repo", href: "https://github.com/..." }, { label: "Demo", href: "https://..." }],
//     images: [{ src: "/images/community/...", alt: { en: "...", it: "..." } }],
//   },
//   peoplesChoice: { project: "Project name", teamName: "Team name" },
//   honorableMentions: [
//     { project: "Project name", teamName: "Team name", reason: { en: "...", it: "..." }, links: [...] },
//   ],
export const hackathons = [
  {
    name: "Byte-Sized Hackathon",
    date: "2026-12-03",
    time: "4:00–9:00 pm",
    place: "SAIT · Stan Grad MB223",
    poweredBy: { name: "Inglorious Forge", href: "https://inglorious.dev/" },
    organizer: {
      name: "MegaByte SAIT",
      href: "https://www.linkedin.com/company/megabyte-sait/",
    },
    announcement:
      "https://www.linkedin.com/posts/sait-megabyte-studentleadership-share-7531461391535480832-fzmm/",
    winner: {
      project: "Swarm",
      teamName: "Algorithm Avengers",
      team: ["Xander Rancap", "Kunj Patel", "Santiago Pabon"],
      description: {
        en: "Engineer a microbe and outlast two rival colonies for three minutes. Players split 100 points across aggression, mobility, metabolism and reproduction — or pick a preset like Predator, Colonizer or Survivor — then steer their strain through a live simulation, spending DNA on abilities such as Bloodlust, Evolve, Mitosis and Toxic Bloom. It turns the trade-offs of natural selection into a fast, readable strategy game — the most complete take on the gamified-experience theme, built in three hours.",
        it: 'Progetta un microbo e sopravvivi a due colonie rivali per tre minuti. Il giocatore distribuisce 100 punti tra aggressività, mobilità, metabolismo e riproduzione — o sceglie un preset come Predator, Colonizer o Survivor — poi guida il proprio ceppo in una simulazione dal vivo, spendendo DNA in abilità come Bloodlust, Evolve, Mitosis e Toxic Bloom. Trasforma i compromessi della selezione naturale in un gioco di strategia rapido e leggibile — l\'interpretazione più completa del tema "gamified experience", costruita in tre ore.',
      },
      links: [
        { label: "Play", href: "https://swarm-byte-hackathon.vercel.app" },
        { label: "Repo", href: "https://github.com/kunj406962/byte-hackathon" },
      ],
      images: [
        {
          src: "/images/community/swarm-team.jpg",
          alt: {
            en: "The Swarm team presenting their game at the Byte-Sized Hackathon",
            it: "Il team di Swarm presenta il gioco al Byte-Sized Hackathon",
          },
        },
        {
          src: "/images/community/swarm-game.jpg",
          alt: {
            en: "A Swarm match in progress: three microbe colonies competing for food",
            it: "Una partita di Swarm in corso: tre colonie di microbi in competizione per il cibo",
          },
        },
      ],
    },
    peoplesChoice: { project: "Magic Hands", teamName: "Rubber Ducky" },
    honorableMentions: [
      {
        project: "Echo Chamber",
        teamName: "Pierre does it solo",
        reason: {
          en: "for turning the engine's time-travel debugging into a core mechanic, with a 3D view of every loop stacked in time",
          it: "per aver trasformato il time-travel debugging dell'engine in una meccanica, con una vista 3D di ogni loop impilato nel tempo",
        },
        links: [
          {
            label: "Play",
            href: "https://echo-chamber.187-124-144-206.sslip.io/",
          },
        ],
      },
      {
        project: "Again",
        teamName: "Unnatural Intelligence",
        reason: {
          en: "for its retro, text-based vibes, a spirit shared by Cyber Vikings from E corp",
          it: "per le sue atmosfere retro e testuali, uno spirito condiviso da Cyber Vikings di E corp",
        },
        links: [
          {
            label: "Play",
            href: "https://braydennickel.github.io/ByteSizedHackathon/",
          },
          {
            label: "Repo",
            href: "https://github.com/BraydenNickel/ByteSizedHackathon",
          },
          {
            label: "Cyber Vikings repo",
            href: "https://github.com/mssio/cyber-vikings",
          },
        ],
      },
    ],
  },
]
