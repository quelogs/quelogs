import { ImageResponse } from 'next/og'

export const alt = 'Quelogs: practical software for everyday work'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        backgroundColor: '#f6f4ea',
        color: '#183e34',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '64px 72px',
        position: 'relative',
        width: '100%',
      }}
    >
      <div style={{ alignItems: 'center', display: 'flex', gap: 16 }}>
        <div
          style={{
            alignItems: 'center',
            backgroundColor: '#174e3f',
            borderRadius: 999,
            color: '#f8f6ec',
            display: 'flex',
            fontSize: 35,
            fontWeight: 700,
            height: 56,
            justifyContent: 'center',
            width: 56,
          }}
        >
          Q
        </div>
        <div style={{ fontSize: 30, fontWeight: 700 }}>Quelogs</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 82 }}>
        <div
          style={{
            color: '#39735c',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          PRACTICAL SOFTWARE FOR EVERYDAY WORK
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.08,
            marginTop: 18,
          }}
        >
          <div>Real problems.</div>
          <div>Working software.</div>
        </div>
        <div
          style={{
            color: '#53675e',
            fontSize: 24,
            marginTop: 24,
          }}
        >
          Marketing · Job search · Property leads
        </div>
      </div>

      <div
        style={{
          border: '1px solid #d5dccf',
          borderRadius: 999,
          height: 330,
          position: 'absolute',
          right: -112,
          top: 198,
          width: 330,
        }}
      />
    </div>,
    size,
  )
}
