# Actividad: 

## 1. Mapeo de todas las relaciones

# 1. Mapear todas las relaciones

* **Usuario ↔ Conector (M:N) vía Reserva**  
  Un usuario puede reservar distintos conectores y un conector puede ser reservado por distintos usuarios.  
  Esta relación se implementa mediante la tabla intermedia **Reserva**, que además almacena atributos propios como `fecha_reserva`, `hora_inicio`, `hora_fin`, `duracion`, `estado` y `total_pagar`.  
  
* **Estación ↔ Conector (1:N)**  
  Una estación de carga puede tener múltiples conectores asociados.  
  Cada conector pertenece a una sola estación.  
   
  Si se elimina una estación, sus conectores también se eliminan (`onDelete: CASCADE`).

* **Usuario ↔ Reserva (1:N)**  
  Un usuario puede tener múltiples reservas registradas en el sistema.  
  Cada reserva pertenece a un único usuario.  
    
* **Conector ↔ Reserva (1:N)**  
  Un conector puede estar asociado a múltiples reservas en distintos momentos.  
  Cada reserva se hace sobre un único conector.  
 
  Se usa `RESTRICT` porque no se puede borrar un conector si tiene reservas activas.

  Relacion M:N nueva:
* **Conector ↔ Técnico (M:N) vía Mantenimiento**  
  Un conector puede ser revisado por varios técnicos, y un técnico puede hacer mantenimiento a varios conectores.  
  Esta relación se implementa mediante la tabla intermedia **Mantenimiento**, que almacena atributos como `fecha_revision` y `observaciones`.  
    Para el historial de mantenimiento y soporte técnico. 

  Si se elimina un conector o un técnico, sus mantenimientos asociados también se eliminan (`onDelete: CASCADE`).

---

## 2. Justificación de los borrados `onDelete`

### **Usuario ↔ Conector vía Reserva (RESTRICT)**
No se puede borrar un usuario ni un conector si tienen reservas activas, para proteger el historial de uso. 

```javascript
Usuario.belongsToMany(Conector, {
    through: Reserva,
    foreignKey: 'usuarioId',
    otherKey: 'conectorId',
    onDelete: 'RESTRICT'
});

Conector.belongsToMany(Usuario, {
    through: Reserva,
    foreignKey: 'conectorId',
    otherKey: 'usuarioId',
    onDelete: 'RESTRICT'
});
```
Aquí definimos la relación muchos a muchos entre Usuario y Conector usando la tabla intermedia Reserva.

El onDelete: 'RESTRICT' significa que no se puede eliminar un usuario ni un conector si existen reservas activas asociadas.

No se pierde información de las reservas pasadas.


- **Estación ↔ Conector (CASCADE):** 
Si se elimina una estación, sus conectores también se eliminan porque dependen de ella. 

```javascript
Estacion.hasMany(Conector, {
    foreignKey: { name: 'estacionId', allowNull: false },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

Conector.belongsTo(Estacion, {
    foreignKey: 'estacionId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
```

Aquí definimos la relación uno a muchos: una estación tiene varios conectores.

El onDelete: 'CASCADE' significa que si se elimina una estación, automáticamente se eliminan todos sus conectores.

Los conectores no pueden existir sin la estación.


- **Conector ↔ Técnico vía Mantenimiento (CASCADE):** 
Si se elimina un conector o un técnico, se eliminan sus mantenimientos asociados. 

```javascript
Conector.belongsToMany(Tecnico, {
    through: Mantenimiento,
    foreignKey: 'conectorId',
    onDelete: 'CASCADE'
});

Tecnico.belongsToMany(Conector, {
    through: Mantenimiento,
    foreignKey: 'tecnicoId',
    onDelete: 'CASCADE'
});
```

Aquí definimos la relación muchos a muchos entre Conector y Tecnico usando la tabla intermedia Mantenimiento.

El onDelete: 'CASCADE' significa que si se elimina un conector o un técnico, también se eliminan los registros de mantenimiento asociados.

Esto asegura que no queden mantenimientos sin referencia.

---

## 3. Tablas intermedias

- **Reserva:** conecta Usuario ↔ Conector, incluyendo fecha, hora, duración, estado y total a pagar.  

- **Mantenimiento:** conecta Conector ↔ Técnico, registrando fecha de revisión y observaciones.  

---

## 4. Modelo visual
El MER actualizado incluye las seis tablas:  
- `usuarios`  
- `reservas`  
- `estaciones`  
- `conectores`  
- `tecnicos`  
- `mantenimientos`  


![MER actualizado](IMG/MERnuevo.png)

---
