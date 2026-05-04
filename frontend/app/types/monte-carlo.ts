export type MonteCarloAssemblyExports = {
  MonteCarloPi: {
    EstimatePi: (
      sampleCount: number,
      reportIntervalMs: number,
    ) => Promise<number>;
  };
};
