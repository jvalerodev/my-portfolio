import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E3DDD1',
        padding: 20,
        fontFamily: 'sans-serif'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%'
        }}
      >
        {/* Top Honey-Amber Folder Tab */}
        <div
          style={{
            display: 'flex',
            width: 68,
            height: 22,
            backgroundColor: '#E5B874',
            borderTopLeftRadius: 14,
            borderTopRightRadius: 14,
            marginLeft: 8
          }}
        />
        {/* Espresso Archival Folder Body */}
        <div
          style={{
            display: 'flex',
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1C1A17',
            borderRadius: 24,
            borderTopLeftRadius: 10,
            color: '#F8F4EC',
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: -3,
            boxShadow: '0 8px 18px rgba(28, 26, 23, 0.25)'
          }}
        >
          JV
        </div>
      </div>
    </div>,
    { ...size }
  );
}
