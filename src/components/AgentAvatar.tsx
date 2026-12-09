import React, { useState } from 'react';
import { Camera } from 'lucide-react';

export interface AgentAvatarProps {
  name: string;
  avatarUrl?: string;
  initials?: string;
  placeholderLabel?: string;
  photoBadgeText?: string;
  variant?: 'sector' | 'referral' | 'director';
  size?: 'md' | 'lg';
}

export const AgentAvatar: React.FC<AgentAvatarProps> = ({
  name,
  avatarUrl,
  initials,
  placeholderLabel,
  photoBadgeText = 'Foto ASS',
  variant = 'sector',
  size = 'md',
}) => {
  const [imgError, setImgError] = useState(false);

  const derivedInitials =
    initials ||
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

  const showImage = Boolean(avatarUrl && avatarUrl.trim() && !imgError);

  const sizeClass =
    size === 'lg' ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-20 h-20 sm:w-24 sm:h-24';

  const ringClass =
    variant === 'referral'
      ? 'border-emerald-200 ring-4 ring-emerald-50 bg-gradient-to-br from-emerald-50 via-white to-sky-50 text-emerald-900'
      : variant === 'director'
      ? 'border-sky-300 ring-4 ring-sky-100 bg-gradient-to-br from-[#054aab] via-sky-800 to-sky-700 text-white'
      : 'border-sky-200 ring-4 ring-sky-50 bg-gradient-to-br from-sky-100/80 via-white to-blue-50 text-[#054aab]';

  const badgeClass =
    variant === 'referral'
      ? 'bg-emerald-700 text-white border-white'
      : 'bg-[#054aab] text-white border-white';

  return (
    <div
      className="relative shrink-0"
      title={showImage ? `Foto de perfil de ${name}` : placeholderLabel || `Espacio para foto de ${name}`}
    >
      <div
        className={`${sizeClass} rounded-full overflow-hidden border-2 shadow-xs flex flex-col items-center justify-center relative select-none ${ringClass}`}
      >
        {showImage ? (
          <img
            src={avatarUrl}
            alt={`Foto de perfil de ${name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-1">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight leading-none">
              {derivedInitials}
            </span>
            <span
              className={`text-[9px] font-semibold uppercase tracking-wider mt-1 leading-none ${
                variant === 'director' ? 'text-sky-100' : 'text-slate-700'
              }`}
            >
              {photoBadgeText}
            </span>
          </div>
        )}
      </div>
      {!showImage && (
        <span
          className={`absolute bottom-0 right-0 w-7 h-7 rounded-full border-2 flex items-center justify-center shadow-xs ${badgeClass}`}
          aria-hidden="true"
        >
          <Camera className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );
};
