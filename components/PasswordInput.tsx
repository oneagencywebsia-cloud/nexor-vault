'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { inputClass } from './AuthCard';

// Campo de contraseña con el botón del ojo para comprobar lo escrito.
export function PasswordInput({ className = '', ...props }: Omit<React.ComponentProps<'input'>, 'type' | 'ref'>) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  // Al enviar se vuelve a ocultar: el gestor de contraseñas del navegador lo
  // reconoce como contraseña y no queda a la vista mientras se comprueba.
  useEffect(() => {
    const input = ref.current;
    const form = input?.form;
    if (!input || !form) return;
    const hide = () => {
      input.type = 'password';
      setVisible(false);
    };
    form.addEventListener('submit', hide);
    return () => form.removeEventListener('submit', hide);
  }, []);

  return (
    <div className="relative">
      <input
        {...props}
        ref={ref}
        type={visible ? 'text' : 'password'}
        // Visible es un campo de texto: sin corrector ni autocorrección, que podrían enviarlo fuera.
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        className={`${inputClass} pr-14 ${className}`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        title={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl text-dim transition-colors hover:bg-surface-2 hover:text-purple"
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
