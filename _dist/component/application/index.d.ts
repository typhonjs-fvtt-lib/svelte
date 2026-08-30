import * as _typhonjs_svelte_runtime_base_svelte_component_container from '@typhonjs-svelte/runtime-base/svelte/component/container';
import * as _typhonjs_svelte_runtime_base_svelte_action_dom_style from '@typhonjs-svelte/runtime-base/svelte/action/dom/style';
import { SvelteComponent } from 'svelte';
import { Readable } from 'svelte/store';

/**
 * Provides an application shell is a main top level slotted component that provides a reactive
 * outer wrapper and header bar for the main content component.
 *
 * Container queries (`inline-size`) are supported for `width` queries. The main app window container is named
 * `tjs-app-window` and the window content container is `tjs-app-content`. Take note that the width available
 * is the inline-size width of the app window or content minus the border constraints. Container queries will be
 * disabled if the `width` app option is `auto` or not an explicit constraint. Just a precautionary warning that If
 * you set `width` to `auto` during runtime unexpected behavior or a collapse of the app window will occur which is
 * to be expected.
 *
 */
declare class ApplicationShell extends SvelteComponent<
  ApplicationShell.Props,
  ApplicationShell.Events,
  ApplicationShell.Slots
> {
  /** Setter for {@link ApplicationShell.Props.elementContent | elementContent} prop. */
  set elementContent(_: HTMLElement);

  /** Getter for {@link ApplicationShell.Props.elementContent | elementContent} prop. */
  get elementContent(): HTMLElement;

  /** Setter for {@link ApplicationShell.Props.elementRoot | elementRoot} prop. */
  set elementRoot(_: HTMLElement);

  /** Getter for {@link ApplicationShell.Props.elementRoot | elementRoot} prop. */
  get elementRoot(): HTMLElement;

  /** Setter for {@link ApplicationShell.Props.draggable | draggable} prop. */
  set draggable(_: any);

  /** Getter for {@link ApplicationShell.Props.draggable | draggable} prop. */
  get draggable(): any;

  /** Setter for {@link ApplicationShell.Props.draggableOptions | draggableOptions} prop. */
  set draggableOptions(_: any);

  /** Getter for {@link ApplicationShell.Props.draggableOptions | draggableOptions} prop. */
  get draggableOptions(): any;

  /** Setter for {@link ApplicationShell.Props.padToVisualEdge | padToVisualEdge} prop. */
  set padToVisualEdge(_: _typhonjs_svelte_runtime_base_svelte_action_dom_style.VisualEdgeSides);

  /** Getter for {@link ApplicationShell.Props.padToVisualEdge | padToVisualEdge} prop. */
  get padToVisualEdge(): _typhonjs_svelte_runtime_base_svelte_action_dom_style.VisualEdgeSides;

  /** Setter for {@link ApplicationShell.Props.scrollContainer | scrollContainer} prop. */
  set scrollContainer(_: boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData);

  /** Getter for {@link ApplicationShell.Props.scrollContainer | scrollContainer} prop. */
  get scrollContainer(): boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData;

  /** Setter for {@link ApplicationShell.Props.stylesApp | stylesApp} prop. */
  set stylesApp(_: any);

  /** Getter for {@link ApplicationShell.Props.stylesApp | stylesApp} prop. */
  get stylesApp(): any;

  /** Setter for {@link ApplicationShell.Props.stylesContent | stylesContent} prop. */
  set stylesContent(_: any);

  /** Getter for {@link ApplicationShell.Props.stylesContent | stylesContent} prop. */
  get stylesContent(): any;

  /** Setter for {@link ApplicationShell.Props.appOffsetHeight | appOffsetHeight} prop. */
  set appOffsetHeight(_: boolean | undefined);

  /** Getter for {@link ApplicationShell.Props.appOffsetHeight | appOffsetHeight} prop. */
  get appOffsetHeight(): boolean | undefined;

  /** Setter for {@link ApplicationShell.Props.appOffsetWidth | appOffsetWidth} prop. */
  set appOffsetWidth(_: boolean | undefined);

  /** Getter for {@link ApplicationShell.Props.appOffsetWidth | appOffsetWidth} prop. */
  get appOffsetWidth(): boolean | undefined;

  /** Setter for {@link ApplicationShell.Props.contentOffsetHeight | contentOffsetHeight} prop. */
  set contentOffsetHeight(_: boolean | undefined);

  /** Getter for {@link ApplicationShell.Props.contentOffsetHeight | contentOffsetHeight} prop. */
  get contentOffsetHeight(): boolean | undefined;

  /** Setter for {@link ApplicationShell.Props.contentOffsetWidth | contentOffsetWidth} prop. */
  set contentOffsetWidth(_: boolean | undefined);

  /** Getter for {@link ApplicationShell.Props.contentOffsetWidth | contentOffsetWidth} prop. */
  get contentOffsetWidth(): boolean | undefined;

  /** Setter for {@link ApplicationShell.Props.contentHeight | contentHeight} prop. */
  set contentHeight(_: boolean | undefined);

  /** Getter for {@link ApplicationShell.Props.contentHeight | contentHeight} prop. */
  get contentHeight(): boolean | undefined;

  /** Setter for {@link ApplicationShell.Props.contentWidth | contentWidth} prop. */
  set contentWidth(_: boolean | undefined);

  /** Getter for {@link ApplicationShell.Props.contentWidth | contentWidth} prop. */
  get contentWidth(): boolean | undefined;

  /** Setter for {@link ApplicationShell.Props.transition | transition} prop. */
  set transition(_: (() => undefined) | undefined);

  /** Getter for {@link ApplicationShell.Props.transition | transition} prop. */
  get transition(): (() => undefined) | undefined;

  /** Setter for {@link ApplicationShell.Props.inTransition | inTransition} prop. */
  set inTransition(_: (() => undefined) | undefined);

  /** Getter for {@link ApplicationShell.Props.inTransition | inTransition} prop. */
  get inTransition(): (() => undefined) | undefined;

  /** Setter for {@link ApplicationShell.Props.outTransition | outTransition} prop. */
  set outTransition(_: (() => undefined) | undefined);

  /** Getter for {@link ApplicationShell.Props.outTransition | outTransition} prop. */
  get outTransition(): (() => undefined) | undefined;

  /** Setter for {@link ApplicationShell.Props.transitionOptions | transitionOptions} prop. */
  set transitionOptions(_: any);

  /** Getter for {@link ApplicationShell.Props.transitionOptions | transitionOptions} prop. */
  get transitionOptions(): any;

  /** Setter for {@link ApplicationShell.Props.inTransitionOptions | inTransitionOptions} prop. */
  set inTransitionOptions(_: {} | undefined);

  /** Getter for {@link ApplicationShell.Props.inTransitionOptions | inTransitionOptions} prop. */
  get inTransitionOptions(): {} | undefined;

  /** Setter for {@link ApplicationShell.Props.outTransitionOptions | outTransitionOptions} prop. */
  set outTransitionOptions(_: {} | undefined);

  /** Getter for {@link ApplicationShell.Props.outTransitionOptions | outTransitionOptions} prop. */
  get outTransitionOptions(): {} | undefined;
}

