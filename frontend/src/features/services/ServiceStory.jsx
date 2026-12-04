import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './serviceStory.css';

gsap.registerPlugin(ScrollTrigger);

const stories = {
  facility: [
    ['Check the space', 'Identify high-use surfaces, shared areas and recurring tasks.'],
    ['Work through each zone', 'Match cleaning routines to how each part of the workplace is used.'],
    ['Review the finish', 'Check the space before handover and record anything that needs follow-up.'],
  ],
  digital: [
    ['Start with the camera', 'Choose equipment around the coverage your site needs.'],
    ['Look inside the system', 'Plan the lens, recording and network as parts of one installation.'],
    ['Bring the site into view', 'Check viewing angles, recording and access before handover.'],
  ],
};

export function ServiceStory({ theme, image }) {
  const section = useRef(null);
  const stage = useRef(null);
  const [comparison, setComparison] = useState(50);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    if (theme === 'pest') {
      media.add({ active: 'all', reducedMotion: '(prefers-reduced-motion: reduce)' }, ({ conditions }) => {
        const video = stage.current.querySelector('video');
        const playback = { progress: 0 };
        const syncFrame = () => {
          if (!Number.isFinite(video.duration) || video.seeking) return;
          const time = Math.max(0, video.duration - 1 / 30) * playback.progress;
          if (Math.abs(video.currentTime - time) >= 1 / 60) video.currentTime = time;
        };

        video.pause();
        video.controls = false;
        video.addEventListener('loadedmetadata', syncFrame);
        video.addEventListener('seeked', syncFrame);

        gsap.to(playback, {
          progress: 1,
          ease: 'none',
          onUpdate: syncFrame,
          scrollTrigger: {
            trigger: section.current,
            start: 0,
            end: 'bottom bottom',
            scrub: conditions.reducedMotion ? true : 0.2,
          },
        });

        return () => {
          video.removeEventListener('loadedmetadata', syncFrame);
          video.removeEventListener('seeked', syncFrame);
          video.controls = true;
        };
      }, section);

      return () => media.revert();
    }

    media.add('(min-width: 60rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray('.story-panel', section.current);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage.current,
          start: 'top top',
          end: '+=145%',
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      gsap.set(panels.slice(1), { opacity: 0, yPercent: 4 });
      panels.forEach((panel, index) => {
        if (index === panels.length - 1) return;
        const next = panels[index + 1];
        const beat = index + 0.35;
        timeline.to(panel, { opacity: 0, yPercent: -4, duration: 0.45 }, beat)
          .to(next, { opacity: 1, yPercent: 0, duration: 0.55 }, beat + 0.1);
        if (theme === 'facility' && index === 1) {
          timeline.fromTo(next.querySelector('.story-finish'), { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 0.65, ease: 'none' }, beat + 0.16);
        }
        if (theme === 'digital' && index === 0) {
          timeline.fromTo(next.querySelectorAll('.story-lens i'), { x: 0, opacity: 0 },
            { x: (_, element) => Number(element.dataset.offset), opacity: 1, duration: 0.5, stagger: 0.06 }, beat + 0.2);
        }
      });
      timeline.to({}, { duration: 0.4 });
    }, section);

    return () => media.revert();
  }, [theme]);

  if (theme === 'pest') {
    return (
      <section ref={section} id="pest-walkthrough" className="service-story story-pest" aria-label="Pest control video walkthrough">
        <div ref={stage} className="story-stage">
          <video src="/videos/pest-control.mp4" muted playsInline controls preload="auto"
            aria-label="Pest control walkthrough" />
        </div>
      </section>
    );
  }

  return (
    <section ref={section} className={'service-story story-' + theme} aria-label="Service walkthrough">
      <div ref={stage} className="story-stage">
        {stories[theme].map(([title, description], index) => (
          <div className={'story-panel story-panel-' + (index + 1)} key={title}>
            <div className="story-visual" aria-hidden="true">
              <img src={image} alt="" width="765" height="509" />
              {theme === 'facility' && index === 2 && (
                <img className="story-finish" src={image} alt="" width="765" height="509" />
              )}
              {theme === 'digital' && index === 1 && (
                <div className="story-lens">
                  <i data-offset="-54" /><i data-offset="0" /><i data-offset="54" />
                </div>
              )}
            </div>
            <div className="shell story-copy">
              <div><h2>{title}</h2><p>{description}</p></div>
            </div>
          </div>
        ))}
      </div>
      {theme === 'facility' && (
        <div className="shell story-compare">
          <h2>Compare the finish</h2>
          <p>Move the slider to compare two illustrative treatments of the same room.</p>
          <div className="story-compare-image" style={{ '--comparison': comparison + '%' }}>
            <img src={image} alt="" width="765" height="509" loading="lazy" />
            <img src={image} alt="" width="765" height="509" loading="lazy" />
            <div className="story-divider" aria-hidden="true" />
          </div>
          <label htmlFor="facility-comparison">Room comparison position</label>
          <input id="facility-comparison" type="range" min="0" max="100" value={comparison}
            onChange={(event) => setComparison(Number(event.target.value))} />
        </div>
      )}
    </section>
  );
}
