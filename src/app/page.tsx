import { Catalogue } from "@/components/catalogue";
import { Enquiry } from "@/components/enquiry";
import { GalleryProvider, MovingWall, Painting } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { companion, denim, hang, instagram, work, type Slug } from "@/data/works";

function Spoken({ slug, flip = false }: { slug: Slug; flip?: boolean }) {
  const w = work(slug);
  return (
    <section className="spoken" data-ink={w.ink} data-flip={flip} style={{ backgroundColor: w.wall }}>
      <Painting slug={slug} caption={false} />
      <blockquote>
        <p>{w.note}</p>
        <footer>Kofi Amoateng on <cite>{w.title}</cite></footer>
      </blockquote>
    </section>
  );
}

export default function Home() {
  return (
    <GalleryProvider>
      <Nav />
      <main>
        <Hero />

        <MovingWall slugs={companion}>
          <h2>The companion series</h2>
          <p>Someone to lean on, to hold, to carry you. Sometimes it is a friend. Sometimes it is a flower, or a dog asleep in your lap.</p>
        </MovingWall>

        <Spoken slug="coat-of-flowers" />

        <section className="hang">
          <h2>On the walls</h2>
          {hang.map((row) => (
            <div className="hang__row" key={row[0]}>
              {row.map((slug) => <Painting key={slug} slug={slug} />)}
            </div>
          ))}
        </section>

        <Spoken slug="thorns-and-roses" flip />

        <section id="denim" className="denim" data-ink="light">
          <div className="denim__intro">
            <h2>Drawn on denim</h2>
            <p>Second-hand clothes, cut up and stitched into a ground. Charcoal and fabric make the figure. Bleach draws the room.</p>
          </div>
          <div className="denim__row">
            {denim.map((slug) => <Painting key={slug} slug={slug} />)}
          </div>
        </section>

        <section id="artist" className="artist">
          <h2>Skin in charcoal, cloth in colour</h2>
          <div>
            <p>Kofi Amoateng is a Ghanaian artist working in Accra. He builds skin from short, overlapping strokes of charcoal, so a face reads like something cut and assembled by hand, then sets it against a single field of oil colour.</p>
            <p>His sitters hold each other, hold flowers, hold still. Many of the paintings are about men and tenderness, and about the state of mind behind a composed face.</p>
            <dl>
              <div><dt>Works in</dt><dd>Accra, Ghana</dd></div>
              <div><dt>Materials</dt><dd>Charcoal, oil, second-hand denim, bleach</dd></div>
              <div><dt>Exhibition</dt><dd>Textures d’Identité, WALLS House of Art, 2025</dd></div>
              <div><dt>Follow</dt><dd><a href={instagram}>@kofiamoateng_art</a></dd></div>
            </dl>
          </div>
        </section>

        <section id="index" className="index">
          <h2>Index of works</h2>
          <Catalogue />
        </section>

        <section id="enquire" className="enquire" data-ink="light">
          <div>
            <h2>Take one home</h2>
            <p>Ask about a painting or a commission. We’ll write the message for you and open a chat with Kofi on Instagram.</p>
          </div>
          <Enquiry />
        </section>
      </main>
      <footer className="foot" data-ink="light">
        <p>All works and images © Kofi Amoateng</p>
        <a href="#works">Works</a>
        <a href="#index">Index</a>
        <a href="#enquire">Enquire</a>
        <a href={instagram}>Instagram</a>
        <a href="#top">Back to top</a>
      </footer>
    </GalleryProvider>
  );
}
