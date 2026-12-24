import { useEffect, useState } from 'react';
import './site.css';
import Compas from '../Compas.jsx';
import FilRouge from './FilRouge.jsx';

// Nom provisoire du site : à choisir avec rom (le nom actuel désigne surtout l'outil).
export const NOM = 'Le Compas communiste';

const PAGES = [
  { id: 'voir', label: 'Voir' },
  { id: 'film', label: 'Film' },
  { id: 'lire', label: 'Lire' },
  { id: 'penser', label: 'Penser' },
  { id: 'compas', label: 'Petit jeu' },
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

const PROJETS = [
  ['#/voir', 'Film', 'Le Fil Rouge', 'Films libres sur l\'histoire de l\'émancipation.'],
  ['#/voir', 'Animation', 'L\'Inexistant', 'Pâte à modeler et IA. Humour noir et utopies.'],
  ['#/film', 'Long métrage', 'Félix et la Re-Retirada', 'Animation noir et blanc, en préparation.'],
  ['#/lire', 'Poèmes', 'Poèmes en force', 'Le recueil, illustré.'],
  ['#/lire', 'Dessins', 'Galerie', 'Classée par thèmes.'],
  ['#/penser', 'Réflexion', 'Penser l\'idée communiste', 'Une question par texte, ouverte à la discussion.'],
  ['#/compas', 'Petit jeu', 'Le Compas', 'Un petit jeu : passe une idée au compas, et vois de quel côté elle penche.'],
];

function Accueil() {
  return (
    <>
      <section className="hero hero-fil">
        <svg className="hero-trace" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M0 220 C 200 60, 380 280, 600 150 S 1000 20, 1200 120" />
        </svg>
        <div className="hero-texte">
          <p className="surtitre">{NOM}</p>
          <h1>Voir.<br />Lire.<br />Rejoindre.</h1>
          <p className="promesse"><AFaire>phrase de promesse à écrire par rom</AFaire></p>
        </div>
        <figure className="hero-image">
          <img src="/portraits/felix.webp" alt="Portrait de Félix, personnage du long métrage" />
          <figcaption>Félix et la Re-Retirada · animation, en préparation</figcaption>
        </figure>
      </section>

      <section className="portes">
        <Apparition><a className="porte" href="#/voir"><span className="porte-n">01</span><h2>Voir</h2><p>Les films, les animations, le long métrage.</p><span className="fleche">→</span></a></Apparition>
        <Apparition><a className="porte" href="#/lire"><span className="porte-n">02</span><h2>Lire</h2><p>Poèmes, dessins, réflexion sur l'idée communiste.</p><span className="fleche">→</span></a></Apparition>
        <Apparition><a className="porte" href="#/rejoindre"><span className="porte-n">03</span><h2>Rejoindre</h2><p>Écrire, recevoir la lettre, venir aux rencontres.</p><span className="fleche">→</span></a></Apparition>
      </section>

      <section className="projets">
        <h2 className="projets-titre">Tout ce qu'il y a ici</h2>
        <div className="projets-grille">
          {PROJETS.map(([href, genre, titre, texte]) => (
            <Apparition key={titre}><a className="projet" href={href}><span className="genre">{genre}</span><h3>{titre}</h3><p>{texte}</p></a></Apparition>
          ))}
        </div>
      </section>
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
        <a className="marque" href="#/"><span className="etoile">★</span> {NOM}</a>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
        <nav className={menu ? 'ouvert' : ''}>
          {PAGES.map((p) => <a key={p.id} href={`#/${p.id}`} className={route === p.id ? 'actif' : ''}>{p.label}</a>)}
        </nav>
      </header>
      <Contenu />
      <footer className="pied">
        <span>★ {NOM}</span>
        <span>« À chacun selon ses besoins. » — Marx</span>
      </footer>
    </div>
  );
}
