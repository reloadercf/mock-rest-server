import express from 'express';
import multer from 'multer';
import cors from 'cors';

const app = express();
const PORT = 3002;

// Configuración de CORS para permitir peticiones de cualquier dominio (HTTP y HTTPS)
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
    credentials: true,
    preflightContinue: false,
    optionsSuccessStatus: 204
}));

// Middleware para asegurar conexiones HTTP sin redirección a HTTPS
app.use((req, res, next) => {
    // Permitir conexiones HTTP explícitamente
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept, Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    
    // Manejar preflight requests
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    
    next();
});

// Configuración de Multer para procesar texto sin guardar archivos
const upload = multer();

// Middlewares para lectura de datos dinámicos
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// Endpoint dinámico universal
app.post('/api/dinamico', upload.none(), (req, res) => {
    // req.body almacena cualquier estructura de datos enviada
    const datosRecibidos = req.body; 
    const llaves = Object.keys(datosRecibidos);
    // Validación si llega vacío
    if (llaves.length === 0) {
        return res.status(400).json({ 
            status: "error", 
            message: "No se recibieron campos en la petición." 
        });
    }

    // Procesamiento dinámico (ejemplo: mostrar en consola)
    console.log("--- Nuevos datos recibidos ---");
    for (const [campo, valor] of Object.entries(datosRecibidos)) {
        console.log(`[Campo]: ${campo} | [Valor]: ${valor}`);
    }

    // Respuesta flexible al cliente
    res.json({
        status: "success",
        message: "Campos procesados correctamente",
        cantidadCampos: llaves.length,
        esquemaRecibido: llaves
    });
});

// Endpoint para consultar estado de pedido
app.get('/pedido/1', (req, res) => {
    console.log('user request server');
    res.json({
        "status": "en traslado",
        "destino": "pachuca",
        "client": "Carlos"
    });
});

app.get('/', (req, res) => {
    console.log('User visit server');
    res.send('Servidor Express activo y listo para recibir peticiones.');
});

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
    console.log(`Conexiones HTTP permitidas en el puerto ${PORT}`);
    console.log(`CORS configurado para permitir cualquier origen`);
});
