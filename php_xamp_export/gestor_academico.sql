-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 11-06-2025 a las 08:55:21
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gestor_academico`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cursos`
--

CREATE TABLE `cursos` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `instructor` varchar(100) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `properties` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`properties`)),
  `icon` varchar(16) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `cursos`
--

INSERT INTO `cursos` (`id`, `user_id`, `name`, `description`, `instructor`, `created_at`, `properties`, `icon`) VALUES
(7, 0, 'Español', '', 'Jose Luis Quiñones', '2025-06-01 23:15:08', NULL, NULL),
(8, 0, 'Desarrollo Web', '', 'Juan Carlos Ponce', '2025-06-04 23:43:55', '[{\"name\":\"ccorreo\",\"value\":\"asdffgsdg\"}]', NULL),
(9, 0, 'React', NULL, 'Miguel Martinez', '2025-06-05 08:33:36', NULL, NULL),
(10, 0, 'JavaScript', '', 'MRX', '2025-06-05 16:15:38', '[]', NULL),
(11, 0, 'Matematicas', '', 'Quirino Hero', '2025-06-06 09:14:35', '[{\"name\":\"cORREO\",\"value\":\"@\"}]', NULL),
(12, 0, 'Guitarra', NULL, 'Juana la Cubana', '2025-06-06 09:19:16', NULL, NULL),
(13, 0, 'Python', NULL, 'Ing. Oscar', '2025-06-06 09:26:42', NULL, NULL),
(14, 0, 'Ajedrez', NULL, 'Meño', '2025-06-06 09:26:56', NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `date` date NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `events`
--

INSERT INTO `events` (`id`, `user_id`, `title`, `date`, `description`) VALUES
(1, 7, 'Resumen', '2025-06-04', 'asdasd'),
(2, 7, 'Ensayo', '2025-06-05', 'asdaf'),
(3, 8, 'Resumen', '2025-06-03', 'Baila como Juana la cubana'),
(4, 8, 'Ensayo', '2025-06-03', 'asdd'),
(5, 9, 'Portafolio de evidencias', '2025-06-06', 'Unir todas las practicas en un solo documento'),
(6, 9, 'Resumen', '2025-06-28', ''),
(7, 10, 'Cita medica', '2025-06-13', 'Comprobante ----\nIne\nCURP'),
(8, 10, 'Cita', '2025-06-20', ''),
(9, 10, 'Gym', '2025-06-24', '');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `materias`
--

CREATE TABLE `materias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `notas`
--

CREATE TABLE `notas` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `unit_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `created_at` datetime NOT NULL,
  `key_concepts` text DEFAULT NULL,
  `summary` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `notas`
--

INSERT INTO `notas` (`id`, `user_id`, `unit_id`, `title`, `content`, `created_at`, `key_concepts`, `summary`) VALUES
(3, 7, 5, 'HOLA SOY UNA EDICIÓN DE NOTA', 'fds', '2025-06-06 08:20:22', 'dasd', 'g'),
(4, 9, 6, 'NOTAS', 'asdsfsgsgde', '2025-06-06 17:16:13', 'psoc', ''),
(5, 7, 9, '¿Que es un servicio?', 'vbn', '2025-06-10 08:03:50', 'zxc', 'mlñ'),
(6, 7, 9, 'HOLA SOY UN SERVICIO', '2', '2025-06-10 08:17:59', '1', '3'),
(7, 8, 4, 'Adyacentes', 'def', '2025-06-10 09:18:18', 'abc', 'ghi'),
(10, 7, 5, 'soy una nota nuev aen uniudad   dsa', 'asdd', '2025-06-10 10:00:01', 'a', 'asdd');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tareas`
--

CREATE TABLE `tareas` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `curso_id` int(11) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `due_date` date NOT NULL,
  `status` varchar(30) DEFAULT 'pendiente',
  `priority` varchar(20) DEFAULT 'media',
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `tareas`
--

INSERT INTO `tareas` (`id`, `user_id`, `curso_id`, `title`, `description`, `due_date`, `status`, `priority`, `created_at`) VALUES
(13, 8, 10, 'Esttructura de datos', 'Esttructura de datos', '2025-06-06', 'En curso', 'alta', '2025-06-05 16:15:56'),
(14, 8, 9, 'Resumen', 'Resumen', '2025-06-07', 'En curso', 'baja', '2025-06-05 16:16:14'),
(15, 8, 9, 'aads', 'aads', '2025-06-18', 'Pendiente', 'alta', '2025-06-05 21:24:55'),
(16, 9, 12, 'Resumen', 'Resumen', '2025-06-28', 'Pendiente', 'alta', '2025-06-06 09:18:28'),
(17, 9, 11, 'ascasf', 'ascasf', '2025-06-24', 'En curso', 'baja', '2025-06-06 09:19:04'),
(19, 10, 13, 'Ensayo', 'Ensayo', '2025-06-20', 'En curso', 'media', '2025-06-06 09:31:39'),
(20, 7, 8, 'asd', 'asd', '2025-06-12', 'En curso', 'baja', '2025-06-10 02:01:12'),
(21, 7, 8, 'fg', 'fg', '2025-06-04', 'En curso', 'baja', '2025-06-10 02:01:21');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `unidades`
--

CREATE TABLE `unidades` (
  `id` int(11) NOT NULL,
  `course_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `period_start` date DEFAULT NULL,
  `period_end` date DEFAULT NULL,
  `status` varchar(50) DEFAULT '',
  `period` varchar(50) DEFAULT '',
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `unidades`
--

INSERT INTO `unidades` (`id`, `course_id`, `name`, `description`, `period_start`, `period_end`, `status`, `period`, `created_at`) VALUES
(1, 7, 'Pedro Páramo', 'Leyendas', NULL, NULL, '', '', '2025-06-01 23:55:14'),
(2, 7, 'Minotauro', 'Mitología', NULL, NULL, '', '', '2025-06-02 00:04:19'),
(3, 9, 'UNidad1', 'Logica básica', NULL, NULL, '', '', '2025-06-05 08:34:15'),
(4, 10, 'Teorema de Pitagoras', 'El teorema es.....', '2025-06-06', '2025-06-28', 'Sin empezar', '', '2025-06-05 22:27:52'),
(5, 8, 'Introduccuón', 'Se describe como funciona los componentes de angular', '2025-06-12', '2025-06-20', 'Sin empezar', '', '2025-06-05 23:13:52'),
(6, 11, 'Acordes', 'Intriduccuóna los elemtos de una guitarra', NULL, NULL, '', '', '2025-06-06 09:15:21'),
(7, 13, 'Introdccuón', 'Se abordan conceptos básicos', NULL, NULL, '', '', '2025-06-06 09:27:41'),
(8, 13, 'Estructura de datos', '', NULL, NULL, '', '', '2025-06-06 09:28:27'),
(9, 8, 'Servicios', 'Se define como fuincioan los servicios', NULL, NULL, '', '', '2025-06-10 00:03:15');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('usuario','admin') NOT NULL DEFAULT 'usuario',
  `acceso` enum('permitido','denegado') NOT NULL DEFAULT 'permitido',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `username`, `email`, `password`, `rol`, `acceso`, `created_at`) VALUES
