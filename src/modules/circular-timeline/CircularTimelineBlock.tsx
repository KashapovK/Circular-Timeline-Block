import React, { useState } from 'react';
import type { TimelineData } from './types';
import './circularTimeline.scss';

interface Props {
  sliders: TimelineData[];
}

const CircularTimelineBlock: React.FC<Props> = ({ sliders }) => {
  const [activeIndexes, setActiveIndexes] = useState<number[]>(sliders.map(() => 0));
  const [isRotating, setIsRotating] = useState(false);

  const triggerRotation = () => {
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 700);
  };

  const handlePrev = (sliderIdx: number) => {
    triggerRotation();
    setActiveIndexes((prev: number[]) =>
      prev.map((val: number, idx: number) =>
        idx === sliderIdx
          ? (val - 1 + sliders[sliderIdx].segments.length) % sliders[sliderIdx].segments.length
          : val
      )
    );
  };
  const handleNext = (sliderIdx: number) => {
    triggerRotation();
    setActiveIndexes((prev: number[]) =>
      prev.map((val: number, idx: number) =>
        idx === sliderIdx
          ? (val + 1) % sliders[sliderIdx].segments.length
          : val
      )
    );
  };
  const handleDot = (sliderIdx: number, segIdx: number) => {
    triggerRotation();
    setActiveIndexes((prev: number[]) =>
      prev.map((val: number, idx: number) =>
        idx === sliderIdx ? segIdx : val
      )
    );
  };

  return (
    <section className="timeline-block">
      <div className="timeline-header">
        <h2 className="timeline-title">Исторические даты</h2>
      </div>
      <div className="timeline-main-row">
        <div className="timeline-circle-area">
          <div
            className={`timeline-circle${isRotating ? ' rotating' : ''}`}
            style={{ 
              position: 'absolute', 
              width: window.innerWidth <= 600 ? 280 : 530, 
              height: window.innerWidth <= 600 ? 280 : 530,
              transition: 'transform 0.7s cubic-bezier(0.77,0,0.18,1)',
              transform: `rotate(${-activeIndexes[0] * (360 / sliders[0].segments.length) * 0.1}deg)`
            }}
          >
            {/* Точки пагинации на большом круге */}
            <div className="timeline-pagination-circle">
              {(() => {
                const isMobile = window.innerWidth <= 600;
                const size = isMobile ? 280 : 530;
                const center = size / 2;
                const paginationRadius = center - (isMobile ? 40 : 80); // Размещаем ближе к центру
                return sliders[0].segments.map((_: any, i: number) => {
                  const angle = (360 / sliders[0].segments.length) * i - 90;
                  const rad = (angle * Math.PI) / 180;
                  const left = center + paginationRadius * Math.cos(rad);
                  const top = center + paginationRadius * Math.sin(rad);
                  const isActive = i === activeIndexes[0];
                  
                  return (
                    <div
                      key={i}
                      className={`timeline-pagination-circle-dot${isActive ? ' active' : ''}`}
                      style={{ left: left + 'px', top: top + 'px' }}
                      onClick={() => handleDot(0, i)}
                    >
                      {isActive && <span className="timeline-pagination-circle-number">{i + 1}</span>}
                    </div>
                  );
                });
              })()}
            </div>
            
            {/* Вращающийся слой с точками/кругами */}
            <div
              className="timeline-points-rotator"
              style={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                left: 0,
                top: 0,
                transition: 'transform 0.7s cubic-bezier(0.77,0,0.18,1)',
                transform: `rotate(${-activeIndexes[0] * (360 / sliders[0].segments.length)}deg)`
              }}
            >
              {(() => {
                const size = 530;
                const center = size / 2;
                const radius = center - 40;
                const labelRadius = center - 10;
                const activeIdx = activeIndexes[0];
                return sliders[0].segments.map((segment, idx, arr) => {
                  const angle = (360 / arr.length) * idx - 90;
                  const rad = (angle * Math.PI) / 180;
                  const left = center + radius * Math.cos(rad);
                  const top = center + radius * Math.sin(rad);
                  const labelLeft = center + labelRadius * Math.cos(rad);
                  const labelTop = center + labelRadius * Math.sin(rad) - 10;
                  // Для активного индекса — точка становится кругом с цифрой и подписью
                  if (idx === activeIdx) {
                    return (
                      <React.Fragment key={segment.id}>
                        <div
                          className="timeline-point"
                          style={{ left: left + 'px', top: top + 'px' }}
                        >
                          <span className="timeline-point-number">{segment.number}</span>
                        </div>
                        <span
                          className="timeline-circle-label"
                          style={{ left: labelLeft + 'px', top: labelTop + 'px' }}
                        >
                          {segment.label}
                        </span>
                      </React.Fragment>
                    );
                  } else {
                    return (
                      <span
                        key={segment.id}
                        className="timeline-dot"
                        style={{ left: left + 'px', top: top + 'px' }}
                      />
                    );
                  }
                });
              })()}
            </div>
          </div>
          <div className="timeline-years-center">
            <span className="timeline-year timeline-year--start">2015</span>
            <span className="timeline-year timeline-year--end">2022</span>
          </div>
        </div>
      </div>
      {sliders.length > 0 && sliders[0].segments.length > 0 && (
        <>
          <div className="timeline-events-row">
            {Array.from({ length: 3 }).map((_, i) => {
              const segIdx = (activeIndexes[0] + i) % sliders[0].segments.length;
              const segment = sliders[0].segments[segIdx];
              const event = segment.events[0];
              return (
                <div className="timeline-event" key={segment.id}>
                  <div className="timeline-event-year">{segment.number}</div>
                  <div className="timeline-event-title">{segment.label}</div>
                  <div className="timeline-event-description">{event?.title}</div>
                  <div className="timeline-event-description timeline-event-description--secondary">{event?.description}</div>
                </div>
              );
            })}
          </div>
          <div className="timeline-pagination">
            <span className="timeline-pagination-label">
              {String(activeIndexes[0] + 1).padStart(2, '0')}/{String(sliders[0].segments.length).padStart(2, '0')}
            </span>
            <button className="timeline-pagination-arrow prev" onClick={() => handlePrev(0)}>&lt;</button>
            <button className="timeline-pagination-arrow next" onClick={() => handleNext(0)}>&gt;</button>
          </div>
        </>
      )}
    </section>
  );
};

export default CircularTimelineBlock;
