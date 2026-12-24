import { useEffect, useState } from 'react';
import './site.css';
import Compas from '../Compas.jsx';
import Boussole from './Boussole.jsx';
import FilRouge from './FilRouge.jsx';

const PAGES = [
  { id: 'voir', label: 'Voir' },
  { id: 'compas', label: 'Le Compas' },
  { id: 'lire', label: 'Lire' },
  { id: 'penser', label: 'Penser' },
  { id: 'film', label: 'Film' },
  { id: 'rejoindre', label: 'Rejoindre' },
  { id: 'apropos', label: 'À propos' },
];

function lireRoute() {
  const r = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return PAGES.some((p) => p.id === r) ? r : 'accueil';
}

// Emplacement à remplir par rom : volontairement visible.
export function AFaire({ children }) {
  return <span className="afaire"><b>À remplir</b> {children}</span>;
}

// Apparition douce : purement en CSS, le contenu reste toujours visible même si l'animation ne démarre pas.
function Apparition({ children, className = '' }) {
  return <div className={`appar ${className}`}>{children}</div>;
}

function Accueil() {
  return (
    <>
      <section className="hero">
        <Boussole />
        <div className="hero-texte">
          <p className="surtitre">Le Compas communiste</p>
          <h1>Distinguer<br />pour agir.</h1>
          <p className="promesse">Des films, un outil, des poèmes, des idées. Pour voir, lire, et se rejoindre.</p>
          <p className="note-promesse"><AFaire>phrase de promesse à valider ou remplacer par rom</AFaire></p>
        </div>
      </section>

      <section className="portes">
        <Apparition><a className="porte" href="#/voir"><span className="porte-n">01</span><h2>Voir</h2><p>Les films du Fil Rouge, L'Inexistant, et le long métrage Félix et la Re-Retirada.</p><span className="fleche">→</span></a></Apparition>
        <Apparition><a className="porte" href="#/lire"><span className="porte-n">02</span><h2>Lire</h2><p>Poèmes, dessins, et le travail de réflexion sur l'idée communiste.</p><span className="fleche">→</span></a></Apparition>
        <Apparition><a className="porte" href="#/rejoindre"><span className="porte-n">03</span><h2>Rejoindre</h2><p>Écrire, recevoir la lettre, venir aux rencontres.</p><span className="fleche">→</span></a></Apparition>
      </section>

      <Apparition>
        <section className="bandeau-outil">
          <div>
            <p className="surtitre">L'outil</p>
            <h2>Passe une idée au compas.</h2>
            <p>Une réforme, un événement, une vidéo, une image : le Compas la lit sur quatre axes et dit de quel côté elle penche, du commun ou du capital.</p>
          </div>
          <a className="bouton" href="#/compas">Ouvrir le Compas</a>
        </section>
      </Apparition>

      <Apparition>
        <blockquote className="citation">
          « Le capitalisme porte en lui la guerre comme la nuée porte l'orage. »
          <cite>Jean Jaurès</cite>
        </blockquote>
      </Apparition>
    </>
  );
}

function Voir() {
  return (
    <Page titre="Voir" chapo="Trois façons de regarder : un film qui raconte l'émancipation, des animations courtes, un long métrage en préparation.">
      <Apparition>
        <article className="bloc">
          <h2>Le Fil Rouge</h2>
          <p>Films libres et gratuits sur l'histoire de l'émancipation. Un film de 35 minutes, de Spartacus à aujourd'hui, pensé comme un film évolutif : les critiques sont bienvenues.</p>
          <div className="cadre-video"><span>Lecteur vidéo</span><AFaire>lien YouTube du film (ou de la chaîne)</AFaire></div>
          <p className="petit">Contenu réalisé avec l'aide de l'IA.</p>
        </article>
      </Apparition>
      <Apparition>
        <article className="bloc">
          <h2>L'Inexistant</h2>
          <p>Animations en pâte à modeler et IA. Humour noir et utopies.</p>
          <p className="petit"><AFaire>choisir 1 à 3 extraits courts à montrer ici</AFaire></p>
        </article>
      </Apparition>
      <Apparition>
        <article className="bloc">
          <h2>Félix et la Re-Retirada</h2>
          <p>Long métrage en animation noir et blanc, en préparation. <a href="#/film">Découvrir le film →</a></p>
        </article>
      </Apparition>
    </Page>
  );
}

const PERSOS = [
  ['felix', 'Félix'], ['ana', 'Ana'], ['alain', 'Alain'],
  ['esperanza', 'Esperanza'], ['adama', 'Adama'], ['roberto', 'Roberto'],
];

