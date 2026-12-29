function parseVTT(vttText) {
    const lines = vttText.split('\n');
    const parsed = [];
    let cue = {};
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        if (line.includes('-->')) {
            const [start, end] = line.split('-->').map(s => s.trim());
            cue.start = toSeconds(start);
            cue.end = toSeconds(end);
        } else if (cue.start !== undefined) {
            cue.text = line;
            parsed.push(cue);
            cue = {};
        }
    }
    return parsed;
}

function enablePlayerExtensions(player) {
    const Button = videojs.getComponent('Button');
    class FullscreenContainerToggle extends Button {
        constructor(player, options) {
            super(player, options);
            this.controlText('Enter Fullscreen');
            this.addClass('vjs-fullscreen-control');
            this.addClass('vjs-custom-fullscreen-control');
            this.setAttribute('data-parent-id', player.el().parentElement.id)
            document.addEventListener('fullscreenchange', () => this.updateIcon());
        }

        handleClick() {
            const parent_id = this.el().getAttribute('data-parent-id');
            const container = document.getElementById(parent_id);
            if (!document.fullscreenElement) {
                container.requestFullscreen();
                container.classList.add('vjs-fullscreen-enabled');
                container.addEventListener('fullscreenchange', onFullscreenChange);
                container.addEventListener('webkitfullscreenchange', onFullscreenChange);
            } else {
                document.exitFullscreen();
                container.classList.remove('vjs-fullscreen-enabled');
            }
        }

        updateIcon() {
            const parent_id = this.el().getAttribute('data-parent-id');
            if (document.fullscreenElement === document.getElementById(parent_id)) {
                this.addClass('vjs-exit');
                this.controlText('Exit Fullscreen');
            } else {
              this.removeClass('vjs-exit');
              this.controlText('Enter Fullscreen');
            }
        }
    }


    class TranscriptToggleButton extends Button {
        constructor(player, options) {
            super(player, options);
            this.controlText('Hide Transcript');
            this.addClass('vjs-transcript-toggle-control');
            this.addClass('vjs-icon-captions'); // You can replace with a custom icon if you prefer

            this.setAttribute('data-parent-id', player.el().parentElement.id);

            // Initial state
            this.transcriptVisible = true;
        }

        handleClick() {
            const parentId = this.el().getAttribute('data-parent-id');
            const container = document.getElementById(parentId);
            const transcript = container.querySelector('.ci-transcript');

            if (!transcript) return;

            this.transcriptVisible = !this.transcriptVisible;

            if (this.transcriptVisible) {
                transcript.style.display = 'block';
                container.classList.remove('no-transcript');
                this.controlText('Hide Transcript');
            } else {
                transcript.style.display = 'none';
                container.classList.add('no-transcript');
                this.controlText('Show Transcript');
            }
        }
    }

    videojs.registerPlugin('transcriptToggle', function () {
        videojs.registerComponent('TranscriptToggleButton', TranscriptToggleButton);
        player.ready(() => {
            player.getChild('controlBar').addChild('TranscriptToggleButton', {}, player.controlBar.children_.length - 1);
        });
    });

    videojs.registerPlugin('containerFullscreenToggle', function () {
        videojs.registerComponent('FullscreenContainerToggle', FullscreenContainerToggle);
            player.ready(() => {
                player.getChild('controlBar').addChild('FullscreenContainerToggle', {}, player.controlBar.children_.length - 1);
        });
    });

    function onFullscreenChange() {
        if (document.fullscreenElement) {
            // Entered fullscreen
            console.log('Entered fullscreen:', document.fullscreenElement);
        } else {
            // Exited fullscreen
            console.log('Exited fullscreen');
            this.classList.remove('vjs-fullscreen-enabled');
        }
    }
}

function toSeconds(timeStr) {
    const parts = timeStr.split(':');
    const [h, m, s] = parts.map(p => parseFloat(p.replace(',', '.')));
    return h * 3600 + m * 60 + s;
}

function decodeEntities(str) {
  return new DOMParser()
    .parseFromString(str, "text/html")
    .documentElement.textContent;
}

