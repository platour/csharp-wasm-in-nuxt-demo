import { dotnet } from "@/assets/_framework/dotnet.js";
import type { DotnetRuntime } from "~/types/dotnet";
import type { MonteCarloAssemblyExports } from "~/types/monte-carlo";

const initialized = ref(false);
const runtime = shallowRef<DotnetRuntime | null>(null);
const exports = shallowRef<MonteCarloAssemblyExports | null>(null);
const progress = ref(0);

export const useMonteCarloPi = async () => {
  if (import.meta.server) {
    throw new Error("useMonteCarloPi can only be used on the client");
  }

  const initialize = async () => {
    runtime.value = (await dotnet.create()) as DotnetRuntime;

    runtime.value.setModuleImports("MonteCarloPi", {
      reportProgress: (percentProgress: number) => {
        progress.value = percentProgress;
      },
    });

    exports.value = (await runtime.value.getAssemblyExports(
      "mcwasm",
    )) as MonteCarloAssemblyExports;

    initialized.value = true;
  };

  if (!initialized.value) {
    await initialize();
  }

  const estimatePi = (sampleCount: number, reportIntervalMs: number) => {
    if (!exports.value) {
      throw new Error("MonteCarloPi assembly exports not available");
    }

    progress.value = 0;
    return exports.value.MonteCarloPi.EstimatePi(sampleCount, reportIntervalMs);
  };

  return {
    initialized,
    estimatePi,
    progress,
  };
};
