import React from 'react';

function VerticalYouTubeVideo({ videoId, title }) {
    const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&controls=1&loop=1&playlist=${videoId}`;

    return (
        <div className="col-md-4 col-sm-6">
            <div
                className="position-relative shadow rounded-3 overflow-hidden bg-white"
                style={{
                    aspectRatio: '315 / 560',
                    maxHeight: '560px',
                    minHeight: '500px',
                    backgroundColor: '#fff',
                }}
            >
                <iframe
                    src={embedSrc}
                    title={title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                    loading="eager"
                    referrerPolicy="strict-origin-when-cross-origin"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        border: 0,
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: 0,
                        padding: '0.75rem 1rem',
                        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.42), transparent)',
                        color: '#fff',
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        zIndex: 1,
                    }}
                >
                    {title}
                </div>
            </div>
        </div>
    );
}

export default VerticalYouTubeVideo;
