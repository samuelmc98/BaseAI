-- BaseIA — Esquema de Base de Datos Relacional (PostgreSQL)
-- Preparado para la migración a Backend con Python + FastAPI

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    plan VARCHAR(20) NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
    selected_career VARCHAR(50) DEFAULT 'ai-engineer',
    study_seconds INTEGER DEFAULT 0,
    personal_notes TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS levels (
    id INTEGER PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    status VARCHAR(30) NOT NULL CHECK (status IN ('Disponible', 'En desarrollo', 'Próximamente')),
    description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS modules (
    id VARCHAR(20) PRIMARY KEY,
    level_id INTEGER NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    objectives TEXT NOT NULL,
    code_example TEXT,
    passing_score INTEGER NOT NULL DEFAULT 70
);

CREATE TABLE IF NOT EXISTS user_module_progress (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    module_id VARCHAR(20) NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    quiz_score INTEGER CHECK (quiz_score >= 0 AND quiz_score <= 100),
    needs_review BOOLEAN GENERATED ALWAYS AS (quiz_score IS NOT NULL AND quiz_score < 70) STORED,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (user_id, module_id)
);

CREATE TABLE IF NOT EXISTS lab_projects (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    architecture_notes TEXT,
    source_code TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS radar_resources (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    recommended_level VARCHAR(50),
    source_name VARCHAR(150) NOT NULL,
    url TEXT NOT NULL,
    summary TEXT NOT NULL,
    published_label VARCHAR(50)
);
