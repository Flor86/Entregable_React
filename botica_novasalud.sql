-- Database: botica_novasalud
CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(50) NOT NULL
);

CREATE TABLE productos (
    id_producto SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    categoria VARCHAR(100),
    precio NUMERIC(10,2) NOT NULL,
    stock INTEGER NOT NULL,
    fecha_vencimiento DATE,
    proveedor VARCHAR(150)
);

CREATE TABLE ventas (
    id_venta SERIAL PRIMARY KEY,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total NUMERIC(10,2) NOT NULL,
    id_usuario INTEGER,
    
    CONSTRAINT fk_usuario
    FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario)
);

CREATE TABLE detalle_venta (
    id_detalle SERIAL PRIMARY KEY,
    id_venta INTEGER,
    id_producto INTEGER,
    cantidad INTEGER NOT NULL,
    subtotal NUMERIC(10,2) NOT NULL,

    CONSTRAINT fk_venta
    FOREIGN KEY (id_venta)
    REFERENCES ventas(id_venta),

    CONSTRAINT fk_producto
    FOREIGN KEY (id_producto)
    REFERENCES productos(id_producto)
);

INSERT INTO usuarios (nombre, correo, password, rol)
VALUES
('Administrador', 'admin@botica.com', '123456', 'admin'),
('Vendedor', 'vendedor@botica.com', '123456', 'vendedor');

INSERT INTO productos (nombre, categoria, precio, stock, fecha_vencimiento, proveedor)
VALUES
('Paracetamol', 'Medicamentos', 5.50, 50, '2027-05-10', 'Inkafarma'),
('Ibuprofeno', 'Medicamentos', 8.00, 30, '2027-08-15', 'Mifarma'),
('Vitamina C', 'Suplementos', 12.00, 20, '2026-12-20', 'Boticas Perú');