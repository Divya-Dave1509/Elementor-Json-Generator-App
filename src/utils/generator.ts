import { ElementorElement, ElementorJSON, ElementorSection, ElementorColumn, ElementorContainer, ElementorWidget } from '@/types/elementor';

export const generateElementorJSON = (
  elements: ElementorElement[],
  title: string = 'Elementor JSON Builder Template',
  version: string = '0.4'
): ElementorJSON => {
  return {
    version,
    title,
    type: 'page',
    content: elements,
  };
};

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 7);
};

export const createSectionWithStructure = (structure: number[]): ElementorSection => {
  const sectionId = generateId();
  return {
    id: sectionId,
    elType: 'section',
    settings: {},
    elements: structure.map((width) => ({
      id: generateId(),
      elType: 'column',
      settings: {
        _column_size: width,
      },
      elements: [],
      isInner: false,
    })),
  };
};

export const createContainer = (direction: 'row' | 'column' = 'row'): ElementorContainer => {
  return {
    id: generateId(),
    elType: 'container',
    settings: {
        container_type: direction === 'row' ? 'flex' : 'grid',
    },
    elements: [],
  };
};

export const createWidget = (widgetType: string): ElementorWidget => {
  return {
    id: generateId(),
    elType: 'widget',
    widgetType,
    settings: {},
    elements: [],
  };
};
