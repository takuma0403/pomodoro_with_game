import React from "react";
import "../styles/Header.css";
import { Settings } from "../types/type";

interface SettingsModalProps {
  settings: Settings;
  onVolumeChange: (volume: number) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onVolumeChange,
  onClose,
}) => {
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onVolumeChange(Number(e.target.value));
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
              アラーム:
              <input
                type="range"
                name="volume"
                min="0"
                max="100"
                value={settings.volume}
                onChange={handleVolumeChange}
              />
              <input
                type="number"
                name="volume"
                min="0"
                max="100"
                value={settings.volume}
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
