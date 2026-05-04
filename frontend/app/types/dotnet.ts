export type DotnetRuntime = {
  setModuleImports(moduleName: string, imports: Record<string, unknown>): void;
  getAssemblyExports(assemblyName: string): Promise<unknown>;
};
