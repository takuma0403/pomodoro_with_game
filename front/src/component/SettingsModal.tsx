import React, { useState } from "react";
import "../styles/Header.css";
import { Settings } from "./Header";

interface SettingsModalProps {
  initialSettings: Settings;
  onVolumeChange: (volume: number) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  initialSettings,
  onVolumeChange,
  onClose,
}) => {
  const [volume, setVolume] = useState(initialSettings.volume);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    onVolumeChange(newVolume);
  };

  return (
    <div className="modal-floating">
      <div className="modal-inner">
        <div className="modal-header">
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-content">
          <label>
            <div className="volume-control">
              BGM:
              <input
                type="range"
                name="volume"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
              />
              <input
                type="number"
                name="volume"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                style={{ width: "60px" }}
              />
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
