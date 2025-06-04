import React, { useState, RefObject } from 'react';
import SettingsModal from './SettingsModal';
import '../styles/Header.css';

export interface Settings {
  name: string;
  volume: number;
}

interface HeaderProps {
  settingsRef: RefObject<Settings>;
  setVolume: (volume: number) => void;
}

const Header: React.FC<HeaderProps> = ({ settingsRef, setVolume }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <header className="header">
      <div className="spacer" />
      <button className="settings-button" onClick={handleOpenModal}>
        ⚙
      </button>
      {isModalOpen && settingsRef.current && (
        <SettingsModal
          initialSettings={settingsRef.current}
          onVolumeChange={(v) => {
            if (settingsRef.current) {
              settingsRef.current.volume = v;
            }
            setVolume(v);
          }}
          onClose={handleCloseModal}
        />
      )}
    </header>
  );
};

export default Header;
