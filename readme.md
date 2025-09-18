# Ingresos Semanales

Una aplicación web sencilla para registrar los ingresos semanales de un negocio y calcular automáticamente la Base imponible y el IVA (21%). La app permite generar PDFs por semana o por mes, y está optimizada para ser usada desde el celular.

## Características

- Selección de mes y año.
- Cálculo automático de semanas del mes (lunes a domingo).
- Formulario para ingresar el total con IVA por cada semana.
- Cálculo automático de Base y IVA.
- Descarga de PDF por semana o de todo el mes.
- Implementación en Vanilla JS, HTML y CSS.
- Totalmente responsive y mobile-friendly.

## Estructura del proyecto

```
ingresos-semanales/
│── index.html
│── style.css
│── script.js
```

## Instalación y uso

1. Clonar el repositorio:
```bash
git clone https://github.com/tuusuario/ingresos-semanales.git
```

2. Abrir `index.html` en cualquier navegador.

3. Ingresar año y mes, hacer clic en "Generar Semanas".

4. Introducir el total con IVA por cada semana.

5. Descargar PDFs por semana o del mes completo.

## Tecnologías

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- [jsPDF](https://github.com/parallax/jsPDF) + [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) para la generación de PDFs

## Deploy

Este proyecto se puede desplegar fácilmente en Vercel como sitio estático:
1. Crear cuenta en [Vercel](https://vercel.com).
2. Subir el repositorio.
3. El deploy se realiza automáticamente y se obtiene un enlace accesible desde cualquier dispositivo.

## Licencia

MIT License