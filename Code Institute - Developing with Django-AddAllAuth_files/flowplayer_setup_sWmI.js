// Flowplayer setup
function flowplayerSetup(key, type, id, width, height, file, file_type, autostart, controlbar, image, caption, no_redirect, resource_id, vhcs, vhmp, recovery_source) {
    const o_file = file;

    try {
        file = window.atob(file);
    } catch(e) {
        console.log('not encoded');
    }

    // The no_redirect recursion passes the original source along, so its S3 URL never becomes the recovery source
    const source = recovery_source || { url: file, no_redirect: no_redirect ? true : false, file_type: file_type };

    if (no_redirect && window.navigator.onLine) {
        on_ready(function () {
            flowplayer_s3_url_request(file, function (s3_url) {
                flowplayerSetup(key, type, id, width, height, s3_url, file_type, autostart, controlbar, image, caption, false, resource_id, vhcs, vhmp, source);
            }, function (kind) {
                if (kind == 'not_ok') {
                    flowplayerSetup(key, type, id, width, height, o_file, file_type, autostart, controlbar, image, caption, false, resource_id, vhcs, vhmp, source);
                }
            });
        });
    } else {
        const name = file.split('?')[0].split('/').pop().replace(/_lmsauth_\w+/, '');
        let $elem;
        let player_element;

        if (type == 'audio') {
            player_element = document.getElementById("flowpa" + id);
            $elem = player_element.parentNode;
        } else if (type == 'video') {
            player_element = document.getElementById("flowpv" + id);
            $elem = player_element.parentNode;
            player_element.dataset.resourceId = resource_id;
        }

        // On the element itself, which an Excalibur router swap replaces; read by bind_recovery, also for the showVideo placeholder path
        if (!player_element.flowplayer_source) player_element.flowplayer_source = source;

        if (!hasClass($elem, "_processed")) {
            if (controlbar == "over" && hasParentId($elem, "news1")) {
                const newCode = "" + '<a href="javascript:void(0);" onclick=\'showVideo("' + key + '", "' + type + '", "' + id + '", "' + width + '", "' + height + '", "' + file + '", "' + file_type + '", ' + image + ', "' + caption + '" ,' + resource_id + ', "' + vhcs + '", ' + vhmp + ')\'>' + '<img src="/images/icons/video-play.png" width="40" alt="' + name + '" title="' + name + '" />' + '</a>' + '<span>' + name + '</span>';
                const newElem = document.createElement('p');
                newElem.innerHTML = newCode;
                newElem.setAttribute("id", 'videoPrev' + id);
                $elem.parentNode.insertBefore(newElem, $elem);
                $elem.style.display = 'none';
            } else {
                if ($elem.getAttribute("class")) {
                    $elem.setAttribute("class", $elem.getAttribute("class") + " _processed" + (is_responsive_flowplayer(height) ? " responsive_flowplayer" : ""));
                } else {
                    $elem.setAttribute("class", "_processed" + (is_responsive_flowplayer(height) ? " responsive_flowplayer" : ""));
                }

                setup_player(key, type, id, width, height, file, file_type, autostart, image, caption, resource_id, vhcs, vhmp);
            }
        }
    }
}

function is_responsive_flowplayer(height) {
    return ((height.indexOf(':') != -1) || (window.innerWidth < 768));
}

function hasClass(el, cls) {
    var elemClassName = el.getAttribute("class");
    return ((" " + elemClassName + " ").replace(/[\n\t]/g, " ").indexOf(cls) > -1);
}

function showVideo(key, type, id, width, height, file, file_type, image, caption, resource_id, vhcs, vhmp) {
    if (type == 'audio') {
        var $elem = document.getElementById("flowpa" + id).parentNode;
    } else if (type == 'video') {
        var $elem = document.getElementById("flowpv" + id).parentNode;
    }

    var $p = document.getElementById("videoPrev" + id);
    $p.parentNode.removeChild($p);

    if (!hasClass($elem, "_processed")) {
        $elem.style.display = "block";

        if ($elem.getAttribute("class")) {
            $elem.setAttribute("class", $elem.getAttribute("class") + " _processed");
        } else {
            $elem.setAttribute("class", "_processed");
        }

        setup_player(key, type, id, width, height, file, file_type, true, image, caption, resource_id, vhcs, vhmp);

        if (type == 'video') {
            flowplayer(document.getElementById('flowpv' + id)).play();
        }
    }
}

function hasParentId(el, id) {
    var $parent = el.parentNode;

    while ($parent.getAttribute) {
        if ($parent.getAttribute("id") == id) {
            return true;
        }

        $parent = $parent.parentNode;
    }

    return false;
}

