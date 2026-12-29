import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK_CELLS } from '@/components/Logo';

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/** Social card: title on the left, the dot mark filling the right edge. */
export async function shareImage(title: string, detail: string) {
  // Funnel Display, SIL Open Font License. next/og cannot read the woff2 from next/font.
  const font = await readFile(join(process.cwd(), 'src/assets/funnel-display-600.ttf'));

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        padding: 72,
        justifyContent: 'space-between',
        background: '#2337ff',
        color: '#ffffff',
        fontFamily: 'Funnel Display',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 640,
        }}
      >
        <div style={{ fontSize: 36 }}>heyomyui</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{ fontSize: title.length > 24 ? 72 : 92, lineHeight: 1.05, letterSpacing: -3 }}
          >
            {title}
          </div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.4 }}>{detail}</div>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignContent: 'center',
          width: 366,
          gap: 30,
        }}
      >
        {MARK_CELLS.map((lit, index) => (
          <div
            key={index}
            style={{
              width: 100,
              height: 100,
              borderRadius: 25,
              background: lit ? '#ffffff' : 'rgba(255, 255, 255, 0.2)',
            }}
          />
        ))}
      </div>
    </div>,
    { ...SHARE_IMAGE_SIZE, fonts: [{ name: 'Funnel Display', data: font, weight: 600 }] },
  );
}
