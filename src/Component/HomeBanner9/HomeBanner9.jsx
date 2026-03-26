import React from 'react';
import BuyAllCoursesButton from '../BuyAllCoursesBttn/BuyAllCoursesBttn';
import './HomeBanner9.css';

function HomeBanner9({ dealRef }) {
    const videoSrc = 'https://www.youtube-nocookie.com/embed/WVA37mGrEXk?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&controls=1';

    return (
        <section className="home-banner9" ref={dealRef}>
            <div className="container home-banner9__container">
                <div className="home-banner9__copy">
                    <p className="home-banner9__eyebrow">Featured training</p>
                    <h2 className="home-banner9__title">
                        Let My Proven FBA Accelerator System Build You a 7-Figure Amazon Business From Scratch.
                    </h2>
                    <p className="home-banner9__subtitle">
                        Over 10,000 students have used this system to launch and scale profitable Amazon brands.
                    </p>
                </div>

                <div className="home-banner9__video-shell">
                    <div className="home-banner9__video">
                        <iframe
                            src={videoSrc}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            loading="eager"
                        />
                    </div>
                </div>

                <div className="home-banner9__actions">
                    <BuyAllCoursesButton />
                    <a
                        className="home-banner9__watch"
                        href="https://www.youtube.com/watch?v=WVA37mGrEXk"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Watch on YouTube
                    </a>
                </div>
            </div>
        </section>
    );
}

export default HomeBanner9;