function setup_player(key, type, id, width, height, file, file_type, autostart, image, caption, resource_id, vhcs, vhmp) {
    var options = {
        key: key,
        swf: '/libraries/flowplayer/7.2.7/flowplayer.swf',
        swfHls: '/libraries/flowplayer/7.2.7/flowplayerhls.swf',
        autoplay: autostart,
        native_fullscreen: true,
        fullscreen: true,
        share: false,
        clip: {
            sources: [
                {type: file_type, src: file}
            ]
        },
        embed: false,
        debug: is_flowplayer_debug_mode(),
        playerId: `#flowpv${id}`,
        resourceId: resource_id,
        completed: vhcs === 'finished'
    };

    if (type == 'audio') {
        var container = document.getElementById('flowpa' + id);
        container.innerHTML = '';

        options.audio = true;
        options.audioOnly = true;
        options.clip.audio = true;
    } else if (type == 'video') {
        var container = document.getElementById('flowpv' + id);
        container.innerHTML = '';

      if (caption != null) {
        options.clip.subtitles = [
          { "default": true, kind: "subtitles", srclang: "en", label: "Track 1", src: caption }
        ]
      }
    }

    if (is_responsive_flowplayer(height)) {
        //options.ratio = ((window.innerWidth < 768) ? '16:9' : height);
        options.adaptiveRatio = true;

        container.style.width = ((window.innerWidth < 768) ? '100%' : width);
    } else {
        container.style.width = width;
        container.style.height = height;
    }

    if (autostart != true) {
        options.splash = true;
    } else {
        options.splash = false;
    }

    const player = flowplayer(container, options);
    // video activity detector
    new VideoActivityDetectorExtension(player);
    // video autoplay
    if (isAutoplayEnabled()) new VideoAutoplayExtension(player);
    // video completion
    if (resource_id && isVideoCompletionEnabled()) new VideoCompletionExtension(player, vhcs, vhmp);
    // recovery from an expired or failed media link; after the extensions so its beforeseek runs after their gate
    bind_recovery(player, container, options.clip);
    // captions the browser itself couldn't read
    if (type == 'video' && caption != null) player.on('ready', function () { watch_native_caption_track(container); });
}

function flowplayer_s3_url_request(file, on_ok, on_fail) {
    $.get(file.replace('/files/', '/blob/get_s3_url/'), function (response) {
        if (response.status == 'ok') {
            on_ok(response.s3_url);
        } else {
            on_fail('not_ok');
        }
    }).fail(function () {
        on_fail('transport');
    });
}

// Cache bypass for a /files or /blob/get_s3_url request; never used on an S3 presigned URL
function flowplayer_retry_url(url) {
    return url + (url.indexOf('?') == -1 ? '?' : '&') + '_fp_retry=' + Date.now();
}