var ci_youtube_player = {
    videos: [],
    video_render_tries: 0,
    transcript_render_tries: 0,
    init_retries: 0,

    init: function() {
        console.log("Initializing ci_youtube_player...");
        ci_youtube_player.transcript_render_tries = 0;
        ci_youtube_player.video_render_tries = 0;
        ci_youtube_player.init_retries = 0;
        this.run_init();
    },

    run_init: function() {
        try {
            let ci_video_wrappers = document.querySelectorAll('.ci-youtube-player');
            for (let ci_video_wrapper of ci_video_wrappers) {
                let ci_video = ci_video_wrapper.querySelector('video');
                let ci_video_id = ci_video?.getAttribute('data-video-id');
                if (!ci_video_id) {
                    console.warn('Video ID not found for element');
                    continue;
                }

                // If the player was previously instantiated, dispose it first
                let ci_player = ci_youtube_player.videos[ci_video_id]?.player;
                if (ci_player) {
                    if (!ci_player.isDisposed()){
                        ci_player.dispose();
                    }
                    /*let new_video_element = document.createElement('video');
                    new_video_element.id = player.element.id;
                    new_videl_element.classList = player.element.classList;
                    wrapper.insertBefore(new_video_element, wrapper.firstChild);*/
                    /*player.src({
                        type: "video/youtube",
                        src: `https://www.youtube.com/watch?v=${video_id}`
                    });
                    player.load();
                    player.play();*/
                } 
                ci_player = this.render_player(ci_video.id, ci_video_id);
                let ci_transcript = this.render_transcript(ci_player, ci_video_wrapper, ci_video_id);
                ci_youtube_player.videos[ci_video_id] = {
                    id: ci_video_id,
                    element: ci_video, 
                    player: ci_player,
                    transcript: ci_transcript,
                };
            }
        } catch (e) {
            console.error('Error in run_init:', e);
            if(ci_youtube_player.init_retries > 10) {
                console.error('Max retries reached for init');
                return;
            } else {
                ci_youtube_player.init_retries++;
                setTimeout(() => ci_youtube_player.run_init(), 300*(ci_youtube_player.init_retries*0.5 + 1));
            }
        }
    },

    render_player: function(element_id, video_id) {
        const player = videojs(element_id, {
            techOrder: ['youtube'],
            sources: [{
                type: "video/youtube",
                src: `https://www.youtube.com/watch?v=${video_id}`
            }],
            playbackRates: [1, 1.5, 2, 2.5],
            youtube: {
                modestbranding: 1,
                rel: 0,
                iv_load_policy: 3
            },
            restoreEl: true,
        });
        
        player.on('error', () => {
            const error = player.error();
            console.error('Video.js error:', error);
            // custom handling here, e.g. show fallback UI
            if (ci_youtube_player.video_render_tries > 3) {
                console.error('Max retries reached for video:', video_id);
                return;
            }
            setTimeout(() => {
                ci_youtube_player.video_render_tries++;
                if (!video_id || !element_id) {
                    ci_youtube_player.init();
                } else {
                    ci_youtube_player.render_player(element_id, video_id);
                }
            }, 300*(ci_youtube_player.video_render_tries*0.5 + 1));
        });

        enablePlayerExtensions(player);
        player.containerFullscreenToggle(); // Activate plugin
        player.transcriptToggle();
        return player;
    },

    render_transcript: function(player, wrapper, video_id) {
        const AWS_BUCKET_NAME = 'cypher-hosted-files'
        const transcript_url = `https://${AWS_BUCKET_NAME}.s3.eu-west-1.amazonaws.com/transcripts/${video_id}.vtt`; // Replace with your actual VTT URL
        let transcriptEl = wrapper.querySelector('.ci-transcript');
        let cues = [];
        fetch(transcript_url)
            .then(res => {
                if (!res.ok) {
                    console.error('Transcript fetch failed:', res.status, res.statusText);
                    //throw new Error('Transcript fetch failed');
                    wrapper.classList.add('no-transcript');
                    transcriptEl.style.display = 'none';
                }
                return res.text();
            })
            .then(parseVTT)
            .then(parsedCues => {
                cues = parsedCues;
                transcriptEl.innerHTML = '';
                cues.forEach((cue, index) => {
                    const div = document.createElement('div');
                    div.className = 'cue';
                    div.textContent = decodeEntities(cue.text);
                    div.dataset.start = cue.start;
                    div.addEventListener('click', () => {
                        player.currentTime(parseFloat(cue.start));
                    });
                    transcriptEl.appendChild(div);
                });
            })
            .catch(err => {
                if(this.transcript_render_tries < 3) {
                    console.warn('Retrying transcript fetch...', err);
                    this.transcript_render_tries++;
                    setTimeout(() => {
                        this.render_transcript(player, wrapper, video_id);
                    }, 1000);
                } else {
                    console.error('Transcript fetch failed:', res.status, res.statusText);
                    //throw new Error('Transcript fetch failed');
                    wrapper.classList.add('no-transcript');
                    transcriptEl.style.display = 'none';
                }
            });
        // Highlight transcript cues in sync
        player.on('timeupdate', () => {
            const currentTime = player.currentTime();
            const cueDivs = wrapper.querySelectorAll('.cue');
            cues.forEach((cue, i) => {
                const div = cueDivs[i];
                if (currentTime >= cue.start && currentTime <= cue.end) {
                    div.classList.add('active');
                    div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else {
                    div.classList.remove('active');
                }
            });
        });
    },

}

