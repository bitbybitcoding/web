/** Grand Challenge projects, as described in the impact reports. Never name the students. */
export interface Project {
  name: string;
  description: string;
  award: string;
}

export const projects: Project[] = [
  {
    name: 'Pathfinder',
    description: "Finds a walking route that balances distance with shade and heat, using Dijkstra's algorithm.",
    award: 'Best project, Term 2',
  },
  {
    name: 'Save the Turtles',
    description: 'A game with quizzes that teaches children to recycle.',
    award: 'Peer choice winner, Term 1',
  },
  {
    name: 'Math Tutor',
    description: 'Solves simple linear equations step by step, for students who find maths hard.',
    award: 'A peer choice winner, Term 2',
  },
];
