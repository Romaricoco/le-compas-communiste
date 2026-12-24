import { Component } from 'react';
import Site from './site/Site.jsx';

// Filet de sécurité : si un morceau plante, la page affiche un message lisible
// au lieu d'un écran noir.
class Garde extends Component {
  state = { erreur: null };
  static getDerivedStateFromError(erreur) { return { erreur }; }
  render() {
    if (!this.state.erreur) return this.props.children;
    return (
      <div className="plantage">
        <h1>Le Compas Communiste</h1>
        <p>Cette page n'a pas pu s'afficher sur cet appareil (souvent : l'animation 3D est bloquée).</p>
        <p><a href="#/" onClick={() => { this.setState({ erreur: null }); }}>Revenir à l'accueil</a></p>
      </div>
    );
  }
}

export default function App() {
  return <Garde><Site /></Garde>;
}