/** Event / Prop / Slot type aliases for {@link ApplicationShell | associated component}. */
declare namespace ApplicationShell {
  /** Props type alias for {@link ApplicationShell | associated component}. */
  export type Props = {
    transition?: (() => undefined) | undefined;
    draggable?: any;
    /** @type {HTMLElement} */
    elementContent?: HTMLElement;
    /** @type {HTMLElement} */
    elementRoot?: HTMLElement;
    contentOffsetWidth?: boolean | undefined;
    contentOffsetHeight?: boolean | undefined;
    contentWidth?: boolean | undefined;
    contentHeight?: boolean | undefined;
    draggableOptions?: any;
    /**
     * When true, the inline styles for padding of the `.window-content` / main slot is adjusted for any visual edge
     * insets / border image applied to `.window-content` allowing the main slot to take up the entire visual content
     * space. You may also specify specific sides for application of visual edge padding inset constraints.
     *
     * @type {import('@typhonjs-svelte/runtime-base/svelte/action/dom/style').VisualEdgeSides}
     */
    padToVisualEdge?: _typhonjs_svelte_runtime_base_svelte_action_dom_style.VisualEdgeSides;
    /**
     * When true, or a `TJSScrollContainerData` object is defined the app shell slot is wrapped with a
     * {@link #runtime/svelte/component/container!TJSScrollContainer} component.
     *
     * @type {boolean | import('@typhonjs-svelte/runtime-base/svelte/component/container').TJSScrollContainerData}
     */
    scrollContainer?: boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData;
    stylesApp?: any;
    stylesContent?: any;
    appOffsetHeight?: boolean | undefined;
    appOffsetWidth?: boolean | undefined;
    inTransition?: (() => undefined) | undefined;
    outTransition?: (() => undefined) | undefined;
    transitionOptions?: any;
    inTransitionOptions?: {} | undefined;
    outTransitionOptions?: {} | undefined;
  };
  /** Events type alias for {@link ApplicationShell | associated component}. */
  export type Events = { [evt: string]: CustomEvent<any> };
  /** Slots type alias for {@link ApplicationShell | associated component}. */
  export type Slots = { default: {} };
}

