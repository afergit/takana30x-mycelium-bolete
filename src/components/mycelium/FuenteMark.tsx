import { cn } from '@/lib/utils'

/**
 * Marcas de proveedores externos. Por la excepción de marcas de terceros del
 * brand-contract, cada marca conserva sus propios colores (solo el glifo, nunca el texto).
 */
const marcas: Record<string, React.ReactNode> = {
  gmail: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M3 6.5v11A1.5 1.5 0 0 0 4.5 19H7v-8.2l5 3.7V12L4.6 5.5A1 1 0 0 0 3 6.5Z" />
      <path fill="#34A853" d="M21 6.5v11a1.5 1.5 0 0 1-1.5 1.5H17v-8.2l-5 3.7V12l7.4-6.5A1 1 0 0 1 21 6.5Z" />
      <path fill="#EA4335" d="M7 10.8V6.2l5 3.8 5-3.8v4.6l-5 3.7-5-3.7Z" />
      <path fill="#FBBC04" d="M17 6.2 19.4 4.4A1 1 0 0 1 21 5.3v1.2L17 10.8V6.2Z" />
      <path fill="#C5221F" d="M7 6.2 4.6 4.4A1 1 0 0 0 3 5.3v1.2l4 4.3V6.2Z" />
    </svg>
  ),
  drive: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#0066DA" d="m3.4 17.6 1 1.8c.2.4.5.6.9.8l3.5-6H1.8c0 .4.1.8.3 1.2l1.3 2.2Z" />
      <path fill="#00AC47" d="M12 8.2 8.5 2.2c-.4.2-.7.5-.9.8L1.8 13c-.2.4-.3.8-.3 1.2h7.3L12 8.2Z" />
      <path fill="#EA4335" d="M19.6 20.2c.4-.2.7-.5.9-.8l.4-.7 2-3.4c.2-.4.3-.8.3-1.2h-7.1l1.5 3 2 3.1Z" />
      <path fill="#00832D" d="M12 8.2 15.5 2.2c-.4-.2-.8-.3-1.2-.3H9.7c-.4 0-.8.1-1.2.3L12 8.2Z" />
      <path fill="#2684FC" d="M15.2 14.2H8.8l-3.5 6c.4.2.8.3 1.2.3h11c.4 0 .8-.1 1.2-.3l-3.5-6Z" />
      <path fill="#FFBA00" d="m19.6 8.6-3.3-5.6c-.2-.4-.5-.6-.9-.8L12 8.2l3.2 6h7.3c0-.4-.1-.8-.3-1.2l-2.6-4.4Z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#25D366" />
      <path
        fill="#fff"
        d="M16.6 13.9c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.2-.3Z"
      />
    </svg>
  ),
  slack: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#E01E5A" d="M6.2 14.5a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5Z" />
      <path fill="#36C5F0" d="M9.2 6.2a2 2 0 1 1 2-2v2h-2Zm0 1a2 2 0 1 1 0 4h-5a2 2 0 1 1 0-4h5Z" />
      <path fill="#2EB67D" d="M17.8 9.2a2 2 0 1 1 2 2h-2v-2Zm-1 0a2 2 0 1 1-4 0v-5a2 2 0 1 1 4 0v5Z" />
      <path fill="#ECB22E" d="M14.8 17.8a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5Z" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#fff" stroke="#4285F4" strokeWidth="1.5" />
      <path fill="#4285F4" d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2H3V6Z" />
      <text x="12" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4285F4" fontFamily="Inter, sans-serif">
        31
      </text>
    </svg>
  ),
}

export function FuenteMark({ id, className }: { id: string; className?: string }) {
  return (
    <span
      className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#F6F2EB] p-1.5', className)}
    >
      <span className="size-full [&>svg]:size-full">{marcas[id]}</span>
    </span>
  )
}
