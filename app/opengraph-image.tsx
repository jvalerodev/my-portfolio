import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Jesús Valero — Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const portraitBuffer = await readFile(
    path.join(process.cwd(), 'public', 'img', 'jesus-valero-ghibli.jpg')
  );
  const portraitSrc = `data:image/jpeg;base64,${portraitBuffer.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#E3DDD1',
        padding: '38px 46px',
        fontFamily: 'sans-serif',
        color: '#1C1A17'
      }}
    >
      {/* Folder Tabs Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          paddingLeft: 14,
          paddingRight: 14
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#F8F4EC',
              border: '2px solid #D5CCB9',
              borderBottom: 'none',
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              padding: '10px 22px',
              fontSize: 16,
              fontWeight: 700,
              borderTop: '3px solid #965B1C'
            }}
          >
            01 Cover
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#EFE2CA',
              color: '#4A3519',
              border: '2px solid #D5CCB9',
              borderBottom: 'none',
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              padding: '8px 18px',
              fontSize: 15,
              fontWeight: 600
            }}
          >
            02 What I Do
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#DFE5D8',
              color: '#283827',
              border: '2px solid #D5CCB9',
              borderBottom: 'none',
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              padding: '8px 18px',
              fontSize: 15,
              fontWeight: 600
            }}
          >
            03 About
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#EFE9DC',
            border: '2px solid #D5CCB9',
            borderBottom: 'none',
            borderTopLeftRadius: 14,
            borderTopRightRadius: 14,
            padding: '8px 18px',
            fontSize: 14,
            letterSpacing: 2,
            color: '#655E53'
          }}
        >
          JVALERO.DEV
        </div>
      </div>

      {/* Main Archival Folder Sheet */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#F8F4EC',
          border: '2px solid #D5CCB9',
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          borderTopRightRadius: 24,
          padding: '38px 46px',
          boxShadow: '0 18px 36px rgba(45, 36, 24, 0.16)'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '62%',
            gap: 18
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 16,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: '#655E53'
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: '#15803D'
              }}
            />
            Software Engineer
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -1.5
            }}
          >
            <span>Jesús Valero</span>
            <span style={{ color: '#965B1C', fontSize: 40, marginTop: 8 }}>
              Software, Automations & AI Agents.
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 8
            }}
          >
            {['Full-Stack Web', 'AI Agents', 'Automations'].map((pill) => (
              <div
                key={pill}
                style={{
                  display: 'flex',
                  backgroundColor: '#FDFBF7',
                  border: '1.5px solid #DDD5C5',
                  borderRadius: 999,
                  padding: '8px 18px',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#1C1A17'
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>

        {/* Framed Studio Ghibli Portrait */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#FDFBF7',
            border: '2px solid #DDD5C5',
            borderRadius: 18,
            padding: 12,
            boxShadow: '0 14px 28px rgba(28, 26, 23, 0.14)'
          }}
        >
          {/* oxlint-disable-next-line nextjs/no-img-element */}
          <img
            src={portraitSrc}
            alt={alt}
            width={290}
            height={362}
            style={{
              width: 290,
              height: 362,
              objectFit: 'cover',
              objectPosition: 'top',
              borderRadius: 10
            }}
          />
        </div>
      </div>
    </div>,
    { ...size }
  );
}
