export type ElementorElementType = 'section' | 'column' | 'widget' | 'container';

export interface ElementorSettings {
  [key: string]: any;
}

export interface ElementorElement {
  id: string;
  elType: ElementorElementType;
  isInner?: boolean;
  settings: ElementorSettings;
  elements: ElementorElement[];
  widgetType?: string; // Only for widgets
}

export interface ElementorSection extends ElementorElement {
  elType: 'section';
  elements: ElementorColumn[];
}

export interface ElementorColumn extends ElementorElement {
  elType: 'column';
  elements: (ElementorWidget | ElementorSection)[]; // Columns can contain widgets or inner sections
}

export interface ElementorContainer extends ElementorElement {
  elType: 'container';
  elements: (ElementorContainer | ElementorWidget)[];
}

export interface ElementorWidget extends ElementorElement {
  elType: 'widget';
  widgetType: string;
}

export interface ElementorJSON {
  version: string;
  title: string;
  type: string;
  content: ElementorElement[];
}
