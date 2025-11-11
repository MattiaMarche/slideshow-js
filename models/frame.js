/**
 * @description Class for handling modal views with iframe content.
 * Provides methods to open and close a modal window with backdrop and close button.
 */
const ModalViewer = function () {
    /**
     * VARIABLES
     */

    /**
     * @description {HTMLElement|null} Backdrop element (clicking closes the modal).
     */
    this._backdrop = null;

    /**
     * @description {HTMLElement|null} Dialog container element.
     */
    this._dialog = null;

    /**
     * @description {HTMLElement|null} External back button.
     */
    this._backBtn = null;

    /**
     * @description {HTMLElement|null} Internal close button.
     */
    this._closeBtn = null;

    /**
     * @description {HTMLIFrameElement|null} Iframe used to render the provided URL.
     */
    this._iframe = null;

    /**
     * @description {boolean} Whether the modal is currently open.
     */
    this._isOpen = false;

    /**
     * @description {number} Previous scroll position (for scroll lock).
     */
    this._previousScrollY = 0;

    /**
     * @description {Function|null} Reference to key handler (for ESC key).
     */
    this._keyHandler = null;


    /**
     * METHODS
     */

    /**
     * @description Open the modal and load the given URL inside the iframe.
     * @param {string} url URL to be loaded inside the iframe.
     * @param {boolean} showHeader Whether to show the header with close button (default: false).
     */
    this.open = function ( url, showHeader = false ) {
        if ( !url || typeof url !== 'string' ) return;
        this._iframe.setAttribute( 'src', url );
        if ( showHeader ) {
            this._dialog.classList.remove( 'mv-full' );
        } else {
            this._dialog.classList.add( 'mv-full' );
        }
        this._showModal();
        if ( window._Slideshow ) {
            window._Slideshow.stopAll();
        }
    };

    /**
     * @description Close the modal and reset the iframe source.
     */
    this.close = function () {
        if ( !this._isOpen ) return;
        this._isOpen = false;

        this._backdrop.setAttribute( 'data-open', 'false' );
        this._dialog.setAttribute( 'data-open', 'false' );

        // this._unlockScroll();
        this._restoreFocus();

        // Reset iframe to prevent audio/JS from running in background
        this._iframe.setAttribute( 'src', 'about:blank' );

        if ( window._Slideshow ) {
            window._Slideshow.restartAll();
        }
    };

    /**
     * @description Completely remove modal elements and event listeners from the DOM.
     */
    this.destroy = function () {
        this._unwireEvents();
        if ( this._backdrop && this._backdrop.parentNode ) {
            this._backdrop.parentNode.removeChild( this._backdrop );
        }
        if ( this._dialog && this._dialog.parentNode ) {
            this._dialog.parentNode.removeChild( this._dialog );
        }
        // this._unlockScroll();
        this._backdrop = this._dialog = this._closeBtn = this._iframe = null;
    };


    /**
     * PRIVATE METHODS (internal use only)
     */

    /**
     * @description Inject minimal CSS for the modal (executed once).
     */
    this._injectStyles = function () {
        if ( document.getElementById( 'mv-styles' ) ) return;
        var css = `
            .mv-backdrop { position: fixed; inset: 0; display: grid; place-items: center;
                background: rgba(0,0,0,0.3); opacity: 0; pointer-events: none;
                transition: opacity 0.2s ease; z-index: -1; }
            .mv-backdrop[data-open="true"] { opacity: 1; pointer-events: auto; z-index: 9998; }

            .mv-dialog { position: fixed; inset: 0; display: grid; place-items: center;
                opacity: 0; pointer-events: none; z-index: -1; transition: opacity 0.6s ease; }
            .mv-dialog[data-open="true"] { opacity: 1; pointer-events: auto; z-index: 9999; }

            .mv-back { cursor: pointer; display: none; position: fixed; top: calc( 6vh + var(--padding-normal) + 20px ); left: 4vw; width: 36px; height: 36px; }
            .mv-full .mv-back { display: block; z-index: 9999; }

            .mv-panel { width: min(92vw, 1000px); height: min(88vh, 800px); background: #fff;
                border-radius: 10px; box-shadow: 0 10px 40px rgba(0,0,0,.25);
                display: grid; grid-template-rows: auto 1fr; position: relative; overflow: hidden;
                transform: translateY(10px); transition: transform .18s ease; z-index: 9999; }
            .mv-dialog[data-open="true"] .mv-panel { transform: translateY(0); }

            .mv-header { display: flex; align-items: center; justify-content: space-between;
                padding: 10px 12px; border-bottom: 1px solid var(--color-bg-light); background: var(--color-bg); }
            .mv-full .mv-header { height: 0px; overflow: hidden; padding: 0; }
            .mv-title { margin: 0; font: 600 14px/1.2 system-ui, sans-serif; }
            .mv-close { appearance: none; border: 0; background: var(--color-bg); border-radius: 8px;
                padding: 6px 10px; cursor: pointer; font: 600 13px/1 system-ui, sans-serif; }
            .mv-close:hover { background: #e9e9e9; }
            .mv-close:active { transform: translateY(1px); }

            .mv-body { height: 100%; position: relative; }
            .mv-iframe { width: 100%; height: 100%; border: 0; display: block; background: var(--color-bg); }

            body.mv--lock { overflow: hidden !important; }

            @media screen and (max-width: 800px) {
                .mv-full .mv-back { background-color: rgba( 0, 0, 0, 0.6 ); border-radius: 100px; z-index: 10000;
                    left: calc(4vw + var(--padding-md) + var(--padding-sm) - 25px); top: calc(6vh + var(--padding-normal) - 7.5px);
                    height: 44px; padding: 6px; width: 44px;
                }
            }
        `;
        var style = document.createElement( 'style' );
        style.id = 'mv-styles';
        style.type = 'text/css';
        style.appendChild( document.createTextNode( css ) );
        document.head.appendChild( style );
    };

    /**
     * @description Build modal DOM elements.
     */
    this._buildDOM = function () {
        this._backdrop = document.createElement( 'div' );
        this._backdrop.className = 'mv-backdrop';
        this._backdrop.setAttribute( 'data-open', 'false' );
        this._backdrop.setAttribute( 'aria-hidden', 'true' );

        this._dialog = document.createElement( 'div' );
        this._dialog.className = 'mv-dialog';
        this._dialog.setAttribute( 'role', 'dialog' );
        this._dialog.setAttribute( 'aria-modal', 'true' );
        this._dialog.setAttribute( 'aria-label', 'Preview content' );

        var panel = document.createElement( 'div' );
        panel.className = 'mv-panel';

        var header = document.createElement( 'div' );
        header.className = 'mv-header';

        var title = document.createElement( 'h2' );
        title.className = 'mv-title';
        title.textContent = 'Preview';

        this._backBtn = this.createBackIcon();
        this._dialog.appendChild( this._backBtn );

        this._closeBtn = document.createElement( 'button' );
        this._closeBtn.className = 'mv-close';
        this._closeBtn.type = 'button';
        this._closeBtn.textContent = 'Close';

        header.appendChild( title );
        header.appendChild( this._closeBtn );

        var body = document.createElement( 'div' );
        body.className = 'mv-body';

        this._iframe = document.createElement( 'iframe' );
        this._iframe.className = 'mv-iframe';
        this._iframe.setAttribute( 'title', 'Embedded content' );

        body.appendChild( this._iframe );
        panel.appendChild( header );
        panel.appendChild( body );
        this._dialog.appendChild( panel );

        this._dialog.appendChild( this._backdrop );
        document.body.appendChild( this._dialog );
    };
    
    /**
     * @description Create an SVG element representing a "back arrow" icon.
     * Equivalent to: 
     * <svg ...><path ... /><path ... /></svg>
     * @return {SVGElement} The created SVG element.
     */
    this.createBackIcon = function () {
        /**
         * @description {string} The SVG namespace URI (required for SVG elements).
         */
        const SVG_NS = 'http://www.w3.org/2000/svg';
        /**
         * @description {SVGSVGElement} The main SVG element.
         */
        const svg = document.createElementNS( SVG_NS, 'svg' );
        svg.setAttribute( 'xmlns', SVG_NS );
        svg.setAttribute( 'width', '24' );
        svg.setAttribute( 'height', '24' );
        svg.setAttribute( 'viewBox', '0 0 24 24' );
        svg.setAttribute( 'fill', 'none' );
        svg.setAttribute( 'stroke', 'currentColor' );
        svg.setAttribute( 'stroke-width', '2' );
        svg.setAttribute( 'stroke-linecap', 'round' );
        svg.setAttribute( 'stroke-linejoin', 'round' );
        svg.setAttribute( 'class', 'mv-back' );
        /**
         * @description {SVGPathElement} First path element.
         */
        const path1 = document.createElementNS( SVG_NS, 'path' );
        path1.setAttribute( 'd', 'm12 19-7-7 7-7' );
        /**
         * @description {SVGPathElement} Second path element.
         */
        const path2 = document.createElementNS( SVG_NS, 'path' );
        path2.setAttribute( 'd', 'M19 12H5' );
        // Append paths to SVG
        svg.appendChild( path1 );
        svg.appendChild( path2 );
        return svg;
    };

    /**
     * @description Wire event listeners (close on backdrop, button, ESC).
     */
    this._wireEvents = function () {
        var self = this;
        this._backdrop.addEventListener( 'click', function () { self.close(); } );
        this._closeBtn.addEventListener( 'click', function () { self.close(); } );
        this._backBtn.addEventListener( 'click', function () { self.close(); } );
        this._keyHandler = function ( ev ) {
            if ( ev.key === 'Escape' ) self.close();
        };
        document.addEventListener( 'keydown', this._keyHandler );
    };

    /**
     * @description Remove event listeners (used on destroy).
     */
    this._unwireEvents = function () {
        if ( this._keyHandler ) {
            document.removeEventListener( 'keydown', this._keyHandler );
            this._keyHandler = null;
        }
    };

    /**
     * @description Show modal (apply focus and scroll lock).
     */
    this._showModal = function () {
        if ( this._isOpen ) return;
        this._isOpen = true;
        // this._lockScroll();
        this._backdrop.setAttribute( 'data-open', 'true' );
        this._dialog.setAttribute( 'data-open', 'true' );
        setTimeout( () => this._closeBtn.focus(), 0 );
    };

    /**
     * @description Lock body scroll (save scroll position).
     */
    this._lockScroll = function () {
        this._previousScrollY = window.scrollY || 0;
        document.body.classList.add( 'mv--lock' );
    };

    /**
     * @description Unlock body scroll and restore previous scroll position.
     */
    this._unlockScroll = function () {
        document.body.classList.remove( 'mv--lock' );
        window.scrollTo( { top: this._previousScrollY, left: 0, behavior: 'instant' } );
    };

    /**
     * @description Restore focus after modal close.
     */
    this._restoreFocus = function () {
        try { document.activeElement && document.activeElement.blur && document.activeElement.blur(); } catch ( e ) {}
    };


    /**
     * INIT
     */
    this._injectStyles();
    this._buildDOM();
    this._wireEvents();
};


