## Descripción general

 Al entrar a la app en la pantalla de inicio puede ver dos botones "Ver Lista" y "Ver Mapa" , un boton lleva a la lista y otro al mapa , simple.

## Tecnologias

  React Native

  Expo

  expo-router 

  react-native-maps 

  expo-location (permisos y geolocalización)

  JavaScript

  Android / iOS compatible


## Para ejecutar el proyecto

 1-Clone el repo: 

```bash
  git clone https://github.com/SamuelEpa/dynamicore-react-native-test.git

```

2-Luego :


```bash
  cd dynamicore-react-native-test
```

3- Instalar dependencias:

```bash
  npm install
```

4-Iniciar el proyecto:

```bash
  npx expo start
```


Listo eso es todo .



## Nota Importante 

En la seccion del mapa me encontre con un problema y es que no se necesita una Api Key para obtener las coordenadas del usuario , pero si se necesita una api key para que Google me envie las imagenes del mapa en Android (Creo que en iOS esto no falla).
Cuando vamos al mapa con la ubicacion activa , cuando se encuentran nuestras coordenadas el mapase muestra asi :

![Vista del mapa con las coordenadas](assets/Untitled.jpeg)

Sin embargo la app si esta obteniendo la ubicacion del usuario ya que como se ve en la siguiente captura, el console.log("posición obtenida:", pos); en el codigo esta dando en la terminal las coordenadas exactas : "latitude": 20.3709365, "longitude": -76.6465794

![Vista del codigo y las coordenadas que se obtuvieron](assets/screen.png)


Luego si en Google Maps ponemos esas mismas coordenadas vemos la ubicacion exacta :

![Vista de Google Maps](assets/googleMaps.png)

Asi que la app funciona sin problema , el problema del mapa gris es porque no tengo una api key y pues para el objetivo de esta prueba me parecio que no hacia falta que tambien me creara una api key , ya para no hacer el proceso mas largo.

