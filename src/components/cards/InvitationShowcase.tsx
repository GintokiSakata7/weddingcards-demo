import React, { useState } from 'react';
import { InvitationDesign } from '../../types';
import { Invitation3DStage } from '../card-3d/Invitation3DStage';
import { Invitation2DViewer } from '../card-2d/Invitation2DViewer';
import { PresentationToggle } from './PresentationToggle';

interface InvitationShowcaseProps {
  design: InvitationDesign;
  initialMode?: '3d' | '2d';
  compact?: boolean;
}

export const InvitationShowcase: React.FC<InvitationShowcaseProps> = ({
  design,
  initialMode = '3d',
  compact = false,
}) => {
  const [mode, setMode] = useState<'3d' | '2d'>(initialMode);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PresentationToggle mode={mode} onChange={setMode} />
        <div className="flex items-center gap-2 text-[10.5px] tracking-[0.15em] text-[#6B6258] uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B8924C]" />
          <span>{design.productAvailability}</span>
          <span>·</span>
          <span>{design.cardFormat}</span>
        </div>
      </div>

      {mode === '3d' ? (
        <Invitation3DStage design={design} compact={compact} />
      ) : (
        <Invitation2DViewer design={design} compact={compact} />
      )}
    </div>
  );
};