/**
 * @description Global singleton instance and shortcut functions.
 * window._openView(path) -> open modal with given URL.
 * window._closeView() -> close modal if open.
 */
(function () {
    var _modalViewer = new ModalViewer();
    window._openView = function ( path ) { _modalViewer.open( path ); };
    window._closeView = function () { _modalViewer.close(); };
})();



/**
 * @description Class that scans all <a class="frame"> after DOM is ready,
 * converts their href into data-page, sets href to "#!", and binds a click
 * handler to open the modal (via window._openView) instead of navigating.
 */
const FrameLinks = function () {
    /**
     * VARIABLES
     */

    /**
     * @description {string} CSS selector used to find target anchors.
     */
    this.selector = 'a.frame';

    /**
     * @description {string} Attribute used to mark processed anchors (idempotency).
     */
    this.processedAttr = 'data-framed';

    /**
     * METHODS
     */

    /**
     * @description Initialize the class once the DOM is ready.
     * Scans and binds all matching anchors.
     */
    this.init = function () {
        if ( document.readyState === 'loading' ) {
            document.addEventListener( 'DOMContentLoaded', this._bootstrap.bind( this ) );
        } else {
            this._bootstrap();
        }
    };

    /**
     * @description Scan anchors and attach behavior.
     * Runs once on DOMContentLoaded.
     */
    this._bootstrap = function () {
        var anchors = document.querySelectorAll( this.selector );
        for ( var i = 0; i < anchors.length; i++ ) {
            this.processAnchor( anchors[i] );
        }
    };

    /**
     * @description Transform a single anchor: move href -> data-page, set href="#!",
     * and bind the click handler that opens the modal with that page.
     * @param {HTMLAnchorElement} anchor The <a> element to process.
     */
    this.processAnchor = function ( anchor ) {
        // Avoid re-processing the same element
        if ( anchor.getAttribute( this.processedAttr ) === '1' ) return;

        // Read existing page target:
        // - Prefer an explicit data-page, otherwise take href as source
        var page = anchor.getAttribute( 'data-page' );
        if ( !page ) {
            var rawHref = anchor.getAttribute( 'href' ) || '';
            // Only treat as URL if it's not a hash-only link
            if ( rawHref && rawHref !== '#!' && rawHref !== '#' ) {
                page = rawHref;
            }
        }

        // If we obtained a page, store it in data-page
        if ( page ) {
            anchor.setAttribute( 'data-page', page );
        }

        // Force the visible href to a non-navigating value
        anchor.setAttribute( 'href', '#!' );

        // Bind click -> prevent default + open modal with data-page
        var self = this;
        anchor.addEventListener( 'click', function ( event ) {
            /**
             * @description Prevent default navigation behavior.
             */
            event.preventDefault();

            /**
             * @description Resolve the page URL from data-page and open the modal.
             */
            var targetPage = anchor.getAttribute( 'data-page' );
            if ( targetPage && typeof window._openView === 'function' ) {
                window._openView( targetPage );
            }
        } );

        // Mark as processed
        anchor.setAttribute( this.processedAttr, '1' );
    };
};

/**
 * @description Auto-instantiate and initialize once.
 * Requires window._openView(...) to be available (from your ModalViewer code).
 */
(function () {
    window._frameLinks = new FrameLinks();
    window._frameLinks.init();
})();