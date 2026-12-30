import { Component } from 'react';

export interface BoardProps {
  theme: 'dark' | 'light';
  /** The screen's own shadow root, so its styles and ids never leak into the page. */
  root: ShadowRoot;
  data?: object;
}

/** Base class for the app screens in ./screens. Each one brings its own state, timers and animations. */
export class Board extends Component<BoardProps, any> {
  state: any = {};
  get root() {
    return this.props.root;
  }
}
