/* import { Box, Typography, Divider, List, ListItem, ListItemText } from '@mui/material';

interface Producto {
  title: string;
  cantidad: number;
  price: number;
  precioUnitario: number;
}

interface FacturaCompraProps {
  productos: Producto[];
  nombreCliente: string;
  emailCliente: string;
}

export const FacturaCompra = ({ productos, nombreCliente, emailCliente }: FacturaCompraProps) => {
  const numeroPedido = `#ORD-${Math.floor(Math.random() * 1000000)}`;
  const total = productos.reduce((acc, prod) => acc + prod.price * prod.cantidad, 0);
  return (
    <Box sx={{ p: 4, border: '1px solid #ccc', borderRadius: 2, maxWidth: 500, mx: 'auto', bgcolor: '#fafafa' }}>
      <Typography variant="h5" gutterBottom>Factura de Compra</Typography>
      <Typography variant="subtitle1" color="text.secondary">Orden de compra: {numeroPedido}</Typography>

      <Divider sx={{ my: 2 }} />

      <Typography variant="body1"><strong>Cliente:</strong> {nombreCliente}</Typography>
      <Typography variant="body2" color="text.secondary">{emailCliente}</Typography>

      <Divider sx={{ my: 2 }} />

      <List>
        {productos.map((prod, index) => (
          <ListItem key={index} disableGutters>
            <ListItemText
              primary={(prod.title && prod.cantidad) ? `${prod.title} x${prod.cantidad}` : `algo x1`}
              secondary={prod.price ? `$${prod.price.toFixed(2)} c/u` : `123456789 c/u`}
            />
            <Typography variant="body2">
              ${ (prod.price * prod.cantidad).toFixed(2) }
            </Typography>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6" align="right">Total: ${total.toFixed(2)}</Typography>
    </Box>
  );
}; */
import { Producto } from '../Contextos/CarritoContext';
import { Box, Typography, Divider, List, ListItem, ListItemText, Button } from '@mui/material';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const handleDownloadPDF = async () => {
  const facturaElement = document.getElementById('factura-compra');
  if (!facturaElement) return;

  const canvas = await html2canvas(facturaElement);
  const imgData = canvas.toDataURL('image/png');

  const pdf = new jsPDF();
  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save('factura_compra.pdf');
};

const acortadorDEnombres = (cadena: string) =>{
    const nuevo: string[]= cadena.split(" ")
    return `${nuevo[0]} ${nuevo[1]} ${nuevo[2]} `
}








interface FacturaCompraProps {
  productos: Producto[];
  nombreCliente: string | undefined;
  emailCliente: string | undefined;
}

export const FacturaCompra = ({ productos, nombreCliente, emailCliente }: FacturaCompraProps) => {
  const numeroPedido = `#ORD-${Math.floor(Math.random() * 1000000)}`;
  const total = productos.reduce((acc, prod) => acc + prod.price * (prod.cantidad ? prod.cantidad : 1), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box id="factura-compra" sx={{ p: 4, borderRadius: 3, boxShadow: 3, bgcolor: '#fff', maxWidth: 500, mx: 'auto' }}>
        <Typography variant="h5" gutterBottom>🎉 ¡Gracias por tu compra!</Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Cada pedido impulsa nuestro proyecto. Valoramos tu confianza.
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" ><strong>Pedido:</strong> {numeroPedido}</Typography>
        {
        (nombreCliente && emailCliente) ? <>
                                            <Typography variant="body1" color="text.secondary"><strong>Cliente:</strong> {nombreCliente}</Typography>
                                            <Typography variant="body2" color="text.secondary">{emailCliente}</Typography>
                                            </>
                                        : "" 
        }
        <Divider sx={{ my: 2 }} />

        <List>
          {productos.map((prod, index) => (
            <ListItem key={index} disableGutters>
              <ListItemText
                primary={`${acortadorDEnombres(prod.title)} x${prod.cantidad}`}
                secondary={`$${prod.price.toFixed(2)} c/u`}
              />
              <Typography variant="body2">
                ${ (prod.price * (prod.cantidad ? prod.cantidad : 1)).toFixed(2) }
              </Typography>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" align="right">Total: ${total.toFixed(2)}</Typography>

        <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={handleDownloadPDF}>
          Descargar comprobante
        </Button>
      </Box>
    </motion.div>
  );
};