/**
 * Provides an empty application shell as a main top level slotted component.
 *
 * Container queries (`inline-size`) are supported for `width` queries. The main app window container is named
 * `tjs-app-window` and the window content container is `tjs-app-content`. Take note that the width available
 * is the inline-size width of the app window or content minus the border constraints. Container queries will be
 * disabled if the `width` app option is `auto` or not an explicit constraint. Just a precautionary warning that If
 * you set `width` to `auto` during runtime unexpected behavior or a collapse of the app window will occur which is
 * to be expected.
 *
 */
declare class EmptyApplicationShell extends SvelteComponent<
  EmptyApplicationShell.Props,
  EmptyApplicationShell.Events,
  EmptyApplicationShell.Slots
> {
  /** Setter for {@link EmptyApplicationShell.Props.elementContent | elementContent} prop. */
  set elementContent(_: HTMLElement);

  /** Getter for {@link EmptyApplicationShell.Props.elementContent | elementContent} prop. */
  get elementContent(): HTMLElement;

  /** Setter for {@link EmptyApplicationShell.Props.elementRoot | elementRoot} prop. */
  set elementRoot(_: HTMLElement);

  /** Getter for {@link EmptyApplicationShell.Props.elementRoot | elementRoot} prop. */
  get elementRoot(): HTMLElement;

  /** Setter for {@link EmptyApplicationShell.Props.scrollContainer | scrollContainer} prop. */
  set scrollContainer(_: boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData);

  /** Getter for {@link EmptyApplicationShell.Props.scrollContainer | scrollContainer} prop. */
  get scrollContainer(): boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData;

  /** Setter for {@link EmptyApplicationShell.Props.stylesApp | stylesApp} prop. */
  set stylesApp(_: any);

  /** Getter for {@link EmptyApplicationShell.Props.stylesApp | stylesApp} prop. */
  get stylesApp(): any;

  /** Setter for {@link EmptyApplicationShell.Props.appOffsetHeight | appOffsetHeight} prop. */
  set appOffsetHeight(_: boolean | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.appOffsetHeight | appOffsetHeight} prop. */
  get appOffsetHeight(): boolean | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.appOffsetWidth | appOffsetWidth} prop. */
  set appOffsetWidth(_: boolean | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.appOffsetWidth | appOffsetWidth} prop. */
  get appOffsetWidth(): boolean | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.contentOffsetHeight | contentOffsetHeight} prop. */
  set contentOffsetHeight(_: boolean | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.contentOffsetHeight | contentOffsetHeight} prop. */
  get contentOffsetHeight(): boolean | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.contentOffsetWidth | contentOffsetWidth} prop. */
  set contentOffsetWidth(_: boolean | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.contentOffsetWidth | contentOffsetWidth} prop. */
  get contentOffsetWidth(): boolean | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.contentHeight | contentHeight} prop. */
  set contentHeight(_: boolean | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.contentHeight | contentHeight} prop. */
  get contentHeight(): boolean | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.contentWidth | contentWidth} prop. */
  set contentWidth(_: boolean | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.contentWidth | contentWidth} prop. */
  get contentWidth(): boolean | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.transition | transition} prop. */
  set transition(_: (() => undefined) | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.transition | transition} prop. */
  get transition(): (() => undefined) | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.inTransition | inTransition} prop. */
  set inTransition(_: (() => undefined) | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.inTransition | inTransition} prop. */
  get inTransition(): (() => undefined) | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.outTransition | outTransition} prop. */
  set outTransition(_: (() => undefined) | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.outTransition | outTransition} prop. */
  get outTransition(): (() => undefined) | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.transitionOptions | transitionOptions} prop. */
  set transitionOptions(_: any);

  /** Getter for {@link EmptyApplicationShell.Props.transitionOptions | transitionOptions} prop. */
  get transitionOptions(): any;

  /** Setter for {@link EmptyApplicationShell.Props.inTransitionOptions | inTransitionOptions} prop. */
  set inTransitionOptions(_: {} | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.inTransitionOptions | inTransitionOptions} prop. */
  get inTransitionOptions(): {} | undefined;

  /** Setter for {@link EmptyApplicationShell.Props.outTransitionOptions | outTransitionOptions} prop. */
  set outTransitionOptions(_: {} | undefined);

  /** Getter for {@link EmptyApplicationShell.Props.outTransitionOptions | outTransitionOptions} prop. */
  get outTransitionOptions(): {} | undefined;
}

