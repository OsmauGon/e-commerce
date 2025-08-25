import { useContext } from 'react';
import '../estilos/navbar.css'
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';
import { ThemeModeSwitch }  from '../Componentes/ThemeModeSwitch'
import { NavLink } from 'react-router-dom';
import { Badge } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { CarritoContext } from '../Contextos/CarritoContext';

const pages = ['Inicio', 'Productos', 'Compras'];

export const Navbar2 = () => {
  const carritoContext = useContext(CarritoContext)
  if(carritoContext){
    const {listaCompras} = carritoContext;
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  return (
    <AppBar position="static" color="transparent" sx={{bgcolor: "transparent"}}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none', js: "between" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <NavLink className="nav-link active" aria-current="page" to={(page != "Inicio")? `/${page.toLowerCase()}` : "/"}>{page}</NavLink>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <NavLink className="nav-link active fs-4" aria-current="page" to={(page != "Inicio")? `/${page.toLowerCase()}` : "/"}>{page}</NavLink>
                </MenuItem>
              ))}
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <ThemeModeSwitch></ThemeModeSwitch>
          </Box>
          <Box sx={{ flexGrow: 0 }}>
            <NavLink to="/compras" className="navbarLink" >              
                <Badge badgeContent={listaCompras.length} color="primary">
                    <ShoppingCart />
                </Badge>
            </NavLink>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );


  }

}
