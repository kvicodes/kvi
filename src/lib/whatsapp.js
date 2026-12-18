import { company } from '../data/company.js'

/** A wa.me link to KVI's WhatsApp number, with `message` pre-filled. */
export const whatsappLink = (message) =>
  `https://wa.me/${company.phoneE164.replace('+', '')}${message ? `?text=${encodeURIComponent(message)}` : ''}`
