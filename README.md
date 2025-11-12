# Slideshow

`slideshow-js` is a Vanilla JS Slideshow module created to show suggestive animated slideshows in web pages.


## Quick start

You can use it in any web page:

- Install the module (or import the code)
- Import needed scripts (assuming you installed this module in `node_modules/slideshow-js`):
    - `<script src="/node_modules/slideshow-js/addons/audio.js"></script>`: if you need some toggable background music
    - `<script src="/node_modules/slideshow-js/addons/frame.js"></script>`: if you need links opening as modal styled frames to keep the slideshow intact while the user navigates
    - `<script src="/node_modules/slideshow-js/index.js"></script>`: main script for the slideshow
- A `Slideshow` (or `window._Slideshow`) class is now ready!
    - Added audio? `window.mountAudioToggle` is available too
    - Added frame? Just add the `frame` class to `a` tags and they'll open as frames

### Slideshow

To create a new slideshow you can just instantiate a new member of Slideshow:

```js
const show = new Slideshow({
    mount: document.body,   // where to attach scenes
    zIndex: 1,              // stacking context
    preloadLeadMs: 500,     // when to prepare next scene before switch
    overlay: '#27004277'    // overlay color on top of scenes
});
```

And now you can simply add scenes to the slideshow:

```js
this.show.addScene(
    new Scene({
        src: './assets/epic.jpg',
        displayDuration: 5000,
        animations: [
            new Anim({
                type: 'opacity',
                from: 0,
                to: 1,
                duration: 1000,
                easing: 'ease-out',
                startAtMs: 0
            }),
            new Anim({
                type: 'text',
                from: 0,
                to: 0.92,
                duration: 4000,
                easing: 'ease-out',
                position: 'center',
                startAtMs: 0,
                value: 'Animated text'
            }),
            new Anim({
                type: 'scale',
                from: 1,
                to: 1.1, 
                duration: 1000,
                easing: 'ease-in',
                startAtMs: 0
            })
        ]
    })
);
```

Where each animation accepts those parameters:

```js
{
    type,       // 'move' | 'scale' | 'opacity' | 'text'
    from,       // move: [x,y] | scale: number | opacity: number
    to,         // move: [x,y] | scale: number | opacity: number
    units,      // for move: 'px' | '%'
    duration,   // duration in milliseconds
    startAtMs,  // start at millisecond
    easing,     // easing type, for example: 'ease'
    fill,       // example: 'forwards'
    position,   // only for 'text' type: 'top' | 'center' | 'bottom'
    value       // only for 'text' type: string
}
```

And start the slideshow when you want specifying the index of the starting scene and the method that should be called when it ends:

```js
show.start( sceneId, onSlideshowEnd );
```


## Demo

This repo comes with fully working demos:

- [Echo - The Book](https://echo-myth.com): `/demo/echo/index.html`
    - Original project: deep narrative by Mattia Marchesini
- [Echoes of Battles](https://echoes-of-battles.com): `/demo/echoes-of-battles/index.html`
    - Original project: strategy board game by Mattia Marchesini


## Why Vanilla JS?

Initially used for personal projects with common needs:

- Simplicity
- Small codebase
- No technical debt
- Keep maintenance costs low

Those projects evolved:

- Strategy Board Game: [Echoes of Battles](https://echoes-of-battles.com)
- Book: [Echo](https://echo-myth.com)

So the slideshow evolved into a separated module with no dependencies:
- Easy to use
- Performance friendly
- Easy to maintain

### TypeScript

Want to use it in TypeScript or scoped? No problem!

[Just ask me!](mailto:info@mattiamarchesini.com).


## Author

- Name: Mattia
- Surname: Marchesini
- Email: [info@mattiamarchesini.com](info@mattiamarchesini.com)
- Country: Italy


## License

This project is licensed under the **Attribution License (MIT-Style)**. 
You are free to use and modify the code, would be really appreciated if you give credit to the original author.

© 2025 [Mattia Marchesini](https://github.com/MattiaMarche)