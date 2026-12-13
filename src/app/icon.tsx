import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          backgroundColor: '#08090B',
          border: '1px solid #2A303C',
          borderRadius: '7px',
          color: '#F2F4F7',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '-0.04em',
          fontFamily: 'sans-serif',
        }}
      >
        <span>BT</span>
        <div
          style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            width: '4px',
            height: '4px',
            borderRadius: '9999px',
            backgroundColor: '#34A882',
          }}
        />
      </div>
    ),
    { ...size },
  );
}
