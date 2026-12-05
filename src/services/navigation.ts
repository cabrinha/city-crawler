import type { Coordinate, Route } from '../types/game';

export {
  calculateDistance,
  calculateManhattanDistance,
  findWalkingRoute,
  findTransitRoute,
  findOptimalRoute,
} from 'ravenblack';

/**
 * Get a detailed description of a route
 */
export function getRouteDescription(route: Route): string {
  if (!route.usesTransit) {
    return `Walk ${route.totalMoves} moves directly to your destination.`;
  }

  const transitStations = route.transitStations;
  if (transitStations.length >= 2) {
    return `${route.totalMoves} moves total: Walk to ${transitStations[0]}, take transit to ${transitStations[1]}, then walk to your destination.`;
  }

  return route.description;
}

/**
 * Parse coordinate input (supports formats like "50,75", "50 75", or "Mongoose 25")
 */
export function parseCoordinateInput(input: string): Coordinate | undefined {
  const trimmed = input.trim();

  const coordMatch = trimmed.match(/^(\d+)[,\s]+(\d+)$/);
  if (coordMatch) {
    const x = Number.parseInt(coordMatch[1], 10);
    const y = Number.parseInt(coordMatch[2], 10);
    if (x >= 1 && x <= 200 && y >= 1 && y <= 200) {
      return { x, y };
    }
  }

  return undefined;
}
