import { ImageResponse } from 'next/og';
import { PROFILE } from '@/content/portfolio';

export const alt = `${PROFILE.name} — ${PROFILE.role} @ ${PROFILE.company}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const TAGS = [
  'Harness & Context Eng.',
  'MCP · Tools · Skills',
  'Next.js · TypeScript',
  'C# / .NET · Kotlin',
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#08090B',
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.045), transparent 62%)',
          padding: '48px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#0E1014',
            border: '1px solid #1B1F27',
            borderRadius: '18px',
            padding: '52px 56px',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* Top metadata rail */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#34A882',
                }}
              />
              <span
                style={{
                  fontSize: '20px',
                  color: '#A1A8B6',
                  letterSpacing: '-0.01em',
                }}
              >
                {PROFILE.location.display.pt}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '7px 14px',
                borderRadius: '8px',
                backgroundColor: '#111419',
                border: '1px solid #222732',
                color: '#7A8293',
                fontSize: '16px',
                fontFamily: 'monospace',
              }}
            >
              /llms.txt
            </div>
          </div>

          {/* Center identity block */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            <div
              style={{
                fontSize: '66px',
                fontWeight: 600,
                color: '#F2F4F7',
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
              }}
            >
              {PROFILE.name}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '30px',
                color: '#A1A8B6',
                letterSpacing: '-0.015em',
              }}
            >
              <span style={{ color: '#34A882', fontWeight: 500 }}>
                {PROFILE.role}
              </span>
              <span style={{ color: '#2A303C' }}>@</span>
              <span style={{ color: '#F2F4F7', fontWeight: 500 }}>
                {PROFILE.company}
              </span>
            </div>

            <div
              style={{
                fontSize: '22px',
                color: '#7A8293',
                lineHeight: 1.45,
                maxWidth: '900px',
              }}
            >
              Produtos web e sistemas orientados a IA — orquestração de agentes,
              integrações externas e engenharia full-stack em produção.
            </div>
          </div>

          {/* Footer tags & handle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '24px',
              borderTop: '1px solid #1B1F27',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              {TAGS.map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    backgroundColor: '#14171D',
                    border: '1px solid #1B1F27',
                    color: '#A1A8B6',
                    fontSize: '15px',
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>

            <span
              style={{
                fontSize: '17px',
                color: '#7A8293',
                fontFamily: 'monospace',
              }}
            >
              github.com/brunotrindadefm
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
