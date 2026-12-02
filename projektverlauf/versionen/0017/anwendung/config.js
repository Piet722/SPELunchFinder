/* Öffentliche Dienste für die lokale Nutzung. Für Team-/Dauerbetrieb eigene Anbieter einsetzen. Keine Schlüssel hier ablegen. */
globalThis.SPEConfig=Object.freeze({
  geocoding:'https://photon.komoot.io/api/',
  // Conservative central-European coverage; other origins use the global providers.
  regionalRestaurants:Object.freeze({url:'https://ovp.dresel.systems/api/interpreter',south:47,north:55.5,west:5,east:16}),
  restaurants:'https://overpass.private.coffee/api/interpreter',
  restaurantFallback:'https://overpass-api.de/api/interpreter',
  driving:'https://routing.openstreetmap.de/routed-car/route/v1/driving/',
  walking:'https://routing.openstreetmap.de/routed-foot/route/v1/driving/'
});
