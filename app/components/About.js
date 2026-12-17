import Image from "next/image";
import { Code, Server, Bot } from "lucide-react";
import { about, education, projects, skills } from "../data";

const cards = [
  { Icon: Code, title: "Front end", text: "Responsive interfaces with React and Next.js." },
  { Icon: Server, title: "Back end", text: "APIs and databases with Node.js, PostgreSQL and MongoDB." },
  { Icon: Bot, title: "AI", text: "Adding smart features to apps using AI APIs." },
];

const bold = (text) =>
  text.split("**").map((part, i) =>
    i % 2 ? <b key={i} className="font-semibold text-white">{part}</b> : part
  );

export default function About() {
  const stats = [
    [projects.length, "Projects"],
    [Object.values(skills).flat().length, "Skills"],
    ["∞", "Curiosity"],
  ];
  const card = "rounded-2xl border border-white/10 bg-slate p-6 transition hover:-translate-y-2 hover:border-sand";

  return (
    <section id="about" className="py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="relative mx-auto max-w-xs">
          <span className="absolute -left-4 top-2 text-4xl text-sand">✦</span>
          <span className="absolute -right-4 top-0 rotate-12 text-3xl font-bold">///</span>
          <Image src="/cutout.png" alt="Samruddhi Gawade" width={500} height={550}
            className="h-auto w-full [filter:drop-shadow(3px_0_0_#fff)_drop-shadow(-3px_0_0_#fff)_drop-shadow(0_3px_0_#fff)_drop-shadow(0_-3px_0_#fff)]" />
        </div>
        <div>
          <h2 className="font-heading text-5xl font-extrabold uppercase leading-none md:text-7xl">
            About <span className="text-sand">me.</span>
          </h2>
          {about.map((paragraph, i) => (
            <p key={i} className="mt-6 text-lg leading-8 text-white/60">{bold(paragraph)}</p>
          ))}
        </div>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {cards.map(({ Icon, title, text }) => (
          <div key={title} className={card}>
            <Icon className="size-8 text-sand" />
            <h3 className="mt-4 font-heading text-lg font-bold">{title}</h3>
            <p className="mt-2 text-white/60">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-3 border-y border-white/10 py-8 text-center">
        {stats.map(([number, label]) => (
          <div key={label}>
            <p className="font-heading text-5xl font-extrabold text-sand">{number}</p>
            <p className="mt-2 text-white/60">{label}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-12 font-heading text-2xl font-bold">Education</h3>
      <div className="mt-4 grid gap-5 md:grid-cols-3">
        {education.map((item) => (
          <div key={item.title} className={card}>
            <p className="font-bold">{item.title}</p>
            <p className="text-white/60">{item.place}</p>
            <p className="text-sand">{item.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
}



// import { Code, Server, Bot } from "lucide-react";
// import { about, education, projects, skills } from "../data";

// const cards = [
//   { Icon: Code, title: "Front end", text: "Responsive interfaces with React and Next.js." },
//   { Icon: Server, title: "Back end", text: "APIs and databases with Node.js, PostgreSQL and MongoDB." },
//   { Icon: Bot, title: "AI", text: "Adding smart features to apps using AI APIs." },
// ];

// export default function About() {
//   const stats = [
//     [projects.length, "Projects"],
//     [Object.values(skills).flat().length, "Skills"],
//     ["∞", "Curiosity"],
//   ];
//   const card = "rounded-2xl border border-white/10 bg-slate p-6 transition hover:-translate-y-2 hover:border-sand";

//   return (
//     <section id="about" className="py-24">
//       <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
//   <div className="relative mx-auto max-w-xs">
//     <span className="absolute -left-4 top-2 text-4xl text-sand">✦</span>
//     <span className="absolute -right-4 top-0 rotate-12 text-3xl font-bold">///</span>
//     <Image src="/cutout.png" alt="Samruddhi Gawade" width={500} height={550}
//       className="h-auto w-full [filter:drop-shadow(3px_0_0_#fff)_drop-shadow(-3px_0_0_#fff)_drop-shadow(0_3px_0_#fff)_drop-shadow(0_-3px_0_#fff)]" />
//   </div>
//   <div>
//     <h2 className="font-heading text-5xl font-extrabold uppercase leading-none md:text-7xl">
//       About <span className="text-sand">me.</span>
//     </h2>
//     {about.map((paragraph, i) => (
//       <p key={i} className="mt-6 text-lg leading-8 text-white/60">{bold(paragraph)}</p>
//     ))}
//   </div>
// </div>
//       {/* <h2 className="font-heading text-6xl font-extrabold uppercase leading-none md:text-8xl">
//         About <span className="block text-sand drop-shadow-[0_0_30px_#9b7bff66]">me.</span>
//       </h2>
//       <p className="mt-8 max-w-2xl border-l-4 border-sand pl-5 text-lg leading-8 text-white/70">{about}</p> */}

      

//       <div className="mt-12 grid gap-5 md:grid-cols-3">
//         {cards.map(({ Icon, title, text }) => (
//           <div key={title} className={card}>
//             <Icon className="size-8 text-sand" />
//             <h3 className="mt-4 font-heading text-lg font-bold">{title}</h3>
//             <p className="mt-2 text-white/60">{text}</p>
//           </div>
//         ))}
//       </div>

//       <div className="mt-12 grid grid-cols-3 border-y border-white/10 py-8 text-center">
//         {stats.map(([number, label]) => (
//           <div key={label}>
//             <p className="font-heading text-5xl font-extrabold text-sand">{number}</p>
//             <p className="mt-2 text-white/60">{label}</p>
//           </div>
//         ))}
//       </div>

//        <h3 className="mt-12 font-heading text-2xl font-bold">Education</h3>
//           <div className="mt-4 grid gap-5 md:grid-cols-3">
//            {education.map((item) => (
//              <div key={item.title} className={card}>
//                <p className="font-bold">{item.title}</p>
//                <p className="text-white/60">{item.place}</p>
//                <p className="text-sand">{item.year}</p>
//              </div>
//            ))}
// </div>
//     </section>
//   );
// }