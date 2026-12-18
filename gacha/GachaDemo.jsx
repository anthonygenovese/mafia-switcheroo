// GachaDemo.jsx — demo page rendering sample GachaCards
import React from 'react';
import GachaCard from './GachaCard';
import './typefont.css';
import './gacha-layout.css';

export default function GachaDemo() {
  return (
    <div className="gacha-section">
      <header className="gacha-layout__header">
        <h1 className="display">Gacha</h1>
        <p className="lede">A section built for chance, warnings, and dead buttons.</p>
      </header>

      <main className="gacha-layout">
        <GachaCard
          title="The Pigeon Protocol"
          lede="This is not a drill."
          highlight
        >
          <p>Pigeons have been assigned to monitor your activity. Compliance is optional but encouraged.</p>
        </GachaCard>

        <GachaCard
          title="Number Seven"
          mono
        >
          <p className="mono">Assigned value: 7. Do not question it. Do not round it.</p>
        </GachaCard>

        <GachaCard
          title="Sububaru Rewards"
          lede="a 75 dollar gift card from Sububaru"
          onActivate={() => console.log('Activated. Nothing happened.')}
        >
          <p>Click Activate to receive a prize that does not exist.</p>
        </GachaCard>

        <GachaCard title="Cold Coffee" warning>
          <p className="warning">This cannot be undone. The coffee is already cold.</p>
        </GachaCard>
      </main>

      <footer className="gacha-layout__footer">
        <p className="muted mono">gacha demo — built for the mafia-switcheroo repo</p>
      </footer>
    </div>
  );
}