/** Event / Prop / Slot type aliases for {@link EmptyApplicationShell | associated component}. */
declare namespace EmptyApplicationShell {
  /** Props type alias for {@link EmptyApplicationShell | associated component}. */
  export type Props = {
    transition?: (() => undefined) | undefined;
    /** @type {HTMLElement} */
    elementContent?: HTMLElement;
    /** @type {HTMLElement} */
    elementRoot?: HTMLElement;
    contentOffsetWidth?: boolean | undefined;
    contentOffsetHeight?: boolean | undefined;
    contentWidth?: boolean | undefined;
    contentHeight?: boolean | undefined;
    /**
     * When true, or a `TJSScrollContainerData` object is defined the app shell slot is wrapped with a
     * {@link #runtime/svelte/component/container!TJSScrollContainer} component.
     *
     * @type {boolean | import('@typhonjs-svelte/runtime-base/svelte/component/container').TJSScrollContainerData}
     */
    scrollContainer?: boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData;
    stylesApp?: any;
    appOffsetHeight?: boolean | undefined;
    appOffsetWidth?: boolean | undefined;
    inTransition?: (() => undefined) | undefined;
    outTransition?: (() => undefined) | undefined;
    transitionOptions?: any;
    inTransitionOptions?: {} | undefined;
    outTransitionOptions?: {} | undefined;
  };
  /** Events type alias for {@link EmptyApplicationShell | associated component}. */
  export type Events = { [evt: string]: CustomEvent<any> };
  /** Slots type alias for {@link EmptyApplicationShell | associated component}. */
  export type Slots = { default: {} };
}

/**
 * Provides an alternate application shell that is scoped by slightly different CSS classes than
 * {@link ApplicationShell}. An application shell is a main top level slotted component that provides a reactive
 * outer wrapper and header bar for the main content component.
 *
 * Container queries (`inline-size`) are supported for `width` queries. The main app window container is named
 * `tjs-app-window` and the window content container is `tjs-app-content`. Take note that the width available
 * is the inline-size width of the app window or content minus the border constraints. Container queries will be
 * disabled if the `width` app option is `auto` or not an explicit constraint. Just a precautionary warning that If
 * you set `width` to `auto` during runtime unexpected behavior or a collapse of the app window will occur which is
 * to be expected.
 *
 * ### CSS variables
 *
 * ```
 * '--tjs-app-background': Controls the app background image; set in main `index.js`.
 * ```
 */
declare class TJSApplicationShell extends SvelteComponent<
  TJSApplicationShell.Props,
  TJSApplicationShell.Events,
  TJSApplicationShell.Slots
