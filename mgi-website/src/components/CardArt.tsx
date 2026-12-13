import type { CSSProperties } from 'react';
import { seed, type Project } from '@/lib/content';
import { Aperture } from './Aperture';

// The designed "frame" a project shows until real stills or clips are added.
// One treatment per category, varied per project by a hash of its slug.
export function CardArt({ project }: { project: Project }) {
  const a = seed(project.slug);
  const b = seed(`${project.slug}:b`);
  const c = seed(`${project.slug}:c`);
  const word = project.client.split(/[·—]/)[0].trim().toUpperCase();
  const words = word.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  const style = {
    '--a': a.toFixed(3),
    '--b': b.toFixed(3),
    '--c': c.toFixed(3),
    // The client name is fitted to the frame width (see .art-word), so it reads as a title card, never a cropped fragment.
    '--len': Math.max(longest, 5),
    '--lines': words.length,
    '--total': Math.max(word.length, 8),
  } as CSSProperties;

  if (project.video || project.poster) {
    return (
      <div className="art art-media" aria-hidden="true">
        {project.video ? (
          <video src={project.video} poster={project.poster} muted loop playsInline autoPlay preload="metadata" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.poster} alt="" loading="lazy" decoding="async" />
        )}
      </div>
    );
  }

  switch (project.category) {
    case 'live': {
      const pgm = Math.floor(a * 4);
      return (
        <div className="art art-live" style={style} aria-hidden="true">
          <div className="mcv">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`mcv-cam${i === pgm ? ' is-pgm' : ''}`} style={{ ['--i' as string]: i }}>
                <em>{i === pgm ? 'PGM' : `CAM ${i + 1}`}</em>
              </span>
            ))}
          </div>
          <span className="live-pill">LIVE</span>
          <span className="lower-third">
            <b>LIVE</b>
            <span>{project.client}</span>
          </span>
        </div>
      );
    }
    case 'event':
      return (
        <div className={`art art-event ${(project.look ?? (c > 0.4 ? 'spot' : 'beams')) === 'spot' ? 'v-spot' : 'v-beams'}`} style={style} aria-hidden="true">
          <span className="beams" />
          <span className="spot" />
          <span className="haze" />
          <span className="art-word">{words.map((w, i) => <span key={i}>{w}</span>)}</span>
          <span className="crowd" />
        </div>
      );
    case 'backstage': {
      const pick = Math.floor(b * 6);
      return (
        <div className="art art-backstage" style={style} aria-hidden="true">
          <div className="sheet">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={`sheet-frame${i === pick ? ' is-pick' : ''}`}>
                <Aperture className="sheet-ap" stroke="currentColor" width={3} />
                <em>{String(i + 12 + Math.floor(c * 20)).padStart(2, '0')}A</em>
              </span>
            ))}
          </div>
        </div>
      );
    }
    default:
      return (
        <div className={`art art-commercial v-${project.look ?? ['flare', 'sun', 'slit'][Math.floor(c * 3)]}`} style={style} aria-hidden="true">
          <span className="art-word">{words.map((w, i) => <span key={i}>{w}</span>)}</span>
          <span className="bloom" />
          <span className="flare" />
          <span className="sun" />
          <span className="slit" />
          <span className="letterbox" />
        </div>
      );
  }
}
