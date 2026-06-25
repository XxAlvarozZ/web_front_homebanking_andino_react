export default function Logo({
  size = 44,
  wordmark = true,
  variant = 'dark',
  subtitle = 'BANCA POR INTERNET',
}) {
  const textColor = variant === 'light' ? '#ffffff' : '#FF6600'
  const subColor = variant === 'light' ? 'rgba(255,255,255,.85)' : '#6b6b7b'
  const nameSize = Math.round(size * 0.5)
  const subSize = Math.max(9, Math.round(size * 0.23))

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Tarjeta Cencosud"
        role="img"
      >
        <circle cx="24" cy="24" r="23" fill="#FF6600" />
        <path
          d="M33 16.5C30.5 13.5 27 12 23.5 12C16.5 12 11 17.8 11 24C11 30.2 16.5 36 23.5 36C27 36 30.5 34.5 33 31.5L29 28.5C27.5 30.2 25.7 31 23.5 31C19.4 31 16 27.9 16 24C16 20.1 19.4 17 23.5 17C25.7 17 27.5 17.8 29 19.5L33 16.5Z"
          fill="#ffffff"
        />
      </svg>

      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontSize: subSize * 0.9, fontWeight: 700, color: textColor, letterSpacing: '0.5px' }}>
            Tarjeta
          </span>
          <span style={{ fontWeight: 900, fontSize: nameSize, color: textColor, letterSpacing: '-0.5px' }}>
            cencosud
          </span>
          {subtitle && (
            <span style={{ fontSize: subSize, fontWeight: 700, color: subColor, letterSpacing: '1.2px' }}>
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  )
}