function Film() {
  return (
    <Page titre="Félix et la Re-Retirada" chapo="Long métrage en animation noir et blanc. En préparation.">
      <Apparition>
        <article className="bloc">
          <h2>Le film en quelques lignes</h2>
          <p>En janvier 2025, Félix Frunze, 65 ans, ancien ouvrier de Port-la-Nouvelle, fils d'une républicaine de la Retirada et d'un marin bolchevique, entraîne ses proches à refaire la Retirada à l'envers, jusqu'à Portbou, où la troupe fonde une « Commune itinérante ».</p>
          <p className="petit"><AFaire>résumé à relire et valider par rom avant mise en ligne</AFaire></p>
        </article>
      </Apparition>
      <Apparition>
        <figure className="extrait">
          <blockquote>ANA : « Non padre… On n'arrive pas : on revient cette fois ! »</blockquote>
          <figcaption>Extrait du scénario. <AFaire>confirmer cet extrait ; le scénario en entier ne va pas en ligne</AFaire></figcaption>
        </figure>
      </Apparition>
      <Apparition>
        <div className="persos">
          {PERSOS.map(([f, n]) => (
            <figure key={f}><img src={`/portraits/${f}.webp`} alt={`Portrait de ${n}, personnage du film`} loading="lazy" /><figcaption>{n}</figcaption></figure>
          ))}
        </div>
      </Apparition>
      <Apparition>
        <article className="bloc">
          <h2>Intentions</h2>
          <p><AFaire>note d'intention de rom (quelques lignes)</AFaire></p>
          <p><AFaire>extrait de quelques pages à choisir ; pièces de théâtre à présenter ? (résumé + extrait)</AFaire></p>
        </article>
      </Apparition>
    </Page>
  );
}

function Lire() {
  return (
    <Page titre="Lire" chapo="Poèmes et dessins : ce qui touche avant d'expliquer.">
      <Apparition>
        <article className="bloc">
          <h2>Poèmes en force</h2>
          <p>Le recueil, illustré.</p>
          <p className="petit"><AFaire>3 à 5 poèmes à montrer ici, et lien de téléchargement du recueil (EPUB / PDF)</AFaire></p>
        </article>
      </Apparition>
      <Apparition>
        <article className="bloc">
          <h2>Dessins</h2>
          <p>Une galerie classée par thèmes : abstraits noir et blanc, bleus, rouges, corps et figures, portraits, paysages, signes.</p>
          <div className="galerie">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="vignette"><span>image {i + 1}</span></div>)}
          </div>
          <p className="petit"><AFaire>choisir les dessins à retenir et indiquer ceux qui sont libres de droits</AFaire></p>
        </article>
      </Apparition>
    </Page>
  );
}

function Penser() {
  return (
    <Page titre="Penser" chapo="Repenser l'idée communiste : une question par texte, ouverte à la discussion.">
      <Apparition>
        <article className="bloc">
          <p>Les textes de réflexion viendront ici, un par un.</p>
          <ol className="essais">
            {[1, 2, 3].map((n) => (
              <li key={n}><span className="essai-n">{n}</span><div><b>Titre de la question {n}</b><br /><AFaire>texte de rom, ou son accord pour reprendre un passage du Manifeste</AFaire></div></li>
            ))}
          </ol>
        </article>
      </Apparition>
    </Page>
  );
}

function Rejoindre() {
  return (
    <Page titre="Rejoindre" chapo="Un petit groupe réel vaut mieux que mille abonnés.">
      <Apparition>
        <article className="bloc">
          <h2>Écrire</h2>
          <p><AFaire>adresse e-mail de contact à afficher</AFaire></p>
        </article>
      </Apparition>
      <Apparition>
        <article className="bloc">
          <h2>La lettre mensuelle</h2>
          <p>Un message par mois : un texte, un film, la date de la prochaine rencontre.</p>
          <form className="inscription" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="ton adresse e-mail" disabled aria-label="Adresse e-mail" />
            <button className="bouton" disabled>Pas encore ouvert</button>
          </form>
          <p className="petit"><AFaire>choisir le service d'envoi (aucune adresse n'est collectée pour l'instant)</AFaire></p>
        </article>
      </Apparition>
      <Apparition>
        <article className="bloc">
          <h2>Les rencontres</h2>
          <p><AFaire>annonce de la prochaine visio ou rencontre</AFaire></p>
        </article>
      </Apparition>
    </Page>
  );
}

function APropos() {
  return (
    <Page titre="À propos" chapo="Qui tient ce site, et comment il est fait.">
      <Apparition>
        <article className="bloc">
          <p><AFaire>qui signe le site (nom ou pseudonyme choisi par rom)</AFaire></p>
          <p>Certains films, images et réponses de l'outil sont faits avec l'aide de l'intelligence artificielle, et ils sont signalés comme tels.</p>
          <p><AFaire>mentions légales : hébergeur (Vercel) et contact ; statut si un lien de dons est ajouté</AFaire></p>
        </article>
      </Apparition>
    </Page>
  );
}

function Page({ titre, chapo, children }) {
  return (
    <main className="page">
      <header className="page-tete"><h1>{titre}</h1><p>{chapo}</p></header>
      {children}
    </main>
  );
}

export default function Site() {
  const [route, setRoute] = useState(lireRoute);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const f = () => { setRoute(lireRoute()); setMenu(false); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);

  // L'outil garde sa propre mise en page plein écran, intacte.
  if (route === 'compas') return <Compas />;

  const Contenu = { accueil: Accueil, voir: Voir, film: Film, lire: Lire, penser: Penser, rejoindre: Rejoindre, apropos: APropos }[route];

  return (
    <div className="site">
      <FilRouge />
      <header className="entete">
        <a className="marque" href="#/"><span className="etoile">★</span> Le Compas communiste</a>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
        <nav className={menu ? 'ouvert' : ''}>
          {PAGES.map((p) => <a key={p.id} href={`#/${p.id}`} className={route === p.id ? 'actif' : ''}>{p.label}</a>)}
        </nav>
      </header>
      <Contenu />
      <footer className="pied">
        <span>★ Le Compas communiste</span>
        <span>« À chacun selon ses besoins. » — Marx</span>
      </footer>
    </div>
  );
}
