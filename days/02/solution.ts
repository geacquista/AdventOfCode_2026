const ROYGBV = `roygbv`;
const FIRST_STOP = `r`;
/**
 * The waypoints appear in a repeating pattern of six colors: 
 * red (r), orange (o), yellow (y), green (g), blue (b), and violet (v). 
 * The robot starts at a red waypoint. So, the first few waypoints look like this:
 * * * roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...
 * The input tells it which color of waypoint to go to next. So, if the robot were at a red waypoint, 
 * an instruction of o would cause it to travel a distance of 1 (to the waypoint directly in front of it), 
 * while an instruction of r would cause it to travel a distance of 6 before it found the next red waypoint.
 * 
 * Starting at a red waypoint, what distance would the program cause the robot to travel?
 */
export function part1(input: string): string | number {
  const listOfStops  = [...input];

  return getTotalDistance(listOfStops);
}

/**
 * Rearrange the colors in the robot's program so that each color causes the robot to move as far 
 * as possible.
 */
export function part2(input: string): number | string {
  const listOfStops  = [...input];
  const longestPath =[...listOfStops].sort(
    (a, b) => getDistanceBetweenStops(FIRST_STOP, b) - getDistanceBetweenStops(FIRST_STOP, a)
  );;     
  return getTotalDistance(longestPath);
}

function getTotalDistance(listOfStops: string[]): number {
  let currentStop = FIRST_STOP;
  let totalDistance = 0;

  let nextStop;
  for (const stop in listOfStops) {
    nextStop = listOfStops[stop];
    
    let travelTime = getDistanceBetweenStops(currentStop, nextStop!);
    totalDistance = totalDistance + travelTime;

    console.log("stop #:", stop, "currentStop:", currentStop, "nextStop:", nextStop, "travelTime:", travelTime);
    currentStop = listOfStops[stop]!;
  }

  return totalDistance;
}

function getDistanceBetweenStops(currentStop: string, nextStop: string): number {
  if (currentStop === nextStop) {
    return 6;
  }

  const currentIndex = ROYGBV.indexOf(currentStop);
  const nextIndex = ROYGBV.indexOf(nextStop);

  return (nextIndex - currentIndex + ROYGBV.length) % ROYGBV.length;
}

/**
  code: obbvb
  current: r [starting]
  next: o
  distance: 0 

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
^ initial robot position

  current: o
  next: b
  distance: 1 (r -> o) 

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
 ^ robot travels distance 1 to next orange waypoint

 
roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
    ^ robot travels distance 3 to next blue waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
          ^ robot travels distance 6 to next blue waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
           ^ robot travels distance 1 to next violet waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
                ^ robot travels distance 5 to next blue waypoint

code: roy
current = r
next = 
 */

/** 
 * (r -> r) 6
 * (r -> o) 1
 * (r -> y) 2
 * (r -> g) 3
 * (r -> b) 4
 * (r -> v) 5
 * 
 * (o -> o) 6
 * (o -> y) 1
 * (o -> g) 2
 * (o -> b) 3
 * (o -> v) 4
 * (o -> r) 5
 *  */ 


/**
 * 
 * 
 * 
 * 
 */