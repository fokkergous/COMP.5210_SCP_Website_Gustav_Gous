/* YouTube Video Background */

/* YouYube's new update has broken this code whne not using live server through vs code, I have implemented a fix 
it has not fixed the issue entirely and only works some of the time */

var player;


var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function onYouTubeIframeAPIReady() {
  initializePlayer();
}

function initializePlayer() {
  player = new YT.Player('player', {
    videoId: 'lpAK3fosNIE',
    playerVars: { // Player parameters
      autoplay: 1, // Autoplay the video
      controls: 0, // Hides the video controls
      showinfo: 0, // Hides the video title and uploader info
      modestbranding: 1, // Hides the YouTube logo
      loop: 1, // Loops the video
      mute: 1, // Mutes the video
      rel: 0, // Hides related videos at the end
      playsinline: 1, // Plays the video inline on mobile devices
      playlist: 'lpAK3fosNIE', // YouTube video loop
      start: 40, // Start time in seconds
    },
    events: {
      onReady: function (event) {
        event.target.mute();
        event.target.playVideo();
      },
      onStateChange: function (event) {
        if (event.data === YT.PlayerState.PLAYING) {
          var duration = player.getDuration();
          var endTime = duration - 12;
          if (endTime > 0) { // Timeout to stop the video before the end to shorten its duration
            if (player._endTimeout) clearTimeout(player._endTimeout);
            player._endTimeout = setTimeout(function() {
              player.seekTo(0);
              player.playVideo();
            }, (endTime - player.getCurrentTime()) * 1000);
          }
        }
        if (event.data === YT.PlayerState.ENDED) {
          event.target.seekTo();
          event.target.playVideo();
        }
      }
    }
  });
}

document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible') {
    if (player && typeof player.destroy === 'function') {
      player.destroy();
    }
    initializePlayer();
  }
});

/* End of YouTube Video Background */