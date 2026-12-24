import { me, projects, skills } from "./data";

const wrap = "mx-auto max-w-4xl px-6";
const link =
  "font-semibold underline decoration-2 underline-offset-4 hover:text-leaf";
const input =
  "mt-1 w-full rounded-lg border-2 border-ink bg-white p-3 font-normal";

export default function Home() {
  return (
    <main>
      <header className="bg-marigold">
        <div className={wrap}>
          <nav className="flex flex-wrap gap-6 py-6">
            <a className={link} href="#projects">
              Projects
            </a>
            <a className={link} href="#about">
              About
            </a>
            <a className={link} href="#contact">
              Contact
            </a>
          </nav>
          <h1 className="pt-12 text-6xl font-extrabold leading-none tracking-tight sm:text-8xl">
            {me.name}
          </h1>
          <p className="mt-6 text-2xl font-semibold">{me.role}</p>
          <p className="mt-2 max-w-xl text-lg">{me.intro}</p>
          <a
            href="/resume.pdf"
            download
            className="mt-8 mb-16 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-paper"
          >
            Download resume
          </a>
        </div>
      </header>

      <section id="projects" className={`${wrap} py-16`}>
        <h2 className="text-3xl font-bold">Projects</h2>
        {projects.map((p) => (
          <article key={p.name} className="mt-8 border-t-2 border-ink pt-6">
            <h3 className="text-4xl font-bold">{p.name}</h3>
            <p className="mt-1 text-leaf">{p.kind}</p>
            <p className="mt-3 max-w-xl text-lg">{p.text}</p>
            <p className="mt-2 text-sm">{p.tech}</p>
            <div className="mt-4 flex gap-6">
              <a
                className={link}
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                View live site
              </a>
              {p.code && (
                <a
                  className={link}
                  href={p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View code
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <section id="about" className="bg-ink text-paper">
        <div className={`${wrap} py-16`}>
          <h2 className="text-3xl font-bold">About</h2>
          <p className="mt-4 max-w-xl text-lg">
            I work as a freelance junior web developer. I hold a BSc in Computer
            Science and Engineering.
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group}>
                <dt className="font-bold text-marigold">{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer id="contact" className={`${wrap} py-16`}>
        <h2 className="text-3xl font-bold">Contact</h2>
        <form
          action="https://formspree.io/f/xwpoldjn"
          method="POST"
          className="mt-6 grid max-w-xl gap-4"
        >
          <label className="font-semibold">
            Name
            <input name="name" required className={input} />
          </label>
          <label className="font-semibold">
            Email
            <input name="email" type="email" required className={input} />
          </label>
          <label className="font-semibold">
            Message
            <textarea name="message" rows={5} required className={input} />
          </label>
          <button
            type="submit"
            className="justify-self-start rounded-full bg-ink px-6 py-3 font-semibold text-paper"
          >
            Send message
          </button>
        </form>
        <div className="mt-10 flex flex-wrap gap-6">
          <a className={link} href={`mailto:${me.email}`}>
            Email
          </a>
          <a className={link} href={me.github}>
            GitHub
          </a>
          <a className={link} href={me.linkedin}>
            LinkedIn
          </a>
          <a className={link} href={me.leetcode}>
            LeetCode
          </a>
        </div>
      </footer>
    </main>
  );
}
