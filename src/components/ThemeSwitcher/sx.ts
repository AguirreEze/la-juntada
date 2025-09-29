import type SxDef from '../../styles/theme/SxDef';

const useSx = (): SxDef => ({
  rail: {
    display: {
      xs: 'none',
      md: 'flex',
    },
    alignItems: 'center',
    height: '30px',
    width: '50px',
    padding: '4px',
    border: '1px solid',
    borderRadius: '15px',
    cursor: 'pointer',
  },
  iconContainer: {
    width: '20px',
    height: '20px',
    transition: 'all .25s',
    transform: theme =>
      theme.palette.mode === 'light' ? 'translate(20px)' : 'none',
  },
  icon: {
    width: '20px',
    height: '20px',
  },
});

export default useSx;
