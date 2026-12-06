/**
 * A drawn kraft pouch, for the rice showcase until a real pack photograph is
 * set (`home.rice.image` in content.js). It is a drawing, not a product shot.
 */
export default function PouchMock({ name, weight, className = '' }) {
  return (
    <svg viewBox="0 0 240 340" role="img" aria-label={`Drawing of a kraft paper rice pouch: ${name}, ${weight}`} className={className}>
      <ellipse cx="120" cy="326" rx="86" ry="9" fill="#1F3B2D" opacity="0.16" />
      <path d="M42 14H198L214 40V318Q214 326 206 326H34Q26 326 26 318V40Z" fill="#C9A877" />
      <path d="M26 40H214" stroke="#B3925F" strokeWidth="2" />
      <path d="M42 14H198L214 40H26Z" fill="#B8975F" />
      <circle cx="120" cy="86" r="26" fill="#1F3B2D" />
      <circle cx="120" cy="86" r="21" fill="none" stroke="#E0B356" strokeWidth="1.5" />
      <text x="120" y="92" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="17" fontWeight="500" fill="#F4EFE4">KVI</text>
      <text x="120" y="146" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="19" fontWeight="500" fill="#1F3B2D">{name}</text>
      <rect x="62" y="166" width="116" height="92" rx="6" fill="#E9DCC0" />
      <rect x="62" y="166" width="116" height="92" rx="6" fill="none" stroke="#B3925F" strokeWidth="1.5" />
      <text x="120" y="296" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="500" fill="#1F3B2D">{weight}</text>
    </svg>
  )
}