> {
  /** Setter for {@link TJSApplicationShell.Props.elementContent | elementContent} prop. */
  set elementContent(_: HTMLElement);

  /** Getter for {@link TJSApplicationShell.Props.elementContent | elementContent} prop. */
  get elementContent(): HTMLElement;

  /** Setter for {@link TJSApplicationShell.Props.elementRoot | elementRoot} prop. */
  set elementRoot(_: HTMLElement);

  /** Getter for {@link TJSApplicationShell.Props.elementRoot | elementRoot} prop. */
  get elementRoot(): HTMLElement;

  /** Setter for {@link TJSApplicationShell.Props.draggable | draggable} prop. */
  set draggable(_: any);

  /** Getter for {@link TJSApplicationShell.Props.draggable | draggable} prop. */
  get draggable(): any;

  /** Setter for {@link TJSApplicationShell.Props.draggableOptions | draggableOptions} prop. */
  set draggableOptions(_: any);

  /** Getter for {@link TJSApplicationShell.Props.draggableOptions | draggableOptions} prop. */
  get draggableOptions(): any;

  /** Setter for {@link TJSApplicationShell.Props.padToVisualEdge | padToVisualEdge} prop. */
  set padToVisualEdge(_: _typhonjs_svelte_runtime_base_svelte_action_dom_style.VisualEdgeSides);

  /** Getter for {@link TJSApplicationShell.Props.padToVisualEdge | padToVisualEdge} prop. */
  get padToVisualEdge(): _typhonjs_svelte_runtime_base_svelte_action_dom_style.VisualEdgeSides;

  /** Setter for {@link TJSApplicationShell.Props.scrollContainer | scrollContainer} prop. */
  set scrollContainer(_: boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData);

  /** Getter for {@link TJSApplicationShell.Props.scrollContainer | scrollContainer} prop. */
  get scrollContainer(): boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData;

  /** Setter for {@link TJSApplicationShell.Props.stylesApp | stylesApp} prop. */
  set stylesApp(_: any);

  /** Getter for {@link TJSApplicationShell.Props.stylesApp | stylesApp} prop. */
  get stylesApp(): any;

  /** Setter for {@link TJSApplicationShell.Props.stylesContent | stylesContent} prop. */
  set stylesContent(_: any);

  /** Getter for {@link TJSApplicationShell.Props.stylesContent | stylesContent} prop. */
  get stylesContent(): any;

  /** Setter for {@link TJSApplicationShell.Props.appOffsetHeight | appOffsetHeight} prop. */
  set appOffsetHeight(_: boolean | undefined);

  /** Getter for {@link TJSApplicationShell.Props.appOffsetHeight | appOffsetHeight} prop. */
  get appOffsetHeight(): boolean | undefined;

  /** Setter for {@link TJSApplicationShell.Props.appOffsetWidth | appOffsetWidth} prop. */
  set appOffsetWidth(_: boolean | undefined);

  /** Getter for {@link TJSApplicationShell.Props.appOffsetWidth | appOffsetWidth} prop. */
  get appOffsetWidth(): boolean | undefined;

  /** Setter for {@link TJSApplicationShell.Props.contentOffsetHeight | contentOffsetHeight} prop. */
  set contentOffsetHeight(_: boolean | undefined);

  /** Getter for {@link TJSApplicationShell.Props.contentOffsetHeight | contentOffsetHeight} prop. */
  get contentOffsetHeight(): boolean | undefined;

  /** Setter for {@link TJSApplicationShell.Props.contentOffsetWidth | contentOffsetWidth} prop. */
  set contentOffsetWidth(_: boolean | undefined);

  /** Getter for {@link TJSApplicationShell.Props.contentOffsetWidth | contentOffsetWidth} prop. */
  get contentOffsetWidth(): boolean | undefined;

  /** Setter for {@link TJSApplicationShell.Props.contentHeight | contentHeight} prop. */
  set contentHeight(_: boolean | undefined);

  /** Getter for {@link TJSApplicationShell.Props.contentHeight | contentHeight} prop. */
  get contentHeight(): boolean | undefined;

  /** Setter for {@link TJSApplicationShell.Props.contentWidth | contentWidth} prop. */
  set contentWidth(_: boolean | undefined);

  /** Getter for {@link TJSApplicationShell.Props.contentWidth | contentWidth} prop. */
  get contentWidth(): boolean | undefined;

  /** Setter for {@link TJSApplicationShell.Props.transition | transition} prop. */
  set transition(_: (() => undefined) | undefined);

  /** Getter for {@link TJSApplicationShell.Props.transition | transition} prop. */
  get transition(): (() => undefined) | undefined;

  /** Setter for {@link TJSApplicationShell.Props.inTransition | inTransition} prop. */
  set inTransition(_: (() => undefined) | undefined);

  /** Getter for {@link TJSApplicationShell.Props.inTransition | inTransition} prop. */
  get inTransition(): (() => undefined) | undefined;

  /** Setter for {@link TJSApplicationShell.Props.outTransition | outTransition} prop. */
  set outTransition(_: (() => undefined) | undefined);

  /** Getter for {@link TJSApplicationShell.Props.outTransition | outTransition} prop. */
  get outTransition(): (() => undefined) | undefined;

  /** Setter for {@link TJSApplicationShell.Props.transitionOptions | transitionOptions} prop. */
  set transitionOptions(_: any);

  /** Getter for {@link TJSApplicationShell.Props.transitionOptions | transitionOptions} prop. */
  get transitionOptions(): any;

  /** Setter for {@link TJSApplicationShell.Props.inTransitionOptions | inTransitionOptions} prop. */
  set inTransitionOptions(_: {} | undefined);

  /** Getter for {@link TJSApplicationShell.Props.inTransitionOptions | inTransitionOptions} prop. */
  get inTransitionOptions(): {} | undefined;

  /** Setter for {@link TJSApplicationShell.Props.outTransitionOptions | outTransitionOptions} prop. */
  set outTransitionOptions(_: {} | undefined);

  /** Getter for {@link TJSApplicationShell.Props.outTransitionOptions | outTransitionOptions} prop. */
  get outTransitionOptions(): {} | undefined;
}