// On a network or source error, loads a fresh link for the same file and resumes at the failure position
function bind_recovery(api, player_element, clip) {
    const retry_delays = [1000, 2000, 4000];
    const budget_reset_seconds = 5;
    const seek_window_ms = 2000;
    let attempts = 0;
    let recovering = false;
    let load_started = false;
    let attempt_id = 0;
    let resume_at = null;
    let should_play = false;
    let last_seek = null;
    let played_since_recovery = 0;
    let last_progress_time = null;
    let user_acted = false;
    let retry_timer = null;
    let end_guard = null;

    function drop_guard() {
        if (end_guard) end_guard();
    }

    // Namespaced removal only: a bare api.off('error') would also remove Flowplayer's own UI listeners
    function clear_attempt_events() {
        api.off('ready.recovery_attempt seek.recovery_attempt');
    }

    function clear_attempt_listeners() {
        clear_attempt_events();
        drop_guard();
    }

    // detached from the document, or hidden by any ancestor (a closed popup, whichever library closes it)
    function player_gone() {
        return !player_element.isConnected || player_element.getClientRects().length === 0;
    }

    // another splash player the learner started: a splash player's api.load unloads other splash players
    // (flowplayer.js:4674-4683), so this retry would stop it and autoplay over it
    function other_player_active() {
        if (!api.conf.splash) return false;

        return Array.prototype.some.call(document.querySelectorAll('.flowplayer[data-flowplayer-instance-id]'), function (element) {
            if (element === player_element) return false;

            const other = window.flowplayer(element);
            return Boolean(other) && other.conf.splash && (other.playing || other.loading);
        });
    }

    function mark_user_acted() {
        user_acted = true;
        drop_guard();
    }

    // Root listeners only: a page-wide key listener would end this player's guard on input meant for another one
    player_element.addEventListener('click', mark_user_acted, true);
    player_element.addEventListener('keydown', mark_user_acted, true);

    // The native play() of Flowplayer's autoplay rejects with AbortError if paused before its `playing` event, and
    // the engine then calls play() again because the element is reused (flowplayer.js:1092-1096, created false at
    // 1023); so the pause waits for `playing`, which fires after the pending play() promises are taken
    function pause_on_playing(media) {
        drop_guard();
        const finish = function () {
            media.removeEventListener('playing', on_playing);
            media.removeEventListener('pause', finish);
            end_guard = null;
        };
        const on_playing = function () {
            finish();
            // api.pause() does nothing once Flowplayer believes it is paused (a popup's stop()), so a gone player is paused natively
            if (player_gone()) media.pause();
            else if (!user_acted) api.pause();
        };

        media.addEventListener('playing', on_playing);
        media.addEventListener('pause', finish);
        end_guard = finish;
    }

    // Pauses exactly the start Flowplayer's deferred autoplay makes on the first native canplay (flowplayer.js:1112-1116);
    // it outlives cancel_recovery, which must not let that autoplay start in a popup that is gone
    function guard_deferred_autostart(media) {
        drop_guard();
        const finish = function () {
            media.removeEventListener('canplay', on_canplay);
            end_guard = null;
        };
        const on_canplay = function () {
            // Flowplayer's own canplay listener ran first; a still-paused element means this canplay is not its
            // start (a seek makes one too), so keep waiting for the one that is
            if (media.paused) return;

            finish();
            pause_on_playing(media);
        };

        media.addEventListener('canplay', on_canplay);
        end_guard = finish;
    }

    function give_up() {
        clear_attempt_listeners();
        attempt_id += 1;
        recovering = false;
        load_started = false;
    }

    // Stops any pending retry or in-flight attempt; attempts is kept so the budget still bounds the failure.
    // A pause guard already set stays: the autoplay it holds back may still be to come
    function cancel_recovery() {
        clearTimeout(retry_timer);
        retry_timer = null;
        clear_attempt_events();
        attempt_id += 1;
        recovering = false;
        load_started = false;
    }

    function schedule_attempt() {
        if (attempts >= retry_delays.length) {
            give_up();
            return;
        }

        attempts += 1;
        attempt_id += 1;
        const id = attempt_id;
        retry_timer = setTimeout(function () { attempt(id); }, retry_delays[attempts - 1]);
    }

    function fail_attempt() {
        clear_attempt_listeners();
        attempt_id += 1;
        load_started = false;
        schedule_attempt();
    }

    // the load forces autoplay; api.paused is no signal (ready derives it from conf.autoplay), so ask the element
    function keep_paused() {
        const media = player_element.querySelector('video, audio');

        if (!media.paused) {
            // Flowplayer's deferred play() already ran: pause now when `playing` is behind us, else at it
            if (media.readyState >= 3 && !media.seeking) api.pause();
            else pause_on_playing(media);
        } else {
            // a paused element after the forced-autoplay load: Flowplayer's play() may still be to come, because the
            // canplay it waits for can be queued while readyState already says 4
            guard_deferred_autostart(media);
        }
    }

    function apply_intent(id) {
        if (id !== attempt_id || !recovering) return;

        if (player_gone()) {
            cancel_recovery();
            keep_paused();
            return;
        }

        // a play/pause the user makes after the recovery reload starts is the latest intent and wins over the saved one
        if (!user_acted) {
            if (should_play) {
                const media = player_element.querySelector('video, audio');

                if (api.paused) {
                    api.resume();
                } else if (media.paused) {
                    // the engine re-paused the element after the restore seek; api.paused follows only with its pause event
                    api.engine.resume();
                }
            } else {
                keep_paused();
            }
        }

        recovering = false;
        load_started = false;
        played_since_recovery = 0;
        last_progress_time = null;
    }

    // api.engine.seek skips beforeseek, so the completion gate does not block the restore
    function restore(id) {
        if (resume_at > 0) {
            api.one('seek.recovery_attempt', function () {
                // lets the engine's own seeked handler re-pause first
                setTimeout(function () { apply_intent(id); }, 0);
            });
            api.engine.seek(resume_at);
        } else {
            apply_intent(id);
        }
    }

    function load_fresh(id, fresh_url) {
        if (id !== attempt_id || !recovering) return;

        if (player_gone() || other_player_active()) {
            cancel_recovery();
            return;
        }

        api.error = false;
        api.loading = false;
        api.seeking = false;
        player_element.classList.remove('is-error');
        player_element.classList.remove('is-seeking');
        Array.prototype.forEach.call(player_element.querySelectorAll('.fp-message:not(.fp-title)'), function (message) {
            if (message.parentNode) message.parentNode.removeChild(message);
        });

        clear_attempt_listeners();
        api.one('ready.recovery_attempt', function () {
            if (id === attempt_id && recovering) restore(id);
        });

        const source = player_element.flowplayer_source;
        const fresh_clip = $.extend({}, clip, { sources: [{ type: source.file_type, src: fresh_url }] });
        load_started = true;
        user_acted = false;
        // an argument-less api.load (the completion extension's) takes conf.clip, which must carry the live link
        api.conf.clip = fresh_clip;
        // no callback argument: Flowplayer registers it with an unremovable one('ready')
        api.load(fresh_clip);
    }

    function attempt(id) {
        if (id !== attempt_id || !recovering) return;

        if (player_gone() || other_player_active()) {
            cancel_recovery();
            return;
        }

        const source = player_element.flowplayer_source;
        const url = flowplayer_retry_url(source.url);

        if (source.no_redirect) {
            flowplayer_s3_url_request(url, function (s3_url) {
                load_fresh(id, s3_url);
            }, function () {
                if (id === attempt_id && recovering) fail_attempt();
            });
        } else {
            load_fresh(id, url);
        }
    }

    api.on('beforeseek.recovery', function (e, _api, time) {
        if (!e.defaultPrevented) last_seek = { time: time, at: Date.now() };
    });

    api.on('error.recovery', function (e, _api, err) {
        if (!err || !player_element.flowplayer_source) return;

        if (recovering) {
            // only an error from the recovery load itself counts; others come from the failure being handled
            if (load_started) fail_attempt();
            return;
        }

        if (err.code != 2 && err.code != 4) return;

        clear_attempt_listeners();
        recovering = true;
        const recent_seek = last_seek !== null && Date.now() - last_seek.at < seek_window_ms;
        resume_at = recent_seek ? last_seek.time : ((api.video && api.video.time) || 0);
        should_play = !(api.paused && recent_seek);
        schedule_attempt();
    });

    api.on('progress.recovery', function (e, _api, time) {
        if (attempts > 0 && !recovering && !api.paused && !api.seeking && last_progress_time !== null) {
            const delta = time - last_progress_time;
            if (delta > 0 && delta <= 1.5) played_since_recovery += delta;
        }

        last_progress_time = time;

        if (played_since_recovery >= budget_reset_seconds) {
            attempts = 0;
            played_since_recovery = 0;
        }
    });

    api.on('seek.recovery pause.recovery', function () {
        last_progress_time = null;
    });

    // the recovery's own api.load never triggers unload on this player (only another splash player's load or
    // a shutdown does), so this cannot cancel an attempt in progress
    api.on('unload.recovery', cancel_recovery);

    api.on('shutdown.recovery', function () {
        cancel_recovery();
        drop_guard();
        api.off('beforeseek.recovery error.recovery progress.recovery seek.recovery pause.recovery unload.recovery shutdown.recovery');
        player_element.removeEventListener('click', mark_user_acted, true);
        player_element.removeEventListener('keydown', mark_user_acted, true);
    });
}

