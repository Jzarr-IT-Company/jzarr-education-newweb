import React from 'react'
import LazyVideo from '../LazyVideoCOmpo/LazyVideoCOmpo';
import VerticalYouTubeVideo from '../VerticalYouTubeVideo/VerticalYouTubeVideo';

function ReviewsCompoSplit() {
    const videoLinks = [
        { type: 'youtube', videoId: 'dt6tBvvZOrg', title: 'Success story video 1' },
        { type: 'youtube', videoId: 'cRffr-dIeQ0', title: 'Success story video 2' },
        "https://player.vimeo.com/video/1054523389",
        "https://player.vimeo.com/video/1054526599",
        "https://player.vimeo.com/video/1054526840",
        "https://player.vimeo.com/video/1026094597",
        "https://player.vimeo.com/video/1026094418",
        "https://player.vimeo.com/video/1026094732",
        "https://player.vimeo.com/video/1026094503",
        "https://player.vimeo.com/video/1026094443",
        "https://player.vimeo.com/video/1026094570",
        "https://player.vimeo.com/video/1026094687",
        "https://player.vimeo.com/video/1026094656",
        "https://player.vimeo.com/video/1026094623",
        "https://player.vimeo.com/video/1026094532",
        "https://player.vimeo.com/video/1026113212"
    ];

    return (
        <>
            {videoLinks.map((item, index) => (
                item.type === 'youtube' ? (
                    <VerticalYouTubeVideo
                        key={`${item.videoId}-${index}`}
                        videoId={item.videoId}
                        title={item.title}
                    />
                ) : (
                    <LazyVideo key={index} videoLink={item} index={index} />
                )
            ))}
        </>
    )
}

export default ReviewsCompoSplit
