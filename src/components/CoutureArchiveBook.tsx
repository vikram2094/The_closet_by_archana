import React from 'react';
import FrostedFolderLookbook, { type FolderSheet } from './ui/frosted-folder-lookbook';

interface CoutureArchiveBookProps {
  coverImage: string;
  coverAlt: string;
  archiveLabelTop: string;
  archiveLabelBottom: string;
  discoverCaption: string;
  sheets: FolderSheet[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  openLabel?: string;
  closeLabel?: string;
}

export const CoutureArchiveBook: React.FC<CoutureArchiveBookProps> = ({
  coverImage,
  coverAlt,
  archiveLabelTop,
  archiveLabelBottom,
  discoverCaption,
  sheets,
  open,
  onOpenChange,
  openLabel = 'Open lookbook',
  closeLabel = 'Close lookbook',
}) => {
  return (
    <FrostedFolderLookbook
      sheets={sheets}
      open={open}
      onOpenChange={onOpenChange}
      openLabel={openLabel}
      closeLabel={closeLabel}
      tint="#c5a77d"
      paper="#fffdf9"
      background="transparent"
      height="clamp(440px, 66svh, 620px)"
      coverContent={
        <div className="folder-couture-cover">
          <div className="folder-couture-frame">
            <svg
              className="folder-couture-floral"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 106 C18 72, 34 42, 74 14"
                stroke="#7c8771"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M20 76 C6 68, 8 52, 22 54 C28 62, 27 71, 20 76Z"
                fill="#9aa68e"
                fillOpacity="0.55"
                stroke="#6d7863"
                strokeWidth="1"
              />
              <path
                d="M42 46 C56 44, 66 32, 54 24 C44 29, 40 38, 42 46Z"
                fill="#9aa68e"
                fillOpacity="0.55"
                stroke="#6d7863"
                strokeWidth="1"
              />
              <circle cx="28" cy="48" r="10" fill="#e6b8b5" fillOpacity="0.82" />
              <circle cx="28" cy="48" r="4" fill="#c5a77d" />
              <circle cx="44" cy="24" r="7.5" fill="#edd0cd" fillOpacity="0.88" />
              <circle cx="44" cy="24" r="3" fill="#c5a77d" />
              <circle cx="16" cy="30" r="6" fill="#e6b8b5" fillOpacity="0.75" />
            </svg>

            <div className="folder-couture-left">
              <div className="folder-couture-arch">
                <img src={coverImage} alt={coverAlt} draggable={false} />
              </div>
              <p className="folder-couture-discover">{discoverCaption}</p>
            </div>

            <div className="folder-couture-right">
              <img
                src="/logo-layers/logo-exact-transparent.png"
                alt="THE CLOSET BY ARCHANA"
                className="folder-couture-logo"
                draggable={false}
              />
              <div className="folder-couture-brand">THE CLOSET</div>
              <div className="folder-couture-sub">BY ARCHANA</div>
              <div className="folder-couture-rule" />
              <div className="folder-couture-archive">
                {archiveLabelTop}
                <br />
                {archiveLabelBottom}
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
};

