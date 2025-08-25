import React, {  useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import electronicsImg from '../../public/img/electronic.jpg'
import jeweleryImg from '../../public/img/jowe.jpg';
import mensClothingImg from '../../public/img/men clocth.jpg';
import womensClothingImg from '../../public/img/women cloth.jpg';
//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const categories = [
  { name: 'Electronica', image: electronicsImg },
  { name: 'Joyeria', image: jeweleryImg },
  { name: "Ropa de hombre", image: mensClothingImg },
  { name: "Ropa de mujer", image: womensClothingImg },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % categories.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);;

  const currentCategory = categories[currentIndex];
  return (
    <>
      <Box
        sx={{
          backgroundImage: `url(${currentCategory.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '350px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center',
          transition: 'background-image 1s ease-in-out',
          borderRadius: '20px'
        }}
        >
          <Typography variant="h5" gutterBottom sx={{ backgroundColor: 'rgba(25,118,210,0.5)', p: 2 ,borderRadius: '20px'}}>
          Explorá lo mejor en {currentCategory.name}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate('/productos')}
            sx={{ mt: 3 }}
          >
            Explorar productos
          </Button>
      </Box>
    </>
    )
};