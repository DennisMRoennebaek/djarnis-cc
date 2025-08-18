'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppBar, Toolbar, Container, Box, Stack } from '@mui/material';

const LINKS = [
  { href: '/', label: 'Me' },
  { href: '/skills', label: 'Skills' },
  { href: '/portfolio', label: 'Portfolio' },
];

function NavItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = href === '/' ? pathname === '/' : pathname?.startsWith(href);

  return (
    <Box
      component={Link}
      href={href}
      aria-current={active ? 'page' : undefined}
      sx={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2.5,
        pb: 1.25,
        borderRadius: 1,
        textDecoration: 'none',
        color: 'text.primary',
        transition: 'color 200ms ease',
        '::after': {
          content: '""',
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 6,
          height: 2,
          borderRadius: 2,
          backgroundColor: 'currentColor',
          transform: active ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'center',
          transition: 'transform 300ms cubic-bezier(.2,.8,.2,1)',
        },
        '&:hover::after': {
          transform: 'scaleX(1)',
        },
      }}
    >
      {label}
    </Box>
  );
}

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        backgroundColor: (theme) =>
          `rgba(${parseInt(theme.palette.background.default.slice(1, 3), 16)},${parseInt(theme.palette.background.default.slice(3, 5), 16)},${parseInt(theme.palette.background.default.slice(5, 7), 16)},0.8)`,
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        zIndex: (t) => t.zIndex.appBar,
      }}
    >
      <Toolbar disableGutters>
        <Container sx={{ display: 'flex', justifyContent: 'center' }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{
              py: 0.5,
              // allow slight horizontal scroll on tiny screens without wrapping
              overflowX: { xs: 'auto', sm: 'visible' },
            }}
          >
            {LINKS.map((l) => (
              <NavItem key={l.href} {...l} />
            ))}
          </Stack>
        </Container>
      </Toolbar>
    </AppBar>
  );
}
