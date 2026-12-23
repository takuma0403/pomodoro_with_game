import React, { useState } from 'react';
import SettingsModal from './SettingsModal';
import { Settings } from '../types/type';
import '../styles/Header.css';

interface HeaderProps {
  settings: Settings;
  onVolumeChange: (volume: number) => void;
}

const Header: React.FC<HeaderProps> = ({ settings, onVolumeChange }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <header className="header">
      <div className="spacer" />
      <button className="settings-button" onClick={handleOpenModal}>
        ⚙
      </button>
      {isModalOpen && (
        <SettingsModal
          settings={settings}
          onVolumeChange={onVolumeChange}
          onClose={handleCloseModal}
        />
      )}
    </header>
  );
};

export default Header;
