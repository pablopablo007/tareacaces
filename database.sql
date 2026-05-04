-- Habilitar la extensión para UUID si no está habilitada
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Crear la tabla registro_caces
CREATE TABLE public.registro_caces (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombres_apellidos TEXT NOT NULL,
    carrera TEXT NOT NULL,
    seccion TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Configurar políticas de seguridad (Row Level Security)
ALTER TABLE public.registro_caces ENABLE ROW LEVEL SECURITY;

-- Permitir inserción anónima (para que el frontend web pueda insertar sin login de usuario)
CREATE POLICY "Permitir inserciones anonimas" ON public.registro_caces
    FOR INSERT WITH CHECK (true);

-- Permitir lectura anónima (para que el mini dashboard pueda mostrar la lista)
CREATE POLICY "Permitir lectura anonima" ON public.registro_caces
    FOR SELECT USING (true);