/** Event / Prop / Slot type aliases for {@link TJSApplicationShell | associated component}. */
declare namespace TJSApplicationShell {
  /** Props type alias for {@link TJSApplicationShell | associated component}. */
  export type Props = {
    transition?: (() => undefined) | undefined;
    draggable?: any;
    /** @type {HTMLElement} */
    elementContent?: HTMLElement;
    /** @type {HTMLElement} */
    elementRoot?: HTMLElement;
    contentOffsetWidth?: boolean | undefined;
    contentOffsetHeight?: boolean | undefined;
    contentWidth?: boolean | undefined;
    contentHeight?: boolean | undefined;
    draggableOptions?: any;
    /**
     * When true, the inline styles for padding of the `.window-content` / main slot is adjusted for any visual edge
     * insets / border image applied to `.window-content` allowing the main slot to take up the entire visual content
     * space. You may also specify specific sides for application of visual edge padding inset constraints.
     *
     * @type {import('@typhonjs-svelte/runtime-base/svelte/action/dom/style').VisualEdgeSides}
     */
    padToVisualEdge?: _typhonjs_svelte_runtime_base_svelte_action_dom_style.VisualEdgeSides;
    /**
     * When true, or a `TJSScrollContainerData` object is defined the app shell slot is wrapped with a
     * {@link #runtime/svelte/component/container!TJSScrollContainer} component.
     *
     * @type {boolean | import('@typhonjs-svelte/runtime-base/svelte/component/container').TJSScrollContainerData}
     */
    scrollContainer?: boolean | _typhonjs_svelte_runtime_base_svelte_component_container.TJSScrollContainerData;
    stylesApp?: any;
    stylesContent?: any;
    appOffsetHeight?: boolean | undefined;
    appOffsetWidth?: boolean | undefined;
    inTransition?: (() => undefined) | undefined;
    outTransition?: (() => undefined) | undefined;
    transitionOptions?: any;
    inTransitionOptions?: {} | undefined;
    outTransitionOptions?: {} | undefined;
  };
  /** Events type alias for {@link TJSApplicationShell | associated component}. */
  export type Events = { [evt: string]: CustomEvent<any> };
  /** Slots type alias for {@link TJSApplicationShell | associated component}. */
  export type Slots = { default: {} };
}

/**
 * Provides the data and types for application shells `#internal` context.
 */
declare namespace AppShell {
  /**
   * All context data.
   */
  namespace Context {
    /**
     * Defines the internal stores available for application shells.
     */
    type InternalAppStores = {
      /**
       * Content offset width when content resize observation enabled.
       */
      contentOffsetWidth: Readable<number>;
      /**
       * Content offset height when content resize observation enabled.
       */
      contentOffsetHeight: Readable<number>;
      /**
       * Content width minus padding / border when content resize observation enabled.
       */
      contentWidth: Readable<number>;
      /**
       * Content height minus padding / border when content resize observation enabled.
       */
      contentHeight: Readable<number>;
      /**
       * Are container queries enabled.
       */
      cqEnabled: Readable<boolean>;
      /**
       * The content element.
       */
      elementContent: Readable<HTMLElement>;
      /**
       * The main app shell element.
       */
      elementRoot: Readable<HTMLElement>;
      /**
       * The visual edge insets of the window content area.
       */
      visualEdgeInsets: Readable<{
        top: number;
        right: number;
        bottom: number;
        left: number;
      }>;
    };
    /**
     * The `#internal` context data.
     */
    interface Internal {
      /**
       * Returns stores holding the current container query enabled state and `elementRoot` / `elementContent`
       * instances.
       */
      get stores(): Readonly<InternalAppStores>;
    }
  }
}

export { AppShell, ApplicationShell, EmptyApplicationShell, TJSApplicationShell };
