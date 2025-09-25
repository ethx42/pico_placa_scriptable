# Pico y Placa Scriptable Widget 🚗🇨🇴

Un widget para iOS que muestra las restricciones de **Pico y Placa** de ciudades colombianas usando geolocalización automática.

## 📱 Características

- **Geolocalización automática**: Detecta tu ciudad actual usando GPS
- **Soporte para 39 ciudades colombianas**: Bogotá, Medellín, Cali, Barranquilla, y más
- **Actualización automática**: Se actualiza diariamente a las 6:00 AM
- **Configuración manual**: Permite especificar una ciudad fija mediante parámetros
- **Diseño optimizado**: Compatible con Home Screen y Lock Screen
- **Fuente confiable**: Datos obtenidos de [pyphoy.com](https://www.pyphoy.com/)

## 🏙️ Ciudades Soportadas

El widget soporta las siguientes 39 ciudades colombianas:

- **Región Andina**: Armenia, Bogotá, Bucaramanga, Fusagasugá, Girardot, Ibagué, Manizales, Pereira, Popayán, Tunja
- **Región Antioqueña**: Barbosa, Bello, Caldas, Copacabana, Envigado, Girardota, Itagüí, La Estrella, Medellín, Sabaneta
- **Región Caribe**: Barranquilla, Cartagena, Malambo, Montería, Santa Marta, Sincelejo, Soledad, Turbaco
- **Región Pacífica**: Buenaventura, Cali, Quibdó
- **Región Oriental**: Cúcuta, Ocaña, Pamplona, Soacha, Villavicencio
- **Región Sur**: Pasto (ciudad por defecto)
- **Otras**: Dosquebradas, Ipiales

## 🚀 Instalación

### Requisitos
- iPhone o iPad con iOS 14+
- App **Scriptable** (disponible gratis en App Store)

### Pasos de instalación

1. **Instala Scriptable** desde la App Store
2. **Descarga el script**:
   - Copia el contenido de `picoplaca.js`
   - Abre Scriptable y crea un nuevo script
   - Pega el código y guarda como "Pico y Placa"
3. **Configura el widget**:
   - Ve al Home Screen y mantén presionado para entrar en modo edición
   - Toca el botón "+" para agregar widget
   - Busca "Scriptable" y selecciona el tamaño Small
   - Configura el widget para ejecutar el script "Pico y Placa"

## ⚙️ Configuración

### Modo Automático (Recomendado)
Por defecto, el widget detecta automáticamente tu ubicación y muestra la información de Pico y Placa correspondiente.

**Permisos necesarios**: El widget solicitará acceso a tu ubicación la primera vez.

### Modo Manual
Para usar una ciudad específica:

1. Mantén presionado el widget en el Home Screen
2. Toca "Edit Widget"
3. En el campo "Parameter", ingresa el nombre de la ciudad (ej: "bogota", "medellin", "cali")
4. Guarda los cambios

#### Ejemplos de parámetros válidos:
```
bogota
medellin
cali
barranquilla
bucaramanga
pereira
pasto
```

## 🎨 Interfaz del Widget

El widget muestra la siguiente información:

1. **Título**: "Pico y Placa"
2. **Fecha**: Día de la semana, fecha completa en español
3. **Ciudad**: Ciudad actual o configurada
4. **Restricción**: 
   - 🔴 **Números rojos**: Placas restringidas hoy
   - 🟢 **"Sin restricción"**: No hay restricciones hoy
   - ⚠️ **Mensajes de error**: Problemas de conexión
5. **Fuente**: "pyphoy.com"

## 🔧 Funcionamiento Técnico

### Estrategia de Obtención de Ciudad
1. **Parámetro manual**: Si se especifica en la configuración del widget
2. **GPS**: Geolocalización automática usando `Location.current()`
3. **Fallback**: Pasto como ciudad por defecto

### Extracción de Datos
El script analiza el HTML de pyphoy.com usando múltiples estrategias:
1. Buscar elementos con clase `bg-yellow-400` (indicador visual principal)
2. Analizar scripts JSON embebidos
3. Fallback a búsqueda de patrones en texto plano

### Actualización Automática
- **Frecuencia**: Una vez al día
- **Hora**: 6:00 AM (cuando cambian las restricciones)
- **Timeout**: 12 segundos para solicitudes HTTP

## 🐛 Solución de Problemas

### El widget muestra "Error de conexión"
- Verifica tu conexión a internet
- Comprueba que pyphoy.com esté disponible
- Reinicia el widget tocándolo

### El widget muestra "No disponible"
- La ciudad detectada puede no estar soportada
- Configura manualmente una ciudad soportada
- Verifica que el formato del parámetro sea correcto

### La geolocalización no funciona
- Asegúrate de haber otorgado permisos de ubicación a Scriptable
- Ve a Configuración > Privacidad > Servicios de Ubicación > Scriptable
- Activa "Mientras se usa la app"

### Ciudad incorrecta detectada
- Configura manualmente la ciudad usando el parámetro del widget
- Usa el nombre de la ciudad en minúsculas y sin acentos

## 📝 Notas Importantes

- **Fuente de datos**: Este widget obtiene información de [pyphoy.com](https://www.pyphoy.com/), un sitio web no oficial
- **Precisión**: La información puede variar. Siempre verifica con fuentes oficiales
- **Uso responsable**: Respeta las normas de tránsito locales
- **Privacidad**: La ubicación GPS solo se usa localmente en tu dispositivo

## 🤝 Contribución

¿Encontraste un error o tienes una mejora? 

1. Fork este repositorio
2. Crea una nueva rama (`git checkout -b feature/mejora`)
3. Haz commit de tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto. Úsalo libremente para proyectos personales y comerciales.

## ⚠️ Disclaimer

Este widget es una herramienta informativa no oficial. Los datos se obtienen de fuentes de terceros y pueden contener errores. Siempre consulta fuentes oficiales para información crítica sobre restricciones vehiculares.

---

**Desarrollado con ❤️ para la comunidad colombiana**
