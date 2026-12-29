import { Tectra, definePreset } from '@tectra-ng/themes';

const RETRO_SEMANTIC = {
  primary: {
    base: '#ff00cc',
    hover: '#cc00ff',
    active: '#9900cc',
    contrast: '#ffff00',
    soft: '#ffccff',
    softText: '#990099',
  },
  secondary: {
    base: '#c0c0c0',
    hover: '#d4d0c8',
    active: '#a0a0a0',
    border: '#ffffff',
    contrast: '#000000',
  },
  success: {
    base: '#00aa00',
    hover: '#008800',
    active: '#006600',
    contrast: '#ffff00',
    soft: '#ccffcc',
  },
  info: {
    base: '#0000ff',
    hover: '#0000cc',
    active: '#000099',
    contrast: '#00ffff',
    soft: '#ccffff',
  },
  warn: {
    base: '#ff6600',
    hover: '#ff3300',
    active: '#cc3300',
    contrast: '#ffff00',
    soft: '#ffffcc',
  },
  danger: {
    base: '#ff0000',
    hover: '#cc0000',
    active: '#990000',
    contrast: '#ffff00',
    soft: '#ffcccc',
  },
  surface: {
    ground: '#000080',
    card: '#ffff99',
    hover: '#00ffff',
    border: '#808080',
    overlay: '#c0c0c0',
    overlayBorder: '#ffffff',
  },
  text: { primary: '#000080', hover: '#ff0000', muted: '#800080', mutedHover: '#ff00ff' },
  field: {
    background: '#ffffff',
    disabledBackground: '#c0c0c0',
    border: '#808080',
    hoverBorder: '#ff00ff',
    color: '#000000',
    placeholder: '#808080',
    icon: '#000000',
  },
  highlight: {
    background: '#000080',
    focusBackground: '#0000ff',
    color: '#ffffff',
    focusColor: '#ffff00',
  },
  list: { focusBackground: '#ffff00' },
  mask: { background: 'rgba(255, 0, 255, 0.35)' },
  focusRing: { color: '#ff0000' },
  content: { radius: '0px', shadow: '6px 6px 0 #000000' },
};

export const RETRO_PRESET = definePreset(Tectra, {
  name: 'retro-90s',
  light: RETRO_SEMANTIC,
  dark: RETRO_SEMANTIC,
  components: {
    dialog: {
      root: {
        background: '#c0c0c0',
        color: '#000000',
        borderWidth: '3px',
        borderColor: '#dfdfdf',
        borderRadius: '0px',
        shadow: '8px 8px 0 rgba(0, 0, 0, 0.6)',
        enterDuration: '0.01s',
        leaveDuration: '0.01s',
      },
      header: { padding: '4px 6px' },
      title: { fontSize: '14px', fontWeight: '700' },
      content: { padding: '14px 16px 0', lastPaddingBottom: '16px' },
      footer: { padding: '14px 16px' },
    },
    progressBar: {
      root: {
        height: '22px',
        borderRadius: '0px',
        trackBackground: '#b0b0b0',
        labelColor: '#000000',
      },
      lg: { height: '26px' },
      primary: '#000080',
    },
    rating: { root: { activeColor: '#ff0000', color: '#808080', hoverColor: '#ff00ff' } },
    toast: {
      item: {
        background: '#ffff00',
        borderRadius: '0px',
        color: '#ff0000',
        shadow: '6px 6px 0 #000000',
      },
    },
    knob: {
      root: {
        valueColor: '#00ff00',
        rangeColor: '#333333',
        textColor: '#00ff00',
        handleBorderColor: '#ff00ff',
      },
    },
    menu: {
      item: { color: '#000000', focusBackground: '#000080', focusColor: '#ffff00' },
      icon: { color: '#ff00cc', focusColor: '#ffff00' },
    },
    selectButton: {
      root: { background: '#000080', borderRadius: '0px' },
      item: { color: '#00ffff', hoverColor: '#ffff00', borderRadius: '0px' },
    },
    tabs: {
      segmented: {
        background: '#008080',
        borderColor: '#00ffff',
        borderWidth: '4px',
        borderRadius: '0px',
        tab: {
          borderRadius: '0px',
          color: '#ffffff',
          hoverColor: '#ffff00',
          activeBackground: '#ff0000',
          fontSize: '16px',
        },
      },
    },
    slider: {
      root: {
        trackSize: '8px',
        trackBackground: '#404040',
        rangeBackground: '#00ff00',
        trackBorderRadius: '0px',
      },
    },
    table: {
      row: { background: '#ffffff', stripedBackground: '#ccffff', hoverBackground: '#ffff00' },
      headerCell: { background: '#000080', color: '#ffff00', fontSize: '14px' },
      bodyCell: { padding: '4px 8px', height: '40px' },
    },
    analogClock: {
      root: {
        size: '130px',
        background: '#00ffff',
        borderColor: '#ff00ff',
        shadow: '0 0 0 6px #ffff00',
      },
    },
  },
  css: `:root {
  --tx-radius-xs: 0px;
  --tx-radius-sm: 0px;
  --tx-radius-md: 0px;
  --tx-radius-lg: 0px;
  --tx-radius-xl: 0px;
}`,
});
