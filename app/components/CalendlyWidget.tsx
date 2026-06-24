'use client';

import React from 'react';
import { InlineWidget } from 'react-calendly';

interface CalendlyWidgetProps {
  url: string;
}

export default function CalendlyWidget({ url }: CalendlyWidgetProps) {
  return (
    <div className="w-full min-h-[650px] border border-[#1f1f24] bg-[#0a0a0c]">
      <InlineWidget
        url={url}
        styles={{
          height: '650px',
          width: '100%',
        }}
        pageSettings={{
          backgroundColor: '030303',
          hideEventTypeDetails: false,
          hideLandingPageDetails: false,
          primaryColor: '0066ff',
          textColor: 'ffffff',
        }}
      />
    </div>
  );
}
