import React from 'react';

const About = () => (
  <div>
    <div className="page-header">
      <h1>À propos</h1>
    </div>
    <div className="detail-card">
      <p>
        FIFA Manager est une application web destinée à une fédération de football. Elle permet aux administrateurs de
        centraliser la gestion des compétitions et des clubs qui y participent.
      </p>
      <p>
        Fonctionnalités principales : gestion des championnats, des clubs, des joueurs et des matchs de la saison
        (programmation, score, buteurs, durée et statut), tableau de bord, filtres et tris sur chaque liste.
      </p>
      <p>
        Technologies : React 18, Redux classique (plusieurs reducers combinés, redux-thunk, un middleware de journalisation
        et de protection écrit à la main), React Router et React Icons. Toutes les données sont gérées côté client dans le
        store Redux ; les championnats initiaux sont chargés depuis une API.
      </p>
    </div>
  </div>
);

export default About;