(7, 'Juan Carlos', 'juan@gmial.com', '852', 'usuario', 'permitido', '2025-06-05 05:43:10'),
(8, 'Juanaa', 'juanaa@gmail.com', '741', 'usuario', 'permitido', '2025-06-05 14:32:35'),
(9, 'Uziel', 'uziel@gmail.com', '123', 'usuario', 'permitido', '2025-06-06 15:12:56'),
(10, 'Tristan Asesino', 'tristan@gmail.com', '9833', 'usuario', 'permitido', '2025-06-06 15:25:37');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios_cursos`
--

CREATE TABLE `usuarios_cursos` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `curso_id` int(11) NOT NULL,
  `fecha_inscripcion` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios_cursos`
--

INSERT INTO `usuarios_cursos` (`id`, `user_id`, `curso_id`, `fecha_inscripcion`) VALUES
(8, 7, 8, '2025-06-04 23:43:55'),
(9, 8, 9, '2025-06-05 08:33:36'),
(10, 8, 10, '2025-06-05 16:15:38'),
(11, 9, 11, '2025-06-06 09:14:35'),
(12, 9, 12, '2025-06-06 09:19:16'),
(13, 10, 13, '2025-06-06 09:26:42'),
(14, 10, 14, '2025-06-06 09:26:56');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cursos`
--
ALTER TABLE `cursos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_events_user` (`user_id`);

--
-- Indices de la tabla `materias`
--
ALTER TABLE `materias`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `notas`
--
ALTER TABLE `notas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indices de la tabla `tareas`
--
ALTER TABLE `tareas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `fk_tareas_curso` (`curso_id`);

--
-- Indices de la tabla `unidades`
--
ALTER TABLE `unidades`
  ADD PRIMARY KEY (`id`),
  ADD KEY `course_id` (`course_id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `usuarios_cursos`
--
ALTER TABLE `usuarios_cursos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `curso_id` (`curso_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `cursos`
--
ALTER TABLE `cursos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `materias`
--
ALTER TABLE `materias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `notas`
--
ALTER TABLE `notas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `tareas`
--
ALTER TABLE `tareas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT de la tabla `unidades`
--
ALTER TABLE `unidades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `usuarios_cursos`
--
ALTER TABLE `usuarios_cursos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `events`
--
ALTER TABLE `events`
  ADD CONSTRAINT `fk_events_user` FOREIGN KEY (`user_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `notas`
--
ALTER TABLE `notas`
  ADD CONSTRAINT `notas_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `tareas`
--
ALTER TABLE `tareas`
  ADD CONSTRAINT `fk_tareas_curso` FOREIGN KEY (`curso_id`) REFERENCES `cursos` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `tareas_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `unidades`
--
ALTER TABLE `unidades`
  ADD CONSTRAINT `unidades_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `cursos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `usuarios_cursos`
--
ALTER TABLE `usuarios_cursos`
  ADD CONSTRAINT `usuarios_cursos_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `usuarios_cursos_ibfk_2` FOREIGN KEY (`curso_id`) REFERENCES `cursos` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