// Without fullscreen support (the mobile app) Flowplayer hands captions to the browser, which reads only
// WebVTT; an SRT file then shows nothing, so the track is pointed at a WebVTT copy of it instead.
function watch_native_caption_track(container) {
    const track = container.querySelector('video.native-subtitles track');
    if (!track || track.dataset.watched) return;

    track.dataset.watched = 'true';
    const use_webvtt_copy = function () {
        track.removeEventListener('load', use_webvtt_copy);
        track.removeEventListener('error', use_webvtt_copy);
        if (track.readyState == HTMLTrackElement.LOADED && (track.track.cues || []).length > 0) return;

        fetch(track.src).then(function (response) {
            if (!response.ok) throw new Error('caption file ' + response.status);
            return response.text();
        }).then(function (text) {
            const url = URL.createObjectURL(new Blob([srt_to_webvtt(text)], {type: 'text/vtt'}));
            track.addEventListener('load', function () { URL.revokeObjectURL(url); }, {once: true});
            track.src = url;
        }).catch(function () {});
    };

    if (track.readyState == HTMLTrackElement.LOADED || track.readyState == HTMLTrackElement.ERROR) {
        use_webvtt_copy();
    } else {
        track.addEventListener('load', use_webvtt_copy);
        track.addEventListener('error', use_webvtt_copy);
    }
}

// SRT differs from WebVTT in the missing WEBVTT line and the comma before the milliseconds
function srt_to_webvtt(text) {
    const timing = /^\s*(\d+:)?\d{1,2}:\d{2}[,.]\d{3}\s+-->\s+(\d+:)?\d{1,2}:\d{2}[,.]\d{3}/;
    const lines = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/^WEBVTT[^\n]*\n/, '').split('\n');
    const cues = lines.map(function (line) {
        return timing.test(line) ? line.replace(/(\d),(\d{3})/g, '$1.$2') : line.replace(/-->/g, '--&gt;');
    });

    return 'WEBVTT\n\n' + cues.join('\n');
}

on_ready(function () {
    $(window).on('beforexload', function () {
        window.flowplayer && flowplayer.resetPlayer();
    });
})
