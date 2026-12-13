import Button from './Button'
import { WhatsAppIcon } from './BrandIcons'
import { whatsappLink } from '../../utils/whatsapp'

/** Reusable WhatsApp CTA with a context-specific prefilled message. */
export default function WhatsAppButton({ context = 'general', message, label = 'Chat on WhatsApp', size = 'md', className = '', ...props }) {
  return (
    <Button
      href={whatsappLink({ context, message })}
      variant="whatsapp"
      size={size}
      className={className}
      aria-label={`${label} (opens WhatsApp in a new tab)`}
      {...props}
    >
      <WhatsAppIcon className="size-5" />
      {label}
    </Button>
  )
}
