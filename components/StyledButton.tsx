import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { label?: string };

export default function StyledButton({ label, ...rest }: Props) {
  return (
    <button {...rest} style={{ padding: '8px 12px', borderRadius: 6 }}>
      {label ?? rest.children}
    </button>
  );
}
